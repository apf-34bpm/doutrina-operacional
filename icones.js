/* Pictogramas próprios (traço, grade 24×24) usados no Folder */
window.PICTOS = {
  cabeca: '<path d="M9 21v-3.5A7 7 0 1 1 18 11l1.6 3.2H18V17a2 2 0 0 1-2 2h-2v2"/><path d="M10 7.5l1.2 2-1.7 1.2 1.6 1.8M14 6.5l-.8 2.2 2 .8-1 2"/>',
  olho: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ambulancia: '<path d="M2 16V8h11v8M13 11h4.5l3.5 3v2h-8"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/><path d="M7.5 9.8v4M5.5 11.8h4"/>',
  distancia: '<circle cx="4.5" cy="6" r="1.8"/><path d="M4.5 8v6M2.5 20l2-6 2 6"/><circle cx="19.5" cy="6" r="1.8"/><path d="M19.5 8v6M17.5 20l2-6 2 6"/><path d="M8 11h8M8 11l2-2M8 11l2 2M16 11l-2-2M16 11l-2 2"/>',
  conversa: '<path d="M3 5h11v7H8l-3 3v-3H3z"/><path d="M14 9h7v7h-2v3l-3-3h-5v-3"/>',
  maos: '<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V7.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7L3.6 14.6a1.6 1.6 0 0 1 2.6-1.8L7 14"/>',
  documento: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h8M9 9h3"/>',
  mulher: '<circle cx="12" cy="7" r="4"/><path d="M8 7c0 3-1 5-2 6M16 7c0 3 1 5 2 6M5 22a7 7 0 0 1 14 0"/>',
  telefone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  separar: '<circle cx="6" cy="6" r="2.2"/><path d="M6 9v6M3.5 21L6 15l2.5 6"/><circle cx="18" cy="6" r="2.2"/><path d="M18 9v6M15.5 21L18 15l2.5 6M12 3v18" stroke-dasharray="2 2.2"/>',
  coracao: '<path d="M12 20s-8-4.7-8-10.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.7C20 15.3 12 20 12 20z"/><path d="M9 11.5h2v-2h2v2h2v2h-2v2h-2v-2H9z"/>',
  algema: '<circle cx="6.5" cy="15" r="4.5"/><circle cx="17.5" cy="15" r="4.5"/><path d="M9 11l2-3h2l2 3M6.5 10.5V8M17.5 10.5V8"/>',
  prancheta: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9zM8.5 12l2 2 4-4M8.5 18h7"/>',
  casa: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  policial: '<path d="M7 7.5h10l-1-3.5H8z"/><path d="M7 7.5c0 3 2.2 5.5 5 5.5s5-2.5 5-5.5"/><path d="M4 22a8 8 0 0 1 16 0"/><path d="M12 16.5l1 2 2-.2-1.4 1.6.5 2.1-2.1-1.1-2.1 1.1.5-2.1L9 18.3l2-.1z"/>',
  policialf: '<path d="M7 7.5h10l-1-3.5H8z"/><path d="M7 7.5c0 3 2.2 5.5 5 5.5s5-2.5 5-5.5"/><path d="M7 8c-.5 3-1.5 4.5-2.5 5.5M17 8c.5 3 1.5 4.5 2.5 5.5"/><path d="M4 22a8 8 0 0 1 16 0"/>',
  cadeado: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  alerta: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  crianca: '<circle cx="12" cy="6" r="3"/><path d="M8.5 22v-6l-2-3 3-3.5h5l3 3.5-2 3v6M12 13v9"/>',
  ouvido: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 3.5-3 6.5a3 3 0 0 1-5.5 1.6"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.4-1.5 1.6-1.5 3"/><path d="M19.5 6.5a8 8 0 0 1 0 6"/>',
  carro: '<path d="M3 16v-4l2-5h14l2 5v4z"/><path d="M3 12h18"/><circle cx="7" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/>',
  familia: '<circle cx="7" cy="5" r="2.3"/><circle cx="17" cy="5" r="2.3"/><circle cx="12" cy="11" r="1.8"/><path d="M3.5 21v-7a3.5 3.5 0 0 1 7 0v7M13.5 21v-7a3.5 3.5 0 0 1 7 0v7M10 21v-4.5a2 2 0 0 1 4 0V21"/>',
  camera: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/><circle cx="7" cy="10" r="1"/>',
  revista: '<circle cx="9" cy="5" r="2.3"/><path d="M9 8v7M6 21l3-6 3 6M5 10l4 1 4-1"/><circle cx="17.5" cy="13.5" r="3.5"/><path d="M20 16l2.5 2.5"/>',
  balanca: '<path d="M12 3v18M6 21h12M4 7h16M7 7l-3 7a3.2 3.2 0 0 0 6 0zM17 7l-3 7a3.2 3.2 0 0 0 6 0z"/>',
  celular: '<rect x="6.5" y="2" width="11" height="20" rx="2.2"/><path d="M10.5 18.5h3"/>',
  localizacao: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.6"/>',
  bloqueio: '<rect x="4" y="2" width="10" height="18" rx="2"/><circle cx="17.5" cy="16.5" r="4.5"/><path d="M14.3 19.7l6.4-6.4"/>',
  check: '<circle cx="12" cy="12" r="9.5"/><path d="M7 12.5l3.2 3.2L17 9"/>',
  pipa: '<path d="M12 2l6 7-6 9-6-9z"/><path d="M6 9h12M12 2v16"/><path d="M12 18c-1 2 1 2.5 0 4"/>',
  tesoura: '<circle cx="6" cy="6.5" r="2.8"/><circle cx="6" cy="17.5" r="2.8"/><path d="M8.3 8.2L20 18M8.3 15.8L20 6"/>',
  parque: '<path d="M7 21v-5M7 16a4 4 0 1 1 0-8 4 4 0 1 1 0 8z"/><path d="M2 21h20M13 21v-6h8v6M14 15l3-4 3 4"/>',
  loja: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11v10h14V11M10 21v-5h4v5"/>',
  globo: '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/>',
  predio: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2.5 10h19L12 3z"/>',
  computador: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M12 7v4M12 13.2h.01"/>',
  banco: '<path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11h18L12 4z"/>',
  pix: '<path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z"/><path d="M8 12l4-4 4 4-4 4z"/>',
  advogado: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5.5h6V8M3 13h18M11 12v2h2v-2"/>',
  escudo: '<path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  cone: '<path d="M10 3h4l5 16H5z"/><path d="M8 11h8M6.8 15h10.4M3 19h18v2H3z"/>',
  radio: '<rect x="6" y="8" width="12" height="14" rx="2"/><path d="M9 8V2M9 12h6M9 15h6M9 18h3"/>',
  proibido: '<circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/>',
  livro: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5M9 7h7M9 10.5h5"/>',
  pessoas: '<circle cx="9" cy="7" r="3.2"/><path d="M3 21v-1.5A5.5 5.5 0 0 1 8.5 14h1A5.5 5.5 0 0 1 15 19.5V21"/><circle cx="17" cy="8" r="2.6"/><path d="M16.5 14h.5a4.5 4.5 0 0 1 4.5 4.5V21"/>',
  colete: '<path d="M8 2l-4 3v15l4 2h8l4-2V5l-4-3"/><path d="M8 2c0 3 1.8 5 4 5s4-2 4-5M12 7v15M6 12h3M15 12h3"/>',
  cinto: '<path d="M6 3l12 18"/><rect x="9" y="9.5" width="6" height="5" rx="1"/><path d="M4 21h16" />',
  kit: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M12 10.5v6M9 13.5h6"/>',
  sirene: '<path d="M6 18v-6a6 6 0 0 1 12 0v6"/><path d="M4 18h16v3H4zM12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4M10 12a2 2 0 0 1 2-2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>'
};

/* Ilustrações das cenas dos folders (desenho próprio, estilo chapado) – viewBox 360×240 */
(() => {
  const C = { pele: '#E3B48C', pele2: '#C98F66', farda: '#3A3738', caqui: '#A08F63', marinho: '#1B1D5C', verm: '#B8202A', azul: '#2F6FB5', chao: '#E9E3D3', branco: '#FFFFFF', cinza: '#9A9490', escuro: '#262425' };
  const policial = (x, y, s = 1, fem = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-13" y="58" width="11" height="44" rx="4" fill="${C.escuro}"/><rect x="2" y="58" width="11" height="44" rx="4" fill="${C.escuro}"/>
    <rect x="-20" y="18" width="40" height="46" rx="10" fill="${C.farda}"/><rect x="-14" y="22" width="28" height="30" rx="5" fill="${C.caqui}"/>
    <rect x="-28" y="22" width="9" height="34" rx="4.5" fill="${C.farda}"/><rect x="19" y="22" width="9" height="34" rx="4.5" fill="${C.farda}"/>
    <circle cx="0" cy="4" r="13" fill="${C.pele}"/>${fem ? `<path d="M-13 4 q0 16 -4 20 h8 z M13 4 q0 16 4 20 h-8 z" fill="${C.escuro}"/>` : ''}
    <path d="M-15 -4 h30 l-3 -10 h-24 z" fill="${C.escuro}"/><rect x="-17" y="-5" width="34" height="5" rx="2" fill="${C.escuro}"/><circle cx="0" cy="-9" r="2.5" fill="${C.caqui}"/></g>`;
  const pessoa = (x, y, s = 1, roupa = C.azul, cabelo = C.escuro, fem = false) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-12" y="56" width="10" height="44" rx="4" fill="#4A4F63"/><rect x="2" y="56" width="10" height="44" rx="4" fill="#4A4F63"/>
    <rect x="-18" y="18" width="36" height="44" rx="10" fill="${roupa}"/><rect x="-26" y="22" width="9" height="32" rx="4.5" fill="${roupa}"/><rect x="17" y="22" width="9" height="32" rx="4.5" fill="${roupa}"/>
    <circle cx="0" cy="4" r="13" fill="${C.pele2}"/><path d="M-13 2 a13 13 0 0 1 26 0 q-13 -8 -26 0 z" fill="${cabelo}"/>${fem ? `<path d="M-14 0 q-2 18 -5 24 h9 z M14 0 q2 18 5 24 h-9 z" fill="${cabelo}"/>` : ''}</g>`;
  const crianca = (x, y, s = 1, roupa = '#E08A2E') => pessoa(x, y, s * 0.68, roupa, '#5B3A23');
  const carro = (x, y, s = 1, cor = '#5E6A7D') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40 q2 -16 18 -18 l22 -18 h52 l24 18 q22 2 24 18 v14 h-140 z" fill="${cor}"/>
    <path d="M44 8 h22 v16 h-38 z M72 8 h18 l20 16 h-38 z" fill="#CFE3F5"/><circle cx="32" cy="56" r="13" fill="${C.escuro}"/><circle cx="32" cy="56" r="5" fill="${C.cinza}"/><circle cx="112" cy="56" r="13" fill="${C.escuro}"/><circle cx="112" cy="56" r="5" fill="${C.cinza}"/></g>`;
  const viatura = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${carro(0, 0, 1, '#F4F2EC').replace(/^<g[^>]*>|<\/g>$/g, '')}
    <rect x="2" y="34" width="136" height="8" fill="${C.escuro}"/><rect x="2" y="42" width="136" height="4" fill="${C.caqui}"/><rect x="50" y="-4" width="40" height="8" rx="3" fill="${C.escuro}"/><rect x="52" y="-3" width="17" height="6" rx="2" fill="${C.verm}"/><rect x="71" y="-3" width="17" height="6" rx="2" fill="${C.azul}"/>
    <text x="70" y="31" font-family="Arial" font-weight="700" font-size="9" fill="${C.escuro}" text-anchor="middle">POLÍCIA MILITAR</text></g>`;
  const ambulancia = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="0" width="92" height="52" rx="6" fill="#FFFFFF" stroke="#D8D2C4" stroke-width="2"/><path d="M92 14 h24 l16 18 v20 h-40 z" fill="#FFFFFF" stroke="#D8D2C4" stroke-width="2"/><path d="M96 18 h16 l11 13 h-27 z" fill="#CFE3F5"/>
    <rect x="0" y="34" width="132" height="6" fill="${C.verm}"/><path d="M38 10 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10 z" fill="${C.verm}"/><rect x="40" y="-6" width="18" height="7" rx="2" fill="${C.verm}"/>
    <circle cx="26" cy="56" r="12" fill="${C.escuro}"/><circle cx="108" cy="56" r="12" fill="${C.escuro}"/><text x="66" y="50" font-family="Arial" font-weight="700" font-size="9" fill="${C.verm}" text-anchor="middle">SAMU 192</text></g>`;
  const casa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40 L50 0 L100 40 z" fill="${C.verm}"/><rect x="10" y="38" width="80" height="62" fill="#F7E9C8"/><rect x="40" y="62" width="20" height="38" fill="#7A5230"/><rect x="18" y="50" width="16" height="16" fill="#CFE3F5"/><rect x="66" y="50" width="16" height="16" fill="#CFE3F5"/></g>`;
  const cone = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 40 L-3 0 h6 L10 40 z" fill="#E8742A"/><rect x="-7" y="14" width="14" height="6" fill="#FFFFFF"/><rect x="-9" y="26" width="18" height="6" fill="#FFFFFF"/><rect x="-14" y="38" width="28" height="5" rx="2" fill="${C.escuro}"/></g>`;
  const balao = (x, y, w, txt, cor = C.marinho) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${w}" height="30" rx="10" fill="#FFFFFF" stroke="${cor}" stroke-width="2.5"/><path d="M14 30 l-4 10 l12 -10 z" fill="#FFFFFF" stroke="${cor}" stroke-width="2.5" stroke-linejoin="round"/><rect x="11" y="27" width="14" height="5" fill="#FFFFFF"/><text x="${w / 2}" y="20" font-family="Arial" font-weight="700" font-size="13" fill="${cor}" text-anchor="middle">${txt}</text></g>`;
  const placa = (x, y, txt, cor = C.verm) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${txt.length * 8 + 16}" height="24" rx="5" fill="${cor}"/><text x="${(txt.length * 8 + 16) / 2}" y="16.5" font-family="Arial" font-weight="700" font-size="12" fill="#FFFFFF" text-anchor="middle">${txt}</text></g>`;
  const fundo = (cor = '#EEF1F7') => `<rect x="0" y="0" width="360" height="240" rx="18" fill="${cor}"/><rect x="0" y="196" width="360" height="44" fill="${C.chao}"/><rect x="0" y="196" width="360" height="3" fill="#D8D0BC"/>`;
  const svg = (inner, alt) => `<svg viewBox="0 0 360 240" role="img" aria-label="${alt}"><clipPath id="cl"><rect width="360" height="240" rx="18"/></clipPath><g clip-path="url(#cl)">${inner}</g></svg>`;
  window.CENAS = {
    surto: svg(fundo() + ambulancia(214, 136, 1) + pessoa(70, 96, 1, '#7A8C5C') + `<path d="M44 86 l-8 -8 M98 84 l8 -8 M70 78 v-10" stroke="${C.verm}" stroke-width="4" stroke-linecap="round"/>` + policial(160, 96, 1) + `<path d="M92 182 h52" stroke="${C.marinho}" stroke-width="3" stroke-dasharray="6 5"/><path d="M92 182 l8 -5 v10 z M144 182 l-8 -5 v10 z" fill="${C.marinho}"/>` + balao(150, 30, 104, 'Calma, vamos ajudar'), 'Policial mantém distância de pessoa em crise e aciona a ambulância do SAMU'),
    vd1: svg(fundo('#F6EEF0') + casa(16, 96, 1) + pessoa(166, 96, 1, '#B5577A', '#5B3A23', true) + `<path d="M166 70 q-14 -14 -24 -4 q-8 10 24 30 q32 -20 24 -30 q-10 -10 -24 4 z" fill="${C.verm}" opacity=".85" transform="translate(0 -36) scale(1)"/>` + policial(250, 96, 1) + placa(214, 206, 'LIGUE 190'), 'Policial protege mulher vítima de violência doméstica'),
    vd2: svg(fundo('#F2F0E8') + casa(196, 96, 1) + policial(120, 96, 1) + pessoa(60, 96, 1, '#B5577A', '#5B3A23', true) + `<circle cx="300" cy="44" r="26" fill="#FFFFFF" stroke="${C.marinho}" stroke-width="4"/><path d="M300 30 v14 l10 6" stroke="${C.marinho}" stroke-width="4" stroke-linecap="round" fill="none"/>` + placa(270, 78, '72 h', C.marinho), 'Policial faz visita à vítima em até 72 horas'),
    crianca: svg(fundo('#EEF4EE') + policial(130, 110, 0.86, true) + crianca(200, 132, 1) + `<path d="M234 90 q-10 -10 -18 -3 q-6 8 18 22 q24 -14 18 -22 q-8 -7 -18 3 z" fill="${C.verm}"/>` + balao(30, 40, 92, 'Estou aqui', C.marinho), 'Policial feminina acolhe uma criança com cuidado'),
    fundada: svg(fundo() + policial(110, 96, 1) + pessoa(220, 96, 1, '#5C7A8C') + `<rect x="246" y="118" width="22" height="30" rx="5" fill="#7A5230"/><circle cx="300" cy="64" r="22" fill="none" stroke="${C.marinho}" stroke-width="6"/><path d="M316 80 l18 18" stroke="${C.marinho}" stroke-width="8" stroke-linecap="round"/>` + balao(20, 30, 128, 'Motivo concreto?'), 'Policial avalia motivo concreto antes da busca pessoal'),
    celular: svg(fundo('#EEF1F7') + pessoa(80, 96, 1, '#4E7D5B') + `<rect x="170" y="40" width="72" height="130" rx="12" fill="${C.escuro}"/><rect x="176" y="52" width="60" height="104" rx="6" fill="#CFE3F5"/><rect x="194" y="98" width="24" height="20" rx="3" fill="${C.marinho}"/><path d="M198 98 v-6 a8 8 0 0 1 16 0 v6" stroke="${C.marinho}" stroke-width="4" fill="none"/><path d="M296 120 q-20 -28 0 -48 q20 20 0 48 z" fill="${C.verm}"/><circle cx="296" cy="86" r="7" fill="#FFFFFF"/>`, 'Celular roubado sendo bloqueado e localizado'),
    linha: svg(fundo('#EAF4FB') + crianca(100, 130, 1) + `<path d="M260 40 l30 30 l-30 40 l-30 -40 z" fill="${C.verm}"/><path d="M230 70 h60 M260 40 v70" stroke="#FFFFFF" stroke-width="2"/><path d="M114 150 Q190 80 260 110" stroke="${C.escuro}" stroke-width="2" fill="none"/><circle cx="190" cy="104" r="20" fill="none" stroke="${C.verm}" stroke-width="5"/><path d="M176 90 l28 28" stroke="${C.verm}" stroke-width="5"/>` + policial(300, 112, 0.84), 'Pipa com linha cortante proibida'),
    migrantes: svg(fundo('#EEF1F7') + `<circle cx="70" cy="70" r="40" fill="#CFE3F5" stroke="${C.marinho}" stroke-width="4"/><path d="M30 70 h80 M70 30 q-26 40 0 80 M70 30 q26 40 0 80" stroke="${C.marinho}" stroke-width="3" fill="none"/>` + pessoa(170, 96, 1, '#C07A2E', '#2B1B12') + `<rect x="196" y="140" width="34" height="42" rx="5" fill="#7A5230"/><rect x="206" y="134" width="14" height="8" rx="3" fill="none" stroke="#7A5230" stroke-width="3"/>` + policial(280, 96, 1), 'Policial atende migrante com respeito'),
    ciber: svg(fundo('#F4EFF7') + pessoa(80, 96, 1, '#6B5CA5') + `<rect x="150" y="60" width="140" height="92" rx="8" fill="${C.escuro}"/><rect x="158" y="68" width="124" height="74" rx="4" fill="#FFF4E5"/><path d="M220 80 l22 40 h-44 z" fill="${C.verm}"/><rect x="218" y="94" width="4" height="14" fill="#FFFFFF"/><rect x="218" y="111" width="4" height="4" fill="#FFFFFF"/><rect x="200" y="152" width="40" height="10" fill="${C.escuro}"/><rect x="180" y="162" width="80" height="6" rx="3" fill="${C.escuro}"/>` + placa(296, 70, 'PIX', '#32BCAD'), 'Alerta de golpe pela internet'),
    advogado: svg(fundo() + policial(90, 96, 1) + pessoa(190, 96, 1, '#2E2E3A') + `<rect x="210" y="140" width="34" height="26" rx="4" fill="#5A3A22"/><rect x="221" y="134" width="12" height="7" rx="2" fill="none" stroke="#5A3A22" stroke-width="3"/>` + pessoa(280, 96, 0.9, '#8C5C5C') + balao(150, 28, 110, 'Carteira da OAB'), 'Advogado se identifica ao policial'),
    blitz: svg(fundo('#EEF1F7') + viatura(10, 128, 1) + cone(176, 156, 1) + cone(206, 156, 1) + carro(230, 128, 0.9, '#5E6A7D') + policial(190, 68, 0.9), 'Blitz com viatura, cones e veículo abordado'),
    cannabis: svg(fundo('#F2F0E8') + `<rect x="110" y="30" width="140" height="170" rx="10" fill="#FFFFFF" stroke="${C.marinho}" stroke-width="4"/><rect x="150" y="22" width="60" height="18" rx="6" fill="${C.marinho}"/><path d="M130 76 h100 M130 100 h100 M130 124 h70" stroke="#C9C2B0" stroke-width="6" stroke-linecap="round"/>` + placa(132, 150, 'I 04.500', C.verm) + policial(300, 96, 1), 'Registro com a natureza correta no REDS'),
    seguranca: svg(fundo('#EEF4EE') + policial(120, 96, 1) + viatura(180, 128, 1) + `<circle cx="70" cy="56" r="26" fill="#2E8B57"/><path d="M58 56 l9 9 l16 -18" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 'Policial com equipamentos de proteção ao lado da viatura'),
    generica: svg(fundo() + viatura(170, 128, 1) + policial(110, 96, 1) + pessoa(50, 96, 0.95, '#4E7D5B'), 'Policial militar atende o cidadão')
  };
  const MAPA = [[/surto|saude mental|psiq/, 'surto'], [/visita|72 ?h|segunda resposta/, 'vd2'], [/mulher|domestic|maria da penha/, 'vd1'], [/crianc|adolescen|menor/, 'crianca'],
    [/celular|telefone|cbloc|qapp/, 'celular'], [/pipa|cerol|linha cortante|linha chilena/, 'linha'], [/migrant|refugiad|estrangeir/, 'migrantes'], [/golpe|ciber|internet|pix|virtual/, 'ciber'],
    [/advogad|oab/, 'advogado'], [/blitz|veicul|carro|transito|fuga|perseguic/, 'blitz'], [/cannabis|maconha|droga/, 'cannabis'], [/seguranc|equipamento|colete/, 'seguranca'],
    [/busca|revista|abordag|suspeit/, 'fundada']];
  window.cenaPorTexto = (t) => { const n = t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); const m = MAPA.find(([re]) => re.test(n)); return m ? m[1] : 'generica'; };
})();
