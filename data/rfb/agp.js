/* Receita Federal (Analista-Tributário) — Administração Geral e Pública e Finanças Públicas (área "admg").
   Reaproveita tópicos do Assessor Legislativo (CMPA) e do BCB, sem o que é de Porto Alegre ou do Banco Central,
   e acrescenta: comportamento organizacional (cultura, motivação, negociação), gestão por resultados e indicadores,
   gestão de riscos no setor público, ciclo de políticas públicas e finanças públicas (funções do Estado e receitas). */
(function () {
  var AT = window.ATRE;
  var LOCAL = /Vereador|Porto Alegre|Lei Orgânica|Câmara Municipal|Câmara de|do RS\b|Rio Grande do Sul|gaúch|Santa Catarina|\bIMA\b|\bIRGA\b|Banco Central|\bBCB\b|Bacen|CMPA/i;
  var semLocal = function (q) { return !LOCAL.test(q.q + ' ' + q.o.join(' ') + ' ' + (q.e || '')); };
  var semLocalC = function (c) { return !LOCAL.test(c.f + ' ' + c.v); };
  var OP = function (o) { o = o || {}; o.filtro = o.filtro || semLocal; o.filtroC = semLocalC; return o; };

  window.RFB.agp = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;

    pega('admg', 1, 'assess', 'admg', 1, OP({ titulo: 'Abordagens da administração (clássica, burocrática, relações humanas, sistêmica e contingencial) e funções administrativas (PODC)' }));
    pega('admg', 2, 'bcb', 'adp', 2, OP({ titulo: 'Planejamento: níveis estratégico, tático e operacional; ferramentas (SWOT, BSC, GUT, 5W2H)' }));

    pega('admg', 3, 'bcb', 'adp', 7, OP({ titulo: 'Comportamento organizacional: cultura, motivação, liderança, comunicação, equipes, conflitos e negociação', html: `
  <h3>Cultura organizacional</h3>
  <ul><li>Conjunto de pressupostos, crenças, valores e normas compartilhados que orientam o comportamento das pessoas. <b>Níveis de Schein</b>: <b>artefatos</b> (visíveis: layout, roupas, rituais, jargões), <b>valores declarados</b> (missão, códigos, discursos) e <b>pressupostos básicos</b> (inconscientes, mais profundos e difíceis de mudar).</li>
  <li><b>Clima organizacional</b> ≠ cultura: o clima é a <b>percepção</b> momentânea dos membros sobre o ambiente (satisfação, motivação), mais mutável; a cultura é mais profunda e estável.</li>
  <li>Cultura forte (valores amplamente compartilhados) × fraca; <b>subculturas</b> por área; <b>contracultura</b> (valores que se opõem aos dominantes).</li></ul>
  <h3>Teorias de motivação</h3>
  <div class="tw"><table><tr><th>Teoria</th><th>Ideia central</th></tr>
  <tr><td><b>Maslow</b> (hierarquia das necessidades)</td><td>fisiológicas → segurança → sociais → estima → autorrealização; a necessidade satisfeita deixa de motivar e a seguinte passa a dominar</td></tr>
  <tr><td><b>Alderfer (ERG)</b></td><td>existência, relacionamento e crescimento; várias necessidades ao mesmo tempo; frustração-regressão</td></tr>
  <tr><td><b>Herzberg</b> (dois fatores)</td><td>fatores <b>higiênicos</b> (salário, condições, supervisão, políticas) evitam a insatisfação; fatores <b>motivacionais</b> (realização, reconhecimento, o próprio trabalho, responsabilidade, crescimento) geram satisfação</td></tr>
  <tr><td><b>McGregor</b> (X e Y)</td><td>X: as pessoas evitam trabalho e precisam ser controladas; Y: as pessoas buscam responsabilidade e se autocontrolam</td></tr>
  <tr><td><b>McClelland</b></td><td>necessidades adquiridas de <b>realização</b>, <b>poder</b> e <b>afiliação</b></td></tr>
  <tr><td><b>Vroom</b> (expectativa)</td><td>motivação = expectativa (esforço → desempenho) × instrumentalidade (desempenho → recompensa) × valência (valor da recompensa)</td></tr>
  <tr><td><b>Adams</b> (equidade)</td><td>a pessoa compara a razão resultados/contribuições com a de outros; a percepção de injustiça desmotiva</td></tr>
  <tr><td><b>Locke</b> (fixação de metas)</td><td>metas <b>específicas, desafiadoras e aceitas</b>, com feedback, elevam o desempenho</td></tr></table></div>
  <ul><li>As teorias de <b>conteúdo</b> (Maslow, ERG, Herzberg, McClelland) dizem <b>o que</b> motiva; as de <b>processo</b> (Vroom, Adams, Locke) explicam <b>como</b> a motivação acontece.</li></ul>
  <h3>Negociação</h3>
  <ul><li><b>Distributiva</b> (ganha-perde, recursos fixos, "dividir o bolo") × <b>integrativa</b> (ganha-ganha, "aumentar o bolo", foco em interesses).</li>
  <li><b>Método de Harvard</b> (Fisher e Ury, negociação baseada em princípios): separar as <b>pessoas do problema</b>; concentrar-se nos <b>interesses</b>, não nas posições; criar <b>opções de ganho mútuo</b>; insistir em <b>critérios objetivos</b>.</li>
  <li><b>MAANA / BATNA</b> (melhor alternativa à negociação de um acordo): o que você faz se não houver acordo; define o poder de barganha. <b>ZOPA</b>: zona de possível acordo, entre os pontos de resistência das partes.</li></ul>` }));
    pega('admg', 3, 'bcb', 'adp', 6, OP({ so: 1 }));

    pega('admg', 4, 'bcb', 'gp', 5, OP({ titulo: 'Gestão de pessoas: planejamento da força de trabalho, gestão por competências e gestão do desempenho', html: `
  <h3>Planejamento da força de trabalho</h3>
  <ul><li>Processo de <b>dimensionar</b> a quantidade e o perfil de pessoas necessários para cumprir a estratégia, comparar com o quadro atual e planejar como fechar as <b>lacunas</b> (concurso, realocação, capacitação, automação).</li>
  <li>Etapas: diagnóstico do quadro atual (idade, aposentadorias previstas, competências, lotação) → projeção da demanda (processos, volume de trabalho, novas atribuições) → análise das lacunas quantitativas e qualitativas → plano de ação → monitoramento.</li>
  <li>Métodos de dimensionamento: séries históricas e produtividade (volume de trabalho ÷ produtividade média), modelos por processos e atividades, benchmarking e julgamento de especialistas. Na administração federal, o planejamento da força de trabalho subsidia a autorização de concursos pelo Ministério da Gestão.</li>
  <li>Indicadores: rotatividade (turnover), absenteísmo, força de trabalho elegível à aposentadoria, cobertura de competências críticas, horas de capacitação por servidor.</li></ul>` }));
    pega('admg', 4, 'bcb', 'gp', 4, OP({ so: 1 }));

    pega('admg', 5, 'assess', 'admg', 5, OP({ titulo: 'Gestão por resultados: metas, indicadores e monitoramento; gestão de processos (BPM) e gestão de projetos', html: `
  <h3>Gestão por resultados: metas e indicadores</h3>
  <ul><li>Orienta a organização para <b>resultados</b> (o valor entregue ao cidadão) e não só para o cumprimento de procedimentos: define objetivos, metas e indicadores; pactua (acordos e contratos de desempenho); monitora; avalia; e usa a informação para corrigir rumos e responsabilizar.</li>
  <li><b>Metas SMART</b>: específicas, mensuráveis, atingíveis, relevantes e temporais ("reduzir em 20% o estoque de processos de restituição até dezembro").</li>
  <li><b>Cadeia de valor</b> e a classificação dos indicadores: <b>insumo</b> (recursos), <b>processo/atividade</b>, <b>produto</b> (output: o que se entrega, ex.: nº de fiscalizações), <b>resultado</b> (outcome: efeito direto, ex.: aumento da conformidade) e <b>impacto</b> (efeito de longo prazo na sociedade).</li>
  <li><b>Os 6Es do desempenho</b> (modelo usado no setor público): dimensões de <b>esforço</b> — economicidade, execução e excelência — e de <b>resultado</b> — <b>eficiência</b> (relação produtos/insumos: fazer mais com menos), <b>eficácia</b> (alcançar as metas: quantidade e qualidade dos produtos) e <b>efetividade</b> (impacto: transformação na realidade).</li>
  <li><b>Atributos de um bom indicador</b>: validade (mede o que se pretende), confiabilidade, simplicidade, comparabilidade, disponibilidade dos dados a custo razoável, tempestividade, sensibilidade a mudanças e rastreabilidade.</li>
  <li><b>Monitoramento</b> (acompanhamento contínuo durante a execução, com painéis e reuniões de resultado) × <b>avaliação</b> (análise mais profunda, periódica, de eficácia, efetividade e causalidade).</li></ul>` }));

    nova('admg', { t: '6. Gestão de riscos no setor público: conceitos, ISO 31000, COSO, modelo das três linhas e Decreto 9.203/2017', html: `
  <h3>Conceitos</h3>
  <ul><li><b>Risco</b>: efeito da incerteza sobre os objetivos (ISO 31000) — pode ser negativo (ameaça) ou positivo (oportunidade). Na prática, mede-se por <b>probabilidade × impacto</b>.</li>
  <li><b>Risco inerente</b> (antes dos controles) × <b>risco residual</b> (depois deles). <b>Apetite a risco</b>: quanto risco a organização está disposta a aceitar para cumprir sua missão; <b>tolerância</b>: variação aceitável em torno de um objetivo.</li>
  <li>Tipos comuns no setor público: estratégicos, operacionais, de conformidade (legais), financeiros/orçamentários, de imagem/reputação e de <b>integridade</b> (fraude, corrupção, conflito de interesses).</li></ul>
  <h3>ISO 31000: princípios, estrutura e processo</h3>
  <ul><li><b>Processo</b>: comunicação e consulta + <b>escopo, contexto e critérios</b> → <b>avaliação de riscos</b> (<b>identificação</b> → <b>análise</b> → <b>avaliação</b>) → <b>tratamento</b> → monitoramento e análise crítica + registro e relato.</li>
  <li>Respostas ao risco: <b>evitar</b> (deixar a atividade), <b>mitigar/reduzir</b> (controles), <b>transferir/compartilhar</b> (seguro, terceirização) e <b>aceitar</b> (de forma consciente e monitorada). Para riscos positivos: explorar, melhorar, compartilhar, aceitar.</li>
  <li><b>Matriz de riscos</b> (probabilidade × impacto, ex.: 5 × 5) classifica os riscos em baixo, médio, alto e extremo e orienta a priorização.</li></ul>
  <h3>COSO</h3>
  <ul><li><b>COSO I (Controle Interno — Estrutura Integrada, 2013)</b>: 5 componentes — <b>ambiente de controle</b>, <b>avaliação de riscos</b>, <b>atividades de controle</b>, <b>informação e comunicação</b> e <b>atividades de monitoramento</b> — e 17 princípios. Categorias de objetivos: operacionais, de divulgação (relatórios) e de conformidade.</li>
  <li><b>COSO ERM (Gerenciamento de Riscos Corporativos, 2017)</b>: integra o risco à <b>estratégia e ao desempenho</b>, com 5 componentes: governança e cultura; estratégia e definição de objetivos; performance; revisão; informação, comunicação e divulgação.</li></ul>
  <h3>Modelo das três linhas (IIA, 2020)</h3>
  <div class="tw"><table><tr><th>Papel</th><th>Quem</th><th>Função</th></tr>
  <tr><td><b>Órgão de governança</b></td><td>alta administração, conselhos</td><td>presta contas às partes interessadas; define apetite a risco</td></tr>
  <tr><td><b>Primeira linha</b></td><td>gestores das áreas finalísticas e de apoio</td><td>"donos" dos riscos: gerenciam riscos e mantêm os controles no dia a dia</td></tr>
  <tr><td><b>Segunda linha</b></td><td>funções de gestão de riscos, conformidade (compliance), controles internos, integridade</td><td>apoio especializado, monitoramento e desafio à primeira linha</td></tr>
  <tr><td><b>Terceira linha</b></td><td><b>auditoria interna</b></td><td>avaliação (assurance) e assessoria <b>independentes e objetivas</b></td></tr></table></div>
  <ul><li>Fora das linhas, os <b>prestadores externos de avaliação</b> (auditoria externa, TCU) reforçam a segurança.</li>
  <li><b>Decreto 9.203/2017</b> (governança pública federal), art. 17: a alta administração deve estabelecer, manter, monitorar e aprimorar <b>sistema de gestão de riscos e controles internos</b>, com vistas à identificação, avaliação, tratamento, monitoramento e análise crítica dos riscos que possam impactar a implementação da estratégia e a consecução dos objetivos, observados os princípios de implementação sistemática, estruturada e oportuna, integração ao planejamento, controles proporcionais aos riscos e utilização dos resultados para apoiar a melhoria contínua. O art. 19 prevê o <b>programa de integridade</b>.</li></ul>`,
      links: [['Decreto 9.203/2017 (Planalto)', PL('_ato2015-2018/2017/decreto/d9203.htm')], ['Videoaulas: gestão de riscos COSO e três linhas', YT('gestão de riscos setor público COSO ISO 31000 modelo das três linhas concursos')]] }, [
      { q: 'No modelo das três linhas do Instituto dos Auditores Internos (IIA, 2020), a avaliação independente e objetiva sobre a adequação e a eficácia da governança e do gerenciamento de riscos é papel da', o: ['primeira linha, exercida pelos gestores operacionais.', 'segunda linha, exercida pela área de conformidade.', 'terceira linha, exercida pela auditoria interna.', 'auditoria externa, que compõe a primeira linha.', 'alta administração, como primeira linha.'], a: 2, e: 'A terceira linha é a auditoria interna: avaliação e assessoria independentes. A primeira linha (gestores) é dona dos riscos; a segunda (riscos, compliance, controles) apoia e monitora.' },
      { q: 'Segundo o COSO I (2013), são componentes do controle interno', o: ['planejamento, organização, direção e controle.', 'ambiente de controle, avaliação de riscos, atividades de controle, informação e comunicação e atividades de monitoramento.', 'identificação, análise, avaliação, tratamento e encerramento.', 'eficiência, eficácia, efetividade, economicidade e equidade.', 'estratégia, tática, operação, avaliação e revisão.'], a: 1, e: 'São os 5 componentes do COSO I. PODC são funções administrativas; identificação/análise/avaliação/tratamento são etapas da ISO 31000.' },
      { q: 'Um órgão decide contratar seguro para os veículos oficiais, em vez de arcar diretamente com eventuais perdas por acidentes. Essa é uma resposta ao risco do tipo', o: ['evitar.', 'aceitar.', 'transferir (compartilhar).', 'explorar.', 'mitigar por controle preventivo.'], a: 2, e: 'Contratar seguro transfere parte do impacto financeiro a terceiros. Evitar seria deixar de usar os veículos; mitigar seria, por exemplo, treinar motoristas.' },
      { q: 'O nível de risco remanescente após a implementação das respostas e dos controles é denominado risco', o: ['inerente.', 'residual.', 'estratégico.', 'de imagem.', 'apetite.'], a: 1, e: 'Risco residual = depois dos controles. Risco inerente = antes de qualquer controle.' },
      { q: 'De acordo com o Decreto 9.203/2017, o sistema de gestão de riscos e controles internos da administração pública federal deve observar, entre outros, o princípio de', o: ['controles uniformes, independentemente da magnitude dos riscos.', 'estabelecimento de controles internos proporcionais aos riscos, de maneira a considerar suas causas, fontes, consequências e impactos.', 'gestão de riscos desvinculada do planejamento estratégico.', 'eliminação de todos os riscos, a qualquer custo.', 'exclusividade da auditoria interna na gestão dos riscos.'], a: 1, e: 'Art. 17, III: controles internos proporcionais aos riscos. O decreto exige integração ao planejamento e a gestão é responsabilidade da alta administração e dos gestores (não exclusiva da auditoria).' }
    ], [
      ['As três linhas', '**1ª**: gestores (donos dos riscos). **2ª**: riscos, compliance e controles. **3ª**: auditoria interna (avaliação independente).'],
      ['COSO I: os 5 componentes', '**Ambiente de controle, avaliação de riscos, atividades de controle, informação e comunicação, monitoramento**.'],
      ['Risco inerente × residual', '**Inerente**: antes dos controles. **Residual**: depois dos controles.'],
      ['Respostas ao risco negativo', '**Evitar, mitigar, transferir, aceitar**.'],
      ['ISO 31000: avaliação de riscos', '**Identificação → análise → avaliação**; depois, tratamento.']
    ]);
    pega('admg', 6, 'bcb', 'esp', 1, { so: 1, filtro: function (q) { return semLocal(q) && !/cofre|numerário|CFTV|vigil|segurança orgânica|camada|perímetro|alarme|instalaç/i.test(q.q + ' ' + q.o.join(' ')); }, filtroC: function (c) { return semLocalC(c) && !/cofre|numerário|CFTV|vigil|segurança orgânica|camada|perímetro|alarme|instalaç|ativo/i.test(c.f + ' ' + c.v); } });

    pega('admg', 7, 'assess', 'adp', 1, OP({ titulo: 'Modelos de administração pública: patrimonialista, burocrático, gerencial e a nova gestão pública (NPM)' }));
    pega('admg', 8, 'bcb', 'adp', 8, OP({ titulo: 'Governança pública: avaliar, direcionar e monitorar; liderança, estratégia e controle; valor público; Decreto 9.203/2017' }));
    pega('admg', 9, 'assess', 'adp', 3, OP({ titulo: 'Transparência, accountability e controle social; governo digital, serviços públicos e inovação', html: `
  <h3>Accountability e controle social</h3>
  <ul><li><b>Accountability</b>: obrigação de prestar contas e de responder pelos atos, com possibilidade de sanção. <b>Vertical</b> (eleitores sobre governantes, eleições), <b>horizontal</b> (entre órgãos do Estado: Legislativo, tribunais de contas, Judiciário, MP, controladorias) e <b>societal/diagonal</b> (sociedade civil, imprensa, conselhos, ouvidorias).</li>
  <li><b>Controle social</b>: participação do cidadão na fiscalização e no acompanhamento da gestão — conselhos de políticas públicas, audiências e consultas públicas, ouvidorias (Lei 13.460/2017), portais da transparência, orçamento participativo, denúncia ao TCU (CF, art. 74, § 2º).</li>
  <li><b>Transparência ativa</b> (divulgação espontânea, sem pedido) × <b>passiva</b> (atendimento a pedidos de informação, pela LAI). <b>Dados abertos</b>: disponíveis, em formato aberto e legível por máquina, sem restrição de uso.</li></ul>
  <h3>Governo digital e inovação</h3>
  <ul><li><b>Lei 14.129/2021</b> (Governo Digital): desburocratização, inovação, transformação digital e participação do cidadão. Princípios e diretrizes: prestação digital dos serviços, autosserviço, <b>"uma única vez"</b> (o cidadão não precisa reapresentar dados que o poder público já tem), interoperabilidade, uso de linguagem clara, dados abertos e <b>laboratórios de inovação</b>.</li>
  <li>Instrumentos: plataforma <b>gov.br</b> e identidade digital, Carta de Serviços, base de dados nacional, assinatura eletrônica (Lei 14.063/2020). Exemplos na Receita: declaração pré-preenchida, e-CAC, nota fiscal eletrônica, Portal Único de Comércio Exterior.</li>
  <li><b>Inovação no setor público</b>: novas ideias que geram valor público — de produto/serviço, de processo, organizacional, de comunicação. Ferramentas: <b>design thinking</b> (empatia, definição, ideação, prototipação, teste), <b>ciências comportamentais</b> (nudges: cartas de cobrança que lembram que a maioria paga em dia), laboratórios de inovação e <b>contratação de soluções inovadoras</b> (Lei Complementar 182/2021, marco das startups).</li></ul>` }));
    pega('admg', 9, 'bcb', 'adp', 5, OP({ so: 1 }));

    nova('admg', { t: '10. Ciclo de políticas públicas: agenda, formulação, tomada de decisão, implementação e avaliação', html: `
  <h3>O que é política pública</h3>
  <ul><li>Conjunto de decisões e ações do Estado (com ou sem participação de atores não estatais) para enfrentar um <b>problema público</b>. Pode ser classificada (Lowi) em <b>distributiva</b> (benefícios concentrados, custos difusos: subsídios), <b>redistributiva</b> (transfere recursos entre grupos: tributação progressiva, programas de renda), <b>regulatória</b> (normas e restrições: regras de trânsito, controle aduaneiro) e <b>constitutiva</b> (regras do jogo: reformas institucionais).</li></ul>
  <h3>As fases do ciclo</h3>
  <div class="tw"><table><tr><th>Fase</th><th>O que acontece</th><th>Modelos e conceitos</th></tr>
  <tr><td><b>Identificação do problema e formação da agenda</b></td><td>um tema passa a receber atenção do governo; nem todo problema entra na agenda</td><td><b>Múltiplos fluxos (Kingdon)</b>: problemas, soluções (políticas) e política (clima, eleições) se encontram numa <b>janela de oportunidade</b>, aproveitada por <b>empreendedores de políticas</b>. Agendas sistêmica (da sociedade), governamental e decisória</td></tr>
  <tr><td><b>Formulação de alternativas</b></td><td>levantamento e análise das soluções possíveis, custos, benefícios e viabilidade</td><td>análise ex ante, análise custo-benefício e custo-efetividade, consulta a especialistas</td></tr>
  <tr><td><b>Tomada de decisão</b></td><td>escolha da alternativa</td><td><b>racional</b> (todas as alternativas, escolha ótima), <b>racionalidade limitada</b> (Simon: escolha satisfatória), <b>incremental</b> (Lindblom: pequenos ajustes ao que já existe), <b>lata de lixo</b> (soluções procuram problemas em organizações anárquicas)</td></tr>
  <tr><td><b>Implementação</b></td><td>execução: transformar a decisão em ações</td><td><b>top-down</b> (de cima para baixo, foco nos formuladores e nas normas) × <b>bottom-up</b> (de baixo para cima, foco nos <b>burocratas de nível de rua</b> — Lipsky —, que exercem discricionariedade no contato com o cidadão)</td></tr>
  <tr><td><b>Avaliação</b></td><td>verificar se a política atingiu os objetivos e com que efeitos</td><td><b>ex ante</b> (antes), <b>in itinere / de processo</b> (durante) e <b>ex post</b> (depois, de resultados e impacto); avaliação interna, externa ou mista</td></tr>
  <tr><td><b>Extinção ou reformulação</b></td><td>a política termina (problema resolvido, ineficácia) ou é ajustada</td><td>retroalimentação do ciclo</td></tr></table></div>
  <ul><li>O ciclo é um <b>modelo analítico</b>: na prática, as fases se sobrepõem e não seguem ordem rígida.</li>
  <li>Outros modelos: <b>equilíbrio pontuado</b> (Baumgartner e Jones: longos períodos de estabilidade interrompidos por mudanças bruscas), <b>coalizões de defesa</b> (Sabatier: grupos que compartilham crenças disputam o subsistema), <b>arenas</b> e <b>redes de políticas</b>.</li>
  <li>No governo federal, o <b>Guia de Análise Ex Ante</b> e o <b>Guia de Avaliação Ex Post</b> (Casa Civil, Ipea e CGU) orientam a criação e a revisão de políticas; o art. 37, § 16, da CF (EC 109/2021) manda os órgãos fazerem avaliação de políticas públicas e divulgarem seus resultados. Os <b>benefícios tributários</b> (gastos tributários) também são políticas públicas e devem ser avaliados.</li></ul>`,
      links: [['Videoaulas: ciclo de políticas públicas', YT('ciclo de políticas públicas Kingdon múltiplos fluxos top-down bottom-up concursos')]] }, [
      { q: 'Segundo o modelo de múltiplos fluxos de Kingdon, uma questão entra na agenda governamental quando', o: ['a burocracia decide tecnicamente, sem influência política.', 'os fluxos de problemas, de soluções e da política convergem, abrindo uma janela de oportunidade.', 'todas as alternativas possíveis são analisadas racionalmente.', 'os burocratas de nível de rua implementam a política.', 'há um incremento marginal nas políticas existentes.'], a: 1, e: 'Kingdon: três fluxos independentes (problemas, políticas/soluções e política) que, ao convergirem, abrem a janela de oportunidade, aproveitada pelos empreendedores de políticas.' },
      { q: 'A abordagem de implementação que destaca a discricionariedade dos agentes que lidam diretamente com o cidadão, como fiscais e atendentes, é a', o: ['top-down.', 'bottom-up.', 'racional-compreensiva.', 'incremental.', 'do equilíbrio pontuado.'], a: 1, e: 'Bottom-up: foco nos implementadores na ponta, os burocratas de nível de rua (Lipsky).' },
      { q: 'O modelo de tomada de decisão segundo o qual as políticas mudam por meio de pequenos ajustes sucessivos às políticas já existentes, sem análise exaustiva de todas as alternativas, é o', o: ['racional.', 'incremental.', 'da lata de lixo.', 'de múltiplos fluxos.', 'de coalizões de defesa.'], a: 1, e: 'Incrementalismo (Lindblom): mudanças marginais, "muddling through". O racional supõe análise completa; a lata de lixo descreve organizações anárquicas.' },
      { q: 'Uma política de tributação progressiva da renda, que retira proporcionalmente mais de quem ganha mais para financiar programas sociais, é classificada, na tipologia de Lowi, como política', o: ['distributiva.', 'redistributiva.', 'regulatória.', 'constitutiva.', 'simbólica.'], a: 1, e: 'Redistributiva: desloca recursos entre grupos sociais, com ganhadores e perdedores claros.' },
      { q: 'A avaliação realizada durante a execução de uma política, para corrigir problemas de gestão e de implementação, é denominada avaliação', o: ['ex ante.', 'ex post de impacto.', 'in itinere (de processo).', 'de agenda.', 'contrafactual.'], a: 2, e: 'In itinere ou de processo: durante a implementação. Ex ante: antes; ex post: depois.' }
    ], [
      ['Kingdon (múltiplos fluxos)', '**Problemas + soluções + política** → **janela de oportunidade**, aproveitada por empreendedores de políticas.'],
      ['Top-down × bottom-up', '**Top-down**: foco nos formuladores e normas. **Bottom-up**: foco nos implementadores na ponta (burocratas de nível de rua).'],
      ['Tipologia de Lowi', '**Distributiva, redistributiva, regulatória e constitutiva**.'],
      ['Avaliação ex ante × in itinere × ex post', '**Antes** da implementação × **durante** × **depois** (resultados e impacto).'],
      ['Modelos de decisão', '**Racional**, **racionalidade limitada** (Simon), **incremental** (Lindblom), **lata de lixo**.']
    ]);

    nova('admg', { t: '11. Finanças públicas: funções do Estado, ingressos e receitas públicas, fontes tributárias e não tributárias, tributação como instrumento de política', html: `
  <h3>Por que o Estado intervém: falhas de mercado e bens públicos</h3>
  <ul><li><b>Falhas de mercado</b>: bens públicos, externalidades, monopólios naturais e poder de mercado, informação assimétrica, mercados incompletos, desemprego e inflação.</li>
  <li><b>Bens públicos puros</b>: <b>não rivais</b> (o consumo de um não reduz o do outro) e <b>não excludentes</b> (não se impede quem não paga) — segurança nacional, iluminação pública. Geram o problema do <b>carona (free rider)</b>, por isso são financiados por tributos. <b>Bens meritórios</b>: o Estado estimula seu consumo por considerá-los socialmente importantes (educação, saúde), mesmo sendo excludentes.</li>
  <li><b>Externalidades</b>: efeitos sobre terceiros não refletidos nos preços. Negativas (poluição) podem ser corrigidas por <b>tributo pigouviano</b> (o Imposto Seletivo, sobre bens prejudiciais à saúde e ao meio ambiente, segue essa lógica); positivas (pesquisa, vacinação), por subsídios.</li></ul>
  <h3>As funções do Estado (Musgrave)</h3>
  <div class="tw"><table><tr><th>Função</th><th>Objetivo</th><th>Exemplos</th></tr>
  <tr><td><b>Alocativa</b></td><td>fornecer bens e serviços que o mercado não oferece ou oferece de forma ineficiente (bens públicos, correção de externalidades)</td><td>defesa, segurança, infraestrutura, saúde pública</td></tr>
  <tr><td><b>Distributiva</b></td><td>ajustar a distribuição de renda e riqueza para torná-la mais justa</td><td>tributação progressiva, transferências de renda, previdência</td></tr>
  <tr><td><b>Estabilizadora</b></td><td>manter emprego elevado, estabilidade de preços e crescimento</td><td>política fiscal anticíclica, <b>estabilizadores automáticos</b> (a arrecadação do IR cai na recessão e o seguro-desemprego sobe)</td></tr></table></div>
  <h3>Ingressos e receitas públicas</h3>
  <ul><li><b>Ingressos</b> (entradas) = toda entrada de recursos nos cofres públicos. <b>Extraorçamentários</b>: entradas transitórias, que serão devolvidas (cauções, depósitos, retenções de terceiros, operações de crédito por antecipação da receita — ARO); não são receita. <b>Orçamentários</b> (receitas públicas): incorporam-se ao patrimônio e financiam as despesas.</li>
  <li>Classificação econômica (Lei 4.320/1964): <b>receitas correntes</b> — tributária, de contribuições, patrimonial, agropecuária, industrial, de serviços, transferências correntes e outras — e <b>receitas de capital</b> — operações de crédito, alienação de bens, amortização de empréstimos concedidos, transferências de capital e outras.</li>
  <li>Doutrina: <b>receita originária</b> (exploração do patrimônio do próprio Estado, regime de direito privado: aluguéis, dividendos de estatais, preços públicos/tarifas, royalties) × <b>receita derivada</b> (obtida do patrimônio dos particulares de forma coercitiva, pelo poder de império: <b>tributos</b> e multas).</li>
  <li><b>Fontes tributárias</b>: impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais (sociais, CIDE, corporativas, iluminação pública). <b>Não tributárias</b>: patrimoniais, de serviços (tarifas), multas e juros de mora (não tributários), indenizações, alienações, operações de crédito, royalties e participações especiais (petróleo), transferências.</li>
  <li>Estágios da receita: <b>previsão</b> (planejamento) → <b>lançamento</b> → <b>arrecadação</b> → <b>recolhimento</b> (à conta única do Tesouro). Pelo regime orçamentário, pertencem ao exercício as receitas nele <b>arrecadadas</b> (Lei 4.320, art. 35).</li></ul>
  <h3>A tributação como instrumento</h3>
  <ul><li><b>Função fiscal</b> (arrecadar) × <b>extrafiscal</b> (induzir comportamentos: II, IE, IPI e IOF com alíquotas alteráveis pelo Executivo; Imposto Seletivo; ITR progressivo para propriedades improdutivas; IPTU progressivo no tempo) × <b>parafiscal</b> (financiar entidades que não o próprio ente: contribuições ao Sistema S e a conselhos profissionais).</li>
  <li><b>Princípios de tributação</b>: <b>neutralidade</b> (não distorcer as decisões econômicas — objetivo central do IVA da reforma), <b>equidade</b> horizontal (iguais pagam igual) e vertical (quem tem mais paga mais), <b>capacidade contributiva</b> × <b>benefício</b> (paga quem se beneficia, como nas taxas), <b>simplicidade</b>, <b>progressividade</b> (alíquota cresce com a base) × <b>regressividade</b> (tributos sobre consumo pesam mais, em proporção da renda, sobre os mais pobres) × <b>proporcionalidade</b>.</li>
  <li><b>Gasto tributário</b>: renúncia de receita por desonerações com objetivo de política pública (Simples Nacional, Zona Franca, deduções do IRPF). A Receita publica anualmente o <b>demonstrativo dos gastos tributários</b>, que acompanha o projeto de LOA (CF, art. 165, § 6º); a LRF (art. 14) exige estimativa de impacto e compensação para conceder benefícios.</li>
  <li><b>Curva de Laffer</b>: a partir de certo ponto, aumentar a alíquota reduz a arrecadação (desestímulo, evasão).</li></ul>`,
      links: [['Lei 4.320/1964 (Planalto)', PL('leis/l4320.htm')], ['Videoaulas: funções do Estado alocativa distributiva estabilizadora', YT('funções do estado alocativa distributiva estabilizadora finanças públicas concursos')]] }, [
      { q: 'A função do Estado que busca corrigir a distribuição de renda resultante do mercado, por meio, por exemplo, de tributação progressiva e transferências a famílias de baixa renda, é a função', o: ['alocativa.', 'distributiva.', 'estabilizadora.', 'reguladora de preços.', 'parafiscal.'], a: 1, e: 'Função distributiva (Musgrave). A alocativa provê bens públicos; a estabilizadora busca emprego, preços estáveis e crescimento.' },
      { q: 'Os bens públicos puros caracterizam-se por serem', o: ['rivais e excludentes.', 'não rivais e não excludentes.', 'rivais e não excludentes.', 'não rivais e excludentes.', 'sempre produzidos por empresas estatais.'], a: 1, e: 'Não rivalidade e não exclusão: daí o problema do carona e a necessidade de financiamento por tributos.' },
      { q: 'O valor recebido pelo poder público a título de caução em garantia de contrato, que será devolvido ao contratado ao final, é classificado como', o: ['receita corrente tributária.', 'receita de capital.', 'ingresso extraorçamentário.', 'receita patrimonial.', 'receita originária de serviços.'], a: 2, e: 'Cauções e depósitos são entradas transitórias, que serão devolvidas: ingressos extraorçamentários, não receitas orçamentárias.' },
      { q: 'A receita obtida pelo Estado por meio do poder de império, de forma coercitiva, sobre o patrimônio dos particulares, como os tributos, é denominada receita', o: ['originária.', 'derivada.', 'patrimonial.', 'de capital.', 'extraorçamentária.'], a: 1, e: 'Receita derivada: tributos e penalidades pecuniárias. A originária vem da exploração do patrimônio do próprio Estado (aluguéis, dividendos, tarifas).' },
      { q: 'Quando o governo eleva a alíquota de um imposto sobre cigarros com o objetivo principal de desestimular seu consumo, a tributação exerce função', o: ['fiscal.', 'extrafiscal.', 'parafiscal.', 'estabilizadora automática.', 'alocativa de bens públicos.'], a: 1, e: 'Extrafiscal: induzir comportamentos, além de arrecadar — é a lógica do Imposto Seletivo e do IPI sobre cigarros. A parafiscal financia entidades que não o próprio ente.' }
    ], [
      ['Funções do Estado (Musgrave)', '**Alocativa** (bens públicos), **distributiva** (renda), **estabilizadora** (emprego, preços, crescimento).'],
      ['Receita originária × derivada', '**Originária**: patrimônio do próprio Estado (aluguéis, tarifas, dividendos). **Derivada**: patrimônio dos particulares, por coerção (tributos, multas).'],
      ['Ingresso extraorçamentário', 'Entrada **transitória**, a ser devolvida (cauções, depósitos, retenções, ARO). Não é receita orçamentária.'],
      ['Fiscal × extrafiscal × parafiscal', '**Fiscal**: arrecadar. **Extrafiscal**: induzir comportamentos. **Parafiscal**: financiar outras entidades (Sistema S, conselhos).'],
      ['Bem público puro', '**Não rival** e **não excludente**; problema do **carona**.']
    ]);
    pega('admg', 11, 'assess', 'afo', 3, OP({ so: 1 }));
  };
})();
