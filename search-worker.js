/* Busca no acervo – roda em segundo plano para não travar a tela */
importScripts('vendor/minisearch.js');

const STOP = new Set(('a o e é de da do das dos em no na nos nas num numa um uma uns umas para pra por pelo pela pelos pelas com sem que se ao aos à às as os ou quando como qual quais quem onde pode posso podem devo deve devem ser foi são está estão sobre entre seu sua seus suas isso esse essa este esta ele ela eles elas eu nós me te lhe já não sim mais menos muito também caso há ter tem tendo fazer faço faz vou vai era').split(' '));
function norm(t) {
  t = t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  if (!t || STOP.has(t)) return null;
  if (t.length > 4) {
    if (t.endsWith('oes') || t.endsWith('aes')) t = t.slice(0, -3) + 'ao';
    else if (t.endsWith('ais')) t = t.slice(0, -3) + 'al';
    else if (t.endsWith('eis')) t = t.slice(0, -3) + 'el';
    else if (t.endsWith('ns')) t = t.slice(0, -2) + 'm';
    else if (t.endsWith('es') && /[rsz]es$/.test(t)) t = t.slice(0, -2);
    else if (t.endsWith('s')) t = t.slice(0, -1);
  }
  return t;
}
const tokenize = s => s.split(/[\s\-\/.,;:()"“”'’!?ºª°§]+/);

let docs = [], chunks = [], estado = { normas: false, estudo: false };
const ms = new MiniSearch({
  fields: ['t'], storeFields: [], idField: 'id',
  tokenize, processTerm: norm,
  searchOptions: { processTerm: norm, tokenize }
});
let boostDoc = [];          // multiplicador por documento
let excluidos = new Set();
const pendExtras = [];  // documentos marcados como revogados

function addChunks(list) {
  const base = chunks.length;
  const items = [];
  for (let i = 0; i < list.length; i++) {
    const c = list[i]; chunks.push(c);
    items.push({ id: base + i, t: c[2] });
  }
  ms.addAll(items);
}

function calcBoost() {
  boostDoc = docs.map(d => (d.o ? 1.8 : 0.7) * (d.a >= 2024 ? 1.15 : d.a && d.a < 2015 ? 0.85 : 1));
}

async function carregar(base) {
  const cat = await (await fetch(base + 'data/catalogo.json')).json();
  docs = cat.docs; calcBoost();
  postMessage({ tipo: 'catalogo', cat });
  for (const g of ['normas', 'estudo']) {
    for (const f of cat.partes[g]) {
      const r = await fetch(base + 'data/' + f);
      addChunks(await r.json());
      postMessage({ tipo: 'progresso', grupo: g, chunks: chunks.length });
    }
    estado[g] = true;
    postMessage({ tipo: 'pronto', grupo: g, chunks: chunks.length });
  }
  pendExtras.splice(0).forEach(f => f());
}

function extras(lista) { // documentos adicionados pela Administração
  for (const d of lista) {
    if (docs.some(x => x.k === d.k)) continue;
    const idx = docs.length;
    docs.push({ k: d.k, n: d.n, t: d.t, a: d.a, o: true, di: '', p: d.pages.length, pdf: !!d.pdf, pg: true, extra: true, local: !!d.local });
    const L = [];
    d.pages.forEach((txt, pi) => {
      txt = (txt || '').replace(/\s+/g, ' ').trim();
      for (let i = 0; i < txt.length; i += 900) L.push([idx, pi + 1, txt.slice(i, i + 950)]);
    });
    addChunks(L);
  }
  calcBoost();
}

function passa(id, tipo, soNormas) {
  const c = chunks[id]; if (!c) return false; const d = docs[c[0]];
  return !excluidos.has(d.k) && !(soNormas && !d.o) && !(tipo && d.t !== tipo);
}
function buscar({ q, expandir = [], tipoDoc: tipo = '', limite = 60, soNormas = false, sem = null, lim = null, pref = [] }) {
  const prefSet = new Set(pref);
  const opts = {
    combineWith: 'OR',
    prefix: t => t.length > 3,
    fuzzy: t => (t.length > 5 ? 0.18 : false),
    boostDocument: (id) => {
      const c = chunks[id]; if (!c) return 0;
      const d = docs[c[0]];
      if (excluidos.has(d.k)) return 0;
      if (soNormas && !d.o) return 0;
      if (tipo && d.t !== tipo) return 0;
      return boostDoc[c[0]] || 1;
    }
  };
  const termos = [...new Set(tokenize(q).map(norm).filter(Boolean))];
  if (!termos.length && !sem) return { termos, res: [] };
  const mapa = new Map();
  for (const r of ms.search(q, opts)) mapa.set(r.id, { id: r.id, score: r.score, match: Object.keys(r.match) });
  if (expandir.length) {
    for (const r of ms.search(expandir.join(' '), opts)) {
      const m = mapa.get(r.id);
      if (m) { m.score += r.score * 0.35; m.mex = Object.keys(r.match); } else mapa.set(r.id, { id: r.id, score: r.score * 0.35, match: Object.keys(r.match), mex: Object.keys(r.match) });
    }
  }
  // cobertura: quantos termos da pergunta aparecem no trecho
  const minCob = termos.length >= 3 ? 0.5 : 0.99;
  const expT = [...new Set(tokenize(expandir.join(' ')).map(norm).filter(t => t && t.length > 2))].slice(0, 8);
  let res = [...mapa.values()].map(r => {
    const c = chunks[r.id];
    const cob = termos.length ? termos.filter(t => r.match.some(m => m.startsWith(t.slice(0, Math.max(4, t.length - 2))))).length / termos.length : 0;
    // gíria/sinônimo: a pergunta usa termo que não está nas normas, mas o trecho cobre bem a expansão (ex.: baculejo → busca pessoal)
    const cobEx = expT.length && r.mex ? expT.filter(t => r.mex.some(m => m.startsWith(t.slice(0, Math.max(4, t.length - 2))))).length / expT.length : 0;
    return { id: r.id, d: c[0], p: c[1], t: c[2], score: r.score * (0.5 + Math.max(cob, cobEx * 0.8)), cob: Math.max(cob, cobEx >= 0.6 ? minCob : 0), match: r.match, rel: cob >= minCob || cobEx >= 0.6 };
  }).filter(r => r.score > 0);
  if (sem && lim) {
    // Busca inteligente: combina a correspondência por palavras com a semelhança de sentido calculada pela IA
    const S = new Map(sem.filter(([id]) => passa(id, tipo, soNormas)));
    const porId = new Map(res.map(r => [r.id, r]));
    for (const [id] of S) if (!porId.has(id)) { const c = chunks[id]; const r = { id, d: c[0], p: c[1], t: c[2], score: 0, cob: 0, match: [], rel: false }; res.push(r); porId.set(id, r); }
    const maxL = Math.max(1e-9, ...res.map(r => r.score));
    const topS = sem.length ? sem[0][1] : 0;
    for (const r of res) {
      const s = S.get(r.id) ?? (S.size ? Math.min(...S.values()) - 0.01 : 0);
      const sn = Math.max(0, Math.min(1, (s - lim.piso) / (lim.teto - lim.piso)));
      r.sem = s;
      r.score = 0.4 * (r.score / maxL) + 0.6 * sn * Math.sqrt(boostDoc[r.d] || 1);
      // relevante se a pergunta é coberta pelas palavras OU se o sentido é muito próximo e o trecho tem parte dos termos da pergunta
      r.rel = (r.rel && s >= (lim.minLex || 0)) || (s >= lim.forte && s >= topS - lim.janela && r.cob >= lim.cobMin);
    }
  }
  if (prefSet.size) for (const r of res) if (prefSet.has(docs[r.d].k)) r.score *= 2.5;
  res = res.sort((a, b) => b.score - a.score).slice(0, limite);
  return { termos, res };
}

onmessage = (e) => {
  const m = e.data;
  if (m.tipo === 'iniciar') carregar(m.base).catch(err => postMessage({ tipo: 'erro', msg: String(err) }));
  else if (m.tipo === 'extras') { const f = () => { extras(m.lista); postMessage({ tipo: 'extras-ok', docs }); }; if (estado.estudo) f(); else pendExtras.push(f); }
  else if (m.tipo === 'excluir') { excluidos = new Set(m.lista); }
  else if (m.tipo === 'doc') postMessage({ tipo: 'resultado', id: m.id, partes: chunks.filter(c => c[0] === m.d).map(c => ({ p: c[1], t: c[2] })) });
  else if (m.tipo === 'buscar') postMessage({ tipo: 'resultado', id: m.id, ...buscar(m), estado });
};
