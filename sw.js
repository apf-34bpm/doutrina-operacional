/* Funcionamento offline – DOUTRINA OPERACIONAL - 34º BPM */
const VERSAO='doutrina-94a9d97204-r12';
const ARQUIVOS=["./", "ferramentas.css", "ferramentas.js", "app.js", "cenas.js", "conteudo.js", "data/catalogo.json", "data/estudo-1.json", "data/estudo-2.json", "data/normas-1.json", "data/normas-2.json", "fonts/rawline-latin-400-normal.woff2", "fonts/rawline-latin-600-normal.woff2", "fonts/rawline-latin-700-normal.woff2", "fonts/rawline-latin-800-normal.woff2", "fonts/rawline-latin-900-normal.woff2", "fonts/teko-latin-600-normal.woff2", "fonts/teko-latin-700-normal.woff2", "ia-worker.js", "ia/ia.json", "ia/intencoes.json", "ia/tokenizer.json", "ia/tokenizer_config.json", "icones.js", "img/escudo.png", "img/icon-192.png", "img/icon-512.png", "img/marca.png", "img/pmmg.png", "index.html", "manifest.webmanifest", "search-worker.js", "style.css", "vendor/html2canvas.min.js", "vendor/jspdf.umd.min.js", "vendor/minisearch.js", "vendor/ort-wasm-simd-threaded.mjs", "vendor/ort.wasm.min.mjs", "vendor/pdf.min.mjs", "vendor/pdf.worker.min.mjs", "vendor/tokenizers.min.mjs"];
// baixa cada arquivo com ?v=VERSAO para nunca pegar cópia antiga do servidor ou do navegador
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>Promise.all(ARQUIVOS.map(u=>fetch(u+(u.includes('?')?'&':'?')+'v='+VERSAO,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r);})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('doutrina-')&&k!==VERSAO&&k!=='doutrina-pdf'&&!k.startsWith('doutrina-ia')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  if(u.pathname.endsWith('/data/atualizacao.json')){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSAO).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));return;}
  if(u.pathname.includes('/pdf/')){
    e.respondWith(caches.open('doutrina-pdf').then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n;}))));return;}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
