"""Gera data/pacote-bizu.json: trechos do acervo usados pelas Dúvidas do Bizu do Encarregado.
Uso: python3 scripts/gerar-pacote-bizu.py  (rodar na raiz do repositório, depois de atualizar data/normas-*.json e data/estudo-*.json)
Documentos: MAPPA Anotado, Peças de IPM, retificação de REDS, Lei de Abuso de Autoridade e materiais de TCO.
Para incluir outro documento, acrescente a chave (dXXX, ver data/catalogo.json) em QUER."""
import json, re
QUER = {'d076', 'd130', 'd042', 'd040', 'd060'}
c = json.load(open('data/catalogo.json', encoding='utf-8'))
idx = dict(enumerate(c['docs']))
out, info = [], {}
for f in c['partes']['normas'] + c['partes']['estudo']:
    for i, p, t in json.load(open('data/' + f, encoding='utf-8')):
        d = idx.get(i)
        if d and d['k'] in QUER:
            out.append([d['k'], p, re.sub(r'\s+', ' ', t).strip()])
            info[d['k']] = {'n': d['n'], 't': d['t'], 'pdf': bool(d.get('pdf')), 'o': bool(d.get('o')), 'a': d.get('a')}
json.dump({'gerado': c.get('gerado'), 'docs': info, 'partes': out}, open('data/pacote-bizu.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'trechos de', len(info), 'documentos')
