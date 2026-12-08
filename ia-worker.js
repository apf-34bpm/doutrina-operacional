/* Busca inteligente – modelo de IA (multilingual-e5-small, reduzido ao português) rodando no aparelho */
import * as ort from './vendor/ort.wasm.min.mjs';
import { Tokenizer } from './vendor/tokenizers.min.mjs';

const CACHE = 'doutrina-ia-1';
let base = '', manifesto = null, sessao = null, tok = null, vetores = null, dim = 384, escala = 1, total = 0;
let ultimaQ = null, ultimoV = null, INT = null;

const avisar = (etapa, pct) => postMessage({ tipo: 'progresso', etapa, pct });

async function arquivoEmPartes(nome, partes, pesoIni, pesoFim) {
  const cache = await caches.open(CACHE + '-' + manifesto.versao);
  const chave = base + 'ia/' + nome;
  const salvo = await cache.match(chave);
  if (salvo) { avisar('Carregando ' + nome, pesoFim); return await salvo.arrayBuffer(); }
  const pedacos = [];
  for (let i = 0; i < partes.length; i++) {
    const r = await fetch(base + 'ia/' + partes[i]);
    if (!r.ok) throw new Error('Falha ao baixar ' + partes[i]);
    pedacos.push(await r.arrayBuffer());
    avisar('Baixando ' + nome, pesoIni + (pesoFim - pesoIni) * (i + 1) / partes.length);
  }
  const blob = new Blob(pedacos);
  await cache.put(chave, new Response(blob));
  return await blob.arrayBuffer();
}

async function iniciar(b) {
  base = b;
  manifesto = await (await fetch(base + 'ia/ia.json', { cache: 'no-cache' })).json();
  for (const k of await caches.keys()) if (k.startsWith(CACHE) && k !== CACHE + '-' + manifesto.versao) await caches.delete(k);
  dim = manifesto.dim; escala = manifesto.escala;
  const wasm = await arquivoEmPartes('ort.wasm', manifesto.wasm, 0, 22);
  const modelo = await arquivoEmPartes('modelo.onnx', manifesto.modelo, 22, 85);
  avisar('Preparando o vocabulário', 88);
  const [tj, tc] = await Promise.all([fetch(base + 'ia/tokenizer.json').then(r => r.json()), fetch(base + 'ia/tokenizer_config.json').then(r => r.json())]);
  tok = new Tokenizer(tj, tc);
  avisar('Iniciando o modelo', 92);
  ort.env.wasm.wasmBinary = wasm;
  ort.env.wasm.wasmPaths = base + 'vendor/';
  ort.env.wasm.numThreads = 1;
  sessao = await ort.InferenceSession.create(new Uint8Array(modelo), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  avisar('Carregando o mapa das normas', 95);
  vetores = new Int8Array(await arquivoEmPartes('vetores.bin', manifesto.vetores, 95, 99));
  total = vetores.length / dim;
  INT = await (await fetch(base + 'ia/intencoes.json')).json();
  avisar('Pronta', 100);
  postMessage({ tipo: 'pronta', total, lim: manifesto.lim });
}

async function embutir(textos) {
  const enc = textos.map(t => { const e = tok.encode(t); let ids = e.ids; if (ids.length > 256) ids = ids.slice(0, 255).concat(ids[ids.length - 1]); return ids; });
  const L = Math.max(...enc.map(x => x.length)); const n = enc.length;
  const ids = new BigInt64Array(n * L), mask = new BigInt64Array(n * L), tipos = new BigInt64Array(n * L);
  enc.forEach((x, i) => x.forEach((v, j) => { ids[i * L + j] = BigInt(v); mask[i * L + j] = 1n; }));
  for (let i = 0; i < n; i++) for (let j = enc[i].length; j < L; j++) ids[i * L + j] = 1n; // <pad>
  const feeds = { input_ids: new ort.Tensor('int64', ids, [n, L]), attention_mask: new ort.Tensor('int64', mask, [n, L]) };
  if (sessao.inputNames.includes('token_type_ids')) feeds.token_type_ids = new ort.Tensor('int64', tipos, [n, L]);
  const out = await sessao.run(feeds);
  const h = out[sessao.outputNames[0]].data; const res = [];
  for (let i = 0; i < n; i++) {
    const v = new Float32Array(dim); const len = enc[i].length;
    for (let j = 0; j < len; j++) for (let d = 0; d < dim; d++) v[d] += h[(i * L + j) * dim + d];
    let nn = 0; for (let d = 0; d < dim; d++) { v[d] /= len; nn += v[d] * v[d]; } nn = Math.sqrt(nn);
    for (let d = 0; d < dim; d++) v[d] /= nn; res.push(v);
  }
  return res;
}

async function vetorPergunta(q) {
  if (q === ultimaQ) return ultimoV;
  ultimoV = (await embutir(['query: ' + q]))[0]; ultimaQ = q; return ultimoV;
}

async function buscar(q, k) {
  const v = await vetorPergunta(q);
  const sc = new Float32Array(total);
  for (let i = 0; i < total; i++) { let s = 0; const o = i * dim; for (let d = 0; d < dim; d++) s += v[d] * vetores[o + d]; sc[i] = s * escala; }
  const idx = Array.from({ length: total }, (_, i) => i).sort((a, b) => sc[b] - sc[a]).slice(0, k);
  return idx.map(i => [i, sc[i]]);
}

async function frases(q, lista) {
  const v = await vetorPergunta(q); const out = [];
  for (let i = 0; i < lista.length; i += 6) {
    const e = await embutir(lista.slice(i, i + 6).map(t => 'passage: ' + t));
    for (const x of e) { let s = 0; for (let d = 0; d < dim; d++) s += v[d] * x[d]; out.push(s); }
  }
  return out;
}

// Intenção: compara a pergunta (em linguagem do dia a dia) com exemplos de perguntas de cada tema
async function intencao(q) {
  const v = await vetorPergunta(q); const melhor = {};
  const n = INT.rotulos.length;
  for (let i = 0; i < n; i++) { let s = 0; const o = i * dim; for (let d = 0; d < dim; d++) s += v[d] * INT.vet[o + d]; s *= INT.escala; const r = INT.rotulos[i]; if (!(r in melhor) || s > melhor[r]) melhor[r] = s; }
  const ord = Object.entries(melhor).sort((a, b) => b[1] - a[1]);
  const [t1, s1] = ord[0], s2 = ord[1] ? ord[1][1] : 0, L = INT.lim;
  return { tema: (s1 >= L.certo || (s1 >= L.min && s1 - s2 >= L.margem)) ? t1 : null, s: s1, ord: ord.slice(0, 3) };
}
onmessage = async (e) => {
  const m = e.data;
  try {
    if (m.tipo === 'iniciar') await iniciar(m.base);
    else if (m.tipo === 'buscar') postMessage({ tipo: 'res', id: m.id, top: await buscar(m.q, m.k || 150) });
    else if (m.tipo === 'intencao') postMessage({ tipo: 'res', id: m.id, ...(await intencao(m.q)) });
    else if (m.tipo === 'frases') postMessage({ tipo: 'res', id: m.id, scores: await frases(m.q, m.frases) });
  } catch (err) { postMessage({ tipo: 'erro', id: m.id, msg: String(err && err.message || err) }); }
};
