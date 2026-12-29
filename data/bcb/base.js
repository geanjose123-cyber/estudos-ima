/* Banco Central do Brasil (BCB) — Técnico do Banco Central, área Suporte Técnico Administrativo (nível médio).
   Edital nº 02/2026 (FGV Conhecimento): 50 vagas, prova objetiva (80 questões) e discursiva (1 redação) em 11/04/2027.
   Este arquivo e os outros de data/bcb só definem funções; quem monta o concurso é data/bcb/tecnico.js, carregado depois
   de "DB = DBS.bcb = novoDB()". Reaproveita tópicos do AFRE, do ATRE, da Câmara de Porto Alegre, do IRGA e do IMA por meio
   de window.ATRE (data/atre/base.js), com textos e questões novas no estilo da FGV. */
(function () {
  var AT = window.ATRE, cl = AT.cl;
  var BCB = window.BCB = {};
  var semBanca = function (c) { return !c.cmp && !/FURB|FUNDATEC/.test(c.f + c.v); };
  BCB.semBanca = semBanca;
  var EDITAL = 'https://conhecimento.fgv.br/concursos/bcb26';

  /* ================= montagem ================= */
  BCB.build = function () {
    DB.flash = [];
    BCB.cfg();
    BCB.areas();
    BCB.gerais();
    BCB.dir();
    BCB.gestao();
    BCB.afo();
    BCB.seg();
    BCB.red();
    BCB.metodo();
    BCB.pod();
  };

  /* ================= áreas na ordem da prova ================= */
  var CG = 'Conhecimentos Gerais', CE = 'Conhecimentos Específicos';
  BCB.areas = function () {
    var SZ = DBS.sefaz;
    /* Português: o mesmo do AFRE (tópicos 1 a 11), com um Raio-X da FGV no Tópico 0 */
    var port = cl(SZ.areas.port);
    port.qtd = 10;
    port.intro = '10 questões (peso 1). O programa pede <b>compreensão e interpretação</b> de gêneros variados, <b>tipos e gêneros textuais</b>, <b>ortografia</b>, <b>coesão</b> (referenciação, substituição, conectores, tempos e modos verbais), <b>morfossintaxe</b> (classes de palavras, coordenação e subordinação, pontuação, concordância, regência, crase e colocação pronominal) e <b>reescrita</b> (sinônimos, substituição de trechos, reorganização de períodos e mudança do nível de formalidade). Comece pelo <b>Tópico 0</b>, que mostra como a FGV cobra a matéria. Português também pesa na Redação: 18 dos 60 pontos são de correção gramatical.';
    port.extras = [['Edital e provas da FGV (FGV Conhecimento)', EDITAL], ['Questões de Português da FGV (busca)', G('questões FGV língua portuguesa nível médio reescrita coesão')]];
    port.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
    DB.textos = cl(SZ.textos);
    DB.add(port);
    (SZ.flash || []).forEach(function (c) { if (c.ar === 'port' && semBanca(c)) DB.flash.push({ ar: 'port', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    /* Raciocínio Lógico Matemático: o do AFRE (Tópicos 0 a 11) + dois tópicos novos de matemática financeira */
    var rlm = cl(SZ.areas.rlm);
    rlm.qtd = 6;
    rlm.nome = 'Raciocínio Lógico Matemático';
    var FORA = ['Dose, calda e unidades agrárias', 'Escalas de mapas', 'Porcentagem de área e de produção'];
    var AGRO = /\bha\b|hectare|saca|lavoura|calda|agrotóx|fertiliz|adubo|sement|plantio|colheita|rebanho|irriga|talhão|pulveriz|safra|agr[ií]col|agrônom|propriedade rural|soja|arroz|milho|gado/i;
    rlm.questoes = rlm.questoes.filter(function (q) { return (q.top != null || FORA.indexOf(q.tema) < 0) && !AGRO.test(q.q + ' ' + q.o.join(' ')); });
    rlm.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
    rlm.intro = 'São só 6 questões (peso 1), mas o programa é longo: <b>lógica proposicional</b> (conectivos, tabelas-verdade, tautologia), <b>equivalências e negações</b> (De Morgan, condicional, quantificadores), <b>argumentação</b> e diagramas, <b>raciocínio sequencial e espacial</b> (inclusive problemas com palitos), <b>contagem e probabilidade</b>, <b>conjuntos e estatística básica</b> (média, moda, mediana e dispersão) e uma <b>matemática financeira completa</b> — juros, taxas, descontos, séries de pagamentos, SAC, Price e SAM, VPL, TIR e payback (Tópicos 10, 12 e 13). Estude a financeira com calculadora no treino, mas lembre que na prova <b>não há calculadora</b>: a FGV dá os fatores (como 1,1² = 1,21) no enunciado.';
    rlm.extras = [['Questões de RLM e Matemática Financeira da FGV (busca)', G('questões FGV matemática financeira SAC Price VPL TIR')], ['Videoaulas: matemática financeira para concursos', YT('matemática financeira concurso FGV SAC Price VPL TIR')]];
    DB.add(rlm);
    (SZ.flash || []).forEach(function (c) { if (c.ar === 'rlm' && semBanca(c)) DB.flash.push({ ar: 'rlm', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    AT.area({ id: 'inf', nome: 'Letramento em Tecnologia', mod: CG, qtd: 10, icon: '🤖',
      intro: '10 questões (peso 1) — tantas quanto Português. Não é a "Informática" de Windows e Word: o programa tem três blocos, <b>banco de dados</b> (SGBD, modelagem, chaves, integridade, normalização, SQL básico e NoSQL — Tópicos 1 e 2), <b>segurança da informação</b> (tríade CID, autenticação multifator, ameaças, proteção, LGPD e incidentes — Tópicos 3 e 4) e <b>inteligência artificial</b> (aprendizado de máquina, dados de treino, IA generativa, prompts, alucinações, vieses e supervisão humana — Tópicos 5 e 6). As questões tendem a ser conceituais, com pequenos casos do dia a dia de uma instituição.',
      extras: [['LGPD — Lei 13.709/2018 (Planalto)', PL('_ato2015-2018/2018/lei/l13709.htm')], ['Cartilha de Segurança para Internet (CERT.br)', 'https://cartilha.cert.br'], ['Questões FGV: banco de dados, segurança e IA (busca)', G('questões FGV banco de dados SQL segurança da informação inteligência artificial nível médio')]] });

    AT.area({ id: 'etica', nome: 'Cidadania', mod: CG, qtd: 4, icon: '🤝',
      intro: '4 questões (peso 1). Programa: <b>ética no serviço público</b> (ética e moral, princípios e valores, ética e democracia, função pública), o <b>Código de Ética Profissional do Servidor Público Civil do Executivo Federal</b> (Decreto 1.171/1994), o <b>regime disciplinar da Lei 8.112/1990</b> (deveres, proibições, acumulação, responsabilidades e penalidades) e as <b>disposições gerais e os atos de improbidade da Lei 8.429/1992</b>. A Lei 8.112 também cai em Direito Administrativo: o Tópico 3 serve às duas matérias.',
      extras: [['Decreto 1.171/1994 — Código de Ética (Planalto)', PL('decreto/d1171.htm')], ['Lei 8.112/1990 (Planalto)', PL('leis/l8112cons.htm')], ['Lei 8.429/1992 (Planalto)', PL('leis/l8429.htm')]] });

    /* ---- Conhecimentos Específicos (50 questões, peso 1,2) ---- */
    AT.area({ id: 'adm', nome: 'Noções de Direito Constitucional e Administrativo', mod: CE, qtd: 10, icon: '⚖️',
      intro: '10 questões (peso 1,2), o maior bloco dos Específicos. <b>Constitucional</b>: princípios fundamentais, direitos e deveres individuais e coletivos, direitos sociais, Administração Pública e servidores (arts. 37 a 41) e Poderes da União (Tópicos 1 a 3). <b>Administrativo</b>: atos administrativos (Tópico 4) e a <b>Lei 8.112/1990</b> nos artigos que o edital lista — disposições preliminares, provimento, vacância, direitos e vantagens, regime disciplinar (Cidadania, Tópico 3), seguridade social do servidor e disposições gerais (Tópicos 5 a 7). A FGV cobra a letra da lei com casos práticos ("Mário, servidor do Banco Central, ...").',
      extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Lei 8.112/1990 — texto compilado (Planalto)', PL('leis/l8112cons.htm')], ['Questões FGV de Lei 8.112 (busca)', G('questões FGV Lei 8.112 provimento vacância direitos e vantagens')]] });

    AT.area({ id: 'adp', nome: 'Gestão Pública', mod: CE, qtd: 8, icon: '🏛️',
      intro: '8 questões (peso 1,2). Programa: <b>Estado, governo e sociedade</b> (evolução do Estado, formação do Estado brasileiro, formas e sistemas de governo), <b>administração estratégica</b>, <b>organização do Estado e da gestão</b> (departamentalização, descentralização, desconcentração), <b>agentes públicos</b>, <b>atendimento ao cidadão</b>, <b>comunicação, relacionamento interpessoal e trabalho em equipe</b>, <b>gestão de conflitos</b> e <b>governança</b>. É matéria de conceitos: a FGV gosta de pequenos casos ("Em uma reunião, a gestora decidiu...") em que é preciso reconhecer a teoria.',
      extras: [['Lei 13.460/2017 — usuários de serviços públicos (Planalto)', PL('_ato2015-2018/2017/lei/l13460.htm')], ['Decreto 9.203/2017 — governança (Planalto)', PL('_ato2015-2018/2017/decreto/d9203.htm')], ['Questões FGV de Administração Pública (busca)', G('questões FGV administração pública governança atendimento ao cidadão gestão de conflitos')]] });

    AT.area({ id: 'gp', nome: 'Gestão de Pessoas', mod: CE, qtd: 8, icon: '👥',
      intro: '8 questões (peso 1,2). Programa: <b>modelos de administração pública</b> (patrimonialista, burocrático, nova gestão pública) e papéis do Estado, <b>o papel da área de RH</b>, <b>recrutamento e seleção</b>, <b>benefícios, higiene, segurança e qualidade de vida</b>, <b>gestão de desempenho</b> (avaliação, feedback, reconhecimento, equipes), <b>gestão com foco em resultados</b>, <b>treinamento, desenvolvimento e educação</b> e <b>sistemas de informação de RH</b>. Quase tudo é conceito e classificação: faça quadros (recrutamento interno × externo, erros de avaliação, níveis de Kirkpatrick).',
      extras: [['Questões FGV de Gestão de Pessoas (busca)', G('questões FGV gestão de pessoas recrutamento seleção avaliação de desempenho treinamento')], ['Videoaulas: gestão de pessoas para concursos', YT('gestão de pessoas concurso recrutamento seleção avaliação de desempenho')]] });

    AT.area({ id: 'log', nome: 'Gestão Logística e Patrimonial', mod: CE, qtd: 8, icon: '📦',
      intro: '8 questões (peso 1,2). Programa: <b>recursos materiais e patrimoniais</b>, <b>nível de serviço</b>, <b>ética na administração de materiais</b>, <b>função suprimento</b> (previsão de demanda, estoque de segurança, ponto de pedido, compras e licitações, pregão, registro de preços), <b>função armazenagem</b> (especificação, classificação e codificação, curva ABC, estocagem, recebimento, embalagem, inventário, avaliação financeira e custos), <b>administração patrimonial</b> (imobilizado, depreciação, tombamento, baixa, manutenção predial preventiva, corretiva e preditiva) e <b>função documentação</b> (protocolo, arquivamento, sigilo e tabela de temporalidade). Treine as contas: ponto de pedido, estoque médio, giro e PEPS × custo médio.',
      extras: [['Lei 14.133/2021 — Licitações e Contratos (Planalto)', PL('_ato2019-2022/2021/lei/l14133.htm')], ['Questões FGV de administração de materiais (busca)', G('questões FGV administração de materiais ponto de pedido curva ABC estoque de segurança')]] });

    AT.area({ id: 'afo', nome: 'Gestão Orçamentária e Financeira', mod: CE, qtd: 8, icon: '💰',
      intro: '8 questões (peso 1,2) e o programa mais longo do edital. Vai do <b>orçamento público</b> (princípios, PPA, LDO, LOA, ciclo, créditos adicionais) à <b>execução</b> (programação financeira, descentralização de créditos, empenho, liquidação, pagamento, restos a pagar, DEA, suprimento de fundos), à <b>gestão financeira de contratos</b> (PCA, ETP, TR, pesquisa de preços, reajuste e repactuação), à <b>contabilidade pública</b>, ao <b>controle e à LRF</b> e à <b>análise de custos e governança</b>. Tem uma parte que só quem estuda para o BCB conhece: a <b>autonomia do Banco Central</b> (LC 179/2021) e o <b>Orçamento de Receitas e Encargos das Operações de Autoridade Monetária (OAM)</b>, separado do OGU (Tópico 2).',
      extras: [['LC 179/2021 — autonomia do Banco Central (Planalto)', PL('leis/lcp/lcp179.htm')], ['Lei 4.320/1964 (Planalto)', PL('leis/l4320.htm')], ['LC 101/2000 — LRF (Planalto)', PL('leis/lcp/lcp101.htm')], ['Questões FGV de AFO (busca)', G('questões FGV AFO orçamento público execução da despesa restos a pagar')]] });

    AT.area({ id: 'esp', nome: 'Segurança Institucional', mod: CE, qtd: 8, icon: '🛡️',
      intro: '8 questões (peso 1,2) — a matéria que <b>só quem estuda para o Banco Central</b> encontra no edital (o Técnico também executa e supervisiona a segurança institucional). Programa: <b>gerenciamento de riscos operacionais aplicado à segurança</b> (ativos, ameaças, vulnerabilidades, probabilidade, impacto, mitigação), <b>continuidade de negócios e gerenciamento de crises</b>, <b>prevenção de fraudes e delitos internos</b>, <b>inteligência competitiva</b> e <b>segurança da informação e das comunicações</b> (comportamento seguro, gestão de riscos, ameaças digitais). As normas de referência são a ABNT NBR ISO 31000 (riscos), a ISO 22301 (continuidade) e a família ISO/IEC 27000 (segurança da informação).',
      extras: [['Cartilha de Segurança para Internet (CERT.br)', 'https://cartilha.cert.br'], ['Questões de segurança institucional e gestão de riscos (busca)', G('questões concurso segurança institucional gestão de riscos continuidade de negócios inteligência')]] });

    AT.area({ id: 'red', nome: 'Redação (prova discursiva)', mod: 'Prova Discursiva', qtd: '1 redação (60 pontos)', semSim: 1, icon: '✍️',
      intro: 'Uma redação <b>dissertativo-argumentativa</b> de <b>20 a 30 linhas</b>, valendo <b>60 pontos</b> — dois terços do peso da objetiva inteira (90). É eliminatória: abaixo de <b>30 pontos</b>, o candidato sai do concurso. Só é corrigida para os <b>155 primeiros da objetiva em cada modalidade</b> (com a regra de equalização de gênero). O tema "versará sobre o conteúdo programático, adequado às atribuições do cargo". Aqui estão as regras, o espelho de correção da FGV e roteiros para os temas mais prováveis.',
      extras: [['Edital 02/2026 (FGV Conhecimento)', EDITAL]] });
  };

  /* ================= plano: 8 etapas até a véspera da prova ================= */
  var ETAPAS = [
    { foco: 'O mapa da prova e as matérias do Banco Central', rot: 'Comece pelo que mais pesa e pelo que só o BCB cobra: os Específicos valem 60 dos 90 pontos da objetiva (peso 1,2). AFO e Segurança Institucional entram desde a primeira semana.', tarefas: [
      'Ler o Raio-X: o edital 02/2026, os pesos, os mínimos e a redação',
      'AFO 1 e 2: orçamento público — conceitos, princípios e tipos; a autonomia do Banco Central, o OGU e o OAM',
      'Esp. 1: gestão de riscos aplicada à segurança',
      'Adm. 1: princípios fundamentais, direitos e garantias',
      'Port. 0 e 1: como a FGV cobra Português + compreensão de texto',
      'RLM 0, 1 e 2: como a FGV cobra RLM + proposições, equivalências e negações'] },
    { foco: 'O servidor federal e o ciclo orçamentário', rot: 'A Lei 8.112 cai em duas matérias (Direito Administrativo e Cidadania): estude provimento e regime disciplinar juntos. O ciclo orçamentário é a base de todo o resto de AFO.', tarefas: [
      'Adm. 5: Lei 8.112 — disposições preliminares, provimento e vacância',
      'Ética 3: Lei 8.112 — regime disciplinar (deveres, proibições, acumulação, responsabilidades e penalidades)',
      'AFO 3: PPA, LDO, LOA, ciclo orçamentário e créditos adicionais',
      'AP 1: Estado, governo e sociedade; formação do Estado brasileiro; formas e sistemas de governo',
      'Inf. 1: banco de dados — conceitos, modelagem, chaves e normalização',
      'Port. 4: coesão, referenciação e conectivos',
      'RLM 10: juros simples e compostos, taxas e descontos'] },
    { foco: 'Despesa pública, pessoas e continuidade', rot: 'Execução da despesa (empenho, liquidação, pagamento, restos a pagar) é o assunto mais cobrado de AFO em provas de apoio administrativo. Comece a redação: uma por semana até a prova.', tarefas: [
      'AFO 4: despesa pública e execução orçamentária e financeira',
      'GP 1 e 2: modelos de administração e o papel do RH; recrutamento e seleção',
      'Esp. 2 e 3: continuidade de negócios e gerenciamento de crises',
      'Adm. 2: Administração Pública e servidores na Constituição (arts. 37 a 41)',
      'Inf. 2: SQL na prática e bancos de dados NoSQL',
      'Port. 7 e 10: período composto e pontuação',
      'Red. 1: as regras e o espelho de correção da FGV + 1ª redação'] },
    { foco: 'Logística e contratações', rot: 'Materiais, compras e contratos se cruzam em três matérias (Logística, AFO e Direito Administrativo): estude a Lei 14.133 uma vez, pelos dois ângulos.', tarefas: [
      'Log 1 e 2: materiais e patrimônio, nível de serviço, previsão de demanda e reposição de estoques',
      'Log 3: compras e contratações — Lei 14.133, pregão e registro de preços',
      'AFO 5: gestão financeira de contratos e planejamento das contratações (PCA, ETP e TR)',
      'Adm. 4: atos administrativos',
      'Inf. 3: segurança da informação — princípios, autenticação, ameaças e proteção',
      'RLM 12: séries de pagamentos e sistemas de amortização (SAC, Price e SAM)',
      'Port. 8 e 9: concordância, regência, crase e colocação pronominal'] },
    { foco: 'Gestão pública, desempenho e fraudes', rot: 'Metade do programa já foi vista: a partir daqui, dedique 30 min por dia às revisões programadas e às questões erradas.', tarefas: [
      'AP 2 e 3: administração estratégica; organização, departamentalização, descentralização e desconcentração',
      'GP 3 e 4: benefícios, higiene, segurança e qualidade de vida; gestão de desempenho',
      'Esp. 4: prevenção de fraudes e delitos internos',
      'AFO 6: contabilidade aplicada ao setor público',
      'Inf. 4: LGPD e gestão de incidentes de segurança',
      'Adm. 6: Lei 8.112 — direitos e vantagens',
      'RLM 13: VPL, TIR e payback; inflação, taxa real e custo efetivo',
      'Red. 2: estrutura e progressão do texto + 2ª redação'] },
    { foco: 'Patrimônio, inteligência artificial e controle', rot: 'Inteligência artificial é conteúdo novo nos editais: a FGV deve cobrar conceitos (aprendizado supervisionado, alucinação, viés) com casos simples.', tarefas: [
      'Log 4, 5 e 6: armazenagem e avaliação de estoques, patrimônio e manutenção, documentação e arquivo',
      'AFO 7: LRF, controle e transparência',
      'Esp. 5 e 6: inteligência competitiva e segurança da informação e das comunicações',
      'Inf. 5 e 6: inteligência artificial e IA generativa',
      'Ética 1, 2 e 4: ética no serviço público, Código de Ética (Decreto 1.171/1994) e improbidade',
      'RLM 3, 6 e 7: argumentos, estatística básica, contagem e probabilidade',
      'Port. 2, 5 e 6: tipos e gêneros, ortografia e verbos'] },
    { foco: 'Fechamento do programa e primeiro simulado', rot: 'Termine os tópicos que faltam e faça o primeiro simulado completo com o tempo da prova (5h30 para as 80 questões e a redação).', tarefas: [
      'AP 4, 5, 6, 7 e 8: agentes públicos, atendimento ao cidadão, comunicação, conflitos e governança',
      'GP 5, 6 e 7: resultados e competências, treinamento e desenvolvimento, sistemas de RH',
      'AFO 8: custos, indicadores e governança orçamentária',
      'Adm. 3 e 7: Poderes da União; Lei 8.112 — seguridade social do servidor e disposições gerais',
      'RLM 4, 5, 8, 9 e 11: frações, porcentagem, sequências, lógica informal e dispersão',
      'Port. 3 e 11: semântica, reescrita e níveis de formalidade',
      'Red. 3: temas prováveis e repertório + 3ª redação',
      'Simulado 1 (80 questões) + revisão dos erros por área'] },
    { foco: 'Reta final', rot: 'Nada de matéria nova: simulados, revisão dos Específicos e redações cronometradas. Na última semana, durma cedo e treine no horário da prova (8h às 13h30, horário de Brasília — o mesmo do RS).', tarefas: [
      'Simulados 2 e 3 (80 questões, com redação) + análise dos erros por área',
      'Revisão dos Específicos (peso 1,2): Quadros e fichas de AFO, Logística, Gestão de Pessoas, Gestão Pública e Segurança Institucional',
      'Revisão da Lei 8.112 e do Código de Ética: fichas de legislação e cartões',
      'Duas redações cronometradas (1h20 cada), com autocorreção pelo espelho da FGV',
      'Revisão de erros: refazer todas as questões erradas',
      'Véspera: conferir o local (divulgado a partir de 05/04/2027), documento com foto e caneta azul ou preta de corpo transparente; portões fecham às 7h30'] }
  ];
  var addD = function (iso, d) { var x = new Date(iso + 'T12:00:00'); x.setDate(x.getDate() + d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  var dif = function (a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); };
  var okISO = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T12:00:00')); };
  function montaPlano(E, ini, prova) {
    var N = E.length, total = 14 * N;
    if (prova && dif(ini, prova) >= 5 * N) total = dif(ini, prova);
    var per = Math.floor(total / N), d = 0;
    return E.map(function (e, i) {
      var len = i === N - 1 ? total - per * (N - 1) : per, w = cl(e);
      w.ini = addD(ini, d); w.fim = addD(ini, d + len - 1); d += len; return w;
    });
  }
  var fmtBR = function (iso) { return iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4); };
  var PROVA = '2027-04-11';

  /* ================= configuração ================= */
  BCB.cfg = function () {
    var E = ETAPAS;
    DB.cfg = {
      ls: 'bcb1_',
      monta: function (LS) {
        var c = LS.get('cfgp', {}) || {};
        var ini = okISO(c.ini) ? c.ini : '2026-12-29', pv = okISO(c.prova) ? c.prova : PROVA;
        var plano = montaPlano(E, ini, pv);
        var prop = { port: 10, rlm: 6, inf: 10, etica: 4, adm: 10, adp: 8, gp: 8, log: 8, afo: 8, esp: 8 };
        return {
          id: 'bcb', app: 'estudos-bcb', arq: 'estudos-bcb-progresso.json', idb: 'estudos-bcb', sigla: 'Técnico/BCB', ano: '2027',
          nomeApp: 'Estudos Técnico/BCB', cargo: 'Técnico do Banco Central · Suporte Técnico Administrativo', banca: 'FGV', pdf: 'plano-bcb.pdf',
          prova: new Date(pv + 'T08:00:00-03:00'),
          provaTxt: 'Prova em ' + fmtBR(pv) + ', 8h',
          sub: 'Técnico do Banco Central do Brasil — Suporte Técnico Administrativo (nível médio) · Edital 02/2026, FGV · 50 vagas, R$ 8.300.',
          hero: 'Provas objetiva e discursiva — ' + (pv === PROVA ? 'domingo, 11/04/2027, das 8h às 13h30 (horário de Brasília)' : fmtBR(pv)),
          aprov: 'Aprovação na objetiva: pelo menos 15 acertos nas 30 de Conhecimentos Gerais e 25 nas 50 de Específicos (peso 1,2). Redação: mínimo de 30 dos 60 pontos, corrigida só para os 155 primeiros de cada modalidade.',
          estiloQ: 'Estilo FGV: 5 alternativas (A a E) e uma correta; enunciados com pequenos casos ("Joana, servidora do Banco Central, ..."), "Assinale a afirmativa correta", "Analise as afirmativas a seguir" (I, II e III) e julgamento em V e F ("Assinale a opção que indica a sequência correta").',
          curto: { port: 'Português', rlm: 'RLM', inf: 'Letramento em Tecnologia', etica: 'Cidadania', adm: 'Dir. Const. e Adm.', adp: 'Gestão Pública', gp: 'Gestão de Pessoas', log: 'Logística e Patrimônio', afo: 'Gestão Orç. e Financeira', esp: 'Segurança Institucional', red: 'Redação' },
          sign: { Port: 'Língua Portuguesa', RLM: 'Raciocínio Lógico Matemático', Inf: 'Letramento em Tecnologia', 'Ética': 'Cidadania', Adm: 'Direito Constitucional e Administrativo', AP: 'Gestão Pública', GP: 'Gestão de Pessoas', Log: 'Gestão Logística e Patrimonial', AFO: 'Gestão Orçamentária e Financeira', Esp: 'Segurança Institucional', Red: 'Redação' },
          icone: { esp: 'aud', afo: 'trib', adp: 'adm', gp: 'priv', log: 'cont', etica: 'etica', red: 'pdf' },
          prioTit: 'Prioridades de Segurança Institucional',
          quadros: ['afo', 'log', 'gp', 'adp', 'esp', 'adm', 'etica', 'inf'],
          sim: { prop: prop, tot: 80, seg: 247,
            gerais: ['port', 'rlm', 'inf', 'etica'], esp: ['adm', 'adp', 'gp', 'log', 'afo', 'esp'],
            minTxt: 'mínimo do edital: 15 acertos em Gerais (50%) e 25 em Específicos (50%)',
            txt: 'Sorteia questões na <b>mesma proporção da prova</b>: Conhecimentos Gerais com Português 10, RLM 6, Letramento em Tecnologia 10 e Cidadania 4 (peso 1); Conhecimentos Específicos com Direito Constitucional e Administrativo 10, Gestão Pública 8, Gestão de Pessoas 8, Logística 8, Gestão Orçamentária 8 e Segurança Institucional 8 (peso 1,2). O tempo do completo é o da prova inteira (5h30); deixe 1h20 para a redação.',
            bts: [[30, 'Curto — 30 questões (2h)'], [50, 'Médio — 50 questões (3h25)'], [80, 'Completo — 80 questões (4h10 + 1h20 de redação)']],
            real: [] },
          nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
          notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com regras, exceções, prazos, fórmulas e armadilhas. Acrescente o que aprender com os erros nas questões.',
          cicloEst: {
            ordem: ['afo', 'esp', 'adm', 'log', 'gp', 'adp', 'port', 'inf', 'rlm', 'etica', 'red'], alvo: 4, simMin: 50,
            peso: { afo: 4, esp: 3, adm: 4, log: 3, gp: 3, adp: 3, port: 3, inf: 3, rlm: 2, etica: 2, red: 2 },
            porque: 'Ordem sugerida: primeiro os Específicos (peso 1,2 e 60 dos 90 pontos). Gestão Orçamentária e Financeira e Direito (com a Lei 8.112) têm 4 sessões por rodada por serem os programas mais longos; Segurança Institucional entra cedo porque quase ninguém a estudou antes. Português e Letramento em Tecnologia valem 10 questões cada e vêm logo depois. A Redação entra em todas as rodadas: são 60 pontos e é eliminatória.'
          },
          plano: plano,
          rotinaHTML: '<div class="rotina"><div><b>1h30</b><span>Bloco específico: um ciclo de 90 min de AFO, Logística, Gestão de Pessoas, Gestão Pública, Segurança Institucional ou Direito (alterne)</span></div><div><b>1h</b><span>Bloco geral: Português ou Letramento em Tecnologia (alterne), com 15 min de RLM</span></div><div><b>30 min</b><span>Revisões do dia, cartões e questões erradas</span></div><div><b>Sábado</b><span>Redação (1h20) + simulado curto; domingo: revisão da semana</span></div></div>' +
            '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">Os Específicos valem 60 dos 90 pontos da objetiva (50 questões de peso 1,2) e a redação vale mais 60. Por isso o bloco específico é o maior e a redação entra toda semana.</p>',
          planoCfg: {
            html: function () {
              return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
                '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">A data provável da prova é <b>11/04/2027</b> (item 9.1 do edital). As ' + E.length + ' etapas são distribuídas do início do plano até a véspera. Se a FGV mudar a data, informe a nova aqui.</p>' +
                '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<button class="btn" id="pcOk">Salvar datas</button>' + (pv !== PROVA ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Voltar para 11/04/2027</button>' : '') + '</div>' +
                (dif(ini, pv) < 40 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 40 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize AFO, Direito (Lei 8.112), Segurança Institucional, Português e a redação.</p>' : '') + '</div>';
            },
            liga: function (app) {
              var b = app.querySelector('#pcOk'), s = app.querySelector('#pcSem');
              var grava = function (np) {
                var ni = app.querySelector('#pcIni').value;
                if (!okISO(ni)) { alert('Informe uma data de início válida.'); return; }
                if (!okISO(np)) { alert('Informe uma data de prova válida.'); return; }
                if (np <= ni) { alert('A prova precisa ser depois do início do plano.'); return; }
                LS.set('cfgp', { ini: ni, prova: np });
                try { sessionStorage.setItem('abrir_aba', 'plano'); } catch (e) {}
                location.reload();
              };
              if (b) b.onclick = function () { grava(app.querySelector('#pcProva').value); };
              if (s) s.onclick = function () { grava(PROVA); };
            }
          },
          bancaHTML: bancaHTML,
          info2: info2
        };
      }
    };
  };

  /* ================= Raio-X da banca e do edital ================= */
  function bancaHTML() {
    return '<div class="card"><h2>🔎 Raio-X: Técnico do Banco Central (edital 02/2026) e a FGV</h2>' +
      '<p><b>O cargo:</b> <b>Técnico do Banco Central do Brasil</b>, área <b>Suporte Técnico Administrativo</b>. Exige <b>ensino médio completo</b>. As atribuições (art. 5º da Lei 9.650/1998) são de apoio técnico-administrativo aos Analistas e Procuradores: tecnologia e segurança da informação, programação e execução orçamentária e financeira, contabilidade e auditoria, licitações e contratos, materiais, patrimônio e documentação, gestão de pessoas, atendimento ao público, <b>meio circulante</b>, cálculos do contencioso e <b>segurança institucional</b>.</p>' +
      '<div class="tw"><table><tr><th>Item</th><th>O que diz o edital</th></tr>' +
      '<tr><td>Vagas</td><td><b>50</b> (31 de ampla concorrência, 3 para pessoas com deficiência, 13 para pessoas pretas e pardas, 2 para indígenas e 1 para quilombolas) + cadastro de reserva</td></tr>' +
      '<tr><td>Remuneração e jornada</td><td><b>R$ 8.300</b> iniciais, <b>40 horas</b> semanais</td></tr>' +
      '<tr><td>Lotação</td><td>qualquer unidade do BCB no país: Belém, Belo Horizonte, Brasília (sede), Curitiba, Fortaleza, <b>Porto Alegre</b>, Recife, Rio de Janeiro, Salvador e São Paulo. Não há escolha nem remoção com mudança de praça no estágio probatório.</td></tr>' +
      '<tr><td>Inscrições</td><td>das 16h de <b>04/01/2027</b> às 18h de <b>04/02/2027</b>, em conhecimento.fgv.br/concursos/bcb26; taxa de <b>R$ 70</b> (GRU até 05/02/2027)</td></tr>' +
      '<tr><td>Isenção da taxa</td><td>pedido de 04/01 a <b>06/01/2027</b>: inscritos no CadÚnico com renda familiar per capita de até meio salário mínimo, ou doadores de medula óssea</td></tr>' +
      '<tr><td>Provas</td><td>objetiva e discursiva no mesmo dia, <b>11/04/2027 (data provável), das 8h às 13h30</b> (horário de Brasília), em todas as capitais — inclusive Porto Alegre; portões fecham às 7h30; locais divulgados a partir de 05/04/2027</td></tr>' +
      '<tr><td>Fases</td><td>prova objetiva, prova discursiva e <b>sindicância de vida pregressa</b> (pelo Departamento de Segurança do BCB), todas eliminatórias</td></tr>' +
      '<tr><td>Validade</td><td>6 meses a partir da homologação, prorrogável por igual período</td></tr></table></div></div>' +
      '<div class="card"><h2>Como é a prova</h2><div class="tw"><table><tr><th>Bloco</th><th>Disciplina</th><th>Questões</th><th>Pontos</th></tr>' +
      '<tr><td rowspan="4">Conhecimentos Gerais (peso 1)</td><td>Língua Portuguesa</td><td>10</td><td>10</td></tr><tr><td>Raciocínio Lógico Matemático</td><td>6</td><td>6</td></tr><tr><td>Letramento em Tecnologia</td><td>10</td><td>10</td></tr><tr><td>Cidadania</td><td>4</td><td>4</td></tr>' +
      '<tr><td rowspan="6">Conhecimentos Específicos (peso 1,2)</td><td>Noções de Direito Constitucional e Administrativo</td><td>10</td><td>12</td></tr><tr><td>Gestão Pública</td><td>8</td><td>9,6</td></tr><tr><td>Gestão de Pessoas</td><td>8</td><td>9,6</td></tr><tr><td>Gestão Logística e Patrimonial</td><td>8</td><td>9,6</td></tr><tr><td>Gestão Orçamentária e Financeira</td><td>8</td><td>9,6</td></tr><tr><td>Segurança Institucional</td><td>8</td><td>9,6</td></tr>' +
      '<tr><th colspan="2">Prova objetiva</th><th>80</th><th>90</th></tr><tr><td colspan="2">Prova discursiva: 1 redação dissertativo-argumentativa, 20 a 30 linhas</td><td>—</td><td>60</td></tr></table></div>' +
      '<ul><li><b>Aprovação na objetiva:</b> pelo menos <b>15 acertos em Conhecimentos Gerais</b> e <b>25 em Conhecimentos Específicos</b>. Quem não atinge os dois mínimos é eliminado.</li>' +
      '<li><b>Redação:</b> corrigida só para os <b>155 primeiros da objetiva em cada modalidade</b> (ampla concorrência, PcD, pretos e pardos, indígenas e quilombolas). Se as mulheres forem menos de 50% dos selecionados numa modalidade, entram candidatas habilitadas até chegar a 50% (equalização de gênero). Quem não tem a redação corrigida está eliminado.</li>' +
      '<li><b>Eliminação na redação:</b> nota abaixo de <b>30</b>. Nota zero por fuga ao tema, texto em branco, letra ilegível, texto a lápis ou identificação fora do lugar.</li>' +
      '<li><b>Nota final:</b> o edital não traz uma fórmula à parte. Pelo formato (90 + 60 pontos), o mais provável é a soma das duas provas, até 150 pontos — confira em eventual retificação.</li>' +
      '<li><b>Desempate:</b> idade de 60 anos ou mais; maior nota em <b>Conhecimentos Específicos</b>; mais acertos em Conhecimentos Gerais; maior nota na discursiva; exercício da função de jurado; o mais velho.</li>' +
      '<li><b>No dia:</b> permanência mínima de <b>3 horas</b>; o caderno de questões só sai com o candidato nos últimos 30 minutos. Não há calculadora.</li></ul>' +
      '<div class="box"><b>Conta rápida:</b> como a redação só é corrigida para os 155 primeiros da ampla concorrência (e as vagas são 31), o corte real fica muito acima do mínimo. Uma meta segura é <b>acertar 85% ou mais</b> da objetiva — umas <b>25 de 30</b> nos Gerais e <b>43 de 50</b> nos Específicos — e fazer <b>45 ou mais</b> na redação.</div></div>' +
      '<div class="card"><h2>O que muda em relação aos concursos anteriores</h2><ul>' +
      '<li>O último concurso de Técnico do BCB foi em <b>2013</b> (Cespe/UnB), com a área 1 já chamada de Suporte Técnico-Administrativo; antes, em <b>2009/2010</b>, a Cesgranrio fez as provas de Técnico. Desta vez a banca é a <b>FGV</b>, e o programa é novo: entram <b>Letramento em Tecnologia</b> (banco de dados, segurança e inteligência artificial), <b>Cidadania</b> e <b>Segurança Institucional</b>; a matemática financeira continua forte em RLM.</li>' +
      '<li>As provas antigas do Cespe (certo/errado) e da Cesgranrio servem para treinar o <b>conteúdo</b> (orçamento, materiais, Lei 8.112), não o estilo.</li></ul>' +
      '<div class="box">As questões deste app são <b>autorais, no estilo da FGV</b>, com gabarito comentado; parte vem do material do AFRE, do ATRE, da Câmara de Porto Alegre, do IRGA e do IMA (as reais de outras bancas aparecem no filtro <b>Outras bancas</b>). Para treinar com provas reais da FGV, procure cadernos recentes de cargos de nível médio com programa parecido (técnicos de tribunais, de agências e de bancos públicos) no site da banca e nos sites de questões.</div>' +
      '<div class="links"><a href="' + EDITAL + '" target="_blank" rel="noopener">🔗 Página do concurso (FGV)</a><a href="https://www.pciconcursos.com.br/provas/fgv" target="_blank" rel="noopener">🔗 Provas da FGV no PCI</a></div></div>' +
      '<div class="card"><h2>Formatos de questão da FGV</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Caso curto</b></td><td>"Pedro, técnico do Banco Central, recebeu uma nota fiscal... Nesse caso, ..." — a resposta é o instituto que o caso descreve.</td><td>Dê nome ao caso antes de ler as alternativas (liquidação? repactuação? desconcentração?).</td></tr>' +
      '<tr><td><b>Afirmativa correta</b></td><td>"Assinale a afirmativa correta" / "a opção que indica..." — as erradas trocam um detalhe (prazo, sujeito, exceção).</td><td>Desconfie de "sempre", "nunca", "exclusivamente".</td></tr>' +
      '<tr><td><b>Itens I, II e III</b></td><td>"Analise as afirmativas a seguir... Está correto o que se afirma em" — "I, apenas", "I e III, apenas", "I, II e III".</td><td>Julgue primeiro o item de que tem certeza e corte alternativas.</td></tr>' +
      '<tr><td><b>V e F</b></td><td>"Avalie se as afirmativas são verdadeiras (V) ou falsas (F)... Assinale a opção que indica a sequência correta".</td><td>Basta descobrir dois itens para sobrar uma sequência.</td></tr>' +
      '<tr><td><b>Correspondência</b></td><td>"Relacione os conceitos às definições" — níveis de Kirkpatrick, tipos de manutenção, NoSQL, fases da crise.</td><td>Os Quadros e fichas do app treinam esses pares.</td></tr></table></div></div>';
  }

  /* ================= painel Hoje ================= */
  function info2() {
    return '<div class="info2"><div class="card"><h2>A prova do Técnico do BCB (11/04/2027)</h2>' +
      '<div class="tw"><table><tr><th>Área</th><th>Questões</th><th>Tempo diário sugerido (~3h)</th></tr>' +
      '<tr><td>Específicos: AFO, Logística, Gestão de Pessoas, Gestão Pública, Segurança Institucional, Direito</td><td>50 (peso 1,2)</td><td><b>1h30</b>: um ciclo de 90 min por dia, alternando</td></tr>' +
      '<tr><td>Português e Letramento em Tecnologia</td><td>10 + 10</td><td rowspan="3"><b>1h</b>, alternando, com 15 min de RLM</td></tr><tr><td>Raciocínio Lógico Matemático</td><td>6</td></tr><tr><td>Cidadania</td><td>4</td></tr>' +
      '<tr><td>Redação</td><td>1 (60 pontos)</td><td>uma por semana; duas na reta final</td></tr></table></div>' +
      '<div class="box"><b>Mínimos:</b> 15 de 30 nos Gerais e 25 de 50 nos Específicos; redação ≥ 30 de 60. Para ficar entre os 155 que têm a redação corrigida, mire 85% da objetiva.</div></div>' +
      '<div class="card"><h2>Datas do concurso</h2><div class="tw"><table>' +
      '<tr><td>Pedido de isenção</td><td>04/01 a 06/01/2027</td></tr><tr><td>Inscrições</td><td>04/01 (16h) a 04/02/2027 (18h) — taxa R$ 70</td></tr><tr><td>Pagamento da GRU</td><td>até 05/02/2027</td></tr>' +
      '<tr><td>Locais de prova</td><td>a partir de 05/04/2027</td></tr><tr><td>Provas objetiva e discursiva</td><td>11/04/2027, 8h às 13h30 (data provável)</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="' + EDITAL + '" target="_blank" rel="noopener">conhecimento.fgv.br/concursos/bcb26</a>.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 8 etapas até a prova).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>revisões do dia</b> aqui no painel (mesmo dia, 1, 3, 7, 14 e 30 dias), respondendo sem consultar.</li><li>Use os <b>Quadros e fichas</b> para os pares que a FGV troca (empenho × liquidação, reajuste × repactuação, RTO × RPO, desconcentração × descentralização).</li><li>Escreva <b>uma redação por semana</b> e corrija pelo espelho da FGV (área Redação, Tópico 1).</li></ol>' +
      '<p class="muted">O progresso do BCB é separado dos outros concursos: troque de concurso no menu lateral.</p></div></div>';
  }
})();
