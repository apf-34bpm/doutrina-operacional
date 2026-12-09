/* Ilustrações dos folders – desenho próprio, estilo ilustrado com volume e cenário (viewBox 360×240) */
(() => {
  let uid = 0;
  const P = {
    pele: ['#E8BE97', '#C9906A', '#8D5A3B'], cabelo: ['#2A1E17', '#5B3A23', '#111111', '#7A4B2A'],
    caqui: '#A08F63', caquiEsc: '#7E6F48', preto: '#1F1E20', preto2: '#2E2C2F', verm: '#B8202A', azul: '#2F6FB5', branco: '#FBFBF8'
  };
  const sombra = (x, y, rx = 26) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="5" fill="#000" opacity=".18"/>`;
  // ===== personagens em estilo desenho animado (cabeça grande, contorno marcado) =====
  const L = '#2B2220', LW = 2.2;
  const olhos = (olhar = 0, feliz = true) => `
    <ellipse cx="-10" cy="-126" rx="6.5" ry="7.5" fill="#fff" stroke="${L}" stroke-width="1.6"/><ellipse cx="10" cy="-126" rx="6.5" ry="7.5" fill="#fff" stroke="${L}" stroke-width="1.6"/>
    <circle cx="${-10 + olhar * 2}" cy="-125" r="3.6" fill="#3B2A1E"/><circle cx="${10 + olhar * 2}" cy="-125" r="3.6" fill="#3B2A1E"/>
    <circle cx="${-11 + olhar * 2}" cy="-127" r="1.3" fill="#fff"/><circle cx="${9 + olhar * 2}" cy="-127" r="1.3" fill="#fff"/>
    <path d="M-16 -137 q6 -4 12 -1 M4 -138 q6 -3 12 1" stroke="${L}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-116" rx="3.2" ry="2.4" fill="#000" opacity=".18"/>
    ${feliz ? `<path d="M-9 -108 q9 9 18 0 q-9 4 -18 0 z" fill="#7A2E2A" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>` : `<path d="M-7 -105 q7 -6 14 0" stroke="${L}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
    <circle cx="-17" cy="-112" r="4" fill="#F08A7A" opacity=".45"/><circle cx="17" cy="-112" r="4" fill="#F08A7A" opacity=".45"/>`;
  const cabeca = (pele, cabelo, cab, olhar, feliz) => `
    <rect x="-6" y="-100" width="12" height="10" fill="${pele}" stroke="${L}" stroke-width="${LW}"/>
    ${cab === 'longo' ? `<path d="M-27 -128 q-2 30 4 38 h14 v-30 z M27 -128 q2 30 -4 38 h-14 v-30 z" fill="${cabelo}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>` : ''}
    <circle cx="-25" cy="-120" r="6" fill="${pele}" stroke="${L}" stroke-width="${LW}"/><circle cx="25" cy="-120" r="6" fill="${pele}" stroke="${L}" stroke-width="${LW}"/>
    <ellipse cx="0" cy="-122" rx="25" ry="27" fill="${pele}" stroke="${L}" stroke-width="${LW}"/>
    ${olhos(olhar, feliz)}
    ${cab === 'careca' ? '' : `<path d="M-25 -126 q-3 -26 25 -26 q28 0 25 26 q-6 -14 -20 -15 q-3 6 -12 6 q-10 0 -18 9 z" fill="${cabelo}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>`}`;
  const bracos = (cor, pele, o) => {
    const b = (lado, alto) => { const sx = lado * 21, hx = alto ? lado * 38 : lado * 31, hy = alto ? -124 : -58, mx = alto ? lado * 30 : lado * 28, my = alto ? -102 : -74;
      return `<path d="M${sx} -88 Q${mx} ${my} ${hx} ${hy + (alto ? 8 : -6)}" stroke="${L}" stroke-width="${12 + LW * 2}" fill="none" stroke-linecap="round"/><path d="M${sx} -88 Q${mx} ${my} ${hx} ${hy + (alto ? 8 : -6)}" stroke="${cor}" stroke-width="12" fill="none" stroke-linecap="round"/>
        <circle cx="${hx}" cy="${hy}" r="7.5" fill="${pele}" stroke="${L}" stroke-width="${LW}"/>`; };
    return b(-1, o.agitado) + b(1, o.agitado || o.pare);
  };
  // policial militar, pés em (0,0)
  const policial = (x, y, s = 1, o = {}) => {
    const pele = o.pele || P.pele[0];
    return `<g transform="translate(${x} ${y}) scale(${s})">${sombra(0, 2, 28)}
    <path d="M-18 -14 h15 v14 h-19 q-3 0 -3 -4 z M3 -14 h15 l4 10 q0 4 -3 4 h-16 z" fill="#1A1718" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <path d="M-17 -52 h15 l-1 40 h-14 z M2 -52 h15 l0 40 h-14 z" fill="${P.caqui}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <rect x="-13" y="-40" width="8" height="10" rx="2" fill="${P.caquiEsc}"/><rect x="5" y="-40" width="8" height="10" rx="2" fill="${P.caquiEsc}"/>
    <path d="M-21 -90 q21 -8 42 0 l-2 40 h-38 z" fill="${P.caqui}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    ${bracos(P.caqui, pele, o)}
    <path d="M-17 -88 q17 -6 34 0 l-1 34 h-32 z" fill="${P.preto}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <rect x="2" y="-80" width="12" height="7" rx="1.5" fill="#FBFBF8"/><text x="8" y="-75" font-family="Arial" font-weight="800" font-size="4.6" fill="${P.preto}" text-anchor="middle">PM</text>
    <path d="M-12 -80 l3 -2 l3 2 v4 l-3 2 l-3 -2 z" fill="${P.caqui}"/>
    <rect x="-20" y="-56" width="40" height="7" rx="2" fill="#141213" stroke="${L}" stroke-width="1.4"/><rect x="-3" y="-55.5" width="6" height="6" rx="1" fill="${P.caqui}"/>
    <rect x="15" y="-56" width="9" height="16" rx="2.5" fill="#141213" stroke="${L}" stroke-width="1.4"/>
    ${cabeca(pele, P.cabelo[o.cabelo || 0], o.fem ? 'longo' : 'curto', o.olhar || 0, true)}
    <g transform="translate(0 -8)">    <path d="M-25 -136 q2 -26 25 -26 q23 0 25 26 z" fill="${P.preto}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <rect x="-26" y="-140" width="52" height="7" rx="3" fill="${P.caqui}" stroke="${L}" stroke-width="1.6"/>
    <path d="M-24 -134 q24 8 44 -1 q4 0 6 4 q-28 10 -52 1 z" fill="#0E0D0E" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M-5 -152 l5 -4 l5 4 v6 l-5 3 l-5 -3 z" fill="${P.caqui}" stroke="${L}" stroke-width="1.2"/></g></g>`;
  };
  // cidadão, pés em (0,0)
  const pessoa = (x, y, s = 1, o = {}) => {
    const pele = o.pele || P.pele[1], roupa = o.roupa || P.azul, calca = o.calca || '#3C4A63';
    return `<g transform="translate(${x} ${y}) scale(${s})">${sombra(0, 2, 26)}
    <path d="M-18 -10 h15 v10 h-19 q-3 0 -3 -4 z M3 -10 h15 l4 6 q0 4 -3 4 h-16 z" fill="${o.tenis || '#F4F4F4'}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <path d="M-17 -52 h15 l-1 42 h-14 z M2 -52 h15 l0 42 h-14 z" fill="${calca}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    ${o.mochila ? `<rect x="12" y="-90" width="18" height="34" rx="6" fill="#6B4426" stroke="${L}" stroke-width="${LW}"/>` : ''}
    <path d="M-20 -90 q20 -8 40 0 l-2 40 h-36 z" fill="${roupa}" stroke="${L}" stroke-width="${LW}" stroke-linejoin="round"/>
    <path d="M-7 -92 q7 6 14 0" stroke="${L}" stroke-width="1.6" fill="none"/>
    ${o.mochila ? `<path d="M10 -88 l-6 32" stroke="#4A2E1A" stroke-width="4"/>` : ''}
    ${bracos(roupa, pele, o)}
    ${o.maleta ? `<rect x="22" y="-54" width="22" height="17" rx="3" fill="#4A2E1A" stroke="${L}" stroke-width="${LW}"/>` : ''}
    ${o.mala ? `<path d="M31 -52 v-6" stroke="${L}" stroke-width="3"/><rect x="20" y="-46" width="26" height="40" rx="5" fill="#8A5A30" stroke="${L}" stroke-width="${LW}"/><circle cx="25" cy="-4" r="3" fill="#222"/><circle cx="41" cy="-4" r="3" fill="#222"/>` : ''}
    ${o.celular ? `<rect x="25" y="-76" width="11" height="18" rx="2.5" fill="#1A1A1A" stroke="${L}" stroke-width="1.4"/><rect x="27" y="-73.5" width="7" height="12" fill="#7FB6E8"/>` : ''}
    ${cabeca(pele, o.cabeloCor || P.cabelo[0], o.cabelo || 'curto', o.olhar ?? 0, !o.agitado)}
    ${o.agitado ? `<path d="M-14 -108 q7 -5 14 0 q7 5 14 0" stroke="${L}" stroke-width="2" fill="none"/>` : ''}</g>`;
  };
  const crianca = (x, y, s = 1, o = {}) => pessoa(x, y, s * 0.72, { roupa: '#E58A2E', calca: '#2F5D8C', cabeloCor: P.cabelo[1], ...o });
  // carro lateral (frente para a direita), base das rodas em y
  const carro = (x, y, s = 1, cor = '#5C6B80', o = {}) => { const id = 'c' + (++uid); return `<g transform="translate(${x} ${y}) scale(${s})">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
    <ellipse cx="78" cy="2" rx="80" ry="6" fill="#000" opacity=".2"/>
    <path d="M4 -14 q-2 -18 14 -22 l26 -4 l26 -22 q8 -6 20 -6 h36 q12 0 20 8 l18 20 q20 2 26 12 q4 6 2 16 z" fill="${cor}"/>
    <path d="M4 -14 q-2 -18 14 -22 l26 -4 l26 -22 q8 -6 20 -6 h36 q12 0 20 8 l18 20 q20 2 26 12 q4 6 2 16 z" fill="url(#${id})"/>
    <path d="M52 -40 l22 -18 q6 -4 14 -4 h12 v22 z" fill="#BFD8EE"/><path d="M106 -62 h22 q8 0 14 6 l14 16 h-50 z" fill="#BFD8EE"/><path d="M60 -46 l10 -8 h8 l-14 12 z M114 -58 h8 l-10 12 h-6 z" fill="#fff" opacity=".6"/>
    <path d="M101 -62 v48" stroke="#000" stroke-opacity=".25" stroke-width="2"/><path d="M48 -38 v24" stroke="#000" stroke-opacity=".2" stroke-width="2"/>
    <rect x="114" y="-32" width="10" height="3" rx="1.5" fill="#000" opacity=".35"/><rect x="62" y="-32" width="10" height="3" rx="1.5" fill="#000" opacity=".35"/>
    <path d="M176 -30 q6 2 6 8 h-8 z" fill="#FFE9A8"/><path d="M4 -30 h6 v8 h-8 z" fill="#C0392B"/>
    ${o.livery || ''}
    ${[38, 136].map(cx => `<circle cx="${cx}" cy="-8" r="14" fill="#1b1b1b"/><circle cx="${cx}" cy="-8" r="7.5" fill="#B9BEC5"/><circle cx="${cx}" cy="-8" r="2.5" fill="#666"/>`).join('')}</g>`; };
  const viatura = (x, y, s = 1) => carro(x, y, s, '#F2F1EC', { livery: `
    <path d="M6 -26 h172 v8 h-172 z" fill="${P.preto}"/><path d="M6 -18 h172 v4 h-172 z" fill="${P.caqui}"/>
    <text x="100" y="-28" font-family="Arial" font-weight="800" font-size="8.5" fill="${P.preto}" text-anchor="middle">POLÍCIA MILITAR</text>
    <rect x="86" y="-72" width="44" height="8" rx="3" fill="#222"/><rect x="88" y="-71" width="19" height="6" rx="2" fill="#E0322D"/><rect x="109" y="-71" width="19" height="6" rx="2" fill="#2B6FD6"/>
    <path d="M97 -72 l-10 -10 M119 -72 l10 -10" stroke="#E0322D" stroke-opacity=".0"/>` });
  const ambulancia = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="80" cy="2" rx="84" ry="6" fill="#000" opacity=".2"/>
    <path d="M2 -12 v-62 q0 -6 6 -6 h104 q8 0 12 6 l22 28 q16 4 16 16 v18 z" fill="#FBFBF8" stroke="#D6D1C6" stroke-width="1.5"/>
    <path d="M118 -72 l20 26 h-26 v-26 z" fill="#BFD8EE"/><rect x="2" y="-36" width="158" height="9" fill="#E0322D"/><rect x="2" y="-27" width="158" height="3" fill="#F2C230"/>
    <path d="M44 -66 h12 v12 h12 v12 h-12 v12 h-12 v-12 h-12 v-12 h12 z" transform="translate(0 6) scale(1 .9)" fill="#E0322D"/>
    <text x="80" y="-14" font-family="Arial" font-weight="800" font-size="10" fill="#E0322D" text-anchor="middle">SAMU 192</text>
    <rect x="46" y="-86" width="30" height="7" rx="3" fill="#E0322D"/><rect x="96" y="-60" width="10" height="3" rx="1.5" fill="#000" opacity=".3"/>
    ${[32, 128].map(cx => `<circle cx="${cx}" cy="-8" r="13" fill="#1b1b1b"/><circle cx="${cx}" cy="-8" r="6.5" fill="#B9BEC5"/>`).join('')}</g>`;
  const casa = (x, y, s = 1, cor = '#F1DDB0') => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="-96" width="120" height="96" fill="${cor}"/><rect x="0" y="-96" width="120" height="96" fill="url(#sombraCasa)" opacity=".5"/>
    <path d="M-10 -94 L60 -140 L130 -94 z" fill="#9C3B2E"/><path d="M-10 -94 L60 -140 L60 -132 L2 -94 z" fill="#000" opacity=".12"/>
    <rect x="48" y="-52" width="26" height="52" fill="#6B4426"/><circle cx="68" cy="-26" r="2" fill="#E6C07A"/>
    <rect x="12" y="-74" width="26" height="24" fill="#BFD8EE" stroke="#FBFBF8" stroke-width="3"/><rect x="84" y="-74" width="26" height="24" fill="#BFD8EE" stroke="#FBFBF8" stroke-width="3"/>
    <path d="M25 -74 v24 M12 -62 h26 M97 -74 v24 M84 -62 h26" stroke="#FBFBF8" stroke-width="2"/><rect x="-4" y="-2" width="128" height="4" fill="#B9A989"/></g>`;
  const arvore = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-40" width="8" height="40" fill="#7A5230"/><circle cx="0" cy="-58" r="24" fill="#5E9B5A"/><circle cx="-14" cy="-48" r="15" fill="#6FAE69"/><circle cx="14" cy="-50" r="16" fill="#4F8A4C"/></g>`;
  const cone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="1" rx="16" ry="3.5" fill="#000" opacity=".2"/><rect x="-15" y="-5" width="30" height="5" rx="1.5" fill="#222"/><path d="M-11 -5 L-3 -44 h6 L11 -5 z" fill="#F07A2A"/><path d="M-8 -18 h16 l-1.5 -7 h-13 z M-5 -31 h10 l-1 -6 h-8 z" fill="#FBFBF8"/><path d="M1 -44 L9 -5 h2 L3 -44 z" fill="#000" opacity=".12"/></g>`;
  const balao = (x, y, w0, txt, cor = '#1B1D5C', ponta = 'esq') => { const w = Math.max(w0, txt.length * 6.6 + 22); return `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="26" rx="9" fill="#FBFBF8" stroke="${cor}" stroke-width="2"/><path d="${ponta === 'esq' ? 'M14 25 l-3 9 l11 -9' : `M${w - 14} 25 l3 9 l-11 -9`}" fill="#FBFBF8" stroke="${cor}" stroke-width="2" stroke-linejoin="round"/><rect x="${ponta === 'esq' ? 10 : w - 24}" y="22" width="14" height="5" fill="#FBFBF8"/><text x="${w / 2}" y="17.5" font-family="Arial" font-weight="700" font-size="11" fill="${cor}" text-anchor="middle">${txt}</text></g>`; };
  const etiqueta = (x, y, txt, cor = '#B8202A') => { const w = txt.length * 7.2 + 16; return `<g transform="translate(${x} ${y})"><rect width="${w}" height="22" rx="5" fill="${cor}"/><text x="${w / 2}" y="15" font-family="Arial" font-weight="800" font-size="11" fill="#FBFBF8" text-anchor="middle">${txt}</text></g>`; };
  // cenários
  const ceu = (a = '#9CC7EC', b = '#E7F1FA') => { const id = 'ceu' + (++uid); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="sombraCasa" x1="0" y1="0" x2="1" y2="0"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs><rect width="360" height="240" fill="url(#${id})"/>`; };
  const predios = (cor = '#C7D3E0') => `<path d="M0 150 v-50 h28 v-22 h30 v40 h22 v-58 h34 v48 h26 v-30 h30 v52 h24 v-66 h36 v58 h26 v-36 h30 v44 h22 v-30 h32 v70 z" fill="${cor}"/><g fill="#fff" opacity=".45">${Array.from({ length: 18 }, (_, i) => `<rect x="${86 + (i % 3) * 9}" y="${70 + Math.floor(i / 3) * 12}" width="5" height="7"/>`).slice(0, 12).join('')}${Array.from({ length: 12 }, (_, i) => `<rect x="${222 + (i % 3) * 10}" y="${60 + Math.floor(i / 3) * 12}" width="5" height="7"/>`).join('')}</g>`;
  const rua = () => `<rect y="186" width="360" height="54" fill="#5D6168"/><rect y="182" width="360" height="6" fill="#B7B1A6"/><path d="M0 214 h360" stroke="#F2F0E8" stroke-width="3" stroke-dasharray="22 16"/>`;
  const calcada = (y = 196, cor = '#D9D2C3') => `<rect y="${y}" width="360" height="${240 - y}" fill="${cor}"/><path d="M0 ${y} h360" stroke="#BDB4A2" stroke-width="2"/><g stroke="#C9C1AF" stroke-width="1">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 32} ${y} l-12 ${240 - y}"/>`).join('')}</g>`;
  const interior = (parede = '#EDE4D3') => `<rect width="360" height="240" fill="${parede}"/><rect y="176" width="360" height="64" fill="#B9946A"/><g stroke="#A47F57" stroke-width="2">${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 40} 176 v64"/>`).join('')}</g><rect y="172" width="360" height="5" fill="#9C7A55"/>`;
  const svg = (inner, alt) => { const id = 'cl' + (++uid); return `<svg viewBox="0 0 360 240" role="img" aria-label="${alt}"><defs><clipPath id="${id}"><rect width="360" height="240" rx="16"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g></svg>`; };

  window.CENAS = {
    surto: svg(ceu() + predios() + calcada(182) + ambulancia(186, 206, 0.98) +
      pessoa(62, 212, 0.95, { agitado: true, roupa: '#7C8E5A', calca: '#4B4B55', cabelo: 'curto', cabeloCor: P.cabelo[3] }) +
      `<path d="M30 70 l-8 -6 M94 70 l8 -6 M62 58 v-9" stroke="#B8202A" stroke-width="3.5" stroke-linecap="round"/>` +
      policial(150, 214, 0.95, { pare: true }) +
      `<path d="M86 228 h46" stroke="#1B1D5C" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M86 228 l7 -4 v8 z M132 228 l-7 -4 v8 z" fill="#1B1D5C"/>` + etiqueta(84, 16, 'distância', '#1B1D5C'),
      'Policial mantém distância segura de pessoa em crise enquanto a ambulância do SAMU chega'),
    vd1: svg(ceu('#A9CBE8', '#F3F0EA') + arvore(330, 186, 1.1) + casa(10, 186, 1.05) + calcada(186) +
      pessoa(186, 214, 0.95, { roupa: '#B5577A', calca: '#3A3F56', cabelo: 'longo', cabeloCor: P.cabelo[1], pele: P.pele[0], olhar: 1 }) +
      policial(252, 216, 0.98, { olhar: -1 }) + `<path d="M200 46 q-9 -10 -16 -3 q-6 7 16 20 q22 -13 16 -20 q-7 -7 -16 3 z" fill="#B8202A"/>` + etiqueta(270, 30, 'LIGUE 190'),
      'Policial acolhe mulher vítima de violência doméstica em frente à casa'),
    vd2: svg(ceu('#B4D2EC', '#F4F1EA') + casa(150, 190, 1.1) + arvore(40, 190, 0.9) + calcada(190) +
      policial(104, 218, 0.95) + pessoa(222, 218, 0.9, { roupa: '#B5577A', cabelo: 'longo', cabeloCor: P.cabelo[0], pele: P.pele[1] }) +
      `<g transform="translate(310 46)"><circle r="24" fill="#FBFBF8" stroke="#1B1D5C" stroke-width="4"/><path d="M0 -12 v12 l9 6" stroke="#1B1D5C" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>` + etiqueta(288, 76, '72 h', '#1B1D5C'),
      'Policial retorna à casa da vítima para a visita tranquilizadora em até 72 horas'),
    crianca: svg(interior('#EAF0E6') + `<rect x="236" y="56" width="90" height="66" rx="4" fill="#CFE3F5" stroke="#FBFBF8" stroke-width="5"/><path d="M281 56 v66 M236 89 h90" stroke="#FBFBF8" stroke-width="3"/>` +
      policial(150, 216, 0.9, { fem: true, pele: P.pele[1] }) +
      crianca(206, 216, 1, { pele: P.pele[0], olhar: -1 }) + `<path d="M178 70 q-8 -9 -14 -3 q-5 6 14 18 q19 -12 14 -18 q-6 -6 -14 3 z" fill="#B8202A"/>` + balao(20, 14, 96, 'Pode falar, tô aqui'),
      'Policial feminina acolhe uma criança em local reservado'),
    fundada: svg(ceu() + predios('#CBD5E1') + calcada(186) + policial(112, 214, 0.98, { olhar: 1 }) +
      pessoa(206, 214, 0.95, { roupa: '#4F6D7A', calca: '#2F3542', mochila: true, cabeloCor: P.cabelo[2], pele: P.pele[2], olhar: -1 }) +
      `<g transform="translate(300 74)"><circle r="20" fill="#FBFBF8" fill-opacity=".6" stroke="#1B1D5C" stroke-width="6"/><path d="M14 14 l18 18" stroke="#1B1D5C" stroke-width="8" stroke-linecap="round"/></g>` + balao(14, 12, 126, 'Qual o motivo concreto?'),
      'Policial avalia o motivo concreto antes de revistar um suspeito com mochila'),
    celular: svg(ceu('#A9C8E6', '#EEF2F7') + predios('#CED7E2') + calcada(186) + pessoa(70, 214, 0.95, { roupa: '#4E7D5B', celular: true, cabeloCor: P.cabelo[1] }) + policial(128, 216, 0.95) +
      `<g transform="translate(206 42)"><rect width="74" height="136" rx="12" fill="#111"/><rect x="6" y="12" width="62" height="110" rx="4" fill="#DCEAF7"/><rect x="25" y="52" width="24" height="20" rx="3" fill="#1B1D5C"/><path d="M29 52 v-6 a8 8 0 0 1 16 0 v6" stroke="#1B1D5C" stroke-width="4" fill="none"/><text x="37" y="96" font-family="Arial" font-weight="700" font-size="8" fill="#1B1D5C" text-anchor="middle">BLOQUEADO</text></g>` +
      `<g transform="translate(316 96)"><path d="M0 34 q-22 -28 0 -50 q22 22 0 50 z" fill="#B8202A"/><circle cx="0" cy="-1" r="7" fill="#FBFBF8"/></g>`,
      'Celular roubado bloqueado e localizado com ajuda da Polícia Militar'),
    linha: svg(ceu('#8FC0EA', '#E9F3FB') + arvore(330, 196, 1) + calcada(196, '#CFE0B8') + crianca(84, 222, 1.05, { olhar: 1 }) +
      `<path d="M108 150 Q200 70 262 60" stroke="#333" stroke-width="1.6" fill="none"/><g transform="translate(262 60) rotate(10)"><path d="M0 -28 l24 26 l-24 34 l-24 -34 z" fill="#B8202A"/><path d="M-24 -2 h48 M0 -28 v60" stroke="#FBFBF8" stroke-width="2"/><path d="M0 32 q-6 14 4 24 q-8 8 0 18" stroke="#B8202A" stroke-width="2" fill="none"/></g>` +
      `<g transform="translate(184 100)"><circle r="18" fill="#FBFBF8" fill-opacity=".85" stroke="#B8202A" stroke-width="5"/><path d="M-12 -12 l24 24" stroke="#B8202A" stroke-width="5"/></g>` + policial(150, 226, 0.88, { olhar: -1 }) + etiqueta(222, 168, 'CEROL É PROIBIDO'),
      'Policial orienta criança soltando pipa: linha com cerol é proibida'),
    migrantes: svg(ceu() + predios() + calcada(186) + `<g transform="translate(64 74)"><circle r="40" fill="#CFE3F5" stroke="#1B1D5C" stroke-width="4"/><path d="M-40 0 h80 M0 -40 q-26 40 0 80 M0 -40 q26 40 0 80 M-34 -20 h68 M-34 20 h68" stroke="#1B1D5C" stroke-width="2.5" fill="none"/></g>` +
      pessoa(186, 214, 0.95, { roupa: '#C07A2E', mala: true, pele: P.pele[2], cabeloCor: P.cabelo[2], olhar: 1 }) + policial(276, 216, 0.95, { olhar: -1 }) + balao(200, 14, 98, 'Bem-vindo', '#1B1D5C', 'dir'),
      'Policial atende com respeito uma pessoa migrante com mala'),
    ciber: svg(interior('#E7E3EE') + `<rect x="40" y="120" width="290" height="10" fill="#7A5A3A"/><rect x="60" y="130" width="10" height="46" fill="#6B4E32"/><rect x="300" y="130" width="10" height="46" fill="#6B4E32"/>` +
      `<g transform="translate(166 30)"><rect width="150" height="92" rx="6" fill="#222"/><rect x="7" y="7" width="136" height="72" rx="3" fill="#FFF3E2"/><path d="M75 18 l26 46 h-52 z" fill="#B8202A"/><rect x="73" y="34" width="4" height="16" fill="#FBFBF8"/><rect x="73" y="53" width="4" height="4" fill="#FBFBF8"/><rect x="60" y="92" width="30" height="8" fill="#333"/></g>` +
      pessoa(92, 214, 0.95, { roupa: '#6B5CA5', celular: true, cabelo: 'longo', cabeloCor: P.cabelo[3], pele: P.pele[0] }) + etiqueta(286, 128, 'PIX', '#2F9E92') + etiqueta(170, 140, 'GOLPE!'),
      'Alerta de golpe pela internet e pelo Pix'),
    advogado: svg(ceu() + predios() + calcada(186) + viatura(10, 214, 0.72) + policial(176, 216, 0.95, { olhar: 1 }) +
      pessoa(250, 216, 0.95, { roupa: '#2E2E3A', calca: '#23232D', maleta: true, tenis: '#2A1C12', cabeloCor: P.cabelo[2], olhar: -1 }) + balao(222, 14, 112, 'Carteira da OAB', '#1B1D5C', 'dir'),
      'Advogado se identifica com a carteira da OAB ao policial'),
    blitz: svg(ceu('#94BFE6', '#EDF3F9') + predios('#C9D4E0') + rua() + viatura(6, 220, 0.86) + cone(176, 226) + cone(212, 230) + cone(248, 234) +
      carro(250, 214, 0.62, '#3E5C7E') + policial(214, 196, 0.9, { pare: true, olhar: 1 }),
      'Blitz com viatura, cones e policial dando ordem de parada a um carro'),
    cannabis: svg(interior('#E9E6DC') + `<g transform="translate(120 34)"><rect width="124" height="150" rx="8" fill="#FBFBF8" stroke="#1B1D5C" stroke-width="4"/><rect x="38" y="-8" width="48" height="16" rx="5" fill="#1B1D5C"/><path d="M18 44 h88 M18 66 h88 M18 88 h60" stroke="#C9C2B0" stroke-width="6" stroke-linecap="round"/></g>` +
      etiqueta(134, 140, 'I 04.500') + policial(310, 216, 0.95, { olhar: -1 }),
      'Registro da natureza correta no REDS'),
    seguranca: svg(ceu() + predios() + rua() + viatura(150, 220, 0.92) + policial(96, 214, 1, { olhar: 1 }) +
      `<g transform="translate(46 60)"><circle r="24" fill="#2E8B57"/><path d="M-11 0 l8 8 l15 -16" stroke="#FBFBF8" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` + balao(150, 30, 98, 'Equipado e seguro'),
      'Policial equipado com colete ao lado da viatura'),
    generica: svg(ceu() + predios() + calcada(186) + viatura(184, 214, 0.86) + policial(140, 216, 0.95) + pessoa(70, 216, 0.95, { roupa: '#4E7D5B', cabeloCor: P.cabelo[1], olhar: 1 }),
      'Policial militar atende um cidadão')
  };
  const MAPA = [[/surto|saude mental|psiq/, 'surto'], [/visita|72 ?h|segunda resposta/, 'vd2'], [/mulher|domestic|maria da penha/, 'vd1'], [/crianc|adolescen|menor/, 'crianca'],
    [/celular|telefone|cbloc|qapp/, 'celular'], [/pipa|cerol|linha cortante|linha chilena/, 'linha'], [/migrant|refugiad|estrangeir/, 'migrantes'], [/golpe|ciber|internet|pix|virtual/, 'ciber'],
    [/advogad|oab/, 'advogado'], [/blitz|veicul|carro|transito|fuga|perseguic/, 'blitz'], [/cannabis|maconha|droga/, 'cannabis'], [/seguranc|equipamento|colete/, 'seguranca'],
    [/busca|revista|abordag|suspeit/, 'fundada']];
  window.cenaPorTexto = (t) => { const n = t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); const m = MAPA.find(([re]) => re.test(n)); return m ? m[1] : 'generica'; };
})();
