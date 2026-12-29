/* Câmara Municipal de Porto Alegre (CMPA) — Assistente Legislativo I (nível médio) e Assessor Legislativo I (nível superior).
   Os dois concursos usam o mesmo material, montado duas vezes: CMPA.build('assist') e CMPA.build('assess').
   Este arquivo e os outros de data/cmpa só definem funções; quem monta cada concurso são data/cmpa/assist.js e
   data/cmpa/assess.js, carregados depois de "DB = DBS.assist = novoDB()" e "DB = DBS.assess = novoDB()".
   Base: edital 01/2022 (Legalle) e a contratação da FCC em 2026. Reaproveita tópicos do ATRE, do AFRE, do IRGA e do IMA
   por meio de window.ATRE (data/atre/base.js). */
(function () {
  var AT = window.ATRE, cl = AT.cl;
  var CMPA = window.CMPA = {};
  var semBanca = function (c) { return !c.cmp && !/FURB|FUNDATEC/.test(c.f + c.v); };
  CMPA.semBanca = semBanca;
  CMPA.assess = function () { return CMPA.v === 'assess'; };

  /* ================= montagem ================= */
  CMPA.build = function (v) {
    CMPA.v = v;
    DB.flash = [];
    CMPA.cfg(v);
    CMPA.areas(v);
    CMPA.gerais(v);
    CMPA.leg(v);
    CMPA.esp(v);
    CMPA.gestao(v);
    CMPA.red(v);
    CMPA.metodo(v);
    CMPA.pod(v);
  };

  /* ================= áreas na ordem da prova ================= */
  var CG = 'Conhecimentos Gerais', CE = 'Conhecimentos Específicos';
  CMPA.areas = function (v) {
    var ass = v === 'assess', SZ = DBS.sefaz, AR = DBS.atre;
    /* Português: o mesmo do AFRE e do ATRE (FCC), com a Redação Oficial como Tópico 12 */
    var port = cl(SZ.areas.port);
    port.qtd = 12;
    port.intro = '12 questões (1 ponto cada) em 2022. O programa pede <b>ortografia e acentuação</b>, <b>morfossintaxe</b> (classes, período composto, nexos, concordância, regência, crase e pontuação), <b>compreensão e interpretação de textos</b> (coesão, coerência, argumentação, inferência), <b>semântica</b> e <b>Redação Oficial</b> (ata, atos administrativos, memorando e ofício — Tópico 12). Comece pelo <b>Tópico 0</b>, que mostra como a FCC cobra a matéria.';
    DB.textos = cl(SZ.textos);
    DB.add(port);
    (SZ.flash || []).forEach(function (c) { if (c.ar === 'port' && semBanca(c)) DB.flash.push({ ar: 'port', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    AT.area({ id: 'esp', nome: 'Ética e Legislação Municipal', mod: CG, qtd: 8, icon: '🏛️',
      intro: '8 questões (1 ponto cada) em 2022 — e a matéria que <b>só quem estuda para a Câmara sabe</b>. Programa: <b>Lei Orgânica de Porto Alegre</b> (Tópicos 1 a 5), <b>Regimento da Câmara</b> (6), <b>LC 611/2009</b> — elaboração, redação, alteração e consolidação das leis (7), <b>LC 133/1985</b> — Estatuto dos Funcionários Públicos do Município (8) e Ética: <b>princípios</b>, <b>crimes contra a Administração Pública</b> e <b>improbidade</b> (9 a 11). Em 2022, os 33 primeiros do ' + (ass ? 'Assessor fizeram em média 6,5' : 'Assistente fizeram em média 7,1') + ' dos 8 pontos.',
      extras: [['Lei Orgânica de Porto Alegre (texto atualizado, LegisWeb)', 'https://www.legisweb.com.br/legislacao/?id=452475'], ['Regimento da Câmara — texto consolidado (portal da CMPA)', 'https://legislacao.camarapoa.rs.gov.br/wp-content/uploads/documents/regimento/Regimento%20da%20C%C3%A2mara%20Municipal%20de%20Porto%20Alegre-Atualizado%20at%C3%A9%20R2871.pdf'], ['LC 133/1985 — Estatuto, consolidada (portal da CMPA)', 'https://legislacao.camarapoa.rs.gov.br/wp-content/uploads/documents/estatuto/LC%20133%20-%20Consolidada%20at%C3%A9%20LC707.pdf'], ['Legislação municipal no portal da Câmara', 'https://www.camarapoa.rs.gov.br'], ['LC 95/1998 — modelo federal de técnica legislativa (Planalto)', PL('leis/lcp/lcp95.htm')]] });

    AT.area({ id: 'inf', nome: 'Informática', mod: CG, qtd: 5, icon: '💻',
      intro: '5 questões (1 ponto cada) em 2022. Programa: <b>Windows 10</b> (arquivos e pastas), <b>Word 2013</b>, <b>Excel 2013</b>' + (ass ? ' — para o Assessor, também <b>fórmulas estatísticas, tabela dinâmica e gráficos</b>' : '') + ' e <b>Internet, intranet e correio eletrônico</b>. A FCC cobra atalhos, nomes de recursos e o resultado de fórmulas.',
      extras: [['Atalhos do Windows (Microsoft)', 'https://support.microsoft.com/pt-br/windows/atalhos-de-teclado-no-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec'], ['Questões de Informática da FCC (busca)', G('questões FCC informática Windows 10 Word Excel 2013')]] });

    /* Matemática e RLM: a do ATRE só com os Tópicos 0 a 9 (o programa da Câmara não tem financeira, álgebra nem geometria) */
    var rlm = cl(AR.areas.rlm);
    rlm.qtd = 5;
    rlm.nome = 'Raciocínio Lógico-Matemático';
    rlm.topicos = rlm.topicos.filter(function (t) { return parseInt(t.t, 10) <= 9; });
    /* as do IMA não têm "top" (o app as distribui pelo tema); ficam de fora as de temas agrários e de juros, fora do programa */
    var FORA = ['Dose, calda e unidades agrárias', 'Escalas de mapas', 'Porcentagem de área e de produção', 'Juros simples e compostos'];
    var AGRO = /\bha\b|hectare|saca|lavoura|calda|agrotóx|fertiliz|adubo|sement|plantio|colheita|rebanho|irriga|talhão|pulveriz|safra|agr[ií]col|agrônom|propriedade rural|soja|arroz|milho|gado/i;
    rlm.questoes = rlm.questoes.filter(function (q) { return (q.top != null ? q.top <= 9 : FORA.indexOf(q.tema) < 0) && !AGRO.test(q.q + ' ' + q.o.join(' ')); });
    rlm.intro = '5 questões (1 ponto cada) em 2022. O programa é de <b>aritmética aplicada</b> (inteiros e racionais, MMC e divisores, frações, razão e proporção, divisão proporcional, regra de três, porcentagem e medidas de tempo, comprimento e dinheiro) e de <b>raciocínio</b> (relações arbitrárias entre pessoas, lugares e objetos; raciocínio verbal, sequencial, espacial e temporal; argumentos válidos). Os 33 primeiros de 2022 erraram em média menos de meia questão: aqui não se pode perder ponto.';
    rlm.topicos[0] = { t: '0. Raio-X: como a FCC cobra Raciocínio Lógico-Matemático', html: `
  <h3>O programa da Câmara, ponto a ponto</h3>
  <div class="tw"><table><tr><th>Item do edital</th><th>Como aparece na FCC</th><th>Tópico</th></tr>
  <tr><td>Operações com inteiros e racionais, MMC, divisores, frações</td><td>"Três sinos tocam a cada 12, 18 e 30 minutos..."; frações de um total que sobra depois de gastos sucessivos</td><td>4</td></tr>
  <tr><td>Razão, proporção, divisão proporcional, regra de três</td><td>Divisão de um prêmio em partes diretamente ou inversamente proporcionais; operários × dias × horas</td><td>4</td></tr>
  <tr><td>Porcentagem</td><td>Aumentos e descontos sucessivos; "qual porcentagem do total"</td><td>5</td></tr>
  <tr><td>Medidas de tempo, sistema decimal e monetário</td><td>Converter horas e minutos, somar intervalos, trocar unidades e cédulas</td><td>8</td></tr>
  <tr><td>Relações arbitrárias entre pessoas, lugares, objetos e eventos</td><td>Associação ("Ana, Bia e Caio têm profissões diferentes..."), ordenação em fila ou em mesa</td><td>3 e 9</td></tr>
  <tr><td>Raciocínio verbal, sequencial, espacial e temporal</td><td>Próximo termo de sequência de letras, números ou figuras; dias da semana; calendário</td><td>8 e 9</td></tr>
  <tr><td>Argumentos válidos</td><td>"Todo A é B", "algum", "nenhum"; negação e equivalência de condicionais</td><td>1, 2 e 3</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Em problemas de "descobrir o número", teste as alternativas: costuma ser mais rápido do que montar a equação.</li>
  <li>Em associações, monte a tabela (pessoas × atributos) e marque ✗ e ✓ a cada pista; comece pela pista mais restritiva.</li>
  <li>Em porcentagens sucessivas, multiplique os fatores: +10% e depois −10% = 1,1 × 0,9 = 0,99 (queda de 1%).</li>
  <li>Calendário: 365 dias = 52 semanas + 1 dia (o mesmo dia de um ano cai um dia da semana depois no ano seguinte; dois, se houver 29 de fevereiro no meio).</li></ul>`,
      links: [['Provas da FCC no PCI', 'https://www.pciconcursos.com.br/provas/fcc'], ['Videoaulas: raciocínio lógico FCC', YT('raciocínio lógico matemático FCC questões resolvidas nível médio')]] };
    DB.add(rlm);
    (AR.flash || []).forEach(function (c) { if (c.ar === 'rlm' && c.t >= 1 && c.t <= 9) DB.flash.push({ ar: 'rlm', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    /* ---- Conhecimentos Específicos (35 questões, 2 pontos cada) ---- */
    if (ass) {
      AT.area({ id: 'admg', nome: 'Administração Geral', mod: CE, qtd: 9, icon: '📈',
        intro: 'Parte dos 35 itens de Conhecimentos Específicos (2 pontos cada). O programa do Assessor é o maior bloco de gestão do edital: <b>abordagens da administração</b>, <b>PODC</b>, <b>planejamento estratégico</b> (missão, visão, SWOT, GUT, 5W2H, APO, processo decisório), <b>estrutura organizacional</b> e OSM, <b>gestão de pessoas</b> (desempenho, competências, QVT), <b>projetos e processos</b>, <b>materiais e patrimônio</b>, <b>gestão de documentos</b>, comunicação, SIG, gestão do conhecimento, responsabilidade social e governança.',
        extras: [['Questões de Administração Geral da FCC (busca)', G('questões FCC administração geral planejamento estratégico estrutura organizacional')]] });
      AT.area({ id: 'adp', nome: 'Administração Pública', mod: CE, qtd: 6, icon: '🏢',
        intro: 'Parte dos Conhecimentos Específicos. Estado, governo e administração; a <b>evolução da administração pública no Brasil</b> e os modelos <b>patrimonialista, burocrático e gerencial</b>; <b>eficiência, eficácia e efetividade</b>; qualidade; <b>governança, governabilidade e accountability</b>; <b>governo eletrônico</b>, transparência e ética. A direta e a indireta e os princípios estão em Direito Administrativo.',
        extras: [['Plano Diretor da Reforma do Aparelho do Estado (1995)', G('Plano Diretor da Reforma do Aparelho do Estado 1995 PDF')], ['Lei 14.129/2021 — Governo Digital (Planalto)', PL('_ato2019-2022/2021/lei/l14129.htm')], ['Questões de Administração Pública da FCC (busca)', G('questões FCC administração pública modelos burocrático gerencial governança accountability')]] });
    }
    AT.area({ id: 'afo', nome: 'Administração Financeira e Orçamentária', mod: CE, qtd: 8, icon: '💰',
      intro: 'Parte dos Conhecimentos Específicos. Orçamento público (conceito, princípios, tipos), o ciclo e os instrumentos (<b>PPA, LDO e LOA</b>), exercício financeiro, <b>créditos adicionais</b>, <b>receita</b> e <b>despesa</b> (classificações e estágios), <b>restos a pagar</b>, despesas de exercícios anteriores, suprimento de fundos e a <b>Lei de Responsabilidade Fiscal</b>' + (ass ? ' — no programa do Assessor, em detalhe: receita corrente líquida, limites de pessoal e de dívida, transferências voluntárias, reserva de contingência, limitação de empenho, RREO, RGF e transparência' : ' (noções gerais)') + '. A Câmara é ordenadora das próprias despesas: o Assistente e o Assessor lidam com empenho, folha e prestação de contas.',
      extras: [['Lei 4.320/1964 (Planalto)', PL('leis/l4320.htm')], ['LC 101/2000 — LRF (Planalto)', PL('leis/lcp/lcp101.htm')], ['Manual de Contabilidade Aplicada ao Setor Público (Tesouro)', G('MCASP Tesouro Nacional manual de contabilidade aplicada ao setor público edição vigente')], ['Questões de AFO da FCC (busca)', G('questões FCC administração financeira orçamentária LRF restos a pagar')]] });
    AT.area({ id: 'adm', nome: 'Direito Administrativo', mod: CE, qtd: ass ? 6 : 10, icon: '⚖️',
      intro: 'Parte dos Conhecimentos Específicos. Princípios, <b>organização administrativa</b>, <b>poderes</b>, servidores (cargo, emprego e função), <b>atos administrativos</b>, <b>licitações e contratos</b> (Lei 14.133/2021, que absorveu o pregão da Lei 10.520/2002), <b>responsabilidade extracontratual</b> do Estado, <b>processo administrativo</b> (Lei 9.784/1999)' + (ass ? ', a <b>LAI</b> (Lei 12.527/2011, Tópico 8) e a LRF (na área de AFO)' : '') + '. A improbidade (Lei 8.429/1992) está no Tópico 11 de Ética e Legislação Municipal.',
      extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Lei 14.133/2021 — licitações (Planalto)', PL('_ato2019-2022/2021/lei/l14133.htm')], ['Lei 9.784/1999 (Planalto)', PL('leis/l9784.htm')], ['Questões de Dir. Administrativo da FCC (busca)', G('questões FCC direito administrativo atos poderes licitações 14.133')]] });
    AT.area({ id: 'const', nome: 'Direito Constitucional', mod: CE, qtd: ass ? 6 : 9, icon: '📜',
      intro: 'Parte dos Conhecimentos Específicos. Conceito e classificação das Constituições, <b>princípios fundamentais</b>, <b>direitos e garantias</b> (individuais, sociais e políticos), <b>organização do Estado</b> e da administração pública, <b>organização dos Poderes</b> — com ênfase no <b>Poder Legislativo e no processo legislativo</b>, que são o dia a dia de uma Câmara' + (ass ? ' — e, no programa do Assessor, nacionalidade, partidos, intervenção, <b>fiscalização contábil e orçamentária</b> (arts. 70 a 75), sistema tributário, finanças públicas e ordem econômica (Tópico 5)' : '') + '.',
      extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Questões de Constitucional da FCC (busca)', G('questões FCC direito constitucional processo legislativo poder legislativo')]] });
    if (!ass) AT.area({ id: 'trab', nome: 'Conhecimentos Próprios ao Trabalho', mod: CE, qtd: 8, icon: '🗂️',
      intro: 'Parte dos Conhecimentos Específicos, só no programa do Assistente: <b>arquivologia e gestão de documentos</b> (protocolo, classificação, arquivamento, tabela de temporalidade), <b>Redação Oficial</b> aplicada (despacho, e-mail corporativo, formas de tratamento, abreviações, expressões latinas) e <b>relações humanas no trabalho</b> (relacionamento interpessoal, motivação, liderança e poder, conflitos, grupos e equipes).',
      extras: [['Manual de Redação da Presidência da República (3ª ed.)', 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf'], ['Lei 8.159/1991 — arquivos públicos (Planalto)', PL('leis/l8159.htm')], ['Questões de Arquivologia da FCC (busca)', G('questões FCC arquivologia protocolo tabela de temporalidade')]] });
    AT.area({ id: 'red', nome: 'Redação (prova discursiva)', mod: 'Prova de Redação', qtd: '1 redação (30% da nota final)', semSim: 1, icon: '✍️',
      intro: 'Em 2022 a redação valeu <b>30% da nota final</b> e foi corrigida só para os ' + (ass ? '100' : '300') + ' primeiros da objetiva (com cotas). Texto <b>dissertativo-argumentativo</b> de 20 a 30 linhas, com <b>título</b> e <b>proposta de intervenção</b> — sem ela, a nota é zero. A FCC deve manter a discursiva para os dois cargos (proposta de 2026). Aqui estão as regras, o espelho de correção e roteiros para os temas mais prováveis.',
      extras: [['Espelho da redação 2022 — ' + (ass ? 'Assessor' : 'Assistente') + ' (Legalle)', 'https://cdn.legalleconcursos.com.br/edital/102/2081/' + (ass ? '17b5891c94b5c90607a041cd33b8ad0d' : '679c3a2bcfda8162815bafa4e0e7b7d5') + '.pdf']] });
  };

  /* ================= plano ================= */
  var ETAPAS_ASSIST = [
    { foco: 'Lei Orgânica, Português e o mapa da prova', rot: 'Comece pelo que diferencia candidatos: a Lei Orgânica de Porto Alegre. Português e RLM entram desde o início porque somam 17 dos 30 pontos de Conhecimentos Gerais.', tarefas: [
      'Ler o Raio-X da banca: o edital de 2022, as notas de corte e o que muda com a FCC',
      'Esp. 1 e 2: Lei Orgânica — Município, competências, bens, administração pública e servidores',
      'Port. 0 e 1: como a FCC cobra Português + compreensão de texto',
      'RLM 0 e 4: como a FCC cobra RLM + frações, razão, proporção e divisão proporcional',
      'Adm. 1: regime jurídico-administrativo e princípios'] },
    { foco: 'A Câmara por dentro e a base do Direito Administrativo', rot: 'Câmara, comissões, vereadores e processo legislativo são o dia a dia do cargo e aparecem em Legislação Municipal e em Constitucional: estude os dois juntos.', tarefas: [
      'Esp. 3 e 4: Lei Orgânica — a Câmara, as comissões, os vereadores e o processo legislativo municipal',
      'Const. 4: organização dos Poderes e processo legislativo (CF)',
      'Adm. 2 e 4: organização administrativa e atos administrativos',
      'Port. 12: Redação Oficial — ata, memorando, ofício e atos administrativos',
      'Red. 1: as regras da redação e o espelho de correção'] },
    { foco: 'Orçamento público e arquivo', rot: 'AFO é matéria nova para quase todos: comece pelos conceitos e pelo ciclo (PPA, LDO e LOA). Arquivologia é curta e muito cobrada pela FCC em cargos de apoio.', tarefas: [
      'AFO 1 e 2: conceito, princípios e tipos de orçamento; PPA, LDO, LOA e créditos adicionais',
      'Trab. 1: arquivologia e gestão de documentos',
      'Const. 1 e 2: teoria da Constituição; princípios fundamentais, direitos e garantias',
      'Inf. 1 e 2: Windows 10 e Word',
      'RLM 5 e 8: porcentagem; sequências e medidas',
      'Revisão de erros: refazer as questões erradas das etapas 1 e 2'] },
    { foco: 'Receita, despesa e servidores', rot: 'Os estágios da receita e da despesa e os restos a pagar são clássicos da FCC. Em paralelo, servidores públicos na Constituição e no Estatuto do Município.', tarefas: [
      'AFO 3 e 4: receita e despesa pública — classificações, estágios, restos a pagar e suprimento de fundos',
      'Adm. 5: agentes públicos e servidores na Constituição (arts. 37 a 41)',
      'Esp. 8: LC 133/1985 — Estatuto dos Funcionários Públicos de Porto Alegre',
      'Port. 2 e 4: tipos textuais, coesão e conectivos',
      'Red. 2: estrutura do texto dissertativo-argumentativo e proposta de intervenção',
      'Fazer um simulado curto (30 questões)'] },
    { foco: 'Licitações, processo administrativo e Executivo municipal', rot: 'A Lei 14.133 é longa: concentre-se em modalidades, critérios de julgamento, fases e contratação direta. Feche a Lei Orgânica com Executivo, participação popular e orçamento municipal.', tarefas: [
      'Adm. 6 e 7: processo administrativo (Lei 9.784/1999) e licitações (Lei 14.133/2021)',
      'Esp. 5: Lei Orgânica — Poder Executivo, participação popular e orçamento municipal',
      'Trab. 2: Redação Oficial — despacho, e-mail, formas de tratamento, abreviações e expressões latinas',
      'Inf. 3 e 4: Excel; internet, intranet e correio eletrônico',
      'RLM 1, 2 e 3: proposições, equivalências e argumentos'] },
    { foco: 'Regimento, técnica legislativa e relações humanas', rot: 'O Regimento e a LC 611/2009 são as leis da rotina de quem redige proposições e atas. Relações humanas fecha o programa do Assistente.', tarefas: [
      'Esp. 6 e 7: Regimento da Câmara e LC 611/2009 (elaboração e redação das leis)',
      'Trab. 3 e 4: relacionamento interpessoal e motivação; liderança, conflitos e equipes',
      'Const. 3: organização do Estado e administração pública na Constituição',
      'Port. 7, 8 e 9: sintaxe, concordância, regência e crase',
      'Red. 3: escrever uma redação completa (tema da lista) com tempo',
      'Fazer um simulado médio (50 questões)'] },
    { foco: 'Ética, LRF e responsabilidade do Estado', rot: 'Ética soma itens de princípios, crimes contra a administração e improbidade: decore os verbos dos tipos penais e as sanções da Lei 8.429. A LRF fecha AFO.', tarefas: [
      'Esp. 9, 10 e 11: princípios éticos, crimes contra a Administração Pública e improbidade',
      'AFO 5: Lei de Responsabilidade Fiscal',
      'Adm. 3: poderes administrativos, responsabilidade civil do Estado e controle',
      'Port. 3, 5, 6, 10 e 11: figuras de linguagem, ortografia, classes de palavras, pontuação e semântica',
      'RLM 6, 7 e 9: tabelas, contagem e lógica informal'] },
    { foco: 'Reta final: revisão e provas inteiras', rot: 'Revise pelo que mais pesa: Específicos valem 70 dos 100 pontos. A nota final é 70% objetiva + 30% redação: escreva duas redações por semana até a prova.', tarefas: [
      'Esp. 3 e 4: revisão da Câmara e do processo legislativo',
      'AFO 2, 3 e 4: revisão do orçamento, da receita e da despesa',
      'Adm. 4 e 7: revisão de atos e licitações',
      'Montar os quadros comparativos e revisar as fichas de legislação',
      'Fazer dois simulados completos (65 questões, 5 h com a redação)',
      'Revisão de erros: refazer todas as erradas e transformar as armadilhas em cartões de erro'] }
  ];
  var ETAPAS_ASSESS = [
    { foco: 'Lei Orgânica, Português e o mapa da prova', rot: 'Comece pelo que diferencia candidatos: a Lei Orgânica de Porto Alegre. Em 2022 os 33 primeiros do Assessor acertaram quase todo o Português (11,7 de 12): não há espaço para erro nessa matéria.', tarefas: [
      'Ler o Raio-X da banca: o edital de 2022, as notas de corte e o que muda com a FCC',
      'Esp. 1 e 2: Lei Orgânica — Município, competências, bens, administração pública e servidores',
      'Port. 0 e 1: como a FCC cobra Português + compreensão de texto',
      'AG 1: abordagens da administração e funções administrativas (PODC)',
      'Adm. 1: regime jurídico-administrativo e princípios'] },
    { foco: 'A Câmara por dentro e o planejamento', rot: 'Câmara, comissões, vereadores e processo legislativo aparecem em Legislação Municipal e em Constitucional: estude os dois juntos. Planejamento estratégico é o tópico mais cobrado de Administração Geral.', tarefas: [
      'Esp. 3 e 4: Lei Orgânica — a Câmara, as comissões, os vereadores e o processo legislativo municipal',
      'Const. 4: organização dos Poderes e processo legislativo (CF)',
      'AG 2: planejamento estratégico, ferramentas (SWOT, GUT, 5W2H) e processo decisório',
      'Port. 12: Redação Oficial — ata, memorando, ofício e atos administrativos',
      'RLM 0 e 4: como a FCC cobra RLM + frações, razão e proporção',
      'Red. 1: as regras da redação e o espelho de correção'] },
    { foco: 'Orçamento público e Administração Pública', rot: 'AFO tem o programa mais extenso do Assessor: comece pelos princípios, pelo ciclo e pelos créditos adicionais. Em Administração Pública, os modelos e as reformas.', tarefas: [
      'AFO 1 e 2: princípios e tipos de orçamento; PPA, LDO, LOA e créditos adicionais',
      'AP 1: Estado, governo e administração; reformas e modelos (patrimonialista, burocrático e gerencial)',
      'AG 3: estrutura organizacional, OSM e medição de desempenho',
      'Adm. 2 e 4: organização administrativa e atos administrativos',
      'Inf. 1 e 2: Windows 10 e Word',
      'Revisão de erros: refazer as questões erradas das etapas 1 e 2'] },
    { foco: 'Receita, despesa e gestão de pessoas', rot: 'Os estágios da receita e da despesa e os restos a pagar são clássicos da FCC. Gestão de pessoas no setor público: avaliação de desempenho e competências.', tarefas: [
      'AFO 3 e 4: receita e despesa pública — classificações, estágios, dívida ativa, restos a pagar e suprimento',
      'AG 4: gestão de pessoas — desempenho, competências e qualidade de vida no trabalho',
      'Const. 1 e 2: teoria da Constituição; princípios fundamentais, direitos e garantias',
      'Esp. 8: LC 133/1985 — Estatuto dos Funcionários Públicos de Porto Alegre',
      'Red. 2: estrutura do texto dissertativo-argumentativo e proposta de intervenção',
      'Fazer um simulado curto (30 questões)'] },
    { foco: 'LRF, licitações e governança', rot: 'A LRF está inteira no programa do Assessor: limites de pessoal (60% da RCL no Município: 54% Executivo e 6% Legislativo), dívida, RREO e RGF. Governança e accountability são o par conceitual da FCC em Administração Pública.', tarefas: [
      'AFO 5: Lei de Responsabilidade Fiscal',
      'Adm. 6 e 7: processo administrativo (Lei 9.784/1999) e licitações (Lei 14.133/2021)',
      'AP 2: governança, governabilidade, accountability; eficiência, eficácia e efetividade',
      'Esp. 5: Lei Orgânica — Poder Executivo, participação popular e orçamento municipal',
      'Inf. 3 e 4: Excel (funções estatísticas, tabela dinâmica e gráficos); internet e correio eletrônico',
      'RLM 5 e 8: porcentagem; sequências e medidas'] },
    { foco: 'Regimento, técnica legislativa, projetos e processos', rot: 'O Regimento e a LC 611/2009 são as normas de quem redige pareceres e proposições. Em Administração Geral, projetos e processos.', tarefas: [
      'Esp. 6 e 7: Regimento da Câmara e LC 611/2009 (elaboração e redação das leis)',
      'AG 5 e 6: gestão de projetos e de processos; materiais e patrimônio',
      'Const. 3 e 5: organização do Estado; fiscalização contábil, tributação, finanças e ordem econômica',
      'Port. 2, 4, 7 e 8: tipos textuais, coesão, sintaxe e concordância',
      'Red. 3: escrever uma redação completa (tema da lista) com tempo',
      'Fazer um simulado médio (50 questões)'] },
    { foco: 'Ética, controle e transparência', rot: 'Ética soma itens de princípios, crimes contra a administração e improbidade. LAI e governo eletrônico fecham o tema da transparência, que a FCC cobra em Administrativo e em Administração Pública.', tarefas: [
      'Esp. 9, 10 e 11: princípios éticos, crimes contra a Administração Pública e improbidade',
      'Adm. 3, 5 e 8: poderes, responsabilidade do Estado e controle; agentes públicos; LAI',
      'AP 3: governo eletrônico, transparência e ética no setor público',
      'AG 7 e 8: gestão de documentos; comunicação, SIG, gestão do conhecimento e governança',
      'Port. 3, 5, 6, 9, 10 e 11: figuras, ortografia, classes, regência e crase, pontuação e semântica',
      'RLM 1, 2, 3, 6, 7 e 9: lógica, tabelas e contagem'] },
    { foco: 'Reta final: revisão e provas inteiras', rot: 'Revise pelo que mais pesa: Específicos valem 70 dos 100 pontos. A nota final é 70% objetiva + 30% redação: escreva duas redações por semana até a prova.', tarefas: [
      'Esp. 3 e 4: revisão da Câmara e do processo legislativo',
      'AFO 2, 4 e 5: revisão de orçamento, despesa e LRF',
      'AG 2 e AP 1: revisão de planejamento e dos modelos de administração pública',
      'Montar os quadros comparativos e revisar as fichas de legislação',
      'Fazer dois simulados completos (65 questões, 5 h com a redação)',
      'Revisão de erros: refazer todas as erradas e transformar as armadilhas em cartões de erro'] }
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

  /* ================= configuração ================= */
  CMPA.cfg = function (v) {
    var ass = v === 'assess', E = ass ? ETAPAS_ASSESS : ETAPAS_ASSIST;
    var nome = ass ? 'Assessor Legislativo I' : 'Assistente Legislativo I';
    DB.cfg = {
      ls: ass ? 'assess1_' : 'assist1_',
      monta: function (LS) {
        var c = LS.get('cfgp', {}) || {};
        var ini = okISO(c.ini) ? c.ini : '2027-01-04', pv = okISO(c.prova) ? c.prova : '';
        var plano = montaPlano(E, ini, pv);
        var prop = ass ? { port: 12, esp: 8, inf: 5, rlm: 5, admg: 9, adp: 6, afo: 8, adm: 6, const: 6 } : { port: 12, esp: 8, inf: 5, rlm: 5, afo: 8, adm: 10, const: 9, trab: 8 };
        return {
          id: v, app: 'estudos-' + v, arq: 'estudos-' + v + '-progresso.json', idb: 'estudos-' + v, sigla: ass ? 'Assessor/CMPA' : 'Assistente/CMPA', ano: '2027',
          nomeApp: 'Estudos ' + (ass ? 'Assessor' : 'Assistente') + '/CMPA', cargo: nome + ' · Câmara Municipal de Porto Alegre', banca: 'FCC', pdf: ass ? 'plano-assess.pdf' : 'plano-assist.pdf',
          prova: pv ? new Date(pv + 'T08:00:00-03:00') : null,
          provaTxt: pv ? 'Prova em ' + fmtBR(pv) : 'Prova: data a definir',
          sub: nome + ' (' + (ass ? 'nível superior, qualquer área' : 'nível médio') + ') · Câmara Municipal de Porto Alegre — concurso previsto com a FCC; último concurso: Legalle, 2022.',
          hero: pv ? 'Prova em ' + fmtBR(pv) : 'Concurso previsto — edital ainda não publicado',
          aprov: 'Em 2022: nenhuma área zerada, pelo menos 50% em Conhecimentos Gerais e em Específicos e 60% no total da objetiva; redação com nota mínima de 60. Nota final = 70% objetiva + 30% redação. A regra da FCC sai no edital.',
          estiloQ: 'Estilo FCC: 5 alternativas (A a E), enunciado direto ("De acordo com a Lei Orgânica do Município de Porto Alegre, ..."), itens I, II e III com "Está correto o que se afirma em", lacunas e casos práticos.',
          curto: ass ? { port: 'Português', esp: 'Ética e Leg. Municipal', inf: 'Informática', rlm: 'RLM', admg: 'Adm. Geral', adp: 'Adm. Pública', afo: 'AFO', adm: 'Dir. Administrativo', const: 'Dir. Constitucional', red: 'Redação' }
            : { port: 'Português', esp: 'Ética e Leg. Municipal', inf: 'Informática', rlm: 'RLM', afo: 'AFO', adm: 'Dir. Administrativo', const: 'Dir. Constitucional', trab: 'Próprios ao Trabalho', red: 'Redação' },
          sign: { Esp: 'Ética e Legislação Municipal', Port: 'Língua Portuguesa', Inf: 'Informática', RLM: 'Raciocínio Lógico', AFO: 'Adm. Financeira e Orçamentária', Adm: 'Direito Administrativo', Const: 'Direito Constitucional', Trab: 'Conhecimentos Próprios ao Trabalho', AG: 'Administração Geral', AP: 'Administração Pública', Red: 'Redação' },
          icone: { esp: 'leg', afo: 'cont', adm: 'adm', admg: 'adm', adp: 'priv', trab: 'folha', red: 'pdf' },
          prioTit: 'Prioridades de Ética e Legislação Municipal',
          quadros: ass ? ['esp', 'afo', 'adm', 'const', 'admg', 'adp'] : ['esp', 'afo', 'adm', 'const', 'trab'],
          sim: { prop: prop, tot: 65, seg: 270,
            gerais: ['port', 'esp', 'inf', 'rlm'], esp: ass ? ['admg', 'adp', 'afo', 'adm', 'const'] : ['afo', 'adm', 'const', 'trab'],
            minTxt: 'referência de 2022: 50% em Gerais e em Específicos e 60% no total (com Específicos valendo 2 pontos)',
            txt: 'Sorteia questões na <b>mesma proporção da prova de 2022</b>: Conhecimentos Gerais com Português 12, Ética e Legislação Municipal 8, Informática 5 e RLM 5 (1 ponto cada); Conhecimentos Específicos com 35 questões (2 pontos cada), aqui divididas em ' + (ass ? 'Adm. Geral 9, Adm. Pública 6, AFO 8, Dir. Administrativo 6 e Constitucional 6' : 'AFO 8, Dir. Administrativo 10, Constitucional 9 e Próprios ao Trabalho 8') + ' (o edital não fixa a divisão). Tempo de referência: <b>3 min por questão</b>; a prova de 2022 tinha 5 h com a redação.',
            bts: [[30, 'Curto — 30 questões (1h30)'], [50, 'Médio — 50 questões (2h30)'], [65, 'Completo — 65 questões (3h15 + 1h45 de redação)']],
            real: [] },
          nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
          notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com regras, exceções, prazos, quóruns e armadilhas. Acrescente o que aprender com os erros nas questões.',
          cicloEst: ass ? {
            ordem: ['esp', 'afo', 'admg', 'adm', 'port', 'const', 'adp', 'rlm', 'inf', 'red'], alvo: 4, simMin: 50,
            peso: { esp: 4, afo: 4, admg: 4, adm: 3, port: 3, const: 3, adp: 3, rlm: 2, inf: 2, red: 2 },
            porque: 'Ordem sugerida: primeiro Legislação Municipal (8 pontos que pouca gente domina) e as matérias específicas mais extensas — AFO e Administração Geral, com 4 sessões por rodada, porque os Específicos valem 2 pontos por questão. Português vem logo depois: em 2022 os aprovados erraram quase nada nele. A Redação entra em todas as rodadas (30% da nota final).'
          } : {
            ordem: ['esp', 'afo', 'adm', 'port', 'const', 'trab', 'rlm', 'inf', 'red'], alvo: 4, simMin: 50,
            peso: { esp: 4, afo: 4, adm: 4, port: 3, const: 3, trab: 3, rlm: 2, inf: 2, red: 2 },
            porque: 'Ordem sugerida: primeiro Legislação Municipal (8 pontos que pouca gente domina) e as matérias específicas — AFO e Direito Administrativo com 4 sessões por rodada, porque os Específicos valem 2 pontos por questão. Português, Constitucional e Conhecimentos Próprios ao Trabalho vêm em seguida. A Redação entra em todas as rodadas (30% da nota final).'
          },
          plano: plano,
          rotinaHTML: '<div class="rotina"><div><b>1h15</b><span>Bloco específico: um ciclo de ' + (ass ? 'AFO, Administração Geral ou Pública, Direito Administrativo ou Constitucional' : 'AFO, Direito Administrativo, Constitucional ou Próprios ao Trabalho') + ' (alterne)</span></div><div><b>1h</b><span>Bloco geral: Legislação Municipal ou Português (alterne), com 15 min de RLM ou Informática</span></div><div><b>30 min</b><span>Questões FCC do dia + revisão dos erros (1 vez por semana: uma redação de 30 linhas)</span></div></div>' +
            '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">Na prova de 2022 os Específicos valiam 70 dos 100 pontos da objetiva (35 questões de 2 pontos), e a redação, 30% da nota final. Por isso o bloco específico é o maior e a redação entra toda semana.</p>',
          planoCfg: {
            html: function () {
              return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
                '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">O edital da Câmara ainda não saiu. O plano tem ' + E.length + ' etapas; sem data de prova, cada etapa dura 14 dias (cerca de 4 meses). Quando a data for divulgada, informe-a aqui: as etapas são redistribuídas para terminar na véspera da prova (se houver pelo menos 40 dias).</p>' +
                '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<button class="btn" id="pcOk">Salvar datas</button>' + (pv ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Tirar a data da prova</button>' : '') + '</div>' +
                (pv && dif(ini, pv) < 40 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 40 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize Legislação Municipal, Português, AFO e a redação.</p>' : '') + '</div>';
            },
            liga: function (app) {
              var b = app.querySelector('#pcOk'), s = app.querySelector('#pcSem');
              var grava = function (np) {
                var ni = app.querySelector('#pcIni').value;
                if (!okISO(ni)) { alert('Informe uma data de início válida.'); return; }
                if (np && !okISO(np)) { alert('Data da prova inválida.'); return; }
                if (np && np <= ni) { alert('A prova precisa ser depois do início do plano.'); return; }
                LS.set('cfgp', { ini: ni, prova: np || '' });
                try { sessionStorage.setItem('abrir_aba', 'plano'); } catch (e) {}
                location.reload();
              };
              if (b) b.onclick = function () { grava(app.querySelector('#pcProva').value); };
              if (s) s.onclick = function () { grava(''); };
            }
          },
          bancaHTML: function () { return bancaHTML(ass); },
          info2: function () { return info2(ass); }
        };
      }
    };
  };

  /* ================= Raio-X da banca ================= */
  var LEG = 'https://cdn.legalleconcursos.com.br/edital/102/2081/';
  function bancaHTML(ass) {
    var R = ass
      ? { ins: '2.832 inscritos (1.440 homologados)', pres: '1.048', apro: '666', red: '97', cr: '5 + cadastro reserva', venc: 'R$ 3.792,30 (podendo chegar a R$ 11.376,90 com as vantagens da carreira)', o5: 92, o33: 86, o100: 81, med: 64, f5: '91,6', f10: '90,2', f33: '87,85', f50: '86,45', port: '11,7', leg: '6,5', inf: '4,5', rlm: '4,7', esp: '60,6', rmed: '87,5', rtop: '93,4', ncorr: '100 (70 da ampla concorrência, 20 de pessoas negras e 10 de PcD)',
        tema: '<b>"A importância da educação política para o exercício da cidadania"</b>, abordando (1) a legislação positiva frente às demandas sociais e (2) o papel do Legislativo municipal no desenvolvimento local.' }
      : { ins: '11.891 inscritos (6.430 homologados)', pres: '4.272', apro: '1.807', red: '318', cr: '33 + cadastro reserva', venc: 'R$ 2.680,50 (podendo chegar a R$ 8.229,14 com as vantagens da carreira)', o5: 94, o33: 89, o100: 84, med: 57, f5: '93,55', f10: '92,15', f33: '89,95', f50: '88,55', port: '10,4', leg: '7,1', inf: '4,6', rlm: '4,8', esp: '64,5', rmed: '92,5', rtop: '93,1', ncorr: '300 (210 da ampla concorrência, 60 de pessoas negras e 30 de PcD)',
        tema: '<b>"As formas de ampliação da participação social no desenvolvimento democrático por meio de tecnologias"</b>, abordando (1) práticas legislativas que coíbem abusos e asseguram a liberdade de expressão e (2) se deve existir, e qual é, o limite da tecnologia para a democracia.' };
    var progEsp = ass
      ? '<tr><td>Administração Geral</td><td>abordagens, PODC, planejamento estratégico, estrutura, OSM, gestão de pessoas, projetos, processos, materiais, documentos, governança</td></tr><tr><td>Administração Pública</td><td>Estado e governo, reformas, modelos, eficiência × eficácia, governança e accountability, governo eletrônico</td></tr><tr><td>AFO</td><td>princípios, créditos adicionais, PPA/LDO/LOA, receita, despesa, dívida pública e LRF completa</td></tr><tr><td>Direito Administrativo</td><td>o do Assistente + LRF e LAI</td></tr><tr><td>Direito Constitucional</td><td>o do Assistente + nacionalidade, partidos, intervenção, fiscalização (arts. 70 a 75), tributação, finanças e ordem econômica</td></tr>'
      : '<tr><td>Direito Administrativo</td><td>princípios, organização, poderes, servidores, atos, Lei 14.133, pregão, responsabilidade do Estado, Leis 9.784 e 8.429</td></tr><tr><td>Direito Constitucional</td><td>Constituição, princípios, direitos, organização do Estado e dos Poderes, processo legislativo, Executivo</td></tr><tr><td>AFO</td><td>orçamento, ciclo, LDO e LOA, receita, despesa, restos a pagar, suprimento, DEA e noções de LRF</td></tr><tr><td>Conhecimentos Próprios ao Trabalho</td><td>arquivologia, Redação Oficial e relações humanas no trabalho</td></tr>';
    return '<div class="card"><h2>🔎 Raio-X: ' + (ass ? 'Assessor' : 'Assistente') + ' Legislativo I da Câmara de Porto Alegre e a FCC</h2>' +
      '<p><b>O cargo:</b> ' + (ass ? 'o <b>Assessor Legislativo I</b> exige <b>curso superior completo em qualquer área</b> e faz o assessoramento técnico da Câmara: estudos e pareceres, minutas de proposições, apoio às comissões, orçamento e folha, certidões e informações.' : 'o <b>Assistente Legislativo I</b> exige <b>ensino médio</b> e faz o apoio administrativo e legislativo da Câmara: redação de ofícios, memorandos, portarias e projetos, <b>atas das sessões plenárias</b>, secretaria de comissões, folha de pagamento, patrimônio, controle de prazos dos autógrafos e certidões.') + ' Jornada de 30 horas semanais.</p>' +
      '<p><b>Situação (dezembro de 2026):</b> a Câmara contratou a <b>Fundação Carlos Chagas (FCC)</b> por dispensa de licitação (Súmula de Dispensa 44/2026, cerca de R$ 1,4 milhão, estimativa de 16 mil inscritos) para um concurso com <b>14 cargos</b>. As 7 vagas imediatas são só para Ajudante Legislativo e Oficial de Transportes; para Assistente e Assessor Legislativo, a previsão é de <b>cadastro reserva</b>. A proposta prevê prova objetiva para todos e <b>discursiva para quase todos os cargos</b> (inclusive estes dois). O edital ainda não tem data — o mais provável é 2027.</p>' +
      '<div class="warn"><b>Este material é uma projeção.</b> Ele segue o <b>programa do edital 01/2022</b> (Legalle), atualizado: o pregão da Lei 10.520/2002 foi absorvido pela Lei 14.133/2021. Quando o edital da FCC sair, confira o programa — matérias podem entrar, sair ou mudar de peso.</div></div>' +
      '<div class="card"><h2>Como foi a prova de 2022 (Legalle)</h2><div class="tw"><table><tr><th>Parte</th><th>Disciplina</th><th>Questões</th><th>Pontos</th></tr>' +
      '<tr><td rowspan="4">Conhecimentos Gerais</td><td>Língua Portuguesa</td><td>12</td><td>12</td></tr><tr><td>Ética e Legislação Municipal</td><td>8</td><td>8</td></tr><tr><td>Informática</td><td>5</td><td>5</td></tr><tr><td>Raciocínio Lógico-Matemático</td><td>5</td><td>5</td></tr>' +
      '<tr><td>Conhecimentos Específicos</td><td>' + (ass ? 'Adm. Geral, Adm. Pública, AFO, Dir. Administrativo e Constitucional' : 'Dir. Administrativo, Constitucional, AFO e Próprios ao Trabalho') + '</td><td>35</td><td>70</td></tr>' +
      '<tr><th colspan="2">Objetiva</th><th>65</th><th>100</th></tr></table></div>' +
      '<ul><li><b>Aprovação na objetiva:</b> nenhuma área zerada, <b>50% em Gerais e 50% em Específicos</b> e <b>60% no total</b>.</li>' +
      '<li><b>Redação:</b> corrigida só para os <b>' + R.ncorr + '</b> primeiros; nota de 0 a 100, eliminado abaixo de 60.</li>' +
      '<li><b>Nota final = 70% da objetiva + 30% da redação.</b> Prova de 5 horas, no mesmo turno (' + (ass ? 'tarde' : 'manhã') + '), em Porto Alegre.</li>' +
      '<li>Vagas em 2022: ' + R.cr + '. Vencimento inicial: ' + R.venc + ', mais auxílio-alimentação (R$ 692,60 a R$ 865,75) e vale-transporte.</li></ul></div>' +
      '<div class="card"><h2>As notas de 2022: quanto é preciso fazer</h2><p class="muted">Calculado a partir das notas oficiais publicadas pela banca (só números agregados).</p><div class="tw"><table><tr><th>Indicador</th><th>Valor</th></tr>' +
      '<tr><td>Inscritos</td><td>' + R.ins + '</td></tr><tr><td>Presentes</td><td>' + R.pres + '</td></tr><tr><td>Aprovados na objetiva</td><td>' + R.apro + '</td></tr><tr><td>Redações corrigidas</td><td>' + R.red + ' (todas com nota ≥ 60)</td></tr>' +
      '<tr><td>Objetiva (0 a 100): 5º, 33º e 100º colocados</td><td>' + R.o5 + ' · ' + R.o33 + ' · ' + R.o100 + ' (mediana dos presentes: ' + R.med + ')</td></tr>' +
      '<tr><td>Nota final: 5º, 10º, 33º e 50º</td><td>' + R.f5 + ' · ' + R.f10 + ' · ' + R.f33 + ' · ' + R.f50 + '</td></tr>' +
      '<tr><td>Redação: mediana e média dos 33 primeiros</td><td>' + R.rmed + ' · ' + R.rtop + '</td></tr></table></div>' +
      '<h3>Média dos 33 primeiros por área</h3><div class="tw"><table><tr><th>Português</th><th>Ética e Leg.</th><th>Informática</th><th>RLM</th><th>Específicos</th></tr>' +
      '<tr><td>' + R.port + ' / 12</td><td>' + R.leg + ' / 8</td><td>' + R.inf + ' / 5</td><td>' + R.rlm + ' / 5</td><td>' + R.esp + ' / 70</td></tr></table></div>' +
      '<div class="box"><b>Meta realista:</b> objetiva acima de ' + R.o33 + ' (cerca de ' + Math.round(R.o33 * 0.65) + ' das 65 questões) e redação acima de 90. Quem errou mais de 3 ou 4 questões de Específicos (2 pontos cada) já ficou fora dos primeiros lugares.</div></div>' +
      '<div class="card"><h2>O programa (edital de 2022)</h2><h3>Conhecimentos Gerais (iguais para os dois cargos)</h3><ul>' +
      '<li><b>Português:</b> ortografia, morfossintaxe, compreensão e interpretação, semântica e <b>Redação Oficial</b> (ata, atos administrativos, memorando e ofício).</li>' +
      '<li><b>Ética e Legislação Municipal:</b> Lei Orgânica de Porto Alegre, Regimento da Câmara, LC 611/2009, LC 133/1985; princípios éticos, crimes contra a Administração Pública e Lei 8.429/1992.</li>' +
      '<li><b>Informática:</b> Windows 10, Word 2013, Excel 2013' + (ass ? ' (com fórmulas estatísticas, tabela dinâmica e gráficos)' : '') + ', internet, intranet e correio eletrônico.</li>' +
      '<li><b>Raciocínio Lógico-Matemático:</b> aritmética aplicada, relações arbitrárias, raciocínio verbal, sequencial, espacial e temporal, argumentos válidos.</li></ul>' +
      '<h3>Conhecimentos Específicos do ' + (ass ? 'Assessor' : 'Assistente') + '</h3><div class="tw"><table><tr><th>Disciplina</th><th>Conteúdo</th></tr>' + progEsp + '</table></div></div>' +
      '<div class="card"><h2>A redação de 2022</h2><p>Tema: ' + R.tema + '</p>' +
      '<ul><li>Dissertativo-argumentativo, <b>20 a 30 linhas</b>, com <b>título</b>.</li><li><b>Proposta de intervenção obrigatória</b> — sem ela, nota zero.</li><li>Espelho: <b>Conteúdo 50</b> pontos, <b>Estrutura 30</b> e <b>Expressão 20</b> (descontos por erro de gramática). Veja a área <b>Redação</b>.</li></ul></div>' +
      '<div class="card"><h2>Provas anteriores</h2><ul>' +
      '<li><b>2022 — Legalle:</b> edital, gabaritos oficiais e espelhos da redação estão no site da banca. Os cadernos de questões não estão disponíveis publicamente.</li>' +
      '<li><b>2012 — FUNDATEC:</b> as provas de Assistente e de Assessor Legislativo estão no PCI Concursos (o download pede verificação no navegador).</li>' +
      '<li><b>FCC:</b> a banca nunca fez a prova da Câmara de Porto Alegre, mas fez dezenas de concursos de Câmaras e Assembleias (Câmara de São Paulo, Alesp, Alepe, Assembleias de MS e SE...). São o melhor treino para o estilo.</li></ul>' +
      '<div class="box">As questões deste app são <b>autorais, no estilo da FCC</b>, com gabarito comentado; parte vem do material do ATRE, do AFRE, do IRGA e do IMA (as de outras bancas aparecem no filtro <b>Outras bancas</b>). Para treinar com provas reais, use os links abaixo.</div>' +
      '<div class="links"><a href="' + LEG + 'b550c985a87bc81173e0cb54ad42547c.pdf" target="_blank" rel="noopener">🔗 Edital 01/2022 consolidado</a><a href="' + LEG + '4e6e812ab35b2f3c43590d85d6f9ad67.pdf" target="_blank" rel="noopener">🔗 Gabaritos oficiais 2022</a><a href="https://www.pciconcursos.com.br/provas/camara-porto-alegre-rs" target="_blank" rel="noopener">🔗 Provas da Câmara de POA no PCI (2012)</a><a href="https://www.pciconcursos.com.br/provas/fcc" target="_blank" rel="noopener">🔗 Provas da FCC no PCI</a><a href="' + G('provas FCC câmara municipal assembleia legislativa assistente legislativo técnico legislativo') + '" target="_blank" rel="noopener">🔗 Provas da FCC para Legislativos (busca)</a><a href="https://www.camarapoa.rs.gov.br" target="_blank" rel="noopener">🔗 Câmara Municipal de Porto Alegre</a></div></div>' +
      '<div class="card"><h2>Formatos de questão da FCC</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Enunciado direto</b></td><td>"De acordo com a Lei Orgânica do Município de Porto Alegre, ..." — a certa costuma ser a letra da lei; as erradas trocam quórum, prazo ou competência.</td><td>Fichas de legislação e o quadro de quóruns.</td></tr>' +
      '<tr><td><b>Itens I, II e III</b></td><td>"Considere: I. ... II. ... III. ... Está correto o que se afirma em" — "I, apenas.", "I e II, apenas.", "I, II e III."</td><td>Julgue primeiro o item de que tem certeza e corte alternativas.</td></tr>' +
      '<tr><td><b>Caso prático</b></td><td>"Um servidor da Câmara recebeu um documento..." / "Um município empenhou uma despesa em novembro..."</td><td>Identifique o instituto antes de ler as alternativas.</td></tr>' +
      '<tr><td><b>Lacunas</b></td><td>"Preenchem, correta e respectivamente, as lacunas" — prazos e quóruns.</td><td>Use a lacuna mais fácil para cortar alternativas.</td></tr></table></div></div>';
  }

  /* ================= painel Hoje ================= */
  function info2(ass) {
    return '<div class="info2"><div class="card"><h2>A prova do ' + (ass ? 'Assessor' : 'Assistente') + ' Legislativo (referência: 2022)</h2>' +
      '<div class="tw"><table><tr><th>Área</th><th>Questões</th><th>Tempo diário sugerido (~2h45)</th></tr>' +
      '<tr><td>Conhecimentos Específicos</td><td>35 (×2 pontos)</td><td><b>1h15</b>: um ciclo por dia, alternando as disciplinas</td></tr>' +
      '<tr><td>Ética e Legislação Municipal</td><td>8</td><td rowspan="2"><b>1h</b>, alternando</td></tr><tr><td>Português</td><td>12</td></tr>' +
      '<tr><td>Informática</td><td>5</td><td rowspan="2">15 min dentro do bloco geral</td></tr><tr><td>Raciocínio Lógico-Matemático</td><td>5</td></tr>' +
      '<tr><td>Redação</td><td>1 (30% da nota final)</td><td>uma por semana; duas na reta final</td></tr></table></div>' +
      '<div class="box"><b>Em 2022</b>, o 33º colocado fez ' + (ass ? '86' : '89') + ' pontos de 100 na objetiva e o 50º teve nota final ' + (ass ? '86,45' : '88,55') + '. O concurso se decide nos Específicos e na redação.</div></div>' +
      '<div class="card"><h2>Novo concurso</h2><div class="tw"><table>' +
      '<tr><td>Banca</td><td>FCC (contratada em dezembro de 2026)</td></tr><tr><td>Vagas</td><td>cadastro reserva (as 7 vagas imediatas são de outros cargos)</td></tr><tr><td>Edital</td><td>não publicado — provável em 2027</td></tr><tr><td>Data da prova</td><td>a definir — informe-a no Plano para ajustar as etapas</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="https://www.camarapoa.rs.gov.br" target="_blank" rel="noopener">camarapoa.rs.gov.br</a> e no Diário Oficial de Porto Alegre.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 8 etapas).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>revisões do dia</b> aqui no painel (mesmo dia, 1, 3, 7, 14 e 30 dias), respondendo sem consultar.</li><li>Use os <b>Quadros e fichas</b> para os pares que a FCC troca (quórum de maioria absoluta × 2/3, empenho × liquidação, eficiência × eficácia).</li><li>Escreva <b>uma redação por semana</b> e corrija com o espelho da área Redação.</li></ol>' +
      '<p class="muted">O progresso de cada cargo da Câmara é separado dos outros concursos: troque de concurso no menu lateral. Os dois cargos têm os mesmos Conhecimentos Gerais; se estudar para os dois, os tópicos em comum precisam ser marcados em cada um.</p></div></div>';
  }

  /* ================= Conhecimentos Gerais: conteúdo ================= */
  CMPA.gerais = function (v) {
    var ass = v === 'assess';
    /* Informática: tópicos do IRGA (Windows, Word, Excel, Internet) com questões novas no estilo FCC */
    var tira = [['A FUNDATEC', 'A FCC'], ['a FUNDATEC', 'a FCC'], ['FUNDATEC', 'FCC'], ['IRGA', 'Câmara']];
    AT.pega('inf', 1, 'irga', 'inf', 1, { titulo: 'Windows 10: arquivos, pastas, atalhos e configurações', troca: tira });
    AT.pega('inf', 2, 'irga', 'inf', 2, { titulo: 'Word 2013: edição, formatação, estilos e revisão', troca: tira });
    AT.pega('inf', 3, 'irga', 'inf', 3, { titulo: 'Excel 2013: fórmulas, funções, referências' + (ass ? ', funções estatísticas, tabela dinâmica e gráficos' : ' e gráficos'), troca: tira, html: ass ? XL_ASS : XL_BAS });
    AT.pega('inf', 4, 'irga', 'inf', 4, { titulo: 'Internet, intranet, navegadores e correio eletrônico', troca: tira, html: INTRA });
    AT.pega('inf', 4, 'irga', 'inf', 5, { so: 1 });
    DB.areas.inf.questoes.forEach(function (q) { tira.forEach(function (r) { q.q = q.q.split(r[0]).join(r[1]); q.o = q.o.map(function (x) { return x.split(r[0]).join(r[1]); }); q.e = q.e.split(r[0]).join(r[1]); }); });
    AT.mais('inf', 1, [
      { q: 'No Windows 10, ao arrastar um arquivo com o mouse de uma pasta para outra pasta <b>da mesma unidade</b>, sem pressionar nenhuma tecla, o arquivo é', o: ['copiado, permanecendo também na pasta de origem.', 'movido para a pasta de destino.', 'enviado para a Lixeira.', 'transformado em atalho na pasta de destino.', 'compactado automaticamente.'], a: 1, e: 'Na mesma unidade, arrastar move o arquivo; entre unidades diferentes, arrastar copia. Com Ctrl pressionado, copia; com Shift, move; com Alt (ou Ctrl+Shift), cria um atalho.' },
      { q: 'No Explorador de Arquivos do Windows 10, a combinação de teclas que exclui um arquivo selecionado <b>sem enviá-lo para a Lixeira</b> é', o: ['Ctrl + Delete', 'Alt + Delete', 'Shift + Delete', 'Ctrl + Shift + Esc', 'Windows + D'], a: 2, e: 'Shift + Delete exclui permanentemente, pedindo confirmação. Ctrl + Shift + Esc abre o Gerenciador de Tarefas e Windows + D mostra a área de trabalho.' }
    ]);
    AT.mais('inf', 2, [
      { q: 'Um Assistente da Câmara digita uma ata no Word 2013 e quer que o título de cada seção apareça automaticamente em um sumário. Para isso, deve', o: ['aplicar aos títulos os estilos de Título (Título 1, Título 2...) e inserir o sumário pela guia Referências.', 'colocar os títulos em negrito e tamanho 14, que o Word reconhece como títulos.', 'inserir os títulos como cabeçalho da página.', 'usar a ferramenta Controlar Alterações da guia Revisão.', 'inserir uma nota de rodapé em cada título.'], a: 0, e: 'O sumário automático (guia Referências, Sumário) é gerado a partir dos estilos de título. Formatação manual não é reconhecida; Controlar Alterações registra edições; notas de rodapé são outra ferramenta.' }
    ]);
    AT.mais('inf', 3, [
      { q: 'Em uma planilha do Excel 2013, as células A1, A2 e A3 contêm, respectivamente, 10, 20 e 30. A fórmula <b>=SE(MÉDIA(A1:A3)&gt;15;SOMA(A1:A3);MÍNIMO(A1:A3))</b> retorna', o: ['10', '20', '30', '60', '15'], a: 3, e: 'A média é 20, maior que 15; logo a função SE retorna SOMA(A1:A3) = 60. Se a condição fosse falsa, retornaria o mínimo (10).' },
      { q: 'No Excel 2013, a célula B2 contém a fórmula =A2*$C$1. Ao copiar B2 e colar em B5, a fórmula em B5 será', o: ['=A2*$C$1', '=A5*$C$1', '=A5*$C$4', '=A2*$C$4', '=B5*$C$1'], a: 1, e: 'A referência relativa A2 se desloca 3 linhas (vira A5); a absoluta $C$1 não muda. O cifrão fixa coluna e linha.' }
    ].concat(ass ? [
      { q: 'Um Assessor tem, no Excel 2013, as notas de 200 servidores em B2:B201 e quer saber quantas são maiores ou iguais a 7. A fórmula adequada é', o: ['=CONT.VALORES(B2:B201;"&gt;=7")', '=CONT.SE(B2:B201;"&gt;=7")', '=SOMASE(B2:B201;"&gt;=7")', '=CONTAR.VAZIO(B2:B201)', '=MÉDIASE(B2:B201;"&gt;=7")'], a: 1, e: 'CONT.SE conta as células que atendem a um critério. SOMASE soma, MÉDIASE calcula a média, CONT.VALORES conta células não vazias (sem critério) e CONTAR.VAZIO conta as vazias.' },
      { q: 'No Excel 2013, para resumir uma planilha com milhares de empenhos, agrupando automaticamente os valores por secretaria e por mês, com a possibilidade de reorganizar linhas e colunas arrastando campos, o recurso indicado é', o: ['a Validação de Dados.', 'a Formatação Condicional.', 'a Tabela Dinâmica.', 'o Congelamento de Painéis.', 'a função PROCV.'], a: 2, e: 'A Tabela Dinâmica (guia Inserir) resume grandes volumes, com campos arrastáveis para Linhas, Colunas, Valores e Filtros. Os outros recursos validam entradas, destacam células, fixam linhas ou buscam valores.' },
      { q: 'No Excel 2013, as células A1 a A5 contêm 2, 4, 4, 6 e 9. As funções MED(A1:A5) e MODO(A1:A5) retornam, respectivamente,', o: ['5 e 4', '4 e 4', '4 e 9', '5 e 9', '4 e 5'], a: 1, e: 'MED é a mediana (o valor central dos dados ordenados: 4); MODO é o valor mais frequente (4). A média seria 25 ÷ 5 = 5.' },
      { q: 'Para mostrar a evolução mensal da arrecadação de um município ao longo de três anos, o tipo de gráfico mais adequado no Excel 2013 é o de', o: ['pizza.', 'linhas.', 'rosca.', 'dispersão sem eixos.', 'radar.'], a: 1, e: 'Gráfico de linhas mostra tendência ao longo do tempo. Pizza e rosca mostram a participação de partes em um todo num único momento.' }
    ] : []));
    AT.mais('inf', 4, [
      { q: 'Uma <b>intranet</b> é', o: ['a parte da internet acessível só por redes sem fio.', 'uma rede privada de uma organização que usa as mesmas tecnologias e protocolos da internet (como HTTP e TCP/IP), com acesso restrito aos seus usuários.', 'um programa de correio eletrônico instalado no computador.', 'o conjunto de sites públicos de órgãos do governo.', 'uma rede que dispensa o protocolo TCP/IP.'], a: 1, e: 'A intranet é privada e usa as tecnologias da internet. A extranet é a parte da intranet aberta a parceiros externos autorizados.' },
      { q: 'Ao enviar um e-mail, um servidor coloca o chefe no campo <b>Cco</b>. Nesse caso,', o: ['o chefe não recebe a mensagem.', 'os demais destinatários não ficam sabendo que o chefe recebeu cópia.', 'o chefe só pode ler a mensagem depois que os destinatários do campo Para a lerem.', 'a mensagem é criptografada para o chefe.', 'todos os destinatários veem o endereço do chefe.'], a: 1, e: 'Cco (cópia carbono oculta) envia cópia sem que os outros destinatários vejam esse endereço. Em Cc, todos veem quem recebeu cópia.' }
    ]);
  };
  var XL_BAS = `
  <h3>Para a prova da Câmara</h3>
  <ul><li>Função <b>SE</b>: =SE(teste;valor_se_verdadeiro;valor_se_falso). Pode ser aninhada e combinada com E() e OU().</li>
  <li>Referência relativa (A1) muda ao copiar; absoluta ($A$1) não muda; mista ($A1 ou A$1) fixa só a coluna ou só a linha.</li>
  <li>Gráficos (guia Inserir): <b>colunas/barras</b> comparam categorias, <b>linhas</b> mostram evolução no tempo e <b>pizza</b> mostra partes de um todo.</li></ul>`;
  var XL_ASS = XL_BAS + `
  <h3>Funções estatísticas (programa do Assessor)</h3>
  <div class="tw"><table><tr><th>Função</th><th>Retorna</th></tr>
  <tr><td>MÉDIA, MED, MODO</td><td>média aritmética, mediana (valor central) e moda (valor mais frequente)</td></tr>
  <tr><td>MÁXIMO, MÍNIMO, MAIOR(int;k), MENOR(int;k)</td><td>maior e menor valor; o k-ésimo maior ou menor</td></tr>
  <tr><td>CONT.NÚM, CONT.VALORES, CONTAR.VAZIO</td><td>células com números; não vazias; vazias</td></tr>
  <tr><td>CONT.SE, SOMASE, MÉDIASE (e CONT.SES, SOMASES)</td><td>contar, somar ou tirar a média só das células que atendem ao critério</td></tr>
  <tr><td>DESVPAD.A, VAR.A</td><td>desvio-padrão e variância de uma amostra (.P para a população)</td></tr></table></div>
  <h3>Tabela dinâmica</h3>
  <ul><li>Guia <b>Inserir → Tabela Dinâmica</b>: resume uma base de dados arrastando campos para <b>Filtros, Colunas, Linhas e Valores</b>.</li>
  <li>Os valores podem ser resumidos por Soma, Contagem, Média, Máximo, Mínimo... e mostrados como % do total.</li>
  <li>Quando a base muda, é preciso <b>Atualizar</b> a tabela dinâmica. O <b>gráfico dinâmico</b> acompanha a tabela.</li></ul>`;
  var INTRA = `
  <h3>Intranet e extranet</h3>
  <ul><li><b>Intranet:</b> rede privada da organização, com as mesmas tecnologias da internet (TCP/IP, HTTP, navegador), acesso restrito aos usuários internos.</li>
  <li><b>Extranet:</b> parte da intranet aberta a usuários externos autorizados (fornecedores, parceiros), normalmente com login.</li>
  <li>No e-mail: <b>Para</b> (destinatário), <b>Cc</b> (cópia visível), <b>Cco</b> (cópia oculta). "Responder a todos" inclui os do Para e do Cc, nunca os do Cco.</li></ul>`;
})();
