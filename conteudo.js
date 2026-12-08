/* Conteúdo de referência – DOUTRINA OPERACIONAL - 34º BPM
   Todo item cita o documento (chave do catálogo) e a página do PDF. */
window.CONTEUDO = {

/* ---------- Temas prontos de Instrução Pré-Turno ---------- */
temas: [
 { id:'vd1', titulo:'Violência doméstica – Primeira Resposta', ref:[{k:'d010',p:'1-7'},{k:'d004'}], icone:'🛡️',
   palavras:'violência doméstica maria da penha mulher agressão primeira resposta fonar medida protetiva',
   secoes:[
    {t:'No local da ocorrência', i:[
      'Abordar vítima e autor de forma **segura e separadamente**, com linguagem clara e respeitosa.',
      '**Priorizar o socorro** à vítima, quando necessário, e fazer escuta ativa, sem julgamentos.',
      'Havendo crianças ou adolescentes, **não colher informações deles como testemunha**; em relato espontâneo, apenas ouvir e transcrever fielmente (POP 1.7.0.050/2024).',
      'Colher a narrativa em local reservado, nunca exposto à curiosidade pública.',
      'Preservar o local e a cadeia de custódia; acionar a Perícia quando necessário.']},
    {t:'Providências e registro', i:[
      'Aplicar o **FONAR** no REDS em todos os casos – ele subsidia a Terceira Resposta.',
      'Prisão em flagrante quando cabível. **Não cabe TCO** em violência doméstica e familiar contra a mulher.',
      'Descumprimento de medida protetiva (art. 24-A da Lei 11.340/06): **prisão em flagrante** – natureza G 02.024.',
      'Natureza secundária **U 33.004** e campos parametrizados completos (contatos da vítima para as próximas respostas).',
      'Histórico: relação vítima/autor, filhos, violência anterior, versões, MPU, condições físicas e emocionais, materiais apreendidos, perícia.']},
    {t:'Atenção', i:[
      'Envolvimento de autoridade ou policial: comunicar COPOM/SOU/SOF e CPU; marcar o campo específico no REDS.',
      'Teleatendimento: **nunca** orientar registro pela Delegacia Virtual ou Teleatendimento Remoto.']}
   ]},
 { id:'vd2', titulo:'Violência doméstica – Segunda Resposta (visita tranquilizadora)', ref:[{k:'d011',p:'1-2'}], icone:'🏠',
   palavras:'visita tranquilizadora segunda resposta violência doméstica 72 horas',
   secoes:[
    {t:'Quando e quem', i:[
      'Visita tranquilizadora em até **72 horas** após o atendimento inicial.',
      'Preferencialmente pela **mesma equipe** que registrou a Primeira Resposta, para evitar revitimização.',
      'Planejamento pela P3 da Unidade, a partir dos registros de Primeira Resposta.']},
    {t:'Na visita', i:[
      'Localizar e contatar a vítima, apresentando o objetivo da visita.',
      'Verificar condições físicas e emocionais, situação do autor (preso? novos contatos?) e medidas protetivas vigentes.',
      'REDS: natureza **A 20.002** (principal) e **U 33.004** (secundária).',
      'Sinalizar à P3 risco elevado de revitimização para encaminhamento à **Terceira Resposta**.']},
    {t:'Atenção', i:[
      'Ocorrências envolvendo **policiais militares** (autor e/ou vítima) não recebem Segunda Resposta: vão direto para a Terceira Resposta.']}
   ]},
 { id:'crianca', titulo:'Criança e adolescente vítima ou testemunha de violência', ref:[{k:'d034',p:'2-5'}], icone:'🧒',
   palavras:'criança adolescente vítima testemunha violência eca escuta protegida conselho tutelar revitimização',
   secoes:[
    {t:'Atendimento inicial', i:[
      'Com Câmera Operacional Portátil, **evitar gravar a criança/adolescente** – antes de interromper, registrar na câmera o motivo.',
      'Violência sexual: atendimento preferencialmente por **policial feminina**.',
      'Linguagem compatível com a idade; respeitar a vontade de permanecer em silêncio.',
      'Verificar necessidade de atendimento médico (hospital de referência em violência sexual).']},
    {t:'Durante o registro', i:[
      '**Não fazer perguntas diretas** sobre o fato. Relato espontâneo: ouvir sem interromper e transcrever da mesma forma.',
      'Conduzir a vítima em **veículo distinto** do autor; impedir qualquer contato, até visual, com o suposto autor.',
      'Registrar em local discreto; a narrativa dos adultos não deve ocorrer diante da criança.',
      'Mesmo desacompanhada, a criança tem direito ao registro – comunicar o Conselho Tutelar pelo REDS.']},
    {t:'Encaminhamentos', i:[
      'Conselho Tutelar / CREAS para medidas protetivas; DEPCA (onde houver) ou Delegacia de Plantão nos flagrantes.',
      'Afastamento do agressor do lar (município sem comarca e sem delegado): comunicar o juiz em até **24 horas**.']}
   ]},
 { id:'fundada', titulo:'Fundada suspeita – busca pessoal, veicular e domiciliar', ref:[{k:'d048',p:'4-10'}], icone:'🔎',
   palavras:'fundada suspeita busca pessoal veicular domiciliar abordagem entrada em domicílio justa causa baculejo enquadro',
   secoes:[
    {t:'Busca pessoal e veicular', i:[
      'Exige **fundada suspeita (justa causa)**: indícios concretos de posse de droga, arma ou produto de crime (art. 244 do CPP).',
      'Evitar fundamentar **somente** em denúncia anônima ou no tirocínio policial – descrever fatos objetivos.',
      'Nervosismo, local conhecido pelo crime ou reincidência só valem **somados a outros elementos concretos**.',
      'Acesso ao conteúdo de celular: só com **ordem judicial ou autorização expressa** do usuário.']},
    {t:'Busca domiciliar', i:[
      'Sem mandado: apenas com **fundadas razões objetivas** de flagrante delito, desastre ou para prestar socorro.',
      'Consentimento do morador: registrar em **gravação audiovisual** ou termo assinado (Modelo 26 da ICC 02/2014) e arrolar testemunhas.',
      'Fuga para dentro do imóvel: exige certeza de que o autor entrou no local.']},
    {t:'No REDS (erros a evitar)', i:[
      'Descrever a situação fática que motivou a abordagem e a busca.',
      'Indicar **exatamente onde** o material foi encontrado e **qual policial** o localizou e apreendeu.',
      'Descrever o material (acondicionamento, invólucros) e, se dispensado, quem viu o descarte.']}
   ]},
 { id:'celular', titulo:'Celular furtado/roubado – bloqueio e rastreio (QAPP e Cbloc)', ref:[{k:'d014',p:'1-4'},{k:'d008',p:'1-2'}], icone:'📱',
   palavras:'celular roubado furtado bloqueio rastreio rastreamento qapp cbloc imei',
   secoes:[
    {t:'No atendimento', i:[
      'Perguntar à vítima se deseja **bloqueio de tela** e **rastreio** pelo QAPP (login funcional › "Bloqueio de Celular").',
      'Funciona apenas em **Android** com acesso remoto previamente configurado.',
      'Rastreio com êxito: contatar o Despachador do COPOM/SOU/SOF para avaliar empenho de recurso.',
      'Sem retorno de localização: seguir com o registro do BO.']},
    {t:'Após o BO', i:[
      'Oferecer o **bloqueio total** (número ou IMEI) pelo Cbloc: portal Emergência/MG › Polícia Militar (190) › "Bloquear Celular Roubado", ou direto em cbloc.seguranca.mg.gov.br.',
      'Mencionar no BO todo bloqueio ou rastreio realizado.']},
    {t:'Atividades críticas', i:[
      'Explicar que o bloqueio de tela é **preventivo** e que o rastreio tem **limitações** – não gerar expectativa de recuperação.',
      'Somente com **consentimento expresso** do solicitante; conferir número e IMEI antes.',
      'O desbloqueio é responsabilidade exclusiva do proprietário. Nada disso substitui o BO.']}
   ]},
 { id:'linha', titulo:'Cerol e linha cortante', ref:[{k:'d013',p:'1-5'}], icone:'🪁',
   palavras:'cerol linha cortante linha chilena pipa papagaio',
   secoes:[
    {t:'Regra geral', i:[
      'Soltar pipa com linha cortante, por si só, **não é crime**, mas é vedado pela Lei Estadual 23.515/2019: o material **sempre é apreendido**.',
      'Pedir que a pipa seja recolhida ao solo. **É proibido cortar a linha com a pipa no ar.**',
      'Criança/adolescente: qualificar o responsável e comunicar o Conselho Tutelar.']},
    {t:'Espaço público comum (infração administrativa)', i:[
      'Qualificar, arrecadar o material, BO natureza **A 99.000**.',
      'Orientar sobre o pagamento do DAE (Res. 4.288/2011-SEF) e registrar a orientação no histórico.',
      'Material para a CREDS-TC; BO destinado ao Comandante da Unidade.']},
    {t:'Perigo direto à vida/saúde de outrem', i:[
      'Voz de prisão/apreensão e apreensão do material; natureza **B 01.132**.',
      'Adulto: TCO e JECRIM. Adolescente: conduzir à autoridade policial; criança: Conselho Tutelar ou responsáveis.',
      'Comércio de linha cortante: qualificar, apreender, BO A 99.000 e orientar o DAE.']}
   ]},
 { id:'migrantes', titulo:'Atendimento a migrantes e refugiados', ref:[{k:'d009',p:'1-8'}], icone:'🌎',
   palavras:'migrante refugiado imigrante estrangeiro apátrida venezuelano haitiano documento',
   secoes:[
    {t:'Princípios', i:[
      'Migrantes e refugiados têm os **mesmos direitos e garantias** que os brasileiros, qualquer que seja a situação migratória.',
      'Usar "**situação migratória regular ou irregular**" – nunca "migrante ilegal".',
      'A falta de documentos **não é crime** e não justifica condução coercitiva por si só.']},
    {t:'Prisões e conduções', i:[
      'Informar motivos e direitos; garantir tradutor ou intérprete sempre que possível.',
      'Registrar nacionalidade e status migratório; Alvo do evento "Pessoa imigrante e/ou refugiado (0132)"; natureza U 33.031 quando houver prisão ou apreensão.',
      'Procedimentos migratórios são competência **exclusiva da Polícia Federal**.']},
    {t:'Vítimas e solicitantes', i:[
      'Escuta qualificada: atenção a tráfico de pessoas, trabalho análogo à escravidão e violência doméstica.',
      'Nunca exigir documento como condição de atendimento.',
      'Recusa de atendimento de urgência ao migrante: omissão de socorro (B 01.135); discriminação: Lei 7.716/89.']}
   ]},
 { id:'ciber', titulo:'Crimes cibernéticos – atendimento e registro', ref:[{k:'d033',p:'3-5'}], icone:'💻',
   palavras:'crime cibernético golpe pix estelionato internet whatsapp invasão dispositivo fraude virtual',
   secoes:[
    {t:'Primeiro contato', i:[
      'Orientar a vítima a contatar o **banco** para bloqueios e a **não apagar** mensagens, e-mails ou provas digitais.',
      'Fora de flagrante, a vítima é orientada a comparecer à unidade policial mais próxima para o registro.']},
    {t:'Registro do BO', i:[
      'Qualificar a vítima com **CPF e e-mail** – essencial nesses crimes.',
      'Modo da ação: "MEIO ELETRÔNICO" e descrever o ambiente (rede social, e-mail, aplicativo).',
      'Detalhar telefone, URL do perfil/site, e-mail, **chave PIX** ou conta, carteira de criptomoeda.',
      'Inserir os prints no REDS. Em mensagens: **apagar o contato da agenda antes do print** para aparecer o número.']},
    {t:'Atenção', i:[
      'Não há invasão de dispositivo (art. 154-B CP) quando a própria vítima, induzida a erro, executa as ações.']}
   ]},
 { id:'advogado', titulo:'Ocorrências com a presença de advogados', ref:[{k:'d046',p:'3-7'}], icone:'⚖️',
   palavras:'advogado oab prerrogativas defensor preso contato reservado algema',
   secoes:[
    {t:'Advogado como defensor', i:[
      'Tratamento cordial; solicitar a **identificação profissional** (OAB física ou digital).',
      'Confirmar com o envolvido se **aceita** ser assistido por aquele advogado.',
      'Permitir **contato pessoal e reservado**, mesmo sem procuração, observadas as condições de segurança.']},
    {t:'Segurança em primeiro lugar', i:[
      'Se o local não oferecer segurança, o contato ocorre **assim que a causa impeditiva cessar** – descrever no REDS.',
      'Algema apenas se necessária para evitar fuga ou agressão (inclusive ao próprio advogado).',
      'Qualificar o advogado no REDS (envolvimento: defensor) e descrever o contato no histórico.']}
   ]},
 { id:'blitz', titulo:'Segurança em blitz e veículos em fuga', ref:[{k:'d039',p:'1-2'},{k:'d057'}], icone:'🚓',
   palavras:'blitz abordagem a veículo fuga perseguição disparo contra veículo segurança cones',
   secoes:[
    {t:'Montagem do dispositivo', i:[
      'Priorizar sinalização **física, visual e sonora**; avaliar tráfego, visibilidade, iluminação e rotas de evasão.',
      'Posicionamento técnico de cones, cavaletes e viaturas; cada integrante na sua função.']},
    {t:'Evasão', i:[
      'Não é proibido iniciar perseguição, mas o comandante avalia se há recursos humanos e logísticos.',
      'Pedir **prioridade na rede rádio** e difundir as informações às demais equipes.']},
    {t:'Disparo', i:[
      'A regra é **NÃO atirar contra veículos em fuga**.',
      'Exceção: risco grave e iminente à vida do policial ou de terceiros (veículo usado como "arma") e como única opção.']}
   ]},
 { id:'cannabis', titulo:'Porte de Cannabis para consumo pessoal', ref:[{k:'d007',p:'1-2'}], icone:'🌿',
   palavras:'maconha cannabis porte consumo pessoal usuário droga 40 gramas I 04.500',
   secoes:[
    {t:'O que mudou', i:[
      'Criada na DIAO a natureza **I 04.500 – Porte de Cannabis sativa para consumo próprio**, já disponível no REDS.',
      'Ela substitui o uso da natureza I 99.000 que o POP nº 1.08.049 previa.',
      'Até a retificação da DIAO, o **POP nº 1.08.049** é o guia principal dos procedimentos.']},
    {t:'Na prática', i:[
      'Registrar a apreensão para consumo pessoal com a natureza I 04.500.',
      'Tema previsto para Treinamento Tático em todas as Unidades e Frações.']}
   ]},
 { id:'seguranca', titulo:'É preciso voltar pra casa – segurança no emprego operacional', ref:[{k:'d023',p:'10-13'}], icone:'🦺',
   palavras:'segurança policial colete epi equipamento proteção voltar pra casa checklist cinto',
   secoes:[
    {t:'Princípios', i:[
      'A segurança como **valor fundamental**; não banalizar o risco.',
      'Comandantes proativos no zelo com o subordinado; correção de atitudes.']},
    {t:'Hábitos da tropa', i:[
      'Fazer o **checklist** de equipamentos de proteção individual e coletiva antes do serviço.',
      'Evitar riscos exagerados e desnecessários para resultados desproporcionais.',
      'Usar corretamente colete, cinto de segurança e demais EPIs.']},
    {t:'Hábitos dos comandantes', i:[
      'Conferir os próprios equipamentos e **fiscalizar** o uso correto pela equipe.',
      'O comandante da guarnição é responsável direto pela proteção dos seus subordinados.']}
   ]}
],

/* ---------- Checklists de ocorrência ---------- */
checklists: [
 { id:'ck-vd', titulo:'Violência doméstica – Primeira Resposta', ref:[{k:'d010',p:'3-7'}], itens:[
  'Abordei vítima e autor separadamente e com segurança',
  'Prestei/verifiquei socorro à vítima',
  'Verifiquei a presença de crianças/adolescentes (sem colher depoimento)',
  'Preservei o local e acionei a Perícia, se necessário',
  'Consultei medidas protetivas vigentes',
  'Apliquei o FONAR no REDS',
  'Avaliei prisão em flagrante (não cabe TCO)',
  'Lancei natureza secundária U 33.004',
  'Histórico completo: relação, filhos, histórico, versões, MPU, condições, materiais',
  'Contatos da vítima completos para a Segunda Resposta']},
 { id:'ck-crianca', titulo:'Criança/adolescente vítima ou testemunha', ref:[{k:'d034',p:'2-5'}], itens:[
  'Evitei gravar a criança na COP (registrei o motivo da interrupção)',
  'Violência sexual: atendimento por policial feminina, se possível',
  'Não fiz perguntas diretas sobre o fato',
  'Relato espontâneo transcrito fielmente',
  'Vítima conduzida em veículo distinto do autor',
  'Nenhum contato, nem visual, com o suposto autor',
  'Registro em local discreto',
  'Atendimento médico avaliado',
  'Conselho Tutelar comunicado / encaminhamentos feitos']},
 { id:'ck-busca', titulo:'Abordagem com busca – registro no REDS', ref:[{k:'d048',p:'4-10'}], itens:[
  'Fundada suspeita descrita com fatos objetivos',
  'Local exato onde o material foi encontrado',
  'Policial que encontrou e apreendeu o material',
  'Características e acondicionamento do material',
  'Se houve descarte: quem viu e onde foi encontrado',
  'Busca domiciliar: fundadas razões ou consentimento gravado/termo assinado',
  'Outro integrante da equipe revisou o histórico']},
 { id:'ck-celular', titulo:'Celular furtado ou roubado', ref:[{k:'d014',p:'1-4'}], itens:[
  'Perguntei sobre bloqueio de tela e rastreio no QAPP',
  'Consentimento expresso do solicitante',
  'Número e IMEI conferidos',
  'Rastreio com êxito comunicado ao Despachador',
  'Expliquei as limitações do rastreio',
  'Ofereci o bloqueio total via Cbloc após o BO',
  'Bloqueio/rastreio mencionado no BO']},
 { id:'ck-linha', titulo:'Linha cortante', ref:[{k:'d013',p:'1-5'}], itens:[
  'Pedi para recolher a pipa ao solo (não cortei a linha no ar)',
  'Material apreendido',
  'Responsável qualificado (criança/adolescente)',
  'Conselho Tutelar comunicado, quando cabível',
  'Natureza correta: A 99.000 ou B 01.132',
  'Orientação sobre o DAE registrada no histórico',
  'Material encaminhado à CREDS-TC']},
 { id:'ck-migrante', titulo:'Migrante preso ou conduzido', ref:[{k:'d009',p:'6-7'}], itens:[
  'Solicitei passaporte, visto ou protocolo de refúgio',
  'Informei os motivos da prisão e os direitos',
  'Garanti tradutor/intérprete, se possível',
  'Nacionalidade e status migratório no BO',
  'Alvo do evento 0132 e natureza U 33.031',
  'Não conduzi apenas pela falta de documentos']},
 { id:'ck-ciber', titulo:'Crime cibernético – registro', ref:[{k:'d033',p:'3-5'}], itens:[
  'Vítima orientada a contatar o banco e não apagar provas',
  'CPF e e-mail da vítima',
  'Natureza principal e secundárias corretas',
  'Modo da ação: meio eletrônico + ambiente',
  'Telefones, URLs, e-mails, chave PIX/conta no histórico',
  'Prints anexados (contato removido da agenda antes do print)']},
 { id:'ck-advogado', titulo:'Ocorrência com advogado', ref:[{k:'d046',p:'6-7'}], itens:[
  'Identificação da OAB conferida',
  'Envolvido confirmou aceitar o advogado',
  'Contato reservado permitido (ou motivo de segurança registrado)',
  'Advogado qualificado no REDS como defensor',
  'Contato descrito no histórico']}
],

/* ---------- Perguntas frequentes (respostas com base no acervo) ---------- */
faq: [
 { p:'Cabe TCO em violência doméstica contra a mulher?', chaves:'tco violência doméstica mulher termo circunstanciado',
   r:'Não. O POP de Primeira Resposta é expresso: **não cabe TCO** nos casos de violência doméstica e familiar contra a mulher. Quando for o caso, faz-se a prisão em flagrante e a condução à Delegacia. Descumprir medida protetiva (art. 24-A da Lei 11.340/06) também gera prisão em flagrante, com a natureza G 02.024.', ref:[{k:'d010',p:'4'}]},
 { p:'Posso entrar numa casa sem mandado?', chaves:'entrar casa domicílio sem mandado ingresso busca domiciliar',
   r:'Sem mandado judicial, só com **fundadas razões objetivas** de flagrante delito, desastre ou para prestar socorro. Em crime permanente, como o tráfico, é preciso demonstrar indícios mínimos de flagrante **naquele momento**. O consentimento voluntário do morador também autoriza a entrada, e deve ser registrado em gravação audiovisual ou termo assinado, de preferência com testemunhas.', ref:[{k:'d048',p:'7-8'}]},
 { p:'Posso olhar o celular do abordado?', chaves:'celular abordado acessar conteúdo telefone mensagens',
   r:'Só com **autorização judicial** ou **autorização expressa do usuário** do aparelho.', ref:[{k:'d048',p:'6'}]},
 { p:'Nervosismo justifica busca pessoal?', chaves:'nervosismo suspeita busca pessoal local conhecido reincidente',
   r:'Sozinho, não. Nervosismo, presença em local conhecido pelo crime ou reincidência só fundamentam a busca **somados a outros elementos fáticos concretos**. Também se deve evitar fundamentar a busca apenas em denúncia anônima ou no tirocínio policial.', ref:[{k:'d048',p:'4-5'}]},
 { p:'Posso atirar em veículo que furou a blitz?', chaves:'atirar disparo veículo fuga blitz furou',
   r:'A regra é **não atirar contra veículos em fuga**. O disparo só é admitido quando a vida do policial ou de terceiros estiver em risco grave e iminente, por exemplo quando o motorista usa o veículo como arma, e ele for a única opção.', ref:[{k:'d039',p:'2'}]},
 { p:'Qual natureza usar no porte de maconha para consumo?', chaves:'maconha cannabis natureza consumo próprio porte usuário',
   r:'Use a natureza **I 04.500 – Porte de Cannabis sativa para consumo próprio**, já disponível no REDS. Até a DIAO ser retificada, o guia dos procedimentos é o POP nº 1.08.049.', ref:[{k:'d007',p:'1-2'}]},
 { p:'Migrante sem documento pode ser conduzido?', chaves:'migrante estrangeiro sem documento condução refugiado',
   r:'Não apenas por isso. A falta de documentos **não é crime** e não justifica condução coercitiva por si só. Procedimentos migratórios são competência exclusiva da Polícia Federal.', ref:[{k:'d009',p:'5-6'}]},
 { p:'Posso cortar a linha de cerol com a pipa no ar?', chaves:'cortar linha cerol pipa no ar',
   r:'Não. É **proibido** arrebentar ou cortar a linha cortante com a pipa no ar. Peça que a pipa seja recolhida ao solo para a verificação e apreenda o material.', ref:[{k:'d013',p:'5'}]},
 { p:'O advogado pode falar com o preso na hora?', chaves:'advogado falar preso contato reservado procuração',
   r:'Sim, de forma pessoal e reservada, **mesmo sem procuração**, desde que o envolvido aceite o advogado e haja condições de segurança. Se o local não for seguro, o contato acontece assim que a causa impeditiva cessar, e o motivo deve constar no REDS.', ref:[{k:'d046',p:'6-7'}]},
 { p:'Posso pedir para a criança contar o que aconteceu?', chaves:'criança perguntar relato depoimento vítima testemunha',
   r:'Não faça perguntas diretas sobre o fato. Se a criança falar espontaneamente, apenas ouça, sem intervir nem interromper, e transcreva a fala da mesma forma que foi dita.', ref:[{k:'d034',p:'4-5'}]}
],

/* ---------- Linguagem da tropa → termos das normas ---------- */
sinonimos: {
 'tc':'termo circunstanciado tco', 'tco':'termo circunstanciado', 'bo':'boletim de ocorrência reds', 'reds':'boletim de ocorrência registro',
 'maria da penha':'violência doméstica mulher 11.340', 'mp':'medida protetiva', 'mpu':'medida protetiva de urgência',
 'baculejo':'busca pessoal abordagem fundada suspeita', 'enquadro':'abordagem busca pessoal fundada suspeita', 'geral':'busca pessoal',
 'cpu':'coordenador do policiamento da unidade', 'copom':'centro de operações', 'gu':'guarnição', 'vtr':'viatura', 'rp':'radiopatrulhamento',
 'maconha':'cannabis', 'pó':'cocaína droga', 'pedra':'crack droga', 'droga':'entorpecente tráfico',
 'cerol':'linha cortante', 'pipa':'linha cortante papagaio', 'golpe':'estelionato crime cibernético fraude', 'pix':'crime cibernético transferência',
 'gringo':'migrante estrangeiro', 'estrangeiro':'migrante', 'refugiado':'migrante refugiado',
 'algema':'algemas uso da força', 'spark':'dispositivo elétrico incapacitante impo', 'taser':'dispositivo elétrico incapacitante impo', 'gás':'agente químico impo espargidor',
 'cop':'câmera operacional portátil', 'bodycam':'câmera operacional portátil', 'câmera corporal':'câmera operacional portátil',
 'aph':'atendimento pré-hospitalar', 'torniquete':'atendimento pré-hospitalar tático',
 'perseguição':'acompanhamento tático veículo fuga', 'blitz':'blitz policial operação', 'acidente':'sinistro de trânsito',
 'menor':'criança adolescente', 'de menor':'criança adolescente', 'ct':'conselho tutelar',
 'pm':'policial militar', 'flagrante':'prisão em flagrante', 'condução':'conduzido escolta', 'iml':'instituto médico legal',
 'celular':'aparelho celular telefone', 'qapp':'aplicativo qapp', 'cbloc':'bloqueio de celular'
}
};
