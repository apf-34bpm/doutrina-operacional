/* Conteúdo de referência – DOUTRINA OPERACIONAL - 34º BPM
   Todo item cita o documento (chave do catálogo) e a página do PDF. */
/* I(rótulo, texto, subitens) */
const I = (r, t, s) => ({ r, t, s });
window.CONTEUDO = {

/* ---------- Temas prontos de Instrução Pré-Turno ---------- */
temas: [
 { id:'surto', titulo:'Abordagem policial a pessoa em surto de saúde mental', norma:'POP nº 1.03.052/2025 – EMPM', ref:[{k:'d199',p:'1-6'},{k:'d054',p:'34'},{k:'d055',p:'43, 73, 115-116'}], icone:'🧠',
   palavras:'surto saúde mental psiquiátrico transtorno mental samu bombeiros alucinação delírio agitação tueller contenção',
   secoes:[
    {t:'Do objetivo e da competência', i:[
      I('Finalidade','Garantir o acionamento correto dos serviços de saúde e orientar a intervenção policial quando ela for necessária para proteger a vida e a integridade dos envolvidos.'),
      I('Quem atende','O atendimento compete **prioritariamente ao SAMU 192** e, na sua ausência, ao **Corpo de Bombeiros** (Nota Técnica nº 15/2025 – SES/MG).'),
      I('Quando a PM atua','Nas situações de **risco iminente** à vida ou à integridade física, ou para preservar a ordem pública, com avaliação de riscos e uso diferenciado da força.'),
      I('Abrangência','Inclui os sinais de surto causados por álcool ou outras drogas, mesmo que a equipe não identifique a causa.')]},
    {t:'Dos sinais e sintomas de surto', i:[
      I('Como identificar','Sinais que podem indicar surto de saúde mental:',[
        '**agitação psicomotora:** movimentos rápidos e descoordenados, inquietação constante;',
        '**alucinações** (visuais, auditivas, olfativas ou táteis);',
        '**comportamento violento:** automutilação, agressividade, destruição de objetos;',
        '**delírio:** crenças falsas, como estar sendo perseguido ou ter poderes especiais;',
        '**desorientação** de tempo, espaço ou identidade e **discurso desorganizado**;',
        '**falta de percepção:** a pessoa não reconhece que está em surto.'])]},
    {t:'Do COPOM/SOU/SOF', i:[
      I('Triagem','Colher localização, condições físicas, comportamento e existência de riscos à pessoa ou a terceiros.'),
      I('Sem risco iminente','Repassar ao serviço de saúde e registrar os acionamentos:',[
        'transferir a chamada direto ao SAMU 192, para regulação médica;',
        'se não for possível, orientar o solicitante a acionar o SAMU;',
        'sem cobertura do SAMU, fazer o mesmo com o Corpo de Bombeiros.']),
      I('Empenho de viatura','Quando houver risco iminente (com acionamento simultâneo da saúde) ou quando os profissionais de saúde pedirem apoio.')]},
    {t:'Da atuação da equipe policial-militar', i:[
      I('Sem risco iminente','**Isolar e garantir a segurança do local**, manter distância adequada e pedir ao COPOM o acionamento do serviço de saúde.'),
      I('Com risco iminente','Adotar as medidas necessárias conforme a doutrina operacional da PMMG.'),
      I('Verbalização primeiro','A intervenção se baseia na avaliação de risco: priorizar a verbalização e usar a força somente se necessário.'),
      I('Contenção física','Apenas quando **indispensável**, pelo tempo necessário e com as técnicas previstas, atentando para o risco de lesões e de agravamento do estado de saúde.'),
      I('Incidente crítico','Se a ocorrência evoluir, comunicar COPOM/SOU/SOF e CPU para avaliar o acionamento do **BOPE**, seguindo os protocolos de primeiro interventor.')]},
    {t:'Da segurança na aproximação (MTP 01 e MTP 02)', i:[
      I('Regra de Tueller','Diante de arma branca, manter no mínimo **21 pés (6,4 metros)** de distância, de preferência abrigado.'),
      I('Arma branca','Iniciar com a arma na posição 2, 3 ou 4, conforme o risco; um policial determina que a pessoa solte a arma.'),
      I('Surto por uso de drogas','Recomendações do MTP 02:',[
        'a percepção de tempo e espaço pode estar alterada, com alucinações;',
        'colher o histórico de surtos com familiares ou conhecidos;',
        'avaliar o grau de consciência e o potencial de agressividade;',
        'repetir as perguntas: a atenção da pessoa fica dispersa;',
        'técnicas de imobilização podem não funcionar (efeito anestésico da droga) e provocar reação agressiva.'])]},
    {t:'Da demora, recusa ou incapacidade da saúde', i:[
      I('Reiterar','Repetir as tentativas de acionamento, sem prejuízo das medidas policiais diante de risco iminente.'),
      I('Registrar no histórico','Detalhar:',[
        'acionamentos feitos, horários e profissionais contatados;',
        'respostas recebidas, tempo de espera e justificativas para o não atendimento;',
        'circunstâncias que exigiram intervenção policial ou agravaram a situação.']),
      I('Comunicar','Informar o superior hierárquico imediato, que avaliará providências, inclusive oficiar o Ministério Público.')]},
    {t:'Do registro e encerramento', i:[
      I('REDS','Registrar circunstâncias, riscos identificados, órgãos acionados, orientações recebidas, medidas adotadas e desfecho.'),
      I('Surto percebido no curso da ocorrência','Registrar os fatos observados, o momento da percepção e as informações que a equipe tinha no início.'),
      I('Encerramento','Considerar a cessação dos riscos, as providências dos órgãos responsáveis e os encaminhamentos necessários.')]},
    {t:'Atenção', i:[
      I('Pontos críticos','Reavaliar riscos quando o surto surgir durante outra intervenção; decidir intervir antes da chegada da saúde se o isolamento não bastar; manter a coordenação entre equipe, COPOM e regulação médica.')]}
   ]},
 { id:'vd1', titulo:'Violência doméstica – Primeira Resposta', norma:'POP nº 1.03.058/2026 – EMPM', ref:[{k:'d010',p:'1-8'},{k:'d004'}], icone:'🛡️',
   palavras:'violência doméstica maria da penha mulher agressão primeira resposta fonar medida protetiva',
   secoes:[
    {t:'Do objetivo e do modelo de resposta', i:[
      I('Finalidade','Orientar o atendimento das ocorrências de violência doméstica e familiar contra a mulher, desde a chamada no COPOM ou Sala de Operações até as ações no local, com atendimento **humanizado, técnico e padronizado**.'),
      I('Resposta escalonada','A PMMG atua em três níveis, conforme gravidade, reincidência e complexidade:',[
        '**Primeira Resposta:** atendimento imediato pela Radiopatrulha;',
        '**Segunda Resposta:** visita tranquilizadora em até 72 horas;',
        '**Terceira Resposta:** acompanhamento dos casos de maior risco.']),
      I('Resultado esperado','Proteção integral da vítima, responsabilização do autor e informações de qualidade para o planejamento preventivo.')]},
    {t:'Do teleatendimento e do despacho', i:[
      I('Triagem no 190','Colher o que, quando, onde, quem, como e por que; acalmar a vítima e orientá-la a ficar em local seguro; verificar se o autor está no local, armado, alcoolizado ou sob efeito de drogas.'),
      I('Registro no CAD','Ao criar a chamada:',[
        'escrever **"VIOLÊNCIA DOMÉSTICA"** na primeira linha do histórico;',
        'marcar **Prioridade Alta** e o campo **Alerta**, mesmo sem o autor no local;',
        'usar a natureza adequada ao fato e consultar Medidas Protetivas de Urgência (MPU) contra o agressor.']),
      I('Vedação','**Nunca** orientar o registro pela Delegacia Virtual ou pelo Teleatendimento Remoto.'),
      I('Despacho','O Despachador transmite de imediato à rede rádio; o CPU prioriza o atendimento conforme a gravidade.')]},
    {t:'Da atuação no local', i:[
      I('Abordagem','Abordar vítima e autor de forma **segura e separadamente**, com linguagem clara e respeitosa.'),
      I('Socorro e escuta','Priorizar o socorro à vítima e fazer escuta ativa, sem julgamentos.'),
      I('Crianças e adolescentes','Não colher informações deles como testemunha. Em relato espontâneo, apenas ouvir e transcrever fielmente (POP nº 1.7.0.050/2024).'),
      I('Privacidade','A narrativa dos envolvidos não deve ser colhida em local aberto ou exposto à curiosidade pública.'),
      I('Local de crime','Preservar o local e a cadeia de custódia; repassar pela rede rádio e acionar a Perícia quando necessário.'),
      I('Prisão','Prisão em flagrante e condução à Delegacia, quando for o caso. **Não cabe TCO** em violência doméstica e familiar contra a mulher.'),
      I('Descumprimento de MPU','Prisão em flagrante (art. 24-A da Lei nº 11.340/06) – natureza **G 02.024**.')]},
    {t:'Do registro da ocorrência (REDS)', i:[
      I('FONAR','Aplicar o Formulário Nacional de Avaliação de Risco em **todos os casos**, com dados completos e verídicos. Ele é a base da Terceira Resposta.'),
      I('Naturezas e campos','Natureza secundária **U 33.004** e todos os campos parametrizados preenchidos, inclusive os contatos da vítima para as próximas respostas.'),
      I('O histórico deve conter','',[
        'relação vítima/autor, filhos e histórico de violência anterior;',
        'versão da vítima e do autor;',
        'existência e cumprimento (ou não) de medidas protetivas;',
        'condições físicas e emocionais dos envolvidos e do local;',
        'materiais apreendidos, unidade de saúde e ficha de atendimento, atuação da perícia.']),
      I('Reincidência','Indicar REDS anteriores correlatos e diligências anteriores da RpPM. Modelo de histórico: Anexo B da Instrução nº 3.05.015/2026.')]},
    {t:'Atenção', i:[
      I('Autoridades e policiais','Mesmos procedimentos, resguardadas imunidades e prerrogativas: comunicar COPOM/SOU/SOF e CPU; envolvendo policial ou agente de segurança, marcar o campo específico no REDS.'),
      I('Atividades críticas','Registro correto no CAD e no REDS, FONAR em todos os casos e atendimento humanizado, sem vitimização secundária.')]}
   ]},

 { id:'vd2', titulo:'Violência doméstica – Segunda Resposta (visita tranquilizadora)', norma:'POP nº 1.03.059/2026 – EMPM', ref:[{k:'d011',p:'1-4'}], icone:'🏠',
   palavras:'visita tranquilizadora segunda resposta violência doméstica 72 horas',
   secoes:[
    {t:'Do objetivo', i:[
      I('Finalidade','Realizar a visita tranquilizadora à vítima em até **72 horas** após o atendimento inicial.'),
      I('Quem executa','Preferencialmente a **mesma equipe** que atendeu a ocorrência, para que a vítima não precise relatar tudo de novo (evitar a revitimização).')]},
    {t:'Do planejamento (P3 da Unidade)', i:[
      I('Seleção','Selecionar os casos de Primeira Resposta registrados e organizar a demanda.'),
      I('Distribuição','Distribuir as visitas priorizando a equipe que fez o registro original, buscando alcançar o maior número possível de casos.')]},
    {t:'Da visita no local', i:[
      I('Contato','Localizar a vítima pelos contatos informados e apresentar o objetivo da visita.'),
      I('Verificações','Durante a visita:',[
        'condições emocionais e físicas da vítima;',
        'providências adotadas contra o autor: está preso? houve novos contatos?',
        'existência de medidas protetivas vigentes.']),
      I('Registro','REDS com natureza principal **A 20.002** (visita tranquilizadora) e secundária **U 33.004**; resumo das informações da vítima no histórico.'),
      I('Encaminhamento','Sinalizar à P3 o **risco elevado** de nova violência (relação íntima de afeto) para a Terceira Resposta.'),
      I('Encerramento','Informar à vítima que a Polícia Militar permanece à disposição.')]},
    {t:'Dos casos especiais', i:[
      I('Sem vínculo conjugal','Casos graves entre filhos e mães, netos e avós, pais e filhas podem ter a Segunda Resposta feita pela RpPM, com visitas reiteradas, orientação e encaminhamento à rede de proteção.'),
      I('Policiais militares','Se o autor e/ou a vítima for policial militar, **não cabe Segunda Resposta**: aplica-se de imediato a Terceira Resposta.')]},
    {t:'Atenção', i:[
      I('Atividades críticas','Registro correto no CAD e no REDS, atendimento humanizado e cumprimento fiel do fluxo de despacho, resposta e registro.')]}
   ]},

 { id:'crianca', titulo:'Criança e adolescente vítima ou testemunha de violência', norma:'POP nº 1.7.0.050/2024', ref:[{k:'d034',p:'2-5'}], icone:'🧒',
   palavras:'criança adolescente vítima testemunha violência eca escuta protegida conselho tutelar revitimização',
   secoes:[
    {t:'Do objetivo', i:[
      I('Finalidade','Padronizar o atendimento e **evitar a revitimização** causada pela repetição de declarações perante os órgãos de proteção.'),
      I('Resultado esperado','Registro de qualidade e encaminhamento correto, preservando integridade, saúde, privacidade e imagem da criança ou adolescente.')]},
    {t:'Do atendimento inicial', i:[
      I('Câmera Operacional Portátil','Evitar gravar a criança ou adolescente. Antes de interromper, registrar na própria câmera o motivo da interrupção.'),
      I('Comunicação','Dar ciência ao CPU/CPCia e/ou COPOM/SOU/SOF sobre a natureza do evento.'),
      I('Violência sexual','Atendimento preferencialmente por **policial militar feminina**; encaminhar ao hospital de referência.'),
      I('Postura','Linguagem compatível com a idade; permitir que se expresse livremente, inclusive que fique em silêncio; respeitar costumes de povos e comunidades tradicionais.'),
      I('Responsável','No flagrante, identificar um responsável para acompanhar o registro. Na falta, acionar o Conselho Tutelar ou a Assistência Social.'),
      I('Saúde','Verificar a necessidade de atendimento médico na rede pública e perguntar apenas o mínimo necessário, priorizando informações do responsável.')]},
    {t:'Durante o registro', i:[
      I('Perguntas','**Não fazer perguntas diretas** sobre o fato. Em relato espontâneo, ouvir sem interromper e transcrever da mesma forma que foi dito.'),
      I('Separação do autor','Conduzir a vítima em **veículo distinto** do autor e impedir qualquer contato, até visual, com ele ou com quem a intimide.'),
      I('Local','Registrar em local discreto; os adultos não devem narrar os fatos diante da criança nem em local público.'),
      I('Desacompanhada','A criança tem direito ao registro mesmo sozinha: ater-se ao relato espontâneo e comunicar o Conselho Tutelar pelo REDS.')]},
    {t:'Dos encaminhamentos', i:[
      I('Rede de proteção','Encaminhar vítima, familiares e testemunhas ao Conselho Tutelar (CREAS ou congêneres) para medidas protetivas.'),
      I('Flagrante','Encaminhar à DEPCA, onde houver, ou à Delegacia de Plantão, para onde também vai o autor.'),
      I('Afastamento do agressor','Em município sem comarca e sem delegado disponível, o policial pode afastar o agressor do lar e deve comunicar o juiz em até **24 horas**.'),
      I('Risco à vida','Fornecer transporte até o serviço de acolhimento ou local seguro, detalhando a situação no histórico do REDS.')]}
   ]},

 { id:'fundada', titulo:'Fundada suspeita – busca pessoal, veicular e domiciliar', norma:'POP nº 1.3.0.041 (Memorando nº 30.102.2/2022 – EMPM)', ref:[{k:'d048',p:'3-10'}], icone:'🔎',
   palavras:'fundada suspeita busca pessoal veicular domiciliar abordagem entrada em domicílio justa causa baculejo enquadro',
   secoes:[
    {t:'Do fundamento legal', i:[
      I('CPP, arts. 240 e 244','A busca pessoal independe de mandado em caso de prisão, de **fundada suspeita** ou quando determinada no curso de busca domiciliar.'),
      I('Justa causa','Indícios e circunstâncias concretas de que a pessoa está com drogas, armas, produto de crime ou objetos que constituam corpo de delito, com urgência na medida.'),
      I('Validade da prova','Mesmo encontrando material ilícito, é preciso registrar no REDS as circunstâncias concretas que geraram a suspeita.')]},
    {t:'Das situações que fundamentam a busca pessoal', i:[
      I('Exemplos do POP','Entre outras situações:',[
        'flagrante presenciado ou perseguição logo após o fato;',
        'características ou objetos que façam presumir a autoria;',
        'objetos de aparência ilícita ou volumes sob as vestes;',
        'descarte de material ou movimentos bruscos ao ver a polícia;',
        'fuga, mudança de direção ou desobediência à ordem de parada;',
        'características iguais às informadas no acionamento.']),
      I('Somente somados','Nervosismo, local conhecido pelo crime ou pessoa reincidente só valem **junto com outros elementos concretos**.'),
      I('Evitar','Fundamentar apenas em denúncia anônima ou no tirocínio policial.'),
      I('Celular','Acesso ao conteúdo só com **ordem judicial ou autorização expressa** do usuário.')]},
    {t:'Da busca domiciliar', i:[
      I('Regra','Sem consentimento do morador, só com mandado ou com **fundadas razões objetivas** de flagrante, desastre ou para prestar socorro.'),
      I('Situações específicas','Atenção a três casos:',[
        'fuga para o imóvel: exige certeza de que o autor entrou no local;',
        'crime permanente (ex.: tráfico): indícios mínimos de flagrante naquele momento;',
        'consentimento: gravação audiovisual ou termo assinado (Modelo 26 da ICC nº 02/2014), com testemunhas.']),
      I('Exemplos de fundadas razões','Monitoramento prévio pela Inteligência, campana com movimentação típica, flagrante iniciado fora com fuga para o imóvel, porta aberta com atividade ilícita visível, gritos de socorro.')]},
    {t:'Do registro no REDS', i:[
      I('Busca pessoal ou veicular','Descrever a situação de suspeição, o local exato onde o material estava, o policial que o encontrou e as características e o acondicionamento do material.'),
      I('Busca domiciliar','Detalhar:',[
        'cômodo e local imediato onde o objeto estava (com foto, se possível);',
        'se todos os ocupantes tinham acesso ao local;',
        'quantas pessoas estavam presentes e quem assumiu a propriedade;',
        'qual policial encontrou e apreendeu o objeto.']),
      I('Sem material ilícito','A abordagem pode ser registrada, indicando a fundada suspeita e qualificando o abordado.')]},
    {t:'Atenção', i:[
      I('Erros a evitar','Histórico com informações insuficientes sobre a suspeita e a localização do material.'),
      I('Boa prática','Outro integrante da equipe lê o histórico antes de encerrar o REDS.')]}
   ]},

 { id:'celular', titulo:'Bloqueio de tela e rastreamento de celular via QAPP e bloqueio do aparelho via Cbloc', norma:'POP nº 1.03.061/2026 – EMPM', ref:[{k:'d014',p:'1-4'},{k:'d008',p:'1-2'}], icone:'📱',
   palavras:'celular roubado furtado bloqueio rastreio rastreamento qapp cbloc imei',
   secoes:[
    {t:'Do objetivo e do procedimento', i:[
      I('Finalidade','Estabelecer o bloqueio de tela e o rastreamento de celulares (via QAPP) e o bloqueio total do aparelho (via Cbloc) em ocorrências de furto ou roubo.'),
      I('Aplicação','Policial militar que atende presencialmente a vítima ou o solicitante.'),
      I('Vigência','Enquanto o Cbloc não bloquear o aparelho automaticamente após o registro do REDS.')]},
    {t:'Do bloqueio de tela e rastreamento (via QAPP)', i:[
      I('Verificação inicial','Perguntar à vítima se tem interesse no bloqueio de tela e no rastreamento.'),
      I('Acesso','QAPP com login e senha funcionais › "Bloqueio de Celular" › número do telefone do solicitante.'),
      I('Requisitos','O bloqueio de tela só funciona se:',[
        'o aparelho tiver sistema operacional **Android**;',
        'o acesso remoto estiver previamente configurado.']),
      I('Rastreamento','Pela opção "Rastreio de Celular":',[
        'com êxito: contatar o Despachador do COPOM/SOU/SOF para avaliar o empenho de recurso;',
        'em área de outra Fração: o Despachador aciona o COPOM/SOU/SOF responsável;',
        'sem retorno de localização: prosseguir com o boletim de ocorrência.'])]},
    {t:'Do bloqueio total do aparelho (via Cbloc)', i:[
      I('Momento','Após a confecção do boletim de ocorrência, perguntar se o solicitante deseja o bloqueio total (pelo número ou pelo IMEI).'),
      I('Canais de acesso','Duas opções:',[
        'portal Emergência/MG (site, Telegram ou MG App) › "Polícia Militar (190)" › "Bloquear Celular Roubado";',
        'diretamente no site do Cbloc (cbloc.seguranca.mg.gov.br).']),
      I('Bloqueio autônomo','Se o solicitante preferir fazer sozinho, orientá-lo sobre os canais oficiais e os procedimentos corretos.')]},
    {t:'Das atividades críticas e orientações à vítima', i:[
      I('Consentimento','Confirmar de forma inequívoca a vontade do solicitante antes de qualquer procedimento.'),
      I('Dados necessários','Conferir antes o número do telefone e o IMEI, para evitar bloqueios indevidos.'),
      I('Natureza da medida','O bloqueio de tela é **preventivo**, para proteger dados pessoais, e **não substitui** o boletim de ocorrência.'),
      I('Limitações','O rastreamento tem limitações tecnológicas: não gerar expectativa de localização ou recuperação.'),
      I('Sistemas oficiais','Usar apenas o QAPP (com credenciais próprias) e o Cbloc, respeitando a proteção de dados do cidadão.'),
      I('Recuperação e desbloqueio','Se o aparelho for recuperado:',[
        'o desbloqueio é responsabilidade exclusiva do proprietário;',
        'ele pode desbloquear com o código de segurança, biometria ou reconhecimento facial.'])]},
    {t:'Do registro administrativo', i:[
      I('Boletim de ocorrência','Todo bloqueio de tela, rastreamento ou bloqueio total deve ser **mencionado no boletim de ocorrência**.')]}
   ]},

 { id:'linha', titulo:'Uso e comercialização de cerol e linha cortante', norma:'POP nº 1.03.062/2026', ref:[{k:'d013',p:'1-6'}], icone:'🪁',
   palavras:'cerol linha cortante linha chilena pipa papagaio',
   secoes:[
    {t:'Do enquadramento', i:[
      I('Base legal','Lei Estadual nº 23.515/2019, que veda o uso e o comércio de linhas cortantes (cerol, linha chilena, linha indonésia).'),
      I('Conceito','Linha produzida para esse fim ou modificada (ex.: com cerol) que tenha poder de corte.'),
      I('Natureza','Soltar pipa com linha cortante, por si só, **não é crime**, mas é infração administrativa: o material **sempre é apreendido**.')]},
    {t:'Dos procedimentos gerais', i:[
      I('Abordagem','Considerar a condição de criança ou adolescente, quando for o caso.'),
      I('Verificação','Pedir que a pipa seja recolhida ao solo. **É proibido cortar ou arrebentar a linha com a pipa no ar.**'),
      I('Sem linha cortante','Explicar o motivo, agradecer a colaboração e voltar ao patrulhamento.'),
      I('Criança ou adolescente','Qualificar o responsável legal e comunicar o Conselho Tutelar (encaminhamento do BO pela UEOp).')]},
    {t:'Do uso em espaço público comum (infração administrativa)', i:[
      I('Conceito','Área de lazer de livre acesso, afastada de vias, redes elétricas, edificações e aeroportos.'),
      I('Providências','Na constatação:',[
        'qualificar o abordado e, se necessário, o representante legal;',
        'arrecadar o material e lavrar BO com natureza **A 99.000**;',
        'registrar no histórico que a abordagem foi para verificar linha cortante;',
        'orientar a emissão e o pagamento do DAE (Res. nº 4.288/2011-SEF) e registrar a orientação;',
        'destinar o BO ao Comandante da Unidade e o material à CREDS-TC.'])]},
    {t:'Do uso com perigo à vida ou à saúde de outrem', i:[
      I('Conceito','Espaço de circulação de pessoas e veículos, onde a prática se torna perigosa.'),
      I('Providências','Voz de prisão (ou apreensão) e apreensão do material; natureza principal **B 01.132** e secundária A 99.000.'),
      I('Adulto','TCO, material para a CREDS-TC e registro encaminhado ao JECRIM.'),
      I('Criança ou adolescente','BO; adolescente conduzido à autoridade policial e criança ao Conselho Tutelar ou aos responsáveis.'),
      I('Histórico','Descrever de forma objetiva as circunstâncias do perigo e orientar o DAE.'),
      I('Outros crimes','Lesão corporal, homicídio etc.: seguir a DIAO para a natureza específica.')]},
    {t:'Da comercialização', i:[
      I('Verificação','Pedir a apresentação dos carretéis ou similares.'),
      I('Constatado o comércio','Qualificar o comerciante, apreender os materiais, BO com natureza A 99.000 destinado ao Comandante, material para a CREDS-TC e orientação sobre o DAE.')]}
   ]},

 { id:'migrantes', titulo:'Atendimento a pessoas migrantes, refugiadas, apátridas e diásporas', norma:'POP nº 1.03.057/2026 – EMPM', ref:[{k:'d009',p:'1-8'}], icone:'🌎',
   palavras:'migrante refugiado imigrante estrangeiro apátrida venezuelano haitiano documento',
   secoes:[
    {t:'Dos princípios fundamentais e direitos', i:[
      I('Igualdade de direitos','Migrantes e refugiados têm os mesmos direitos e garantias fundamentais da população brasileira (saúde, educação, segurança etc.), independentemente da situação migratória.'),
      I('Humanização','A migração é tratada sob a ótica dos direitos humanos, com foco na proteção da vida e da dignidade.'),
      I('Vulnerabilidade','Esse público tem capacidade de defesa reduzida por fatores estruturais e individuais: a atuação deve ser sensível e protetiva.'),
      I('Lei penal','A legislação penal brasileira se aplica a todos os fatos ocorridos no território nacional, qualquer que seja a nacionalidade.')]},
    {t:'Dos conceitos e da terminologia', i:[
      I('Migrante x turista','O migrante pretende fixar residência ou permanecer por longo período; o turista viaja por curto prazo.'),
      I('Refugiado','Pessoa com fundado temor de perseguição (raça, religião, nacionalidade, grupo social, política) ou que foge de grave violação de direitos humanos.'),
      I('Apátrida e diáspora','Apátrida não é reconhecido como nacional por nenhum Estado; diáspora é a dispersão de um povo que mantém vínculos com a terra de origem.'),
      I('Terminologia correta','Nunca usar "migrante ilegal". O correto é **"situação migratória regular ou irregular"**.')]},
    {t:'Da documentação', i:[
      I('Ausência de documento','**Não é crime** e não justifica, por si só, condução coercitiva.'),
      I('Documentos válidos','Documento provisório (ex.: protocolo de refúgio) ou definitivo (ex.: Carteira de Registro Nacional Migratório) garantem os direitos básicos.')]},
    {t:'Das prisões e conduções', i:[
      I('Procedimentos','Ao prender ou conduzir:',[
        'pedir passaporte, visto ou protocolo de solicitação de refúgio;',
        'informar os motivos da prisão e os direitos; garantir intérprete sempre que possível;',
        'conduzir à Delegacia nos flagrantes ou quando não for possível identificar o abordado, informando a nacionalidade.']),
      I('Identificação','Recusa de dados: natureza secundária **G 08.068**; documento falso: **G 01.304**.'),
      I('Registro','BO com nacionalidade e status migratório; Alvo do evento "Pessoa imigrante e/ou refugiado (0132)"; natureza **U 33.031** quando houver prisão ou apreensão.'),
      I('Competência','Procedimentos migratórios são exclusivos da **Polícia Federal**. Mandado de prisão em aberto: a prisão ocorre normalmente.')]},
    {t:'Das vítimas, testemunhas e solicitantes', i:[
      I('Escuta qualificada','Atenção a tráfico de pessoas, trabalho análogo à escravidão e violência doméstica; acionar o Disque 100 e a rede de apoio.'),
      I('Atendimento','Nunca exigir documento como condição de atendimento; garantir socorro e transporte a unidades de saúde como a qualquer cidadão.'),
      I('Recusa de atendimento','Em urgência: omissão de socorro (**B 01.135**). Por ser migrante: Lei nº 7.716/1989 (racismo).'),
      I('Casos especiais','Comunicar o Consulado quando necessário; menor desacompanhado: ECA, Conselho Tutelar e Delegacia especializada; acolhimento preferencialmente por policial do mesmo gênero.')]}
   ]},

 { id:'ciber', titulo:'Crimes cibernéticos – atendimento e registro', norma:'POP nº 1.8.0.051/2024 – EMPM', ref:[{k:'d033',p:'3-9'}], icone:'💻',
   palavras:'crime cibernético golpe pix estelionato internet whatsapp invasão dispositivo fraude virtual criptomoeda',
   secoes:[
    {t:'Do teleatendimento', i:[
      I('Orientação imediata','Orientar a vítima a contatar o **banco** para bloquear contas e cartões e a **não apagar** nenhuma prova digital.'),
      I('Flagrante','Gerar a chamada e avaliar o envio de equipe; em regra, a vítima é orientada a ir à unidade policial mais próxima.'),
      I('Fora de flagrante','Orientar o registro na unidade policial (PM ou PC) mais próxima do local do fato.')]},
    {t:'Do registro do boletim de ocorrência', i:[
      I('Qualificação','Constar **CPF e e-mail** da vítima, essenciais nesses crimes.'),
      I('Natureza','Indicar o crime principal e as naturezas subjacentes. Não há invasão de dispositivo (art. 154-B CP) quando a própria vítima, induzida a erro, executa as ações.'),
      I('Modo da ação','"MEIO ELETRÔNICO (INTERNET OU SMS)" e, na descrição, o ambiente: e-mail, rede social, aplicativo etc.'),
      I('Provas digitais','Detalhar no histórico:',[
        'telefone, URL do perfil ou do site, e-mail, **chave PIX** ou conta bancária;',
        'transcrição das mensagens relevantes (escritas ou verbais);',
        'logs e metadados das contas Google, Apple ou Samsung, quando possível.']),
      I('Prints','Inserir no REDS (menu Materiais). Em aplicativos de mensagem, **excluir o contato da agenda antes do print** para aparecer o número.')]},
    {t:'Das perguntas à vítima', i:[
      I('Modus operandi','Pediu para clicar em link? Usou engenharia social? O dispositivo foi invadido? Alguém teve acesso a ele ou às senhas/seed phrases?'),
      I('Meio de comunicação','WhatsApp, Telegram, ligação, SMS, grupos, sites, redes sociais, e-mail ou outro.'),
      I('Dados do suspeito','Nomes (intermediários ou empresas), telefone, chave PIX, site, perfil, nome do grupo e e-mail.')]},
    {t:'Dos criptoativos', i:[
      I('Informações a registrar','Quando houver criptomoedas:',[
        'endereço da carteira da vítima e corretora (exchange) utilizada;',
        'carteira (MetaMask, Exodus, Trust etc.) e token (BTC, ETH, USDT…);',
        'valor na criptomoeda e aproximado em reais, número de transações;',
        'endereço de destino suspeito e extrato da transação anexado.'])]}
   ]},

 { id:'advogado', titulo:'Ocorrências policiais que envolvam advogados', norma:'POP nº 1.3.0.043 (Memorando nº 30.074.2/2022 – EMPM)', ref:[{k:'d046',p:'3-10'}], icone:'⚖️',
   palavras:'advogado oab prerrogativas defensor preso contato reservado algema',
   secoes:[
    {t:'Dos direitos do advogado', i:[
      I('Constituição Federal','O preso tem direito à assistência de advogado (art. 5º, LXIII).'),
      I('Estatuto da OAB (art. 7º)','Destaques:',[
        'inviolabilidade do escritório e dos instrumentos de trabalho;',
        'comunicar-se com o cliente **pessoal e reservadamente, mesmo sem procuração**;',
        'presença de representante da OAB quando preso por motivo ligado à advocacia.'])]},
    {t:'Do advogado como defensor', i:[
      I('Tratamento','Cordial e adequado ao exercício da advocacia; pedir a **identificação profissional** (OAB física ou digital).'),
      I('Aceitação','Informar ao envolvido que um advogado se apresentou e confirmar se ele aceita ser assistido.'),
      I('Segurança em primeiro lugar','Se o local não for seguro, o contato ocorre assim que a causa impeditiva cessar; descrever o motivo no REDS.'),
      I('Aquartelamento','Acesso restrito aos locais necessários ao exercício da profissão.'),
      I('Algemas','Somente se necessárias para impedir fuga ou agressão (inclusive contra o próprio advogado).'),
      I('Registro','Qualificar o advogado como "defensor" no REDS e descrever o contato com o cliente.')]},
    {t:'Do advogado como vítima', i:[
      I('Atendimento','Garantir a segurança do local e priorizar o socorro; a busca dos autores fica, se possível, com outra equipe.'),
      I('Acolhimento','Tranquilizar a vítima, evitar revitimização e exposição a populares e imprensa; impedir contato com o autor.'),
      I('Comunicações','Perguntar se deseja avisar algum familiar; se o fato tiver relação com a profissão, o COPOM comunica a OAB.')]},
    {t:'Do advogado suspeito', i:[
      I('Abordagem','Conforme MTP 01 e 02. Informar ao abordado que os atos da abordagem serão realizados; busca pessoal quando houver fundada suspeita.'),
      I('Prisão','Constatados autoria e materialidade, voz de prisão garantindo direitos, sigilo profissional e integridade física e moral.'),
      I('OAB','Prisão no exercício profissional: avisar a Seccional da OAB pelo COPOM.')]},
    {t:'Atenção', i:[
      I('Consulta da inscrição','oabmg.org.br (Minas Gerais) ou cna.oab.org.br (qualquer estado).'),
      I('Erros a evitar','Exigir procuração; não pedir a identidade profissional; permitir contato vítima/autor por ser advogado; não informar ao envolvido que um advogado se apresentou.')]}
   ]},

 { id:'blitz', titulo:'Segurança dos policiais militares em blitz e veículos em fuga', norma:'Memorando nº 30.058.3/2023 – EMPM', ref:[{k:'d039',p:'1-2'},{k:'d057'}], icone:'🚓',
   palavras:'blitz abordagem a veículo fuga perseguição disparo contra veículo segurança cones',
   secoes:[
    {t:'Do planejamento e da montagem do dispositivo', i:[
      I('Prioridade','A segurança na instalação do dispositivo, com sinalização **física, visual e sonora**.'),
      I('Avaliação do local','Antes de montar, observar:',[
        'segurança da via, condições de tráfego, visibilidade e iluminação;',
        'possibilidades de evasão e índices de criminalidade da área.']),
      I('Execução','Posicionamento técnico de cones, cavaletes e viaturas, com cada integrante na sua função, o que reforça a ostensividade e protege a equipe.')]},
    {t:'Da evasão', i:[
      I('Perseguição','Não é proibida quando o condutor desobedece à ordem de parada ou para e depois foge.'),
      I('Análise do comandante','Avaliar se os recursos humanos e logísticos permitem iniciar a perseguição.'),
      I('Comunicação','Pedir **prioridade na rede rádio** e difundir as informações às demais equipes de serviço.')]},
    {t:'Do disparo contra veículos', i:[
      I('Regra','**Não atirar contra veículos em fuga.**'),
      I('Exceção','Somente com risco grave e iminente à vida do policial ou de terceiros (ex.: atropelamento ou acidente intencional, veículo usado como "arma") e como única opção.')]},
    {t:'Da supervisão', i:[
      I('Comandantes','Intensificar treinamentos de proteção da tropa e analisar os locais planejados para blitz.'),
      I('Fiscalização','Blitz, cerco, bloqueio e interceptação devem ser fiscalizados e supervisionados pelos respectivos comandos.')]}
   ]},

 { id:'cannabis', titulo:'Porte de Cannabis para consumo pessoal – nova natureza', norma:'Memorando nº 30.002.3/2026 – EMPM', ref:[{k:'d007',p:'1-2'}], icone:'🌿',
   palavras:'maconha cannabis porte consumo pessoal usuário droga I 04.500',
   secoes:[
    {t:'Da atualização', i:[
      I('Nova natureza','O Memorando nº 30.066.2-25/EMPM (02/12/2025) criou na DIAO a natureza **I 04.500 – Porte de Cannabis sativa para consumo próprio**, já disponível no REDS.'),
      I('O que muda','O POP nº 1.08.049 previa a natureza I 99.000 para esses casos; agora deve ser usada a I 04.500.')]},
    {t:'Das determinações', i:[
      I('Difusão','Divulgar amplamente a atualização do POP nº 1.08.049.'),
      I('Treinamento','Tema previsto para Treinamento Tático em todas as Unidades e Frações.'),
      I('Guia de procedimentos','Até a retificação da DIAO para a natureza I 04.500, o **POP nº 1.08.049** é o guia principal.')]},
    {t:'Atenção', i:[
      I('Acervo','O texto completo do POP nº 1.08.049 não está no acervo deste site; consulte-o para os demais procedimentos.')]}
   ]},

 { id:'seguranca', titulo:'É preciso voltar pra casa – Diretriz de Segurança para o Emprego Operacional', norma:'Diretriz nº 3.02.007/2024 – CG', ref:[{k:'d023',p:'8-19'}], icone:'🦺',
   palavras:'segurança policial colete epi equipamento proteção voltar pra casa checklist cinto',
   secoes:[
    {t:'Do objetivo', i:[
      I('Finalidade','Implementar uma cultura de segurança pessoal e coletiva entre os policiais militares.'),
      I('Objetivo último','A **preservação da vida** do policial militar: "É preciso voltar pra casa".')]},
    {t:'Do contexto', i:[
      I('Risco inerente','A atividade policial expõe a lesões graves e morte; a segurança é base para o trabalho.'),
      I('Histórico na PMMG','O cinto de segurança é obrigatório desde o Memorando nº 4.027/1993-EMPM.'),
      I('Normas nacionais','Portaria Interministerial nº 4.226/2010 e Lei nº 13.675/2018 garantem equipamentos de proteção ao policial.')]},
    {t:'Dos princípios e objetivos', i:[
      I('Princípios','Segurança como valor fundamental; proatividade dos comandantes no zelo com o subordinado; correção de atitudes; não banalização do risco.'),
      I('Objetivos','O que se busca:',[
        'extinguir mortes e lesões graves por não uso ou mau uso de equipamentos de proteção;',
        'promover a cultura de segurança no trabalho;',
        'treinar todo o efetivo no uso correto dos equipamentos.'])]},
    {t:'Dos hábitos', i:[
      I('Tropa','Fazer o **checklist** dos equipamentos de proteção individual e coletiva do serviço e evitar riscos exagerados e desnecessários.'),
      I('Comandantes','Conferir os próprios equipamentos e **fiscalizar** o uso correto pela equipe.'),
      I('Comandante da guarnição','É o responsável direto pela proteção dos seus subordinados.'),
      I('Feedback','Relatar quais equipamentos protegem melhor e propor melhorias nos protocolos.')]},
    {t:'Atenção', i:[
      I('Desdobramentos','O Memorando ADO nº 62/2024 prevê checklist antes de assumir o serviço, o kit de APH Tático como equipamento de proteção e estudo de caso obrigatório em mortes ou lesões graves em serviço.')]}
   ]},
 { id:'rua', titulo:'Abordagem policial a pessoa em situação de rua', norma:'POP nº 1.03.054/2025 – EMPM', ref:[{k:'d219',p:'1-6'},{k:'d055',p:'110-112'}], icone:'🏚️',
   palavras:'situação de rua morador de rua mendigo andarilho pedinte população de rua pertences abrigo improvisado centro pop pernoite ocupação espaço público calçada marquise',
   secoes:[
    {t:'Do objetivo', i:[
      {r:'Finalidade', t:'Orientar a atuação em eventos com pessoa em situação de rua, com foco na **garantia dos direitos fundamentais** e no respeito à dignidade humana.'},
      {r:'Abordagem não é busca pessoal', t:'Abordagem é qualquer contato do policial decorrente do serviço e **não depende de fundada suspeita**. A busca pessoal, sim.'},
      {r:'Premissa', t:'Preservar a vida e a integridade física da pessoa em situação de rua, com **tratamento humanizado e não violento**.'},
      {r:'Proibido', t:'É proibido o **recolhimento forçado de bens e pertences** e a **remoção ou transporte compulsório** da pessoa (STF, ADPF 976).'} ]},
    {t:'Da abordagem', i:[
      {r:'Segurança', t:'Primar pela segurança da equipe e ter cautela: há possibilidade de **surto por doença mental ou uso de drogas**.'},
      {r:'Respeito', t:'Abordar a pessoa (vítima, autor ou suspeito) com respeito e profissionalismo. **Estar em situação de rua, por si só, não é motivo de suspeição.**'},
      {r:'Comunicação', t:'Falar com clareza, pois pode haver dificuldade de compreensão, e **explicar o motivo e o desdobramento** da ação policial.'},
      {r:'Encaminhamento', t:'Avaliar a vulnerabilidade e encaminhar aos órgãos de assistência social **quando houver interesse manifesto** da pessoa.'} ]},
    {t:'Da busca pessoal', i:[
      {r:'Quando', t:'Somente com **fundada suspeita** ou em flagrante de infração penal (MTP 02 e Memorando nº 30.102.2/22 – EMPM).'},
      {r:'Abrigo improvisado', t:'O domicílio improvisado é **equiparado a moradia**: observar as regras de proteção do domicílio.'},
      {r:'Cuidados', t:'Ter cuidado com os objetos pessoais e usar **luvas de procedimento** (biossegurança).'},
      {r:'Registro', t:'Preferencialmente registrar a abordagem no REDS, com os elementos que a motivaram e as medidas adotadas.'} ]},
    {t:'Quando é autor ou vítima', i:[
      {r:'Autor', t:'Prender em flagrante seguindo os procedimentos legais e a DIAO. No REDS, marcar **"O envolvido é pessoa em situação de rua?" = sim** (aba Dados Pessoais, menu Envolvidos).',
        s:['conferir a qualificação, pois pode não haver documento;','não apreendidos os pertences, indicar **depositário fiel** e o local de guarda.']},
      {r:'Vítima ou solicitante', t:'**Priorizar o socorro**, evitar exposição desnecessária e marcar no REDS o Alvo do Evento **"Pessoa em Situação de Rua (0117)"**.',
        s:['orientar sobre a rede de proteção;','violência contra a mulher: UPA, hospital de referência, delegacia especializada, Defensoria e Conselho Tutelar (menores);','homicídio tentado, latrocínio e crimes sexuais: NAVCV, se houver.']} ]},
    {t:'Da ocupação do espaço público', i:[
      {r:'Conflito de direitos', t:'Se a ocupação impedir direito de outra pessoa (garagem, acesso de clientes a comércio, brinquedos de praça):',
        s:['realizar a abordagem;','sopesar os direitos em conflito;','explicar que a ocupação não pode impedir o direito de terceiros e determinar que **realoque seus pertences**;','havendo infração penal, adotar as medidas e registrar no REDS conforme a DIAO.']},
      {r:'Apoio a prefeitura ou outro órgão', t:'Não recolher bens (salvo instrumento ou produto de crime), não remover a pessoa à força, garantir que nenhum agente faça apreensão sem respeito à dignidade e à legalidade, e dialogar.',
        s:['registrar BOS **Y 10.008** (cobertura a prefeituras) ou **Y 10.999** (outros órgãos).']},
      {r:'Encaminhamento social', t:'Se a pessoa deseja e precisa de apoio: orientar ao **Centro POP** ou serviço social do município e registrar BOS **A 01.000 – Assistência de pessoa indigente**.'} ]}
   ]},
],


/* ---------- Checklists de ocorrência ---------- */
checklists: [
 { id:'ck-surto', titulo:'Pessoa em surto de saúde mental', ref:[{k:'d199',p:'2-5'}], itens:[
  'Avaliei o risco iminente à vida ou à integridade',
  'Isolei o local e mantive distância segura (arma branca: 6,4 m)',
  'COPOM acionou SAMU 192 (ou Bombeiros, sem SAMU)',
  'Priorizei a verbalização',
  'Contenção física só se indispensável e pelo tempo necessário',
  'Incidente crítico: comuniquei COPOM e CPU (avaliar BOPE)',
  'Registrei acionamentos, horários, profissionais e tempo de espera',
  'Demora ou recusa da saúde: comuniquei o superior imediato',
  'REDS com riscos, órgãos acionados, medidas e desfecho']},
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
  'Contato descrito no histórico']},
 { id:'ck-rua', titulo:'Pessoa em situação de rua', ref:[{k:'d219',p:'2-6'}], itens:[
  'Abordei com respeito: estar na rua não é motivo de suspeição','Considerei risco de surto ou uso de drogas (segurança da equipe)','Expliquei o motivo e o desdobramento da ação',
  'Busca pessoal só com fundada suspeita ou flagrante, com luvas','Não recolhi pertences nem removi a pessoa à força (ADPF 976)','Abrigo improvisado tratado como moradia',
  'Pertences não apreendidos: depositário fiel indicado','REDS: marquei "pessoa em situação de rua" (envolvido) ou Alvo 0117 (vítima)','Encaminhei ao Centro POP / assistência social, se ela quis']},
],

/* ---------- Perguntas frequentes (respostas com base no acervo) ---------- */
faq: [
 { p:'Como agir na abordagem a pessoa idosa?', chaves:'idoso idosa velho velhinho terceira idade estatuto do idoso 60 anos abandonado sozinho',
   r:'Pessoa idosa é quem tem **60 anos ou mais** (Estatuto do Idoso, Lei nº 10.741/03), com prioridade absoluta na proteção. Na intervenção: observar a **idade e as condições de saúde**; sempre que possível, garantir o **acompanhamento por familiar** ou pessoa indicada por ela; fazer a busca pessoal **sem constrangimentos desnecessários**; e informar o idoso sobre a condução (local e providências). O acervo não tem POP específico para idoso abandonado: a norma de referência é o Estatuto do Idoso.',
   ref:[{k:'d055',p:'110'}]},
 { p:'Como agir com morador de rua ocupando calçada ou porta de comércio?', chaves:'morador de rua mendigo situação de rua calçada porta loja comércio garagem ocupação retirar pertences',
   r:'Realizar a abordagem, **sopesar os direitos em conflito** e explicar que a ocupação não pode impedir o direito de terceiros, determinando que **realoque seus pertences**. É **proibido recolher pertences à força ou remover a pessoa compulsoriamente** (STF, ADPF 976). Havendo infração penal, adotar as medidas e registrar no REDS.',
   ref:[{k:'d219',p:'4-5'}]},
 { p:'Quem deve atender pessoa em surto de saúde mental?', chaves:'surto saúde mental psiquiátrico samu atender quem atende',
   r:'O atendimento cabe **prioritariamente ao SAMU 192** e, na ausência dele, ao Corpo de Bombeiros. A PM é empenhada quando há **risco iminente** à vida ou à integridade física, sempre com acionamento simultâneo da saúde, ou quando os profissionais de saúde pedem apoio. Sem risco iminente, a equipe isola o local, mantém distância e pede ao COPOM o acionamento do serviço de saúde.', ref:[{k:'d199',p:'1-3'}]},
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
 'aph':'atendimento pré-hospitalar', 'surto':'surto saúde mental', 'psiquiátrico':'saúde mental surto', 'samu':'serviço de saúde 192 samu', 'louco':'saúde mental surto', 'torniquete':'atendimento pré-hospitalar tático',
 'perseguição':'acompanhamento tático veículo fuga', 'blitz':'blitz policial operação', 'acidente':'sinistro de trânsito',
 'menor':'criança adolescente', 'de menor':'criança adolescente', 'ct':'conselho tutelar',
 'pm':'policial militar', 'flagrante':'prisão em flagrante', 'condução':'conduzido escolta', 'iml':'instituto médico legal',
 'celular':'aparelho celular telefone', 'qapp':'aplicativo qapp', 'cbloc':'bloqueio de celular',
 /* gírias e jeito de falar na rua */
 'doido':'surto saúde mental', 'doida':'surto saúde mental', 'doidão':'surto saúde mental agitação drogas', 'maluco':'surto saúde mental', 'maluca':'surto saúde mental',
 'louca':'saúde mental surto', 'pirado':'surto saúde mental', 'pirou':'surto saúde mental', 'surtado':'surto saúde mental', 'surtou':'surto saúde mental',
 'fora de si':'surto saúde mental agitação', 'transtornado':'surto saúde mental agitação', 'desequilibrado':'surto saúde mental', 'esquizofrênico':'surto saúde mental transtorno mental',
 'bipolar':'surto saúde mental transtorno mental', 'psicótico':'surto saúde mental alucinação delírio', 'delirando':'surto alucinação delírio', 'vendo coisas':'surto alucinação',
 'ouvindo vozes':'surto alucinação', 'agitado':'surto agitação', 'remédio controlado':'surto saúde mental transtorno mental', 'caps':'saúde mental caps',
 'noiado':'surto drogas usuário agitação', 'noia':'surto drogas usuário', 'chapado':'drogas usuário embriaguez', 'drogado':'drogas usuário surto', 'cracudo':'crack drogas usuário',
 'bêbado':'embriaguez', 'bebum':'embriaguez', 'mamado':'embriaguez', 'trincado':'embriaguez', 'cachaceiro':'embriaguez',
 'se matar':'suicídio tentativa de suicídio', 'suicida':'suicídio tentativa de suicídio', 'pular da ponte':'suicídio tentativa de suicídio', 'cortou os pulsos':'suicídio automutilação',
 'faca':'arma branca faca distância', 'facão':'arma branca faca', 'peixeira':'arma branca faca', 'canivete':'arma branca faca',
 'oitão':'arma de fogo revólver', 'berro':'arma de fogo', 'ferro':'arma de fogo', 'pistola':'arma de fogo', 'cano':'arma de fogo',
 'revista':'busca pessoal', 'revistar':'busca pessoal fundada suspeita', 'abordar':'abordagem busca pessoal', 'suspeito':'fundada suspeita abordagem', 'elemento':'suspeito abordagem',
 'invadir casa':'entrada em domicílio busca domiciliar', 'entrar na casa':'entrada em domicílio busca domiciliar', 'mandado':'mandado busca domiciliar',
 'briga de casal':'violência doméstica mulher', 'bateu na mulher':'violência doméstica mulher agressão', 'barraco':'violência doméstica discussão', 'marido':'violência doméstica mulher',
 'ex':'violência doméstica medida protetiva', 'namorado':'violência doméstica mulher', 'esposa':'violência doméstica mulher', 'companheiro':'violência doméstica mulher',
 'briga':'vias de fato lesão corporal rixa', 'porradaria':'rixa vias de fato tumulto', 'quebra-pau':'rixa vias de fato tumulto', 'pancadaria':'rixa vias de fato tumulto',
 'mendigo':'pessoa em situação de rua', 'morador de rua':'pessoa em situação de rua', 'andarilho':'pessoa em situação de rua', 'pedinte':'pessoa em situação de rua',
 'velho':'idoso pessoa idosa', 'velhinho':'idoso pessoa idosa', 'idoso abandonado':'idoso vulnerável abandono', 'abandonado':'abandono vulnerável',
 'criança':'criança adolescente', 'moleque':'adolescente criança', 'pivete':'adolescente', 'novinho':'adolescente criança', 'aluno':'adolescente criança escola',
 'sumiu':'pessoa desaparecida desaparecimento', 'desaparecido':'pessoa desaparecida desaparecimento',
 'corpo':'encontro de cadáver morte', 'cadáver':'encontro de cadáver', 'presunto':'encontro de cadáver',
 'som alto':'perturbação do sossego som automotivo', 'paredão':'perturbação do sossego som automotivo', 'festa':'perturbação do sossego',
 'fugiu':'fuga acompanhamento veículo', 'fuga':'acompanhamento veículo fuga perseguição', 'perseguir':'perseguição fuga acompanhamento', 'acompanhamento':'perseguição fuga veículo',
 'racha':'competição não autorizada veículo', 'grau':'manobra perigosa motocicleta', 'moto':'motocicleta veículo',
 'assalto':'roubo', 'assaltante':'roubo', 'ladrão':'roubo furto', 'roubaram':'roubo furto', 'furtaram':'furto',
 'golpista':'estelionato golpe crime cibernético', 'clonaram':'golpe crime cibernético whatsapp', 'whats':'whatsapp golpe',
 'baseado':'maconha cannabis porte consumo', 'beck':'maconha cannabis', 'erva':'maconha cannabis', 'fininho':'maconha cannabis',
 'spray':'agente químico espargidor impo', 'pimenta':'agente químico espargidor impo', 'bala de borracha':'munição menor potencial ofensivo impo', 'choque':'dispositivo elétrico incapacitante impo',
 'algemar':'algemas uso da força', 'imobilizar':'contenção uso da força', 'segurar':'contenção', 'força':'uso da força',
 'gringo':'migrante estrangeiro', 'venezuelano':'migrante refugiado', 'haitiano':'migrante refugiado',
 'doutor':'advogado', 'adevogado':'advogado oab', 'oab':'advogado prerrogativas',
 'colete':'colete balístico equipamento proteção', 'cinto':'cinto de segurança viatura', 'blitz':'blitz policial operação'
}
};

/* Folders em linguagem simples (fácil visualização). Conteúdo resumido das mesmas normas dos temas. */
window.CONTEUDO.folders = {
  surto: { heroi: 'cabeca', intro: 'Pessoa muito agitada, confusa ou agressiva pode estar em surto. É um caso de saúde: o socorro é do SAMU. A PM garante a segurança.',
    cards: [
      { ic: 'olho', t: 'Reconheça', d: 'Agitação, fala sem sentido, vê ou ouve coisas, ameaça ou se machuca.' },
      { ic: 'ambulancia', t: 'Chame a saúde', d: 'Peça ao COPOM o SAMU 192. Sem SAMU, o Corpo de Bombeiros.' },
      { ic: 'distancia', t: 'Mantenha distância', d: 'Com faca ou objeto cortante: no mínimo 6,4 metros, de preferência abrigado.' },
      { ic: 'conversa', t: 'Converse primeiro', d: 'Fale com calma. A força só se for necessária.' },
      { ic: 'maos', t: 'Contenção', d: 'Só quando indispensável, pelo menor tempo e com a técnica certa.' },
      { ic: 'documento', t: 'Registre', d: 'Anote no REDS os riscos, quem foi acionado e o que foi feito.' } ],
    nao: ['Não encurrale nem provoque a pessoa', 'Não desista de acionar a saúde'],
    dest: 'Surto é emergência de saúde. Segurança primeiro, SAMU sempre.', norma: 'POP nº 1.03.052/2025 – EMPM' },
  vd1: { heroi: 'mulher', intro: 'Violência contra a mulher dentro de casa ou na família é crime. Toda chamada é atendida com prioridade alta.',
    cards: [
      { ic: 'telefone', t: 'Ligue 190', d: 'A vítima deve ficar em local seguro até a viatura chegar.' },
      { ic: 'separar', t: 'Separe as partes', d: 'Converse com a vítima e com o autor separadamente e com respeito.' },
      { ic: 'coracao', t: 'Socorro e escuta', d: 'Primeiro o socorro. Ouça a vítima sem julgar.' },
      { ic: 'algema', t: 'Prisão', d: 'Em flagrante, prisão e Delegacia. Não cabe TCO.' },
      { ic: 'prancheta', t: 'FONAR sempre', d: 'Aplique o formulário de avaliação de risco em todos os casos.' },
      { ic: 'casa', t: 'Privacidade', d: 'Não colha o relato na rua nem na frente de curiosos.' } ],
    nao: ['Não mande registrar pela Delegacia Virtual', 'Não pergunte às crianças como testemunhas'],
    dest: 'Descumpriu medida protetiva? É prisão em flagrante.', norma: 'POP nº 1.03.058/2026 – EMPM' },
  vd2: { heroi: 'casa', intro: 'Depois do atendimento, a PM volta para visitar a vítima de violência doméstica e verificar se ela está segura.',
    cards: [
      { ic: 'relogio', t: 'Em até 72 horas', d: 'A visita acontece em até 3 dias depois da ocorrência.' },
      { ic: 'policial', t: 'Mesma equipe', d: 'De preferência quem atendeu, para a vítima não repetir tudo.' },
      { ic: 'coracao', t: 'Como ela está?', d: 'Verifique as condições físicas e emocionais da vítima.' },
      { ic: 'cadeado', t: 'E o autor?', d: 'Está preso? Voltou a procurar? Há medida protetiva?' },
      { ic: 'alerta', t: 'Risco alto', d: 'Avise a P3 para a próxima etapa de acompanhamento.' },
      { ic: 'documento', t: 'Registre', d: 'REDS de visita tranquilizadora com o resumo da conversa.' } ],
    nao: ['Não faça a visita se autor ou vítima for policial militar: vai direto para a Terceira Resposta'],
    dest: 'A Polícia Militar continua à disposição da vítima.', norma: 'POP nº 1.03.059/2026 – EMPM' },
  crianca: { heroi: 'crianca', intro: 'Criança ou adolescente que sofreu ou viu violência precisa de proteção. Contar a história várias vezes faz sofrer de novo.',
    cards: [
      { ic: 'ouvido', t: 'Só ouça', d: 'Não faça perguntas sobre o fato. Se ela falar, escute e anote igual.' },
      { ic: 'policialf', t: 'Violência sexual', d: 'De preferência atendimento por policial feminina e ida ao hospital.' },
      { ic: 'carro', t: 'Longe do autor', d: 'Leve a vítima em outra viatura. Nem contato visual.' },
      { ic: 'familia', t: 'Responsável', d: 'Chame um responsável. Sem responsável: Conselho Tutelar.' },
      { ic: 'camera', t: 'Câmera', d: 'Evite gravar a criança. Diga na câmera por que vai interromper.' },
      { ic: 'casa', t: 'Lugar discreto', d: 'Adultos não contam o caso na frente da criança nem na rua.' } ],
    nao: ['Não peça para a criança contar o que aconteceu', 'Não deixe a vítima perto do autor'],
    dest: 'Proteger a criança é não fazê-la sofrer de novo.', norma: 'POP nº 1.7.0.050/2024' },
  fundada: { heroi: 'revista', intro: 'A busca pessoal sem mandado precisa de fundada suspeita: motivos concretos, que dá para explicar e registrar.',
    cards: [
      { ic: 'olho', t: 'Motivo concreto', d: 'Indícios reais de arma, droga ou produto de crime.' },
      { ic: 'balanca', t: 'Só com outros sinais', d: 'Nervosismo, local de crime ou passagem pela polícia não bastam sozinhos.' },
      { ic: 'celular', t: 'Celular', d: 'Ver o conteúdo só com ordem judicial ou autorização do dono.' },
      { ic: 'casa', t: 'Casa', d: 'Sem mandado, só com flagrante comprovado, desastre, socorro ou consentimento.' },
      { ic: 'camera', t: 'Consentimento', d: 'Grave em vídeo ou faça termo assinado, de preferência com testemunhas.' },
      { ic: 'documento', t: 'Registre tudo', d: 'Diga no REDS o motivo da suspeita e onde estava o material.' } ],
    nao: ['Não reviste só por denúncia anônima', 'Não reviste só pelo "tirocínio"'],
    dest: 'Sem motivo bem registrado, a prova pode ser anulada.', norma: 'Memorando nº 30.102.2/2022 – EMPM (POP nº 1.3.0.041)' },
  celular: { heroi: 'celular', intro: 'Teve o celular roubado ou furtado? A PM pode ajudar a bloquear a tela, tentar localizar e bloquear o aparelho.',
    cards: [
      { ic: 'cadeado', t: 'Bloqueio de tela', d: 'Pelo QAPP. Funciona em Android com acesso remoto já configurado.' },
      { ic: 'localizacao', t: 'Rastreamento', d: 'Se localizar, o COPOM avalia enviar uma viatura.' },
      { ic: 'documento', t: 'Faça o BO', d: 'O bloqueio protege seus dados, mas não substitui o boletim.' },
      { ic: 'bloqueio', t: 'Bloqueio total', d: 'Depois do BO, pelo Cbloc: número do telefone ou IMEI.' },
      { ic: 'telefone', t: 'Pela internet', d: 'Emergência/MG ou site do Cbloc: "Bloquear celular roubado".' },
      { ic: 'check', t: 'Confira os dados', d: 'Número e IMEI certos evitam bloquear o aparelho errado.' } ],
    nao: ['A localização nem sempre é possível: não prometa recuperar o aparelho'],
    dest: 'Recuperou o celular? Só o dono pode desbloquear.', norma: 'POP nº 1.03.061/2026 – EMPM' },
  linha: { heroi: 'pipa', intro: 'Cerol, linha chilena e outras linhas cortantes podem matar. Em Minas Gerais o uso e a venda são proibidos.',
    cards: [
      { ic: 'pipa', t: 'Pipa no ar', d: 'Peça para recolher a pipa. É proibido cortar ou arrebentar a linha no ar.' },
      { ic: 'tesoura', t: 'Apreensão', d: 'Linha cortante é sempre apreendida.' },
      { ic: 'parque', t: 'Área de lazer', d: 'Uso longe de ruas e fios: infração administrativa e BO.' },
      { ic: 'alerta', t: 'Perigo a pessoas', d: 'Em ruas e locais com gente: voz de prisão. Adulto: TCO.' },
      { ic: 'crianca', t: 'Criança ou adolescente', d: 'Chame o responsável e comunique o Conselho Tutelar.' },
      { ic: 'loja', t: 'Venda', d: 'Comércio de linha cortante: apreender e registrar BO.' } ],
    nao: ['Não corte a linha com a pipa no ar'],
    dest: 'Linha cortante mata. Pipa só com linha comum.', norma: 'POP nº 1.03.062/2026 – EMPM' },
  migrantes: { heroi: 'globo', intro: 'Migrantes e refugiados têm os mesmos direitos de qualquer brasileiro, e a lei penal vale para todos no Brasil.',
    cards: [
      { ic: 'documento', t: 'Sem documento', d: 'Não é crime e, sozinho, não justifica condução.' },
      { ic: 'coracao', t: 'Atenda sempre', d: 'Nunca exija documento para socorrer ou atender.' },
      { ic: 'conversa', t: 'Intérprete', d: 'Explique os motivos e os direitos. Use intérprete sempre que possível.' },
      { ic: 'balanca', t: 'Palavras certas', d: 'Diga "situação migratória irregular", nunca "migrante ilegal".' },
      { ic: 'predio', t: 'Polícia Federal', d: 'Assuntos de imigração são da Polícia Federal.' },
      { ic: 'telefone', t: 'Disque 100', d: 'Atenção a tráfico de pessoas e trabalho escravo.' } ],
    nao: ['Não negue atendimento: pode ser omissão de socorro ou racismo'],
    dest: 'Mesmos direitos, mesma lei, mesmo respeito.', norma: 'POP nº 1.03.057/2026 – EMPM' },
  ciber: { heroi: 'computador', intro: 'Caiu em golpe pela internet, Pix, WhatsApp ou ligação? Agir rápido e guardar as provas ajuda na investigação.',
    cards: [
      { ic: 'banco', t: 'Ligue para o banco', d: 'Bloqueie contas e cartões o mais rápido possível.' },
      { ic: 'celular', t: 'Não apague nada', d: 'Guarde conversas, mensagens, comprovantes e números.' },
      { ic: 'documento', t: 'Registre o BO', d: 'Na unidade policial mais próxima, com CPF e e-mail da vítima.' },
      { ic: 'camera', t: 'Prints', d: 'Apague o contato da agenda antes do print para aparecer o número.' },
      { ic: 'pix', t: 'Dados do golpista', d: 'Chave Pix, conta, telefone, perfil, site, e-mail.' },
      { ic: 'cadeado', t: 'Senhas', d: 'Informe se alguém teve acesso ao aparelho ou às senhas.' } ],
    nao: ['Não clique em links estranhos', 'Não passe códigos ou senhas para ninguém'],
    dest: 'Golpe digital também é crime. Guarde as provas e registre.', norma: 'POP nº 1.8.0.051/2024 – EMPM' },
  advogado: { heroi: 'advogado', intro: 'O advogado tem direitos garantidos por lei para defender o cliente. Trate com cordialidade e siga o procedimento.',
    cards: [
      { ic: 'documento', t: 'Identificação', d: 'Peça a carteira da OAB, física ou digital.' },
      { ic: 'conversa', t: 'Fala com o cliente', d: 'Pode conversar em reservado, mesmo sem procuração.' },
      { ic: 'check', t: 'Pergunte ao envolvido', d: 'Ele aceita ser assistido por esse advogado?' },
      { ic: 'escudo', t: 'Segurança primeiro', d: 'Local inseguro? O contato ocorre depois. Explique no REDS.' },
      { ic: 'algema', t: 'Algemas', d: 'Só se necessárias para evitar fuga ou agressão.' },
      { ic: 'telefone', t: 'Advogado preso', d: 'Se for por causa da profissão, o COPOM avisa a OAB.' } ],
    nao: ['Não exija procuração', 'Não esconda do envolvido que o advogado chegou'],
    dest: 'Direito de defesa respeitado, ocorrência bem feita.', norma: 'Memorando nº 30.074.2/2022 – EMPM (POP nº 1.3.0.043)' },
  blitz: { heroi: 'cone', intro: 'Na blitz, a segurança da equipe vem primeiro. Veículo em fuga não autoriza disparo.',
    cards: [
      { ic: 'cone', t: 'Sinalize bem', d: 'Cones, luzes e som. Cada policial na sua função.' },
      { ic: 'olho', t: 'Escolha o local', d: 'Via segura, boa visão e iluminação, pouca rota de fuga.' },
      { ic: 'carro', t: 'Fugiu?', d: 'A perseguição é permitida, se houver meios para fazê-la.' },
      { ic: 'radio', t: 'Rede rádio', d: 'Peça prioridade e avise as outras equipes.' },
      { ic: 'proibido', t: 'Não atire', d: 'Não atire contra veículo em fuga.' },
      { ic: 'alerta', t: 'Única exceção', d: 'Risco grave à vida, como carro usado para atropelar, e sem outra opção.' } ],
    nao: ['Não monte blitz sem avaliar o local', 'Não atire só porque o carro fugiu'],
    dest: 'É preciso voltar pra casa: segurança em primeiro lugar.', norma: 'Memorando nº 30.058.3/2023 – EMPM' },
  cannabis: { heroi: 'documento', intro: 'Porte de maconha para consumo próprio tem uma nova natureza no REDS.',
    cards: [
      { ic: 'documento', t: 'Nova natureza', d: 'I 04.500 – Porte de Cannabis sativa para consumo próprio.' },
      { ic: 'proibido', t: 'Não use mais', d: 'A natureza antiga I 99.000 não deve ser usada nesses casos.' },
      { ic: 'livro', t: 'Guia', d: 'Siga o POP nº 1.08.049 para os demais procedimentos.' },
      { ic: 'pessoas', t: 'Treinamento', d: 'O tema faz parte do Treinamento Tático das Unidades.' } ],
    nao: [],
    dest: 'Natureza certa, registro correto.', norma: 'Memorando nº 30.002.3/2026 – EMPM' },
  rua: { heroi: 'casa', intro: 'Pessoa em situação de rua tem os mesmos direitos de todos. Estar na rua não é crime nem motivo de suspeita.',
    cards: [
      { ic: 'conversa', t: 'Respeito', d: 'Aborde com profissionalismo e explique o motivo da ação.' },
      { ic: 'alerta', t: 'Segurança', d: 'Atenção à possibilidade de surto ou uso de drogas.' },
      { ic: 'balanca', t: 'Busca pessoal', d: 'Só com fundada suspeita ou flagrante, usando luvas.' },
      { ic: 'casa', t: 'Abrigo é moradia', d: 'O abrigo improvisado é equiparado a domicílio.' },
      { ic: 'maos', t: 'Pertences', d: 'Não recolha bens nem remova a pessoa à força.' },
      { ic: 'documento', t: 'REDS', d: 'Marque "pessoa em situação de rua" e encaminhe ao Centro POP se ela quiser.' } ],
    nao: ['Não remova nem transporte a pessoa à força', 'Não apreenda pertences, salvo produto ou instrumento de crime'],
    dest: 'Dignidade primeiro: abordagem é contato, não suspeita.', norma: 'POP nº 1.03.054/2025 – EMPM' },
  seguranca: { heroi: 'colete', intro: 'O policial precisa voltar para casa. Equipamento certo, bem usado, salva vidas.',
    cards: [
      { ic: 'prancheta', t: 'Checklist', d: 'Confira os equipamentos antes de assumir o serviço.' },
      { ic: 'colete', t: 'Use a proteção', d: 'Colete e demais equipamentos de proteção, sempre.' },
      { ic: 'cinto', t: 'Cinto de segurança', d: 'Obrigatório na viatura.' },
      { ic: 'kit', t: 'Kit de APH', d: 'O kit de primeiros socorros tático é equipamento de proteção.' },
      { ic: 'policial', t: 'Comandante', d: 'Confere o próprio equipamento e fiscaliza a equipe.' },
      { ic: 'alerta', t: 'Sem riscos à toa', d: 'Evite riscos exagerados e desnecessários.' } ],
    nao: ['Não banalize o risco'],
    dest: 'É preciso voltar pra casa.', norma: 'Diretriz nº 3.02.007/2024 – CG' }
};
