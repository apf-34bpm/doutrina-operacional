/* DOUTRINA OPERACIONAL - 34º BPM */
(() => {
'use strict';
const C = window.CONTEUDO;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const semMd = s => String(s).replace(/\*\*/g, '');
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); }
const normTxt = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* ---------------- Estado do acervo ---------------- */
let CAT = { docs: [], excluidos: [], partes: {} };
let DOCS = [];          // inclui extras
let pronto = { normas: false, estudo: false };
let ATUALIZACAO = { ovr: {}, docs: [] };
const DOCK = () => Object.fromEntries(DOCS.map((d, i) => [d.k, Object.assign(d, { i })]));
let porK = {};

const worker = new Worker('search-worker.js');
let pedidos = new Map(), seq = 0;
worker.onmessage = (e) => {
  const m = e.data;
  if (m.tipo === 'catalogo') { CAT = m.cat; DOCS = CAT.docs.slice(); porK = DOCK(); estado(); carregarExtras(); rota(); }
  else if (m.tipo === 'progresso' || m.tipo === 'pronto') { if (m.tipo === 'pronto') pronto[m.grupo] = true; estado(); if (m.tipo === 'pronto' && location.hash.startsWith('#/busca')) rota(); }
  else if (m.tipo === 'extras-ok') { DOCS = m.docs; porK = DOCK(); aplicarExclusoes(); }
  else if (m.tipo === 'resultado') { const p = pedidos.get(m.id); if (p) { pedidos.delete(m.id); p(m); } }
  else if (m.tipo === 'erro') { $('#estado').textContent = 'Erro ao carregar o acervo'; console.error(m.msg); }
};
worker.postMessage({ tipo: 'iniciar', base: new URL('.', location.href).href });
/* ===== Busca inteligente (IA no aparelho) ===== */
const IA = { w: null, pronta: false, lim: null, pct: 0, etapa: '', erro: '', pedidos: new Map(), seq: 0, mb: 0 };
function iaIniciar() {
  if (IA.w) return;
  IA.w = new Worker('ia-worker.js', { type: 'module' });
  IA.w.onmessage = (e) => {
    const m = e.data;
    if (m.tipo === 'progresso') { IA.pct = m.pct; IA.etapa = m.etapa; iaCartao(); }
    else if (m.tipo === 'pronta') { IA.pronta = true; IA.lim = m.lim; ls.set('ia', 1); iaCartao(); if (location.hash.startsWith('#/busca') && !ultimo?.ia) rota(); }
    else if (m.tipo === 'res') { const p = IA.pedidos.get(m.id); if (p) { IA.pedidos.delete(m.id); p(m); } }
    else if (m.tipo === 'erro') { if (m.id) { const p = IA.pedidos.get(m.id); if (p) { IA.pedidos.delete(m.id); p(null); } } else { IA.erro = m.msg; IA.w.terminate(); IA.w = null; iaCartao(); } console.error('IA', m.msg); }
  };
  IA.w.postMessage({ tipo: 'iniciar', base: new URL('.', location.href).href });
}
const iaPedir = (msg) => !IA.w ? Promise.resolve(null) : new Promise(r => { const id = ++IA.seq; IA.pedidos.set(id, r); IA.w.postMessage({ ...msg, id }); setTimeout(() => { if (IA.pedidos.has(id)) { IA.pedidos.delete(id); r(null); } }, 20000); });
function iaCartao() {
  const el = $('#ia-cartao'); if (!el) return;
  if (IA.pronta) { el.innerHTML = `<div class="ia-ok">🧠 <b>Busca inteligente ativa</b> · a IA entende o sentido da pergunta, mesmo com palavras diferentes das usadas na norma. Funciona sem internet.</div>`; return; }
  if (IA.w) { el.innerHTML = `<div class="ia-card"><b>🧠 Preparando a busca inteligente…</b><div class="ia-barra"><i style="width:${Math.round(IA.pct)}%"></i></div><span class="pag">${esc(IA.etapa)} · ${Math.round(IA.pct)}%</span></div>`; return; }
  el.innerHTML = `<div class="ia-card"><div><b>🧠 Busca inteligente (IA)</b><br>Entende o que você quis perguntar, mesmo com gírias ou palavras diferentes das que estão na norma (ex.: “baculejo em menor”, “o cara tá surtado”). A IA roda no próprio celular: download único de cerca de ${IA.mb || 45} MB (prefira Wi-Fi) e depois funciona offline.${IA.erro ? `<br><span style="color:var(--vermelho)">Não foi possível ativar: ${esc(IA.erro)}. Tente novamente.</span>` : ''}</div>
    <button class="btn-g m ia-bt" id="ia-ativar">Ativar busca inteligente</button></div>`;
  $('#ia-ativar').onclick = () => { IA.erro = ''; iaIniciar(); iaCartao(); };
}
fetch('ia/ia.json').then(r => r.json()).then(m => { IA.mb = Math.round(m.bytes / 1e6); iaCartao(); }).catch(() => {});
if (ls.get('ia', 0)) iaIniciar();

const docW = (d) => new Promise(r => { const id = ++seq; pedidos.set(id, x => r(x.partes || [])); worker.postMessage({ tipo: 'doc', d, id }); });
const buscarW = (args) => new Promise(r => { const id = ++seq; pedidos.set(id, r); worker.postMessage({ ...args, tipo: 'buscar', id }); });

function estado() {
  const e = $('#estado');
  if (!navigator.onLine) e.textContent = 'Modo offline';
  else if (!pronto.normas) e.textContent = 'Carregando normas…';
  else if (!pronto.estudo) e.textContent = 'Normas prontas · carregando estudo…';
  else e.textContent = `${DOCS.length} documentos`;
}
addEventListener('online', estado); addEventListener('offline', estado);

/* Atualizações publicadas pela Administração + itens locais */
async function carregarExtras() {
  try {
    const r = await fetch('data/atualizacao.json', { cache: 'no-cache' });
    if (r.ok) ATUALIZACAO = await r.json();
  } catch {}
  const locais = await idb.todos().catch(() => []);
  const lista = [...(ATUALIZACAO.docs || []).map(d => ({ ...d, pdf: true })), ...locais.map(d => ({ ...d, local: true, pdf: !!d.blob }))];
  if (lista.length) worker.postMessage({ tipo: 'extras', lista });
  aplicarExclusoes();
}
function ovr() { return { ...(ATUALIZACAO.ovr || {}), ...ls.get('ovr', {}) }; }
function aplicarExclusoes() { const o = ovr(); worker.postMessage({ tipo: 'excluir', lista: Object.keys(o).filter(k => o[k].s === 'rev' || o[k].s === 'des') }); }
function selo(d) {
  const o = ovr()[d.k];
  if (o && o.s === 'rev') return '<span class="selo rev">Revogado</span>';
  if (o && o.s === 'des') return '<span class="selo rev">Desatualizado</span>';
  if (!d.o) return '<span class="selo est">Material de estudo</span>';
  return `<span class="selo vig">Vigente${d.a ? ' · ' + d.a : ''}</span>`;
}
const nomeDoc = k => (porK[k] || {}).n || k;
function refTxt(r) { const d = porK[r.k]; if (!d) return r.k; return d.n + (r.p ? (d.pg === false ? '' : ` – p. ${r.p}`) : ''); }
function linkPdf(k, p, q) { const d = porK[k]; if (!d || !d.pdf) return ''; return `#/pdf?k=${k}&p=${String(p || 1).split('-')[0]}${q ? '&q=' + encodeURIComponent(q) : ''}`; }

/* ---------------- Rotas ---------------- */
function params() { const h = location.hash.slice(2); const [v, qs] = h.split('?'); return { v: v || '', p: new URLSearchParams(qs || '') }; }
function rota() {
  const { v, p } = params();
  const mapa = { '': 'inicio', busca: 'busca', preturno: 'preturno', folder: 'folder', checklists: 'checklists', temas: 'temas', favoritos: 'favoritos', acervo: 'acervo', pdf: 'pdf', admin: 'admin' };
  const id = mapa[v] || 'inicio';
  $$('.vista').forEach(s => s.classList.toggle('ativa', s.id === 'v-' + id));
  $$('#nav a').forEach(a => a.classList.toggle('ativo', a.dataset.v === id));
  if (window.F34) F34.marcarBarra(['inicio', 'busca', 'preturno', 'checklists'].includes(id) ? id : 'mais');
  ({ inicio, busca: () => telaBusca(p), preturno: () => telaPreturno(p), folder: () => telaFolder(p), checklists: telaChecklists, temas: telaTemas, favoritos: telaFavoritos, acervo: telaAcervo, pdf: () => telaPdf(p), admin: telaAdmin })[id]();
  if (id !== 'busca') scrollTo(0, 0);
}
addEventListener('hashchange', rota);

/* ---------------- Início ---------------- */
function inicio() {
  $('#faqchips').innerHTML = C.faq.slice(0, 8).map(f => `<button class="chip" data-q="${esc(f.p)}">${esc(f.p)}</button>`).join('');
}
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-q]');
  if (c) { registrarPendente = true; location.hash = '#/busca?q=' + encodeURIComponent(c.dataset.q); }
});
$$('[data-busca]').forEach(f => f.addEventListener('submit', (e) => {
  e.preventDefault(); const q = f.q.value.trim(); if (!q) return;
  const { p } = params(); const tipo = p.get('tipo') || ''; const tema = p.get('tema') || '';
  location.hash = '#/busca?q=' + encodeURIComponent(q) + (tipo ? '&tipo=' + encodeURIComponent(tipo) : '') + (tema ? '&tema=' + tema : '');
  registrarPendente = true;
}));

/* Pesquisa por voz */
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
$$('[data-mic]').forEach(b => {
  if (!Rec) { b.hidden = true; return; }
  b.addEventListener('click', () => {
    const r = new Rec(); r.lang = 'pt-BR'; r.interimResults = false;
    const input = b.closest('form').q; b.classList.add('ouvindo');
    r.onresult = ev => { input.value = ev.results[0][0].transcript; b.closest('form').requestSubmit(); };
    r.onend = () => b.classList.remove('ouvindo');
    r.onerror = () => { b.classList.remove('ouvindo'); toast('Não foi possível usar o microfone'); };
    r.start();
  });
});

/* ---------------- Busca ---------------- */
const TIPOS = ['Instrução', 'MTP', 'POP', 'Memorando', 'Nota Técnica', 'Diretriz', 'Manual', 'Norma/Documento oficial', 'Material de estudo'];
let registrarPendente = true, ultimo = null;

/* palavras escritas errado: compara pelo som (s/ss/ç/z/x, c/qu/k, h mudo, letra dobrada, u/o e i/e no fim) e tolera 1–2 letras trocadas */
function somP(w) { return w.replace(/ch/g, 'x').replace(/qu/g, 'k').replace(/c(?=[ei])/g, 's').replace(/ç/g, 's').replace(/[zx]/g, 's').replace(/h/g, '').replace(/y/g, 'i').replace(/k/g, 'c').replace(/u$/, 'o').replace(/i$/, 'e').replace(/(.)\1/g, '$1'); }
function perto(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let menor = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); menor = Math.min(menor, cur[j]); }
    if (menor > max) return false; prev = cur;
  }
  return prev[b.length] <= max;
}
let VOCAB = null;
function vocab() {
  if (VOCAB) return VOCAB;
  const txt = [Object.keys(C.sinonimos).join(' '), Object.values(C.sinonimos).join(' '), ...C.temas.map(t => t.titulo + ' ' + t.palavras), ...C.faq.map(f => f.chaves + ' ' + f.p)].join(' ');
  VOCAB = [...new Set(normTxt(txt).split(/[^a-z0-9]+/).filter(w => w.length >= 5))].map(w => [w, somP(w)]);
  return VOCAB;
}
function corrigir(q) {
  const V = vocab(), conhecidas = new Set(V.map(v => v[0])), fix = [];
  for (const w of normTxt(q).split(/[^a-z0-9]+/)) {
    if (w.length < 5 || conhecidas.has(w)) continue;
    if (V.some(([v]) => v.length >= 5 && (w.startsWith(v.slice(0, Math.max(5, v.length - 2))) || v.startsWith(w)))) continue; // variação de palavra conhecida
    const sw = somP(w), max = w.length >= 8 ? 2 : 1;
    const ach = V.find(([v, sv]) => v[0] === w[0] && perto(sw, sv, max));
    if (ach) fix.push(ach[0]);
  }
  return fix;
}
function expansao(q) {
  const fix = corrigir(q);
  const n = ' ' + normTxt(q + ' ' + fix.join(' ')).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ') + ' ';
  const ex = fix.slice();
  const pal = n.split(' ').filter(w => w.length > 3);
  for (const [k, v] of Object.entries(C.sinonimos)) {
    const nk = normTxt(k);
    // aceita variações da palavra (surto, surtado, surtando…)
    if (n.includes(' ' + nk + ' ') || (!nk.includes(' ') && nk.length >= 5 && pal.some(w => w.slice(0, 4) === nk.slice(0, 4) && (w.startsWith(nk.slice(0, nk.length - 1)) || nk.startsWith(w.slice(0, w.length - 2)) || w.slice(0, 5) === nk.slice(0, 5))))) ex.push(v);
  }
  return ex;
}
/* tema entendido pelas palavras (gíria/sinônimo), para quando a IA do aparelho ainda não carregou */
function temaPorPalavras(q, ex) {
  const qs = new Set(normTxt(q + ' ' + ex.join(' ')).split(/[^a-z0-9]+/).filter(w => w.length > 3));
  let best = null, bs = 0, seg = 0;
  for (const t of C.temas) {
    const ks = new Set(normTxt(t.palavras + ' ' + t.titulo).split(/[^a-z0-9]+/).filter(w => w.length > 3 && !['pessoa', 'policial', 'abordagem', 'atendimento', 'segurança', 'veiculo', 'violencia', 'registro'].includes(w)));
    const s = [...qs].filter(w => ks.has(w)).length;
    if (s > bs) { seg = bs; bs = s; best = t; } else if (s > seg) seg = s;
  }
  return bs >= 2 && bs > seg ? best : null;
}
function faqMatch(q) {
  const qs = new Set(normTxt(q).split(/[^a-z0-9]+/).filter(w => w.length > 2));
  let best = null, bs = 0;
  for (const f of C.faq) {
    const ks = normTxt(f.chaves + ' ' + f.p).split(/[^a-z0-9]+/).filter(w => w.length > 2);
    const hit = [...qs].filter(w => ks.some(k => k.startsWith(w.slice(0, 5)) || w.startsWith(k.slice(0, 5)))).length;
    const s = hit / Math.max(3, qs.size);
    if (s > bs) { bs = s; best = f; }
  }
  return bs >= 0.6 ? best : null;
}
function temaDe(q) {
  const qs = normTxt(q).split(/[^a-z0-9]+/).filter(w => w.length > 3);
  let best = null, bs = 0;
  for (const t of C.temas) {
    const ks = normTxt(t.palavras + ' ' + t.titulo).split(/[^a-z0-9]+/).filter(w => w.length > 3);
    const s = qs.filter(w => ks.some(k => k.startsWith(w.slice(0, 5)))).length;
    if (s > bs) { bs = s; best = t; }
  }
  return bs >= 1 ? best : null;
}
function frases(txt) { return txt.replace(/\.{4,}\s*\d*/g, ' ').split(/(?<=[.;!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9“"(])/).map(s => s.trim().replace(/^\d{1,3}\s+(?=\d+(\.\d+)+\s)/, '')).filter(s => s.length > 40 && s.length < 420 && !/^(Figura|Tabela|Quadro) \d/.test(s)); }
// a busca normaliza acentos: para destacar, comparamos sem acento
function destacar(txt, termos) {
  const sem = normTxt(txt); let out = '', i = 0;
  const raizes = termos.filter(t => t.length > 2).map(t => t.slice(0, Math.max(4, t.length - 2)));
  const re = raizes.length ? new RegExp('(?<![a-z0-9])(' + raizes.join('|') + ')[a-z0-9]*', 'g') : null;
  if (!re) return esc(txt);
  let m; while ((m = re.exec(sem))) { out += esc(txt.slice(i, m.index)) + '<mark>' + esc(txt.slice(m.index, m.index + m[0].length)) + '</mark>'; i = m.index + m[0].length; }
  return out + esc(txt.slice(i));
}
function pontuaFrase(f, termos) { const n = normTxt(f); return termos.filter(t => n.includes(t.slice(0, Math.max(4, t.length - 2)))).length + (f.length > 70 && f.length < 300 ? 0.3 : 0); }

let buscaVez = 0;
async function telaBusca(p) {
  const vez = ++buscaVez;
  const q = p.get('q') || '', tipo = p.get('tipo') || '', tema = p.get('tema') || '';
  $$('[data-busca] input').forEach(i => i.value = q);
  $('#filtros').innerHTML = `<button class="filtro ${!tipo ? 'on' : ''}" data-tipo="">Todos</button>` +
    TIPOS.map(t => `<button class="filtro ${tipo === t ? 'on' : ''}" data-tipo="${esc(t)}">${esc(t === 'Norma/Documento oficial' ? 'Outros oficiais' : t)}</button>`).join('') +
    `<select id="f-tema" aria-label="Filtrar por tema"><option value="">Tema: todos</option>${C.temas.map(t => `<option value="${t.id}" ${t.id === tema ? 'selected' : ''}>${esc(t.titulo)}</option>`).join('')}</select>`;
  $$('#filtros [data-tipo]').forEach(b => b.onclick = () => { registrarPendente = false; location.hash = `#/busca?q=${encodeURIComponent(q)}${b.dataset.tipo ? '&tipo=' + encodeURIComponent(b.dataset.tipo) : ''}${tema ? '&tema=' + tema : ''}`; });
  $('#f-tema').onchange = (e) => { registrarPendente = false; location.hash = `#/busca?q=${encodeURIComponent(q || (C.temas.find(t => t.id === e.target.value) || {}).titulo || '')}${tipo ? '&tipo=' + encodeURIComponent(tipo) : ''}${e.target.value ? '&tema=' + e.target.value : ''}`; };
  const R = $('#resultados');
  if (!q) { R.innerHTML = `<div class="aviso">Digite sua dúvida acima. Ex.: <a href="#/busca?q=${encodeURIComponent(C.faq[1].p)}">${esc(C.faq[1].p)}</a></div>`; return; }
  if (!pronto.normas) { R.innerHTML = `<div class="carregando"><div class="spin"></div>Carregando o acervo pela primeira vez… isso leva alguns segundos.</div>`; return; }
  const t0 = C.temas.find(t => t.id === tema);
  const ex = expansao(q).concat(t0 ? [t0.palavras] : []);
  let sem = null, intTema = null;
  if (IA.pronta) {
    const it = await iaPedir({ tipo: 'intencao', q }); if (it && it.tema) intTema = C.temas.find(t => t.id === it.tema) || null;
    const s = await iaPedir({ tipo: 'buscar', q, k: 200 }); if (s) sem = s.top;
    if (intTema && !t0) ex.push(intTema.palavras);
  }
  if (!intTema && !t0 && ex.length) intTema = temaPorPalavras(q, ex);
  const r = await buscarW({ q, expandir: ex, tipoDoc: tipo, sem, lim: sem ? IA.lim : null, pref: intTema ? intTema.ref.map(x => x.k) : [] });
  if (vez !== buscaVez) return;
  const faq = !tipo ? faqMatch(q) : null;
  const termos = r.termos;
  let res = r.res;
  // Sem base: nenhum trecho cobre a pergunta de forma suficiente
  // Mais recentes primeiro: entre os trechos que tratam do assunto, ordena pelo ano do documento
  const anoDe = x => (DOCS[x.d] && DOCS[x.d].a) || 0;
  const recentes = (a, b) => anoDe(b) - anoDe(a) || b.score - a.score;
  const forte = (sem ? res.filter(x => x.rel).slice(0, 25) : res.filter(x => x.cob >= (termos.length >= 3 ? 0.5 : 0.99))).sort(recentes);
  res = [...forte, ...res.filter(x => !forte.includes(x))];
  if (intTema) { // trechos das normas do tema entendido vêm primeiro
    const ks = new Set(intTema.ref.map(x => x.k)); const doTema = res.filter(x => DOCS[x.d] && ks.has(DOCS[x.d].k));
    forte.splice(0, forte.length, ...doTema.slice(0, 12).sort(recentes), ...forte.filter(x => !doTema.includes(x)));
    res = [...forte, ...res.filter(x => !forte.includes(x))];
  }
  const achou = !!faq || forte.length > 0 || !!intTema;
  if (registrarPendente) { registrar(q, achou, res[0]); registrarPendente = false; }
  ultimo = { q, termos, res, ia: !!sem };
  let html = '';
  if (intTema && !(faq && faqTema(faq) === intTema.id)) { const c = await cartaoIntencao(q, intTema); if (vez !== buscaVez) return; html += c; if (faq) html += cartaoFaq(faq); }
  else if (faq) html += cartaoFaq(faq);
  else if (forte.length) { const fr = sem ? await iaFrases(q, forte) : forte; if (vez !== buscaVez) return; html += cartaoResposta(q, termos, fr, !!sem); }
  else html += `<div class="resposta"><h3>Resultado</h3><div class="pergunta">Não foi localizada norma no acervo que trate deste assunto.</div>
     <p class="ref">A pergunta foi registrada em "Perguntas sem resposta" para orientar a inclusão de novas normas. Tente outras palavras ou um termo da norma.</p></div>`;
  // trechos encontrados (máx. 2 por documento)
  const cont = {}; const lista = [];
  for (const x of (achou ? res : res.slice(0, 0))) { const k = x.d; cont[k] = (cont[k] || 0) + 1; if (cont[k] <= 2) lista.push(x); if (lista.length >= 20) break; }
  if (lista.length) html += `<h3 style="font-family:var(--titulo);color:var(--marinho);margin:18px 0 4px">Trechos encontrados <span class="pag">· mais recentes primeiro</span></h3>` + lista.map(x => cartaoTrecho(x, termos, q)).join('');
  else if (!achou && res.length) html += `<details class="card" style="margin-top:12px"><summary>Ver trechos com correspondência parcial (${Math.min(res.length, 10)})</summary>${res.slice(0, 10).map(x => cartaoTrecho(x, termos, q)).join('')}</details>`;
  if (!pronto.estudo) html += `<p class="ref" style="margin-top:12px">Os materiais de estudo ainda estão carregando; refaça a busca em instantes para incluí-los.</p>`;
  R.innerHTML = html;
  ligarAcoes(R); iaCartao();
}

function faqTema(f) { const k = f.ref && f.ref[0] && f.ref[0].k; const t = C.temas.find(t => t.ref.some(r => r.k === k)); return t && t.id; }
// Resposta "de conversa": a IA entendeu o assunto e mostra os pontos principais da norma, em linguagem direta
async function cartaoIntencao(q, t) {
  const itens = [];
  t.secoes.forEach(sec => sec.i.forEach(it => {
    const txt = typeof it === 'string' ? it : (it.r ? it.r + ': ' : '') + it.t + (it.s ? ' ' + it.s.join('; ') : '');
    itens.push({ sec: sec.t, txt: semMd(txt), html: typeof it === 'string' ? md(it) : (it.r ? `<b>${esc(it.r)}:</b> ` : '') + md(it.t) + (it.s ? '<ul class="sub">' + it.s.map(x => `<li>${md(x)}</li>`).join('') + '</ul>' : '') });
  }));
  const r = await iaPedir({ tipo: 'frases', q, frases: itens.map(x => x.txt.slice(0, 400)) });
  const ord = itens.map((x, i) => ({ ...x, s: r ? r.scores[i] : 0, i })).sort((a, b) => b.s - a.s).slice(0, 4).sort((a, b) => a.i - b.i);
  const refs = t.ref.map(x => { const d = porK[x.k]; if (!d) return ''; const pg = String(x.p).split(/[-,\s]/)[0]; const l = linkPdf(d.k, +pg || 1, q); return `${selo(d)} ${l ? `<a href="${l}">` : ''}${esc(d.n)}${x.p ? ' – p. ' + esc(String(x.p)) : ''}${l ? '</a>' : ''}`; }).filter(Boolean).join('<br>');
  const zap = textoZap(q, ord.map(x => x.txt), t.ref.map(x => porK[x.k] ? refTxt({ k: x.k, p: x.p }) : '').filter(Boolean));
  const ck = C.checklists.find(c => c.id === 'ck-' + t.id || (c.ref && t.ref.some(r => r.k === c.ref)));
  return `<div class="resposta conversa" data-f34-bloco><h3>Resposta ${r ? '<span class="selo-ia">🧠 IA</span>' : ''}${window.F34 ? ' ' + F34.botaoLer('') : ''}</h3>
    <div class="entendi">Entendi. Sua dúvida é sobre <b>${esc(t.titulo)}</b>. Veja o que a norma determina:</div>
    <ul class="pontos">${ord.map(x => `<li>${x.html}</li>`).join('')}</ul>
    <div class="fonte">📄 <b>Fonte:</b> ${esc(t.norma)}<br>${refs}</div>
    <div class="acoes" style="margin-top:10px"><button class="zap" data-zap="${esc(zap)}">Copiar resposta (WhatsApp)</button>
      <a class="btn" href="#/preturno?tema=${t.id}">📋 Instrução completa</a>${ck ? `<a class="btn" href="#/checklists">✅ Checklist</a>` : ''}<a class="btn" href="#/folder?tema=${t.id}">🖼️ Folder</a>
      <button data-fav='${esc(JSON.stringify({ q, txt: ord.map(x => x.txt).join(' '), refs: t.ref }))}'>☆ Favoritar</button></div>
    <p class="ref" style="margin:8px 0 0">Não era isso? Reescreva a pergunta com outras palavras ou veja os trechos abaixo.</p></div>`;
}
function cartaoFaq(f) {
  const refs = f.ref.map(r => `<a href="${linkPdf(r.k, r.p) || '#/acervo'}">${esc(refTxt(r))}</a>`).join('<br>');
  const zap = textoZap(f.p, [semMd(f.r)], f.ref.map(refTxt));
  return `<div class="resposta" data-f34-bloco><h3>Resposta${window.F34 ? ' ' + F34.botaoLer('') : ''}</h3><div class="pergunta">${esc(f.p)}</div><div>${md(f.r)}</div>
    <div class="fonte">📄 <b>Fonte:</b><br>${refs}</div>
    <div class="acoes" style="margin-top:10px"><button class="zap" data-zap="${esc(zap)}">Copiar resposta (WhatsApp)</button>
    <button data-fav='${esc(JSON.stringify({ q: f.p, txt: semMd(f.r), refs: f.ref }))}'>☆ Favoritar</button></div></div>`;
}
// Com a IA ativa: escolhe as frases cujo SENTIDO mais responde à pergunta
async function iaFrases(q, forte) {
  const porSentido = forte.slice().sort((a, b) => (b.sem || 0) - (a.sem || 0));
  const base = porSentido.filter(x => DOCS[x.d] && DOCS[x.d].o).slice(0, 4);
  const usar = base.length ? base : porSentido.slice(0, 3);
  let cand = []; usar.forEach((x, ri) => frases(x.t).forEach(f => cand.push({ f, x, ri, l: pontuaFrase(f, normTxt(q).split(/[^a-z0-9]+/).filter(w => w.length > 3)) })));
  // limita as frases avaliadas pela IA (desempenho no celular): mantém as de maior aderência por palavras e as primeiras de cada trecho
  cand = cand.sort((a, b) => b.l - a.l || a.ri - b.ri).slice(0, 18);
  const r = cand.length ? await iaPedir({ tipo: 'frases', q, frases: cand.map(c => c.f.slice(0, 400)) }) : null;
  if (r) cand.forEach((c, i) => c.ia = r.scores[i]);
  return Object.assign(usar, { cand });
}
function cartaoResposta(q, termos, forte, ia = false) {
  // frases mais aderentes dos melhores trechos (prioriza normas oficiais)
  const base = forte.filter(x => DOCS[x.d] && DOCS[x.d].o).slice(0, 4);
  const usar = forte.cand ? forte : base.length ? base : forte.slice(0, 3);
  let cand = [];
  if (forte.cand) cand = forte.cand.map(c => ({ f: c.f, x: c.x, s: (c.ia || 0) * 12 + pontuaFrase(c.f, termos) * 0.6 - c.ri * 0.15 + (c.f.length < 50 ? -1 : 0) }));
  else usar.forEach((x, ri) => frases(x.t).forEach(f => cand.push({ f, s: pontuaFrase(f, termos) - ri * 0.25, x })));
  cand.sort((a, b) => b.s - a.s);
  const escolhidas = []; const vistos = new Set();
  for (const c of cand) { const key = c.f.slice(0, 60); if (vistos.has(key)) continue; vistos.add(key); escolhidas.push(c); if (escolhidas.length >= 3) break; }
  if (!escolhidas.length) escolhidas.push({ f: usar[0].t.slice(0, 300) + '…', x: usar[0] });
  const refs = [...new Map(escolhidas.map(c => [c.x.d + ':' + c.x.p, c.x])).values()];
  const refHtml = refs.map(x => { const d = DOCS[x.d]; const l = linkPdf(d.k, x.p, q); return `${selo(d)} ${l ? `<a href="${l}">` : ''}${esc(d.n)}${d.pg !== false ? ' – p. ' + x.p : ''}${l ? '</a>' : ''}`; }).join('<br>');
  const chave = escolhidas[0].f.length > 200 ? escolhidas[0].f.slice(0, 197) + '…' : escolhidas[0].f;
  const zap = textoZap(q, escolhidas.map(c => c.f), refs.map(x => refTxt({ k: DOCS[x.d].k, p: x.p })));
  return `<div class="resposta" data-f34-bloco><h3>O que dizem as normas${ia ? ' <span class="selo-ia">🧠 IA</span>' : ''}${window.F34 ? ' ' + F34.botaoLer('') : ''}</h3><div class="pergunta">${esc(q)}</div>
    <ul>${escolhidas.map(c => `<li>${destacar(c.f, termos)}</li>`).join('')}</ul>
    <div class="trecho-chave">“${esc(chave)}”</div>
    <div class="fonte">📄 <b>Fonte:</b><br>${refHtml}</div>
    <div class="acoes" style="margin-top:10px"><button class="zap" data-zap="${esc(zap)}">Copiar resposta (WhatsApp)</button>
    <a class="btn" href="#/preturno?livre=${encodeURIComponent(q)}">📋 Gerar pré-turno</a><a class="btn" href="#/folder?livre=${encodeURIComponent(q)}">🖼️ Gerar folder</a>
    <button data-fav='${esc(JSON.stringify({ q, txt: escolhidas.map(c => c.f).join(' '), refs: refs.map(x => ({ k: DOCS[x.d].k, p: x.p })) }))}'>☆ Favoritar</button></div>
    <p class="ref" style="margin:8px 0 0">Trechos extraídos automaticamente do acervo. Confira o documento antes de agir.</p></div>`;
}
function cartaoTrecho(x, termos, q) {
  const d = DOCS[x.d]; const l = linkPdf(d.k, x.p, q);
  const fb = ls.get('fb', {})[d.k + ':' + x.p];
  const snip = x.t.length > 520 ? x.t.slice(0, 517) + '…' : x.t;
  const zap = textoZap(q, [snip], [refTxt({ k: d.k, p: x.p })]);
  return `<div class="result"><div class="doc"><span class="selo tipo">${esc(d.t)}</span>${selo(d)}<b>${esc(d.n)}</b>${d.pg !== false ? `<span class="pag">p. ${x.p}</span>` : ''}</div>
    <div class="snip">${destacar(snip, termos)}</div>
    <div class="acoes">${l ? `<a class="btn prim" href="${l}">📄 Abrir na página ${x.p}</a>` : `<span class="pag">${d.o ? 'PDF original não hospedado' : 'Material de estudo (sem PDF no site)'}</span>`}
      <button class="zap" data-zap="${esc(zap)}">WhatsApp</button>
      <button data-fav='${esc(JSON.stringify({ q, txt: snip, refs: [{ k: d.k, p: x.p }] }))}'>☆</button>
      <button class="${fb === 1 ? 'on' : ''}" data-fb="${d.k}:${x.p}" data-v="1" title="Ajudou">👍</button>
      <button class="${fb === -1 ? 'on' : ''}" data-fb="${d.k}:${x.p}" data-v="-1" title="Não ajudou">👎</button></div></div>`;
}
function textoZap(pergunta, itens, refs) {
  return `*DOUTRINA OPERACIONAL – 34º BPM*\n\n📌 *Pergunta:* ${pergunta}\n\n` +
    itens.map(i => `▪️ ${i}`).join('\n') + `\n\n📄 *Fonte:* ${refs.join('; ')}\n\n_34º BPM – Consulta Doutrinária_`;
}
async function copiar(txt) {
  try { await navigator.clipboard.writeText(txt); }
  catch { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  toast('Resposta copiada!');
}
function ligarAcoes(root) {
  $$('[data-zap]', root).forEach(b => b.onclick = () => copiar(b.dataset.zap));
  $$('[data-fav]', root).forEach(b => b.onclick = () => {
    const f = JSON.parse(b.dataset.fav); const L = ls.get('fav', []);
    if (L.some(x => x.txt === f.txt)) { toast('Já está nos favoritos'); return; }
    L.unshift({ ...f, t: Date.now() }); ls.set('fav', L.slice(0, 200)); b.classList.add('on'); toast('Salvo nos favoritos');
  });
  $$('[data-fb]', root).forEach(b => b.onclick = () => {
    const F = ls.get('fb', {}); const v = +b.dataset.v; F[b.dataset.fb] = F[b.dataset.fb] === v ? 0 : v; ls.set('fb', F);
    $$(`[data-fb="${b.dataset.fb}"]`, root).forEach(x => x.classList.toggle('on', F[b.dataset.fb] === +x.dataset.v));
    toast(v === 1 ? 'Obrigado pela avaliação' : 'Avaliação registrada');
  });
}

/* ---------------- Histórico (anônimo, neste aparelho) ---------------- */
function registrar(q, ok, top) {
  const t = temaDe(q);
  let rot = t ? t.titulo : null, id = t ? t.id : null;
  if (!rot && top && DOCS[top.d]) rot = 'Outros: ' + DOCS[top.d].n.replace(/\s+[–-]\s+.*/, '').slice(0, 50);
  if (!rot) rot = 'Outros';
  const H = ls.get('hist', []); H.push({ q, t: Date.now(), tema: rot, id, ok }); ls.set('hist', H.slice(-3000));
}
function telaTemas() {
  const per = ls.get('periodo', 30);
  $('#periodo').innerHTML = [7, 30, 90].map(d => `<button class="filtro ${per === d ? 'on' : ''}" data-per="${d}">${d} dias</button>`).join('');
  $$('#periodo [data-per]').forEach(b => b.onclick = () => { ls.set('periodo', +b.dataset.per); telaTemas(); });
  const lim = Date.now() - per * 864e5; const H = ls.get('hist', []).filter(h => h.t >= lim);
  const grupos = {};
  for (const h of H) { const g = grupos[h.tema] || (grupos[h.tema] = { n: 0, id: h.id, qs: {} }); g.n++; g.qs[h.q] = (g.qs[h.q] || 0) + 1; }
  const ord = Object.entries(grupos).sort((a, b) => b[1].n - a[1].n);
  const max = ord.length ? ord[0][1].n : 1;
  $('#rank').innerHTML = ord.length ? ord.slice(0, 15).map(([nome, g], i) => {
    const q1 = Object.entries(g.qs).sort((a, b) => b[1] - a[1])[0][0];
    const link = g.id ? `#/preturno?tema=${g.id}` : `#/preturno?livre=${encodeURIComponent(q1)}`;
    return `<li><span class="n">${i + 1}</span><div><b>${esc(nome)}</b><div class="barra"><i style="width:${(g.n / max * 100).toFixed(0)}%"></i></div>
      <a href="${link}" style="font-size:13px">Gerar Instrução Pré-Turno deste tema</a></div><span class="pag">${g.n}</span></li>`;
  }).join('') : '<li style="display:block">Ainda não há pesquisas neste período.</li>';
  // gráfico por dia
  const dias = []; for (let i = per - 1; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5); dias.push(d.toISOString().slice(0, 10)); }
  const cnt = Object.fromEntries(dias.map(d => [d, 0])); H.forEach(h => { const d = new Date(h.t).toISOString().slice(0, 10); if (d in cnt) cnt[d]++; });
  const vals = dias.map(d => cnt[d]); const mx = Math.max(1, ...vals); const W = 600, Hh = 150, bw = W / vals.length;
  $('#grafico').innerHTML = `<svg viewBox="0 0 ${W} ${Hh + 20}" role="img" aria-label="Consultas por dia">${vals.map((v, i) => `<rect x="${i * bw + 1}" y="${Hh - v / mx * Hh}" width="${Math.max(1, bw - 2)}" height="${v / mx * Hh}" rx="2" fill="${i === vals.length - 1 ? '#A08F63' : '#373435'}"><title>${dias[i].split('-').reverse().join('/')}: ${v}</title></rect>`).join('')}
    <text x="0" y="${Hh + 16}" font-size="12" fill="#5C5D68">${dias[0].split('-').reverse().slice(0, 2).join('/')}</text><text x="${W}" y="${Hh + 16}" font-size="12" fill="#5C5D68" text-anchor="end">hoje</text></svg>
    <p class="ref">${H.length} consulta(s) no período.</p>`;
  const sem = {}; H.filter(h => !h.ok).forEach(h => sem[h.q] = (sem[h.q] || 0) + 1);
  const so = Object.entries(sem).sort((a, b) => b[1] - a[1]).slice(0, 20);
  $('#semresp').innerHTML = so.length ? so.map(([q, n]) => `<li>${esc(q)} <span class="pag">(${n}×)</span></li>`).join('') : '<li>Nenhuma no período.</li>';
}

/* ---------------- Favoritos ---------------- */
function telaFavoritos() {
  const L = ls.get('fav', []);
  $('#favlista').innerHTML = L.length ? L.map((f, i) => `<div class="result"><div class="doc"><b>${esc(f.q)}</b><span class="pag">${new Date(f.t).toLocaleDateString('pt-BR')}</span></div>
    <div class="snip">${esc(f.txt)}</div><div class="fonte">📄 ${f.refs.map(r => { const l = linkPdf(r.k, r.p); return l ? `<a href="${l}">${esc(refTxt(r))}</a>` : esc(refTxt(r)); }).join('<br>')}</div>
    <div class="acoes" style="margin-top:8px"><button class="zap" data-zap="${esc(textoZap(f.q, [f.txt], f.refs.map(refTxt)))}">WhatsApp</button><button data-del="${i}">Remover</button></div></div>`).join('')
    : '<div class="aviso">Nenhum favorito ainda. Use ☆ nas respostas para salvar aqui.</div>';
  ligarAcoes($('#favlista'));
  $$('[data-del]').forEach(b => b.onclick = () => { const L2 = ls.get('fav', []); L2.splice(+b.dataset.del, 1); ls.set('fav', L2); telaFavoritos(); });
}

/* ---------------- Checklists ---------------- */
function telaChecklists() {
  $('#cklista').innerHTML = C.checklists.map(c => {
    const st = ls.get('ck-' + c.id, []);
    const n = st.filter(Boolean).length;
    return `<div class="card ck" data-ck="${c.id}"><h3>${esc(c.titulo)}</h3><div class="prog"><i style="width:${n / c.itens.length * 100}%"></i></div>
      <span class="ref">${n} de ${c.itens.length} · ${c.ref.map(r => { const l = linkPdf(r.k, r.p); return l ? `<a href="${l}">${esc(refTxt(r))}</a>` : esc(refTxt(r)); }).join('; ')}</span>
      <ul>${c.itens.map((it, i) => `<li><label><input type="checkbox" data-i="${i}" ${st[i] ? 'checked' : ''}><span>${esc(it)}</span></label></li>`).join('')}</ul>
      <div class="acoes"><button data-limpar="${c.id}">Limpar</button></div></div>`;
  }).join('');
  $$('[data-ck]').forEach(card => {
    const id = card.dataset.ck; const c = C.checklists.find(x => x.id === id);
    $$('input', card).forEach(inp => inp.onchange = () => {
      const st = ls.get('ck-' + id, []); st[+inp.dataset.i] = inp.checked; ls.set('ck-' + id, st);
      const n = st.filter(Boolean).length; $('.prog i', card).style.width = (n / c.itens.length * 100) + '%';
      $('.ref', card).firstChild.textContent = `${n} de ${c.itens.length} · `;
    });
    $('[data-limpar]', card).onclick = () => { ls.set('ck-' + id, []); telaChecklists(); };
  });
}

/* ---------------- Pré-turno ---------------- */
let folha = null;
function telaPreturno(p) {
  const sel = $('#pt-tema');
  if (!sel.options.length) {
    sel.innerHTML = '<option value="">— escolha —</option>' + C.temas.map(t => `<option value="${t.id}">${t.icone || ''} ${esc(t.titulo)}</option>`).join('');
    $('#pt-data').value = new Date().toISOString().slice(0, 10);
    $('#pt-instrutor').value = ls.get('pt-instrutor', ''); $('#pt-posto').value = ls.get('pt-posto', '');
    sel.onchange = () => { if (sel.value) { $('#pt-livre').value = ''; montarTema(C.temas.find(t => t.id === sel.value)); } };
    $('#pt-gerar').onclick = () => { const l = $('#pt-livre').value.trim(); if (l) { sel.value = ''; montarLivre(l); } else if (sel.value) montarTema(C.temas.find(t => t.id === sel.value)); else toast('Escolha ou digite um tema'); };
    ['pt-data', 'pt-turno', 'pt-instrutor', 'pt-posto'].forEach(id => $('#' + id).addEventListener('input', () => { ls.set('pt-instrutor', $('#pt-instrutor').value); ls.set('pt-posto', $('#pt-posto').value); if (folha) desenhar(); }));
    $('#pt-pdf').onclick = () => exportar('pdf'); $('#pt-png').onclick = () => exportar('png');
    addEventListener('resize', ajustarEscala);
  }
  const tid = p.get('tema'), livre = p.get('livre');
  if (tid && C.temas.some(t => t.id === tid)) { sel.value = tid; montarTema(C.temas.find(t => t.id === tid)); }
  else if (livre) { $('#pt-livre').value = livre; sel.value = ''; montarLivre(livre); }
  else if (!folha) { sel.value = C.temas[0].id; montarTema(C.temas[0]); }
  ajustarEscala();
}
function montarTema(t) { folha = { titulo: t.titulo, norma: t.norma, secoes: JSON.parse(JSON.stringify(t.secoes)), refs: t.ref }; desenhar(); }
let livreVez = 0;
async function montarLivre(tema) {
  const vez = ++livreVez;
  const tCur = intencaoLocal(tema); if (tCur) { $('#pt-tema').value = tCur.id; montarTema(tCur); return; }
  const msg = t => { if (vez === livreVez) $('#pt-folha').innerHTML = `<div style="padding:40px;width:794px;background:#fff" class="carregando"><div class="spin"></div>${esc(t)}</div>`; };
  try {
    const g = await gerarConteudo(tema, msg);
    if (vez !== livreVez) return; // outra geração começou depois desta
    folha = g ? preturnoGerado(g) : { titulo: tema, secoes: [{ t: 'Sem base no acervo', i: ['Não foi localizada norma no acervo que trate deste assunto.'] }], refs: [] };
  } catch (e) { if (vez === livreVez) { msg('Não foi possível gerar: ' + e.message); toast(e.message); } console.error(e); return; }
  desenhar();
}
// tema já curado com nome parecido com o digitado
function intencaoLocal(q) { const n = normTxt(q); return C.temas.find(t => normTxt(t.titulo) === n) || null; }
function itemHtml(it, si, ii) {
  if (typeof it === 'string') return `<li><span class="tx" contenteditable="true" data-ed="s${si}i${ii}t">${md(it)}</span></li>`;
  const sub = it.s && it.s.length ? `<ul class="sub">${it.s.map((x, k) => `<li contenteditable="true" data-ed="s${si}i${ii}u${k}">${md(x)}</li>`).join('')}</ul>` : '';
  return `<li><span class="rot" contenteditable="true" data-ed="s${si}i${ii}r">${esc(it.r)}:</span> <span class="tx" contenteditable="true" data-ed="s${si}i${ii}t">${md(it.t || '')}</span>${sub}</li>`;
}
function paginaA4(n, f, data, refs) {
  const pg = document.createElement('div'); pg.className = 'a4';
  const topo = n === 1
    ? `<div class="a4-topo"><img src="img/escudo.png" alt=""><div class="inst"><b>POLÍCIA MILITAR DE MINAS GERAIS</b><span>34º BATALHÃO DE POLÍCIA MILITAR</span></div><div class="etq"><em>INSTRUÇÃO PRÉ-TURNO</em></div></div>
       <div class="a4-tit"><h1 contenteditable="true" data-ed="titulo">${esc(f.titulo)}</h1><div class="sub">${f.norma ? esc(f.norma) : f.auto ? 'Montada automaticamente a partir do acervo – revisada pelo instrutor.' : ''}</div></div>
       <div class="a4-meta"><div><small>Data</small>${esc(data)}</div><div><small>Turno</small>${esc($('#pt-turno').value)}</div><div><small>Instrutor</small>${esc(($('#pt-posto').value + ' ' + $('#pt-instrutor').value).trim() || '—')}</div></div>`
    : `<div class="a4-topo mini"><img src="img/escudo.png" alt=""><div class="inst"><b>INSTRUÇÃO PRÉ-TURNO</b><span>${esc(semMd(f.titulo))}</span></div><div class="etq"><em>34º BPM</em></div></div>`;
  pg.innerHTML = topo + `<div class="a4-corpo"></div><div class="a4-rod"><b>Referência normativa:</b> ${esc(refs)}<div class="lema"><span>Material de uso interno – 34º BPM</span><span class="folha">Folha ${n}</span></div></div>`;
  return pg;
}
function desenhar() {
  const f = folha; const data = $('#pt-data').value ? $('#pt-data').value.split('-').reverse().join('/') : '';
  const refs = f.refs.map(r => refTxt(r)).join(' · ');
  const W = $('#pt-folha'); W.innerHTML = '';
  let n = 1, pg = paginaA4(n, f, data, refs); W.append(pg); let corpo = $('.a4-corpo', pg);
  const cheio = () => corpo.scrollHeight > corpo.clientHeight + 2;
  const novaSec = (si, cont) => { const d = document.createElement('div'); const s = f.secoes[si];
    d.className = 'a4-sec' + (/aten[cç]/i.test(s.t) ? ' alerta' : '');
    d.innerHTML = `<h2><span class="num">${si + 1}</span><span class="txt" ${cont ? '' : `contenteditable="true" data-ed="s${si}"`}>${esc(s.t)}${cont ? ' (continuação)' : ''}</span></h2><ul></ul>`; return d; };
  f.secoes.forEach((s, si) => {
    let sec = novaSec(si, false); corpo.append(sec);
    const ul = () => $('ul', sec);
    s.i.forEach((it, ii) => {
      ul().insertAdjacentHTML('beforeend', itemHtml(it, si, ii));
      if (cheio()) {
        const li = ul().lastElementChild;
        if (ul().children.length === 1 && corpo.children.length === 1) return; // não cabe nem sozinho: aceita
        li.remove(); if (!ul().children.length) sec.remove();
        n++; pg = paginaA4(n, f, data, refs); W.append(pg); corpo = $('.a4-corpo', pg);
        sec = novaSec(si, ul().children.length > 0 && sec.isConnected); corpo.append(sec); ul().append(li);
      }
    });
  });
  $$('.a4 .folha', W).forEach((e, k) => e.textContent = `Folha ${k + 1}/${n}`);
  $('#pt-folhas').textContent = n > 1 ? `Esta instrução ocupa ${n} folhas A4.` : '';
  $$('[data-ed]', W).forEach(el => el.addEventListener('blur', () => {
    const k = el.dataset.ed;
    const html = el.innerHTML.replace(/<b>(.*?)<\/b>/g, '**$1**').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').trim();
    if (k === 'titulo') folha.titulo = html;
    else { const m = k.match(/^s(\d+)(?:i(\d+)([rtu])(\d+)?)?$/); if (!m) return; const s = folha.secoes[+m[1]];
      if (m[2] === undefined) s.t = html;
      else { let it = s.i[+m[2]];
        if (typeof it === 'string') s.i[+m[2]] = html;
        else if (m[3] === 'r') it.r = html.replace(/:\s*$/, '');
        else if (m[3] === 't') it.t = html;
        else it.s[+m[4]] = html; } }
    clearTimeout(desenhar.t); desenhar.t = setTimeout(() => { if (!document.activeElement || !document.activeElement.closest('#pt-folha')) desenhar(); }, 300);
  }));
  ajustarEscala();
}
function ajustarEscala() {
  const palco = $('.palco'); if (!palco || !palco.offsetWidth) return;
  const s = Math.min(1, (palco.clientWidth - 28) / 794); const e = $('#pt-escala');
  e.style.transform = `scale(${s})`; e.style.height = (($('#pt-folha').offsetHeight || 1123) * s) + 'px'; e.style.width = '794px';
}
let libsCarregadas = null;
function carregarLibs() {
  if (libsCarregadas) return libsCarregadas;
  const js = src => new Promise((ok, erro) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = erro; document.head.append(s); });
  return (libsCarregadas = Promise.all([js('vendor/html2canvas.min.js'), js('vendor/jspdf.umd.min.js')]));
}
async function exportar(tipo) {
  if (!folha) return; toast('Gerando arquivo…');
  await carregarLibs(); await document.fonts.ready;
  const e = $('#pt-escala'); const tr = e.style.transform; e.style.transform = 'none';
  const paginas = $$('#pt-folha .a4'); const canvases = [];
  for (const p of paginas) canvases.push(await html2canvas(p, { scale: 2, useCORS: true, backgroundColor: '#ffffff' }));
  e.style.transform = tr;
  const nome = 'Instrucao Pre-Turno - ' + semMd(folha.titulo).replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 60);
  if (tipo === 'png') {
    canvases.forEach((c, k) => setTimeout(() => { const a = document.createElement('a'); a.download = nome + (canvases.length > 1 ? ` - folha ${k + 1}` : '') + '.png'; a.href = c.toDataURL('image/png'); a.click(); }, k * 400));
  } else {
    const { jsPDF } = window.jspdf; const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
    canvases.forEach((c, k) => { if (k) pdf.addPage(); pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297); });
    pdf.save(nome + '.pdf');
  }
  toast(canvases.length > 1 ? `${canvases.length} folhas geradas` : 'Arquivo pronto');
}

/* ===== Gerador automático (qualquer tema do acervo) =====
   Não inventa conteúdo: encontra a norma mais pertinente, extrai as regras dela e as organiza
   por assunto. Com a busca inteligente ativa, a IA escolhe as frases pelo sentido da pergunta. */
const SECOES_G = [
  ['Do registro no REDS', /\b(reds|boletim de ocorr|\bbos?\b|historico|registr|natureza|campo|cad\b)/, 'documento', 'Registre'],
  ['Das vedações e erros a evitar', /(^nao\b|\bnao (deve|e permitid|se admit|cabe|pode)|vedad|proibid|\bevit|deixar de|jamais|nunca)/, 'proibido', 'Atenção'],
  ['Do fundamento legal', /\b(art\.|artigo|lei n|lei federal|decreto|constituic|cpp\b|codigo (penal|de processo)|sumula|stf|stj|jurisprud)/, 'balanca', 'O que diz a lei'],
  ['Dos conceitos', /(considera-se|entende-se|conceito|define-se|denomina|consiste em|caracteriza-se|\be (a|o|um|uma) [a-z]+ (que|de|em))/, 'livro', 'O que é'],
  ['Das situações que caracterizam', /(exemplo|situac|indicio|hipotese|circunstanc|quando houver|nos casos)/, 'olho', 'Quando ocorre'],
  ['Da segurança', /(seguranc|risco|protec|colete|abrig|distanc|arma de fogo)/, 'escudo', 'Segurança'],
  ['Do procedimento', /(dever|deve|realiz|proced|verific|acion|conduz|comunic|providenc|atent|orient|abord|garant|solicit|encaminh|identific|preserv|apreend)/, 'policial', 'Como agir']
];
const TITULOS_G = [
  [/fundada suspeita|justa causa/, 'Fundada suspeita', 'olho'], [/consentimento|autoriza/, 'Consentimento', 'check'], [/mandado/, 'Mandado judicial', 'documento'],
  [/denuncia anonima/, 'Denúncia anônima', 'telefone'], [/algem/, 'Algemas', 'algema'], [/drog|entorpec/, 'Drogas', 'alerta'], [/veicul|carro|motocicl|condutor/, 'Veículo', 'carro'],
  [/domicil|residenc|imovel|casa\b/, 'Domicílio', 'casa'], [/crianc|adolescen|menor de idade/, 'Criança e adolescente', 'crianca'], [/vitima/, 'Vítima', 'coracao'],
  [/copom|rede radio|despach/, 'Comunique', 'radio'], [/flagrante/, 'Flagrante', 'algema'], [/camera|gravac|video/, 'Gravação', 'camera'], [/testemunh/, 'Testemunhas', 'pessoas'],
  [/local de crime|pericia|vestigio/, 'Local do crime', 'localizacao'], [/uso da forca|forca/, 'Uso da força', 'maos'], [/arma/, 'Armas', 'alerta'], [/busca pessoal|revista/, 'Busca pessoal', 'revista'],
  [/reds|boletim|historico/, 'Registre no REDS', 'documento'], [/samu|saude|hospital|socorr/, 'Socorro', 'ambulancia'], [/conselho tutelar/, 'Conselho Tutelar', 'familia'], [/mulher|domestic/, 'Proteção à mulher', 'mulher'],
  [/posicion/, 'Posicionamento', 'carro'], [/ordem de parada|pare\b|parada/, 'Ordem de parada', 'cone'], [/giroflex|sirene|sinaliz/, 'Sinalização', 'sirene'],
  [/abrigo|pontos quentes/, 'Abrigo', 'escudo'], [/verbaliz/, 'Verbalização', 'conversa'], [/nivel/, 'Nível da abordagem', 'alerta'], [/vistoria|busca veicular/, 'Busca no veículo', 'revista'],
  [/pista|trafego|via publica/, 'Local da parada', 'localizacao'], [/documento/, 'Documentos', 'documento'], [/motocicl|motociclist/, 'Motocicletas', 'carro'],
  [/seguranc|risco/, 'Segurança', 'escudo'], [/celular|telefone|aparelho/, 'Celular', 'celular'], [/policial militar|guarnicao|equipe/, 'A equipe', 'policial']
];
function limpaTrecho(t) {
  return t.replace(/[\uf0b7\uf0a7\uf0d8\u2022\u25aa]/g, ' ¶').replace(/PROCEDIMENTO OPERACIONAL PADR[ÃA]O.*?Folha:\s*\d+\s*\/\s*\d+/gis, ' ').replace(/Verifique a autenticidade[^\n]*?(\s|$)/gi, ' ')
    .replace(/https?:\/\/\S+/g, ' ').replace(/Documento assinado[^.]*\.?/gi, ' ').replace(/\s+/g, ' ')
    .replace(/\s(?=[a-z]\)\s)/g, ' ¶').replace(/\s(?=\d{1,2}(\.\d{1,2}){1,3}\s+[A-ZÁÉÍÓÚ])/g, ' ¶');
}
function unidades(txt) {
  const out = [];
  for (const bloco of limpaTrecho(txt).split('¶')) for (let f of frases(bloco.trim() + ' ')) {
    f = f.replace(/([a-zà-ú\)])\d{1,2}(?=[\s,.;:])/g, '$1').replace(/^\d{1,2}(\.\d{1,2}){0,3}\s+/, '').replace(/^([A-ZÁÉÍÓÚÂÊÔÃÕÇ]{2,}[\s–-]+){2,}(?=[A-ZÁÉÍÓÚ][a-zà-ú])/, '').replace(/^\d{1,2}(\.\d{1,2}){0,3}\s+/, '').replace(/^[a-z]\)\s+/, '').replace(/^Considerando que\s+/i, '').replace(/^Ressalta-se que\s+/i, '').replace(/^Assim,\s+/i, '').trim();
    // título colado no início da frase (ex.: "Conceitos aplicáveis à área X Para proceder…")
    const tc = f.match(/^([A-ZÁÉÍÓÚ][^A-ZÁÉÍÓÚÂÊÔ.;:!?]{7,75}?[a-zà-ú)])\s+(?=[A-ZÁÉÍÓÚÂÊÔ][a-zà-ú]*\s+[a-zà-ú(])/);
    if (tc && !/\b(é|são|deve|devem|será|serão|pode|podem|foi|há|tem)\b/.test(tc[1])) f = f.slice(tc[0].length);
    const dp = f.indexOf(':'); if (dp > 0 && dp < 70 && f.length < 130 && !/\b(é|são|deve|devem|será|pode|foi)\b/.test(f.slice(0, dp))) continue; // título com dois-pontos
    if (/^\d/.test(f) || /\b(art|arts|inc|n[º°])\.$/i.test(f)) continue;
    if (/\b(Figura|Quadro|Tabela|Gráfico)\s+\d+/.test(f) || (/Fonte:/.test(f) && f.length < 160) || /^\d+\s+[a-zà-ú]/.test(f) || /^[a-zà-ú]/.test(f.replace(/^\W+/, ''))) continue;
    if (/:\s*$/.test(f) || /^[^a-zà-ú]{25,}/.test(f)) continue; // chamadas de lista e títulos
    if (f.length < 45 || f.length > 520 || /_{3,}|X{4,}|\.{4,}|Folha:|ESTADO-MAIOR|Belo Horizonte, \d|Assunto:|Ref\.:/.test(f)) continue;
    if ((f.match(/\d/g) || []).length > f.length * 0.25) continue;
    out.push(f.charAt(0).toUpperCase() + f.slice(1));
  }
  return out;
}
const corta = (f, n) => {
  f = f.replace(/;\s*$/, '.'); if (f.length <= n) return f;
  let c = f.slice(0, n); const i = Math.max(c.lastIndexOf('; '), c.lastIndexOf(', '), c.lastIndexOf(': '), c.lastIndexOf(' – ')); c = i > n * 0.5 ? c.slice(0, i) : c.slice(0, c.lastIndexOf(' '));
  // não termina a frase em palavra solta (pois, que, de, uso de…)
  for (let k = 0; k < 4; k++) c = c.replace(/\s+(pois|que|e|ou|de|do|da|dos|das|para|como|sobre|o|a|os|as|em|no|na|com|por|ao|à|uso|um|uma|se|quando|onde|mas|porém)$/i, '');
  c = c.replace(/[,;:\s–-]+$/, ''); if ((c.match(/\(/g) || []).length > (c.match(/\)/g) || []).length) c += ')';
  return c + '.';
};
async function gerarConteudo(tema, aviso = () => {}) {
  aviso('Procurando a norma sobre o tema…');
  for (let i = 0; i < 120 && !pronto.normas; i++) await new Promise(r => setTimeout(r, 250)); // primeiro acesso: espera o acervo carregar
  if (!pronto.normas) throw new Error('Aguarde o carregamento das normas');
  const ex = expansao(tema); let sem = null;
  if (IA.pronta) { const s = await iaPedir({ tipo: 'buscar', q: tema, k: 200 }); if (s) sem = s.top; }
  const r = await buscarW({ q: tema, expandir: ex, soNormas: true, limite: 80, sem, lim: sem ? IA.lim : null });
  const rel = r.res.filter(x => x.rel || x.cob >= (r.termos.length >= 3 ? 0.5 : 0.99));
  if (!rel.length) return null;
  // norma principal: a que concentra os trechos mais pertinentes (desempate pela mais recente)
  const pd = new Map(); rel.slice(0, 30).forEach((x, i) => pd.set(x.d, (pd.get(x.d) || 0) + x.score / (1 + i * 0.05)));
  const ordem = [...pd.entries()].sort((a, b) => b[1] - a[1] || ((DOCS[b[0]] || {}).a || 0) - ((DOCS[a[0]] || {}).a || 0));
  const princ = ordem[0][0]; const outros = ordem.slice(1, 3).filter(([, v]) => v >= ordem[0][1] * 0.45).map(([d]) => d);
  aviso('Lendo ' + DOCS[princ].n.slice(0, 60) + '…');
  const pagsHit = new Set(rel.filter(x => x.d === princ).map(x => x.p));
  let partes = await docW(princ);
  if (partes.length > 40) partes = partes.filter(x => [...pagsHit].some(p => Math.abs(p - x.p) <= 1)); // manuais longos: só o entorno das páginas pertinentes
  const cand = []; const vistos = new Set();
  const add = (d, p, f, bonus) => { const k = normTxt(f).slice(0, 60); if (vistos.has(k)) return; vistos.add(k); cand.push({ d, p, f, ord: cand.length, bonus }); };
  partes.forEach(x => unidades(x.t).forEach(f => add(princ, x.p, f, pagsHit.has(x.p) ? 0.6 : 0)));
  rel.filter(x => outros.includes(x.d)).slice(0, 6).forEach(x => unidades(x.t).forEach(f => add(x.d, x.p, f, -0.4)));
  const termos = [...new Set(r.termos.concat(normTxt(ex.join(' ')).split(' ').filter(w => w.length > 3)))];
  // prefere frases que dizem o que fazer (regras), e não as que só descrevem o documento
  const NORMATIVA = /\b(deve|deverao|devera|devem|e vedad|nao deve|nao pode|e obrigat|sempre|nunca|jamais|cabe ao|compete|e proibid|e necessari|e permitid|somente|apenas)\b/;
  const META = /(manual|secao|capitulo|este documento|presente (pop|memorando|manual|instrucao|documento)|objetiva|tem (por|como) objetivo|apresenta|finalidade|abrangencia|anexo|estabelecido em|revisao)/;
  cand.forEach(c => { c.n = normTxt(c.f); c.s = pontuaFrase(c.f, termos) * 0.5 + c.bonus + (NORMATIVA.test(c.n) ? 1.2 : 0) + (/^[A-ZÁÉÍÓÚ][a-zà-ú]+(ar|er|ir)\b/.test(c.f) ? 0.9 : 0) - (META.test(c.n) ? 2.2 : 0); c.sec = SECOES_G.findIndex(([, re]) => re.test(c.n)); if (c.sec < 0) c.sec = 6; });
  if (IA.pronta) {
    aviso('A IA está selecionando as regras mais importantes…');
    const pre = cand.slice().sort((a, b) => b.s - a.s).slice(0, 24);
    const sc = await iaPedir({ tipo: 'frases', q: tema, frases: pre.map(c => c.f.slice(0, 400)) });
    if (sc) pre.forEach((c, i) => c.s += (sc.scores[i] - 0.8) * 40);
  }
  const top = cand.slice().sort((a, b) => b.s - a.s).slice(0, 26);
  const nome = d => { const n = DOCS[d].n; const m = n.match(/^(.*?n[º°.]?\s*[\d./-]+[\w/-]*)/i); if (!m) return n; const suf = n.slice(m[1].length).match(/^\s*[–-]\s*([A-Z]{2,6})\b/); return m[1] + (suf ? ' – ' + suf[1] : ''); };
  const refs = [princ, ...outros].map(d => ({ k: DOCS[d].k, p: [...new Set(top.filter(c => c.d === d).map(c => c.p))].sort((a, b) => a - b).join(', ') })).filter(x => x.p);
  return { tema, top, cand, princ, outros, refs, norma: nome(princ) + (outros.length ? ' e outras normas' : ''), nomeDoc: DOCS[princ].n };
}
function preturnoGerado(g) {
  const secoes = SECOES_G.map(([t]) => ({ t, i: [] }));
  g.top.slice().sort((a, b) => (a.d === g.princ ? 0 : 1) - (b.d === g.princ ? 0 : 1) || a.ord - b.ord).forEach(c => { if (secoes[c.sec].i.length < 5) secoes[c.sec].i.push(corta(c.f, 330)); });
  const ordemSec = [3, 2, 4, 6, 5, 0, 1];
  return { titulo: g.tema.charAt(0).toUpperCase() + g.tema.slice(1), norma: g.nomeDoc, secoes: ordemSec.map(i => secoes[i]).filter(s => s.i.length), refs: g.refs, auto: true };
}
function folderGerado(g) {
  const usados = new Set(); const cards = []; const tit = new Set();
  const intro = g.top.find(c => c.sec === 3) || g.top.find(c => c.sec === 4) || g.top[0]; usados.add(intro);
  const NEG = /(nao (deve|devem|pode|podem|se deve|e permitid)|vedad|proibid|evit|jamais|nunca)/;
  const nao = g.top.filter(c => c.sec === 1 && NEG.test(normTxt(corta(c.f, 95)))).slice(0, 2); nao.forEach(c => usados.add(c));
  const pref = g.top.filter(c => c.f.length <= 150).concat(g.top.filter(c => c.f.length > 150));
  for (const c of pref) {
    if (cards.length >= 6) break; if (usados.has(c)) continue;
    let [t, ic] = (TITULOS_G.find(([re, tt]) => re.test(c.n) && !tit.has(tt)) || []).slice(1);
    if (!t && !tit.has(SECOES_G[c.sec][3])) { t = SECOES_G[c.sec][3]; ic = SECOES_G[c.sec][2]; }
    if (!t) { t = ['Importante', 'Lembre-se', 'Fique atento', 'Regra', 'Observe', 'Cuidado'].find(x => !tit.has(x)); ic = SECOES_G[c.sec][2]; }
    tit.add(t); usados.add(c); cards.push({ ic, t, d: corta(c.f, 125) });
  }
  return { titulo: g.tema.toUpperCase(), cena: window.cenaPorTexto ? cenaPorTexto(g.tema + ' ' + g.nomeDoc) : 'generica', heroi: (TITULOS_G.find(([re]) => re.test(normTxt(g.tema))) || [0, 0, 'documento'])[2],
    intro: corta(intro.f, 190), cards, nao: nao.map(c => corta(c.f, 95)),
    dest: 'Em caso de dúvida, consulte a norma completa: ' + g.norma + '.', norma: g.norma };
}

/* ---------------- Folder (linguagem simples, com pictogramas) ---------------- */
const pic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${(window.PICTOS || {})[n] || PICTOS.documento}</svg>`;
const FOLDER_BRANCO = { titulo: 'TÍTULO DO TEMA', cena: 'generica', heroi: 'alerta', intro: 'Escreva aqui, em uma ou duas frases simples, do que trata o folder.',
  cards: [{ ic: 'balanca', t: 'O que diz a lei', d: 'Explique em poucas palavras.' }, { ic: 'olho', t: 'Como reconhecer', d: 'Exemplos simples da situação.' }, { ic: 'telefone', t: 'Ligue 190', d: 'Quando e como pedir ajuda.' },
    { ic: 'policial', t: 'O que a PM faz', d: 'O procedimento, passo a passo.' }, { ic: 'coracao', t: 'Apoio à vítima', d: 'Onde buscar atendimento.' }, { ic: 'documento', t: 'Registro', d: 'O que precisa ser registrado.' }],
  nao: ['O que não se deve fazer'], dest: 'Mensagem final em destaque.', norma: 'Informe a norma de referência' };
let fd = null;
function folderDeTema(t) {
  const f = (C.folders || {})[t.id]; const tit = t.titulo.replace(/\s*–.*$/, '');
  return JSON.parse(JSON.stringify({ titulo: f && f.titulo || tit, heroi: 'documento', nao: [], cena: (window.CENAS || {})[t.id] ? t.id : (window.cenaPorTexto ? cenaPorTexto(t.titulo) : 'generica'), ...f, norma: (f && f.norma) || t.norma }));
}
function telaFolder(p) {
  const sel = $('#fd-tema');
  if (!sel.options.length) {
    sel.innerHTML = C.temas.map(t => `<option value="${t.id}">${t.icone || ''} ${esc(t.titulo)}</option>`).join('') + '<option value="_branco">✏️ Modelo em branco (escrever do zero)</option><option value="_livre" hidden>🧠 Tema digitado</option>';
    $('#fd-evento').value = ls.get('fd-evento', ''); $('#fd-sub').value = ls.get('fd-sub', ''); $('#fd-cor').value = ls.get('fd-cor', 'vermelho');
    const montar = () => { $('#fd-aviso').textContent = ''; if (sel.value === '_livre') return; fd = sel.value === '_branco' ? JSON.parse(JSON.stringify(FOLDER_BRANCO)) : folderDeTema(C.temas.find(t => t.id === sel.value)); desenharFolder(); };
    sel.onchange = montar; $('#fd-gerar').onclick = montar;
    $('#fd-mais').onclick = () => { lerFolder(); if (fd.cards.length >= 9) { toast('Máximo de 9 quadros'); return; } fd.cards.push({ ic: 'check', t: 'Novo quadro', d: 'Escreva aqui.' }); desenharFolder(); };
    ['fd-evento', 'fd-sub', 'fd-cor'].forEach(id => $('#' + id).addEventListener('input', () => { ls.set(id, $('#' + id).value); lerFolder(); desenharFolder(); }));
    let fdVez = 0;
    const gerarLivre = async () => {
      const vez = ++fdVez;
      const t = $('#fd-livre').value.trim(); if (!t) { toast('Digite um tema'); return; }
      const c = intencaoLocal(t); if (c) { sel.value = c.id; fd = folderDeTema(c); desenharFolder(); return; }
      $('#fd-folha').innerHTML = '<div style="padding:40px;width:794px;background:#fff" class="carregando"><div class="spin"></div><span id="fd-msg">Gerando…</span></div>';
      try { const g = await gerarConteudo(t, m => { const e = $('#fd-msg'); if (e && vez === fdVez) e.textContent = m; });
        if (vez !== fdVez) return;
        if (!g) { $('#fd-folha').innerHTML = '<div style="padding:40px;width:794px;background:#fff">Não foi localizada norma no acervo que trate deste assunto.</div>'; return; }
        fd = folderGerado(g); sel.value = '_livre'; desenharFolder();
        $('#fd-aviso').textContent = '🧠 Folder montado automaticamente a partir de ' + g.nomeDoc + '. Revise os textos antes de imprimir.';
      } catch (e) { if (vez === fdVez) { const el = $('#fd-msg'); if (el) el.textContent = 'Não foi possível gerar: ' + e.message; } console.error(e); }
    };
    $('#fd-ia').onclick = gerarLivre; $('#fd-livre').addEventListener('keydown', e => { if (e.key === 'Enter') gerarLivre(); });
    $('#fd-pdf').onclick = () => exportarFolder('pdf'); $('#fd-png').onclick = () => exportarFolder('png');
    addEventListener('resize', escalaFolder);
    document.addEventListener('click', (e) => { if (!e.target.closest('.fd-paleta') && !e.target.closest('[data-pic]') && !e.target.closest('[data-cena]')) $('#fd-paleta').hidden = true; });
  }
  const tid = p.get('tema'), livreF = p.get('livre');
  if (livreF) { $('#fd-livre').value = livreF; $('#fd-ia').click(); }
  else if (tid && C.temas.some(t => t.id === tid)) { sel.value = tid; fd = folderDeTema(C.temas.find(t => t.id === tid)); desenharFolder(); }
  else if (!fd) { sel.value = C.temas[0].id; fd = folderDeTema(C.temas[0]); desenharFolder(); }
  escalaFolder();
}
// guarda o que foi editado na folha antes de redesenhar
function lerFolder() {
  const F = $('#fd-folha .fd'); if (!F || !fd) return;
  const tx = el => el ? el.innerText.trim() : '';
  fd.titulo = tx($('h1', F)); fd.intro = tx($('.fd-intro p', F)); fd.dest = tx($('.fd-dest p', F)); fd.norma = tx($('.fd-fonte', F)).replace(/^Fonte:\s*/, '');
  fd.cards = $$('.fd-card', F).map(c => ({ ic: c.dataset.ic, t: tx($('h2', c)), d: tx($('p', c)) })).filter(c => c.t || c.d);
  fd.nao = $$('.fd-nao li span', F).map(tx).filter(Boolean);
}
function desenharFolder() {
  const ev = $('#fd-evento').value.trim(), sub = $('#fd-sub').value.trim(); const n = fd.cards.length;
  const cols = n <= 4 ? 2 : 3;
  $('#fd-folha').innerHTML = `<div class="fd" data-cor="${esc($('#fd-cor').value)}" style="--cols:${cols}">
    <header class="fd-banner"><img src="img/pmmg.png" alt="PMMG">
      <div class="fd-bc"><div class="fd-inst">Polícia Militar de Minas Gerais · 34º BPM</div>
        <div class="fd-ev">${esc(ev || 'POLÍCIA MILITAR')}</div><div class="fd-evsub">${esc(sub || '34º Batalhão de Polícia Militar')}</div></div>
      <img src="img/escudo.png" alt=""></header>
    <div class="fd-faixa"><h1 contenteditable="true">${esc(fd.titulo)}</h1></div>
    <div class="fd-corpo">
      <div class="fd-intro"><span class="fd-cena" data-cena="1" title="Trocar ilustração">${(window.CENAS || {})[fd.cena] || (window.CENAS || {}).generica || ''}</span><p contenteditable="true">${esc(fd.intro || '')}</p></div>
      <div class="fd-cards">${fd.cards.map((c, i) => `<section class="fd-card" data-ic="${esc(c.ic)}">
        <span class="fd-num">${i + 1}</span><span class="fd-pic" data-pic="${i}" title="Trocar imagem">${pic(c.ic)}</span>
        <h2 contenteditable="true">${esc(c.t)}</h2><p contenteditable="true">${esc(c.d)}</p></section>`).join('')}</div>
      ${fd.nao && fd.nao.length ? `<div class="fd-nao"><span class="fd-naoic">${pic('proibido')}</span><div><b>NÃO FAÇA</b><ul>${fd.nao.map(x => `<li>${pic('x', 'fd-x')}<span contenteditable="true">${esc(x)}</span></li>`).join('')}</ul></div></div>` : ''}
      <div class="fd-dest"><span class="fd-sir">${pic('sirene')}</span><p contenteditable="true">${esc(fd.dest || '')}</p></div>
    </div>
    <footer class="fd-rod"><span class="fd-fonte" contenteditable="true">Fonte: ${esc(fd.norma || '')}</span><span class="fd-190">EMERGÊNCIA <b>190</b></span></footer>
  </div>`;
  $$('#fd-folha [contenteditable]').forEach(el => el.addEventListener('input', () => { clearTimeout(ajustarFolder.t); ajustarFolder.t = setTimeout(ajustarFolder, 250); }));
  $$('#fd-folha .fd-card').forEach(c => c.addEventListener('focusout', () => setTimeout(() => { if (!c.contains(document.activeElement) && !c.innerText.replace(/^\d+/, '').trim()) { lerFolder(); desenharFolder(); } }, 50)));
  $$('#fd-folha .fd-nao li span').forEach(el => el.addEventListener('blur', () => { if (!el.textContent.trim()) { lerFolder(); desenharFolder(); } }));
  $$('#fd-folha [data-pic]').forEach(el => el.onclick = (e) => abrirPaleta(el, e));
  $$('#fd-folha [data-cena]').forEach(el => el.onclick = (e) => abrirPaletaCena(el, e));
  $$('#fd-folha img').forEach(i => i.onload = ajustarFolder);
  ajustarFolder(); escalaFolder(); document.fonts.ready.then(ajustarFolder);
}
function abrirPaletaCena(el, e) {
  const P = $('#fd-paleta');
  P.innerHTML = `<b>Escolha a ilustração</b><div class="cenas">${Object.keys(window.CENAS || {}).map(k => `<button type="button" data-k="${k}" title="${k}">${CENAS[k]}</button>`).join('')}</div>`;
  const r = el.getBoundingClientRect(); P.style.left = Math.max(8, Math.min(innerWidth - 330, r.left)) + 'px'; P.style.top = Math.min(innerHeight - 300, r.bottom + 6) + 'px'; P.hidden = false;
  $$('button', P).forEach(b => b.onclick = () => { lerFolder(); fd.cena = b.dataset.k; P.hidden = true; desenharFolder(); });
  e.stopPropagation();
}
function abrirPaleta(el, e) {
  const P = $('#fd-paleta');
  P.innerHTML = `<b>Escolha a imagem</b><div>${Object.keys(PICTOS).map(k => `<button type="button" data-k="${k}" title="${k}">${pic(k)}</button>`).join('')}</div>`;
  const r = el.getBoundingClientRect(); P.style.left = Math.max(8, Math.min(innerWidth - 330, r.left)) + 'px'; P.style.top = Math.min(innerHeight - 300, r.bottom + 6) + 'px'; P.hidden = false;
  $$('button', P).forEach(b => b.onclick = () => {
    lerFolder(); const alvo = el.dataset.pic; if (alvo === 'heroi') fd.heroi = b.dataset.k; else fd.cards[+alvo].ic = b.dataset.k;
    P.hidden = true; desenharFolder();
  });
  e.stopPropagation();
}
function ajustarFolder() {
  const f = $('#fd-folha .fd'); if (!f) return; const corpo = $('.fd-corpo', f);
  // começa com letra grande (fácil leitura) e reduz só o necessário para caber na folha
  const sobra = () => { const d = $('.fd-dest', f); return corpo.scrollHeight <= corpo.clientHeight + 1 && d.offsetTop - ($('.fd-nao', f) || $('.fd-cards', f)).offsetTop - ($('.fd-nao', f) || $('.fd-cards', f)).offsetHeight >= 12; };
  let fs = 22; f.style.setProperty('--fs', fs + 'px');
  while (!sobra() && fs > 10) { fs -= 0.5; f.style.setProperty('--fs', fs + 'px'); }
  if (corpo.scrollHeight > corpo.clientHeight + 1) $('#fd-aviso').textContent = '⚠️ O texto não cabe em uma folha: encurte as frases ou apague um quadro.';
  else if ($('#fd-aviso').textContent.startsWith('⚠️')) $('#fd-aviso').textContent = '';
}
function escalaFolder() {
  const palco = $('#fd-palco'); if (!palco || !palco.offsetWidth) return;
  const s = Math.min(1, (palco.clientWidth - 28) / 794); const e = $('#fd-escala');
  e.style.transform = `scale(${s})`; e.style.height = (1123 * s) + 'px'; e.style.width = '794px';
}
async function exportarFolder(tipo) {
  const f = $('#fd-folha .fd'); if (!f) return; toast('Gerando arquivo…');
  await carregarLibs(); await document.fonts.ready;
  const e = $('#fd-escala'); const tr = e.style.transform; e.style.transform = 'none';
  const c = await html2canvas(f, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
  e.style.transform = tr;
  const nome = 'Folder - ' + (($('#fd-evento').value.trim() ? $('#fd-evento').value.trim() + ' - ' : '') + $('#fd-folha h1').textContent).replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 70);
  if (tipo === 'png') { const a = document.createElement('a'); a.download = nome + '.png'; a.href = c.toDataURL('image/png'); a.click(); }
  else { const { jsPDF } = window.jspdf; const pdf = new jsPDF({ unit: 'mm', format: 'a4' }); pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297); pdf.save(nome + '.pdf'); }
  toast('Arquivo pronto');
}

/* ---------------- Acervo ---------------- */
function telaAcervo() {
  if (!DOCS.length) { $('#acervo-lista').innerHTML = '<div class="carregando" style="padding:14px"><div class="spin"></div>Carregando…</div>'; return; }
  const of = DOCS.filter(d => d.o).length;
  $('#acervo-resumo').textContent = `${DOCS.length} documentos: ${of} normas oficiais e ${DOCS.length - of} materiais de estudo. O selo de vigência considera o acervo recebido; a Administração pode marcar normas revogadas ou desatualizadas.`;
  const tipos = ['', ...TIPOS]; let tipoSel = telaAcervo.tipo || '';
  $('#acervo-tipos').innerHTML = tipos.map(t => `<button class="filtro ${t === tipoSel ? 'on' : ''}" data-t="${esc(t)}">${esc(t || 'Todos')}</button>`).join('');
  $$('#acervo-tipos [data-t]').forEach(b => b.onclick = () => { telaAcervo.tipo = b.dataset.t; telaAcervo(); });
  const f = $('#acervo-filtro'); f.oninput = () => lista();
  function lista() {
    const q = normTxt(f.value);
    const L = DOCS.filter(d => (!tipoSel || d.t === tipoSel) && (!q || normTxt(d.n + ' ' + d.di).includes(q)));
    $('#acervo-lista').innerHTML = L.map(d => `<div class="item"><span class="selo tipo">${esc(d.t)}</span>${selo(d)}<span class="nm">${esc(d.n)}${d.di ? ` <span class="pag">· ${esc(d.di)}</span>` : ''}</span>
      ${d.pdf ? `<a href="#/pdf?k=${d.k}&p=1">Abrir</a>` : '<span class="pag">sem PDF</span>'}</div>`).join('') || '<div class="item">Nenhum documento.</div>';
  }
  lista();
  $('#excluidos').innerHTML = CAT.excluidos.map(x => `<li>${esc(x.n.replace(/\s*\(\d\)$/, ''))} – <i>${esc(x.m)}</i></li>`).join('');
}

/* ---------------- Visualizador de PDF ---------------- */
let pdfjs = null, pdfDoc = null, pdfK = null, pdfPag = 1;
async function telaPdf(p) {
  const k = p.get('k'); const d = porK[k]; let pag = +(p.get('p') || 1); const q = p.get('q');
  if (!d) { $('#pdf-nome').textContent = 'Documento não encontrado'; return; }
  $('#pdf-nome').textContent = d.n;
  $('#pdf-trecho').hidden = !q; if (q) $('#pdf-trecho').textContent = 'Pesquisa: ' + q;
  let url = 'pdf/' + k + '.pdf';
  if (d.local) { const it = await idb.pegar(k); if (it && it.blob) url = URL.createObjectURL(it.blob); }
  $('#pdf-abrir').href = url + '#page=' + pag;
  try {
    if (!pdfjs) { pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.mjs'; }
    if (pdfK !== k) { $('#pdf-pag').textContent = 'carregando…'; pdfDoc = await pdfjs.getDocument(url).promise; pdfK = k; }
    pdfPag = Math.min(Math.max(1, pag), pdfDoc.numPages); await render();
  } catch (e) { $('#pdf-pag').textContent = 'Não foi possível abrir aqui – use "Abrir PDF completo".'; console.error(e); }
  $('#pdf-ant').onclick = () => { if (pdfPag > 1) { pdfPag--; render(); } };
  $('#pdf-prox').onclick = () => { if (pdfPag < pdfDoc.numPages) { pdfPag++; render(); } };
}
async function render() {
  const page = await pdfDoc.getPage(pdfPag); const cv = $('#pdf-canvas');
  const w = Math.min(1100, cv.parentElement.clientWidth - 24); const v1 = page.getViewport({ scale: 1 });
  const vp = page.getViewport({ scale: (w / v1.width) * (devicePixelRatio || 1) });
  cv.width = vp.width; cv.height = vp.height;
  await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
  $('#pdf-pag').textContent = `Página ${pdfPag} de ${pdfDoc.numPages}`;
  $('#pdf-abrir').href = $('#pdf-abrir').href.replace(/#page=\d+/, '#page=' + pdfPag);
}

/* ---------------- IndexedDB (normas adicionadas neste aparelho) ---------------- */
const idb = (() => {
  const abrir = () => new Promise((ok, erro) => { const r = indexedDB.open('doutrina34', 1); r.onupgradeneeded = () => r.result.createObjectStore('extras', { keyPath: 'k' }); r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
  const tx = async (modo, fn) => { const db = await abrir(); return new Promise((ok, erro) => { const t = db.transaction('extras', modo); const st = t.objectStore('extras'); const r = fn(st); t.oncomplete = () => ok(r && r.result); t.onerror = () => erro(t.error); }); };
  return { todos: () => tx('readonly', s => s.getAll()), pegar: k => tx('readonly', s => s.get(k)), por: o => tx('readwrite', s => s.put(o)), apagar: k => tx('readwrite', s => s.delete(k)) };
})();

/* ---------------- Administração ---------------- */
async function hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('34bpm:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
let adminOk = false;
async function telaAdmin() {
  const A = $('#admin');
  if (!adminOk) {
    A.innerHTML = `<div class="card form" style="max-width:420px"><h3>Entrar</h3><label for="pin">Código de administração</label><input id="pin" type="password" inputmode="numeric" autocomplete="off">
      <button class="btn-g m" id="pin-ok">Entrar</button><p class="dica">Código inicial: 3434. Troque após o primeiro acesso.</p></div>`;
    $('#pin-ok').onclick = async () => { const h = await hash($('#pin').value); if (h === ls.get('pinh', await hash('3434'))) { adminOk = true; telaAdmin(); } else toast('Código incorreto'); };
    return;
  }
  const F = ls.get('fb', {}); const agg = {};
  for (const [key, v] of Object.entries(F)) { if (!v) continue; const k = key.split(':')[0]; agg[k] = agg[k] || { up: 0, down: 0 }; agg[k][v > 0 ? 'up' : 'down']++; }
  const O = ovr(); const locais = await idb.todos().catch(() => []);
  A.innerHTML = `
  <div class="grade">
    <div class="card"><h3>Avaliações das respostas</h3><p class="ref">Registradas neste aparelho.</p>
      ${Object.keys(agg).length ? `<ul>${Object.entries(agg).sort((a, b) => b[1].down - a[1].down).map(([k, v]) => `<li>${esc(nomeDoc(k))}: 👍 ${v.up} · 👎 ${v.down}</li>`).join('')}</ul>` : '<p>Nenhuma avaliação ainda.</p>'}</div>
    <div class="card form"><h3>Adicionar norma</h3>
      <label for="ad-arq">Arquivo PDF</label><input id="ad-arq" type="file" accept="application/pdf">
      <label for="ad-nome">Nome do documento</label><input id="ad-nome" placeholder="Ex.: POP nº 1.03.070/2027 – …">
      <div class="linha"><div><label for="ad-tipo">Tipo</label><select id="ad-tipo">${TIPOS.filter(t => t !== 'Material de estudo').map(t => `<option>${t}</option>`).join('')}</select></div>
      <div><label for="ad-ano">Ano</label><input id="ad-ano" type="number" value="${new Date().getFullYear()}"></div></div>
      <button class="btn-g m" id="ad-add">Ler e adicionar</button>
      <p class="dica">O texto é lido no próprio navegador e entra na busca deste aparelho. Para todos verem, use "Exportar atualização".</p>
      ${locais.length ? `<ul>${locais.map(d => `<li>${esc(d.n)} <button data-rm="${d.k}">remover</button></li>`).join('')}</ul>` : ''}</div>
    <div class="card form"><h3>Exportar atualização</h3>
      <p class="ref">Gera o arquivo <b>atualizacao.json</b> com os selos de vigência e as normas adicionadas.</p>
      <button class="btn-g v" id="ad-exp">Baixar atualizacao.json</button>
      <p class="dica">No GitHub, abra o repositório do site, entre na pasta <b>data</b> e envie o arquivo (Add file › Upload files). Envie também os PDFs das normas novas para a pasta <b>pdf</b>, com os nomes indicados abaixo. Em 1 ou 2 minutos todos passam a ver.</p>
      ${locais.length ? `<ul>${locais.map(d => `<li>${esc(d.n)} → <b>${d.k}.pdf</b></li>`).join('')}</ul>` : ''}</div>
    <div class="card form"><h3>Trocar código</h3><label for="ad-pin">Novo código</label><input id="ad-pin" type="password"><button class="btn-g c" id="ad-pin-ok">Salvar</button></div>
  </div>
  <div class="card" style="margin-top:14px"><h3>Selo de vigência das normas</h3><p class="ref">Normas marcadas como revogadas ou desatualizadas deixam de aparecer nas respostas.</p>
    <input class="busca-acervo" id="ad-filtro" placeholder="Filtrar normas">
    <div class="lista-doc" id="ad-lista"></div></div>`;
  const lista = () => {
    const q = normTxt($('#ad-filtro').value);
    $('#ad-lista').innerHTML = DOCS.filter(d => d.o && (!q || normTxt(d.n).includes(q))).map(d => `<div class="item"><span class="nm">${esc(d.n)}</span>
      <select data-ovr="${d.k}"><option value="">Vigente</option><option value="rev" ${O[d.k]?.s === 'rev' ? 'selected' : ''}>Revogado</option><option value="des" ${O[d.k]?.s === 'des' ? 'selected' : ''}>Desatualizado</option></select></div>`).join('');
    $$('[data-ovr]').forEach(s => s.onchange = () => { const L = ls.get('ovr', {}); if (s.value) L[s.dataset.ovr] = { s: s.value, em: new Date().toISOString().slice(0, 10) }; else L[s.dataset.ovr] = { s: '' }; ls.set('ovr', L); aplicarExclusoes(); toast('Selo atualizado'); });
  };
  $('#ad-filtro').oninput = lista; lista();
  $('#ad-pin-ok').onclick = async () => { const v = $('#ad-pin').value.trim(); if (v.length < 4) { toast('Use ao menos 4 caracteres'); return; } ls.set('pinh', await hash(v)); toast('Código alterado'); };
  $$('[data-rm]').forEach(b => b.onclick = async () => { await idb.apagar(b.dataset.rm); toast('Removido (recarregue a página)'); telaAdmin(); });
  $('#ad-add').onclick = async () => {
    const arq = $('#ad-arq').files[0]; const nome = $('#ad-nome').value.trim();
    if (!arq || !nome) { toast('Escolha o PDF e informe o nome'); return; }
    toast('Lendo o PDF…');
    if (!pdfjs) { pdfjs = await import('./vendor/pdf.min.mjs'); pdfjs.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.mjs'; }
    const buf = await arq.arrayBuffer(); const doc = await pdfjs.getDocument({ data: buf.slice(0) }).promise; const pages = [];
    for (let i = 1; i <= doc.numPages; i++) { const tc = await (await doc.getPage(i)).getTextContent(); pages.push(tc.items.map(x => x.str).join(' ')); }
    if (!pages.join('').trim()) {
      try {
        if (!window.F34Leitor) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '../leitor.js'; s.onload = ok; s.onerror = () => no(new Error('leitor indisponível')); document.head.appendChild(s); });
        const r = await window.F34Leitor.ler([arq], { ocr: true, imagens: false, maxPaginas: 80, progresso: m => toast(m) });
        if (!r.textos.join('').trim()) throw new Error('nenhum texto reconhecido');
        pages.length = 0; r.textos.forEach(t => pages.push(window.F34Leitor.limpar(t)));
        toast('PDF escaneado lido no aparelho (' + pages.length + ' páginas). Confira a busca.');
      } catch (e) { toast('PDF escaneado: não foi possível ler o texto (' + (e.message || e) + ')'); return; }
    }
    const n = (ATUALIZACAO.docs || []).length + locais.length + 1;
    const item = { k: 'x' + String(n).padStart(3, '0'), n: nome, t: $('#ad-tipo').value, a: +$('#ad-ano').value || null, pages, blob: new Blob([buf], { type: 'application/pdf' }) };
    await idb.por(item); worker.postMessage({ tipo: 'extras', lista: [{ ...item, local: true, pdf: true }] }); toast('Norma adicionada à busca deste aparelho'); telaAdmin();
  };
  $('#ad-exp').onclick = async () => {
    const loc = await idb.todos().catch(() => []);
    const ovLoc = ls.get('ovr', {});
    const saida = { gerado: new Date().toISOString(), ovr: { ...(ATUALIZACAO.ovr || {}), ...ovLoc }, docs: [...(ATUALIZACAO.docs || []), ...loc.map(d => ({ k: d.k, n: d.n, t: d.t, a: d.a, pages: d.pages }))] };
    for (const k of Object.keys(saida.ovr)) if (!saida.ovr[k].s) delete saida.ovr[k];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(saida)], { type: 'application/json' })); a.download = 'atualizacao.json'; a.click();
  };
}

/* ---------------- Offline ---------------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  // versão nova instalada: recarrega uma vez para o usuário já usar a atualização (a pesquisa aberta é mantida)
  const tinha = !!navigator.serviceWorker.controller; let recarregou = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (tinha && !recarregou) { recarregou = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
}

/* ---------------- Barra inferior no celular (Ferramentas 34º BPM) ---------------- */
if (window.F34) {
  const ir = h => () => { location.hash = h; };
  F34.barra([
    { id: 'inicio', ic: '🏠', txt: 'Início', clique: ir('#/') },
    { id: 'busca', ic: '🔍', txt: 'Pesquisar', clique: ir('#/busca') },
    { id: 'preturno', ic: '📋', txt: 'Pré-Turno', clique: ir('#/preturno') },
    { id: 'checklists', ic: '✅', txt: 'Checklists', clique: ir('#/checklists') },
    { id: 'mais', ic: '☰', txt: 'Mais', clique: () => F34.folha('Mais opções', [
      { ic: '📰', txt: 'Criar folder', desc: 'Panfleto para operações e eventos', clique: ir('#/folder') },
      { ic: '⭐', txt: 'Favoritos', desc: 'Respostas salvas neste aparelho', clique: ir('#/favoritos') },
      { ic: '📚', txt: 'Acervo e vigência', desc: 'Todas as normas, com selo de vigência', clique: ir('#/acervo') },
      { ic: '📊', txt: 'Temas mais consultados', clique: ir('#/temas') },
      { ic: '⚖️', txt: 'Dúvida de procedimento?', desc: 'SAD, PCD, IPM, PAV: abra o Bizu do Encarregado', clique: () => { location.href = 'https://apf-34bpm.github.io/bizu-do-encarregado/#duvidas'; } },
      { ic: '♿', txt: 'Acessibilidade', desc: 'Letra maior, alto contraste e leitura em voz', clique: () => F34.abrirAcess() },
      { ic: '🧭', txt: 'Tour de apresentação', clique: () => F34._tour && F34._tour(true) },
      { ic: '🔧', txt: 'Administração', clique: ir('#/admin') },
      { ic: '🧰', txt: 'Outras ferramentas do 34º BPM', clique: () => F34.abrirFerramentas() }]) }]);
}
inicio(); rota();
if (window.F34) {
  const tour = F34.tour('doutrina34-tour-v1', [
    { titulo: 'Bem-vindo à Doutrina Operacional', texto: 'Pesquise nas normas da PMMG e veja a resposta com o documento e a página de onde ela foi tirada. As respostas vêm só do acervo.' },
    { sel: '#q0', titulo: 'Pergunte do seu jeito', texto: 'Escreva ou fale (🎤) a dúvida da ocorrência. As sugestões abaixo mostram exemplos.' },
    { sel: '.atalhos', titulo: 'Ferramentas da tropa', texto: 'Instrução Pré-Turno, folders, checklists de ocorrência e o acervo com a vigência das normas.' },
    { sel: '#f34-barra', titulo: 'Navegação', texto: 'No celular, use a barra de baixo. Em “Mais” ficam Folder, Favoritos, Acervo e Administração.' },
    { sel: '[data-f34-acess]', titulo: 'Acessibilidade', texto: 'Letra maior, alto contraste para o sol forte e leitura das respostas em voz alta (🔊).' },
    { sel: '[data-f34-ferramentas]', titulo: 'Outras ferramentas', texto: 'Bizu do Encarregado, Sistema APF e Gerador de Releases a um toque.' }]);
  const nov = F34.novidades('doutrina34-novidades', '10/12/2026', [
    '<b>Identidade visual da PMMG</b> (MIV 2025): cores cáqui e preto e fontes Rawline e Teko, também nas folhas do Pré-Turno e nos folders.',
    '<b>Integração com o Bizu do Encarregado</b>: as Dúvidas do Bizu agora citam trechos do acervo (MAPPA Anotado e outras normas) com documento e página.',
    '<b>Acessibilidade</b> (botão Aa): letra maior, alto contraste e leitura das respostas em voz alta (🔊).',
    '<b>Tour</b> de apresentação para quem chega pela primeira vez.']);
  setTimeout(() => { if (location.hash.length > 2 && !location.hash.startsWith('#/?')) { nov(); return; } if (tour()) F34.LS.set('doutrina34-novidades', '10/12/2026'); else nov(); }, 700);
}
})();
