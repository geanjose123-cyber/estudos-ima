/* Receita Federal do Brasil (RFB) — Analista-Tributário da Receita Federal do Brasil (ATRFB), nível superior.
   Edital nº 1/2026-RFB, de 18/12/2026 (FGV Conhecimento): 116 vagas; prova objetiva (140 questões) e discursiva em 21/03/2027.
   Este arquivo e os outros de data/rfb só definem funções; quem monta o concurso é data/rfb/analista.js, carregado depois
   de "DB = DBS.rfb = novoDB()". Reaproveita tópicos do Técnico do BCB (já no estilo da FGV), do AFRE, do ATRE e da Câmara de
   Porto Alegre por meio de window.ATRE (data/atre/base.js), com textos, questões e cartões novos para os Específicos. */
(function () {
  var AT = window.ATRE, cl = AT.cl;
  var RFB = window.RFB = {};
  var semBanca = function (c) { return !c.cmp && !/FURB|FUNDATEC/.test(c.f + c.v); };
  RFB.semBanca = semBanca;
  var EDITAL = RFB.EDITAL = 'https://conhecimento.fgv.br/concursos/rfb26';

  /* ================= montagem ================= */
  RFB.build = function () {
    DB.flash = [];
    RFB.cfg();
    RFB.areas();
    RFB.gerais();
    RFB.dados();
    RFB.dir();
    RFB.agp();
    RFB.cont();
    RFB.trib();
    RFB.prev();
    RFB.legt();
    RFB.adu();
    RFB.disc();
    RFB.metodo();
    RFB.pod();
  };

  /* ================= áreas na ordem da prova ================= */
  var CB = 'Conhecimentos Básicos (manhã)', CE = 'Conhecimentos Específicos (tarde)';
  RFB.areas = function () {
    var BC = DBS.bcb;
    /* Português: o do Técnico do BCB (já com o Raio-X da FGV e as questões no estilo da banca) */
    var port = cl(BC.areas.port);
    port.qtd = 10; port.mod = CB;
    port.intro = '10 questões (peso 1), o maior bloco dos Básicos ao lado de Fluência em Dados. O programa da Receita é <b>textual</b>: compreensão e interpretação de gêneros variados, modos de organização (narração, descrição, argumentação), <b>coesão e coerência</b> (referenciação, conectores, progressão), semântica, morfologia e sintaxe <b>a serviço do sentido</b>, pontuação, crase e <b>reescrita</b> (substituição, deslocamento, paralelismo, preservação do sentido) e variação linguística. O próprio edital avisa: "sem ênfase em nomenclaturas, classificações ou exceções gramaticais descontextualizadas".';
    port.extras = [['Edital e provas da FGV (FGV Conhecimento)', EDITAL], ['Questões de Português da FGV (busca)', G('questões FGV língua portuguesa nível superior reescrita coesão')]];
    DB.textos = cl(BC.textos || DBS.sefaz.textos);
    DB.add(port);
    (BC.flash || []).forEach(function (c) { if (c.ar === 'port' && semBanca(c)) DB.flash.push({ ar: 'port', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    AT.area({ id: 'ing', nome: 'Língua Inglesa', mod: CB, qtd: 8, icon: '🌎',
      intro: '8 questões (peso 1) de <b>compreensão de textos em inglês</b>: vocabulário e estruturas gramaticais avaliados no contexto, ideias principais e secundárias, informações explícitas e implícitas, inferências e relações entre textos. Na prática, a FGV usa textos reais de imprensa e de organismos internacionais (OCDE, OMC, OMA, FMI) sobre tributação, comércio exterior, aduanas e tecnologia, com perguntas em português ou em inglês.',
      extras: [['Glossário de comércio exterior da OMA (World Customs Organization)', 'https://www.wcoomd.org'], ['Questões de Inglês da FGV (busca)', G('questões FGV língua inglesa interpretação de texto nível superior')]] });

    /* Raciocínio Lógico-Matemático e Estatística: o do BCB (Tópicos 0 a 11), sem a matemática financeira avançada */
    var rlm = cl(BC.areas.rlm);
    rlm.qtd = 8; rlm.mod = CB;
    rlm.nome = 'Raciocínio Lógico-Matemático e Estatística';
    rlm.topicos = rlm.topicos.filter(function (t) { return parseInt(t.t, 10) <= 11; });
    rlm.questoes = rlm.questoes.filter(function (q) { return q.top == null || q.top <= 11; });
    rlm.intro = '8 questões (peso 1) para um programa em duas partes. <b>Raciocínio lógico-matemático</b>: lógica proposicional e de predicados, conjuntos, porcentagem e juros, proporcionalidade, medidas, estruturas lógicas, sequências, gráficos, contagem, geometria e plano cartesiano (Tópicos 0 a 12). <b>Estatística</b> em nível de graduação: descritiva, probabilidade condicional e Bayes, distribuições (binomial, Poisson, normal, exponencial), inferência (amostragem, estimação, testes de hipóteses, valor-p, poder) e regressão linear e logística (Tópicos 11 e 13 a 17).';
    rlm.extras = [['Questões de Estatística da FGV (busca)', G('questões FGV estatística teste de hipóteses regressão valor-p')], ['Videoaulas: estatística para concursos fiscais', YT('estatística para concursos fiscais FGV inferência regressão')]];
    DB.add(rlm);
    (BC.flash || []).forEach(function (c) { if (c.ar === 'rlm' && c.t <= 11 && semBanca(c)) DB.flash.push({ ar: 'rlm', t: c.t, f: c.f, v: c.v, ex: 0 }); });

    AT.area({ id: 'const', nome: 'Direito Constitucional', mod: CB, qtd: 8, icon: '📜',
      intro: '8 questões (peso 1) para a Constituição inteira: teoria do Estado e da Constituição, eficácia das normas, poder constituinte, princípios, <b>controle de constitucionalidade</b>, direitos e garantias, organização do Estado e repartição de competências, Administração Pública e servidores, os três Poderes (com <b>fiscalização contábil e TCU</b> e processo legislativo), funções essenciais à Justiça, defesa do Estado, <b>tributação e orçamento</b> (sistema tributário, repartição das receitas, finanças públicas), ordem econômica, ordem social e ADCT.',
      extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Questões de Constitucional da FGV (busca)', G('questões FGV direito constitucional controle de constitucionalidade competências')]] });

    AT.area({ id: 'adm', nome: 'Direito Administrativo', mod: CB, qtd: 8, icon: '⚖️',
      intro: '8 questões (peso 1). Programa clássico e longo: princípios, poderes, atos, organização administrativa (com consórcios públicos), órgãos e agentes, <b>Lei 8.112/1990</b> (provimento, vacância, direitos, regime disciplinar e PAD), <b>Lei 9.784/1999</b>, controle e responsabilidade do Estado, <b>improbidade</b> (Lei 8.429/1992), <b>Lei 14.133/2021</b>, serviços públicos, bens públicos, intervenção na propriedade, terceiro setor, <b>LGPD</b> e <b>LAI</b>.',
      extras: [['Lei 8.112/1990 — texto compilado (Planalto)', PL('leis/l8112cons.htm')], ['Lei 9.784/1999 (Planalto)', PL('leis/l9784.htm')], ['Lei 14.133/2021 (Planalto)', PL('_ato2019-2022/2021/lei/l14133.htm')], ['Questões de Administrativo da FGV (busca)', G('questões FGV direito administrativo Lei 8.112 improbidade 14.133')]] });

    AT.area({ id: 'admg', nome: 'Administração Geral e Pública e Finanças Públicas', mod: CB, qtd: 8, icon: '🏛️',
      intro: '8 questões (peso 1) que juntam três matérias. <b>Administração geral</b>: abordagens (clássica, burocrática, relações humanas, sistêmica, contingencial), PODC, níveis de planejamento, comportamento organizacional (cultura, motivação, liderança, comunicação, equipes, conflitos), gestão de pessoas, gestão por resultados, processos (BPM), projetos e riscos. <b>Administração pública</b>: modelos patrimonial, burocrático e gerencial, Nova Gestão Pública, governança (avaliar, direcionar, monitorar), transparência e accountability, governo digital e ciclo de políticas públicas. <b>Finanças públicas</b>: funções alocativa, distributiva e estabilizadora, receitas públicas e a tributação como instrumento econômico e social.',
      extras: [['Decreto 9.203/2017 — governança (Planalto)', PL('_ato2015-2018/2017/decreto/d9203.htm')], ['Lei 14.129/2021 — governo digital (Planalto)', PL('_ato2019-2022/2021/lei/l14129.htm')], ['Questões de Administração Pública da FGV (busca)', G('questões FGV administração pública governança políticas públicas nova gestão pública')]] });

    AT.area({ id: 'inf', nome: 'Fluência em Dados', mod: CB, qtd: 10, icon: '📊',
      intro: '10 questões (peso 1) — a matéria nova deste edital, com o mesmo peso de Português. Programa: conceitos e transformação de dados, <b>analytics</b> (agrupamentos, tendências, projeções) e visualização (Microsoft Fabric, bibliotecas de Python, R e JavaScript), <b>governança e qualidade de dados</b>, <b>versionamento</b> (Git), linguagens (<b>SQL, Python e R</b>), bancos relacionais e NoSQL, <b>Big Data</b> e nuvem, ciência de dados, <b>inteligência artificial</b> e IA generativa (LLMs, alucinação, viés, prompts), ética e governança da IA (com a política de IA da RFB, Portaria RFB 647/2026), processamento de linguagem natural e segurança da informação aplicada a dados.',
      extras: [['LGPD — Lei 13.709/2018 (Planalto)', PL('_ato2015-2018/2018/lei/l13709.htm')], ['Documentação oficial do Git (livro Pro Git, em português)', 'https://git-scm.com/book/pt-br/v2'], ['Questões FGV de dados, SQL e IA (busca)', G('questões FGV ciência de dados SQL Python big data inteligência artificial')]] });

    /* ---- Conhecimentos Específicos (80 questões, peso 2) ---- */
    AT.area({ id: 'cont', nome: 'Contabilidade Geral', mod: CE, qtd: 16, icon: '📒',
      intro: '16 questões (peso 2 = 32 pontos). O programa segue as <b>NBC TG</b> (as normas do CFC que reproduzem os CPCs) e a <b>Lei 6.404/1976</b>: estrutura conceitual, patrimônio e equação patrimonial, fatos contábeis, plano de contas, escrituração e balancete (com o SPED Contábil), provisões e contingências (NBC TG 25), depreciação, amortização e exaustão (NBC TG 27), operações financeiras e ajuste a valor presente, despesas e receitas antecipadas, folha de pagamento, mercadorias e custo das vendas (NBC TG 16), intangível (NBC TG 04), apuração e destinação do resultado (reservas, dividendos, JCP) e todas as demonstrações: BP, DRE, DRA, DMPL, DFC e DVA.',
      extras: [['Lei 6.404/1976 — Lei das S.A. (Planalto)', PL('leis/l6404consol.htm')], ['Normas Brasileiras de Contabilidade (CFC)', 'https://cfc.org.br/tecnica/normas-brasileiras-de-contabilidade/'], ['Questões de Contabilidade da FGV (busca)', G('questões FGV contabilidade geral Receita Federal DFC DVA depreciação')]] });

    AT.area({ id: 'leg', nome: 'Direito Tributário e Previdenciário', mod: CE, qtd: 20, icon: '⚖️',
      intro: '20 questões (peso 2 = 40 pontos) e também <b>a matéria da discursiva</b> (30 pontos). <b>Tributário</b> (Tópicos 1 a 13): competência, limitações e imunidades, espécies, legislação tributária, obrigação, fato gerador, sujeição passiva, responsabilidade, crédito, lançamento, suspensão, extinção e exclusão, repetição e compensação, garantias e privilégios, administração tributária, sigilo fiscal, o <b>Código de Defesa do Contribuinte (LC 225/2026)</b> e o <b>processo administrativo fiscal (Decreto 70.235/1972)</b>. <b>Previdenciário</b> (Tópicos 14 a 19): seguridade social, legislação previdenciária, regimes, RGPS, segurados e dependentes, <b>custeio da Lei 8.212/1991</b>, salário de contribuição, arrecadação, responsabilidade solidária, isenções e crimes contra a seguridade.',
      extras: [['CTN — Lei 5.172/1966 (Planalto)', PL('leis/l5172compilado.htm')], ['Lei 8.212/1991 — custeio da seguridade (Planalto)', PL('leis/l8212cons.htm')], ['Decreto 70.235/1972 — PAF (Planalto)', PL('decreto/d70235cons.htm')], ['LC 225/2026 — Código de Defesa do Contribuinte (Planalto)', PL('leis/lcp/Lcp225.htm')]] });

    AT.area({ id: 'esp', nome: 'Legislação Tributária', mod: CE, qtd: 22, icon: '🧾',
      intro: '22 questões (peso 2 = 44 pontos) — o maior bloco da prova, empatado com Aduaneira. São os tributos federais um a um, sempre pelo mesmo roteiro (princípios constitucionais, fato gerador, sujeição passiva, base de cálculo e apuração): <b>IRPF</b> (com a Lei 15.270/2025), <b>IRPJ</b> (lucro real, presumido e arbitrado, exterior, preços de transferência, equivalência patrimonial, reorganizações), <b>CSLL</b>, <b>PIS/Pasep e Cofins</b> (cumulativo e não cumulativo), <b>IPI</b>, <b>IOF</b>, <b>ITR</b>, <b>CIDE-Combustíveis</b>, a nova <b>CBS</b> e o <b>Imposto Seletivo</b> da reforma (LC 214/2025) e o <b>Simples Nacional</b> (LC 123/2006).',
      extras: [['LC 214/2025 — IBS, CBS e Imposto Seletivo (Planalto)', PL('leis/lcp/lcp214.htm')], ['Regulamento do Imposto de Renda — Decreto 9.580/2018 (Planalto)', PL('_ato2015-2018/2018/decreto/d9580.htm')], ['LC 123/2006 — Simples Nacional (Planalto)', PL('leis/lcp/lcp123.htm')], ['Questões de Legislação Tributária da FGV (busca)', G('questões FGV legislação tributária IRPJ lucro real PIS Cofins IPI CBS')]] });

    AT.area({ id: 'adu', nome: 'Legislação Aduaneira', mod: CE, qtd: 22, icon: '🚢',
      intro: '22 questões (peso 2 = 44 pontos) — a matéria mais ligada ao dia a dia do Analista-Tributário, que atua no controle aduaneiro. Base: o <b>Regulamento Aduaneiro (Decreto 6.759/2009)</b> e o Decreto-Lei 37/1966. Programa: jurisdição aduaneira, recintos e intervenientes, controle de veículos e de mercadorias, <b>despacho de importação e de exportação</b> (Portal Único, Duimp e DU-E), normas especiais (abandono, tráfego postal), <b>regimes aduaneiros especiais</b> (trânsito, admissão e exportação temporárias, entrepostos e depósitos, drawback, Recof, Repetro) e áreas especiais (Zona Franca de Manaus, ALC, ZPE), <b>tributos sobre o comércio exterior</b> (II, IE, IPI, IS e CBS na importação, CIDE, AFRMM, taxas), regimes de tributação simplificada, especial e unificada, infrações e penalidades, processos de perdimento e de sanções, facilitação do comércio (AFC/OMC, Convenção de Quioto Revisada) e conformidade (OEA e Remessa Conforme).',
      extras: [['Regulamento Aduaneiro — Decreto 6.759/2009 (Planalto)', PL('_ato2007-2010/2009/decreto/d6759.htm')], ['Decreto-Lei 37/1966 (Planalto)', PL('decreto-lei/del0037.htm')], ['Questões de Legislação Aduaneira (busca)', G('questões legislação aduaneira regulamento aduaneiro drawback despacho de importação')]] });

    AT.area({ id: 'red', nome: 'Discursiva (Direito Tributário e Previdenciário)', mod: 'Prova Discursiva', qtd: '1 questão (30 pontos)', semSim: 1, icon: '✍️',
      intro: 'Uma <b>questão discursiva de Direito Tributário e Previdenciário</b>, respondida em <b>20 a 30 linhas</b>, valendo <b>30 pontos</b>, no turno da manhã, junto com os Básicos. É eliminatória: abaixo de <b>15 pontos</b> o candidato sai do concurso. Só é corrigida para os <b>464 primeiros da objetiva</b> (4 vezes as vagas, por modalidade) e para mais <b>174 candidatas</b> pela política de gênero. A FGV avalia o <b>acerto das respostas</b>, o <b>grau de conhecimento do tema</b> e a <b>fluência e coerência</b> da exposição, e desconta abordagem tangencial, parcial ou "diluída em divagações".',
      extras: [['Edital nº 1/2026-RFB (FGV Conhecimento)', EDITAL]] });
  };

  /* ================= plano: 8 etapas até a véspera da prova ================= */
  var ETAPAS = [
    { foco: 'O mapa da prova e a base dos Específicos', rot: 'Os Específicos valem 160 dos 220 pontos da objetiva (peso 2). Comece pelas quatro matérias de peso 2 ao mesmo tempo: Direito Tributário (que também é a discursiva), Legislação Tributária, Aduaneira e Contabilidade.', tarefas: [
      'Ler o Raio-X: o edital 1/2026, os pesos, os mínimos e a discursiva',
      'Leg. 1, 2 e 3: competência tributária, princípios, imunidades e espécies tributárias',
      'Esp. 1: Imposto de Renda — conceito de renda, princípios e IRPF (fato gerador e contribuintes)',
      'Adu. 1: jurisdição aduaneira, recintos alfandegados e intervenientes',
      'Cont. 1 e 2: estrutura conceitual, patrimônio, escrituração e balancete',
      'Port. 0 e 1: como a FGV cobra Português + compreensão de texto',
      'Ing. 1: como é a prova de Inglês e estratégias de leitura'] },
    { foco: 'Obrigação tributária, IRPF e despacho aduaneiro', rot: 'Obrigação, sujeição passiva e responsabilidade (CTN, arts. 113 a 138) caem na objetiva e são candidatas fortes à discursiva. No IRPF, domine a lógica do ajuste anual antes das tabelas.', tarefas: [
      'Leg. 4, 5 e 6: legislação tributária; obrigação, fato gerador e sujeição passiva; responsabilidade',
      'Esp. 2: IRPF — deduções, carnê-leão, tributação exclusiva e definitiva, ajuste anual e Lei 15.270/2025',
      'Adu. 2 e 3: controle de veículos e cargas; despacho de importação (Duimp, canais, desembaraço)',
      'Cont. 3: operações com mercadorias e estoques (NBC TG 16)',
      'Const. 1 e 2: teoria da Constituição; princípios fundamentais, direitos e garantias',
      'RLM 0, 1 e 2: como a FGV cobra RLM + proposições, equivalências e negações',
      'Red. 1: as regras da discursiva e o espelho da FGV'] },
    { foco: 'Crédito tributário, IRPJ e o Imposto de Importação', rot: 'Crédito, lançamento, suspensão, extinção e exclusão são o núcleo do CTN cobrado em provas fiscais: faça os quadros. No IRPJ, entenda o LALUR (adições e exclusões) antes do presumido.', tarefas: [
      'Leg. 7, 8 e 9: crédito e lançamento; suspensão, extinção e exclusão; decadência e prescrição',
      'Esp. 3 e 4: IRPJ — lucro real; lucro presumido e arbitrado, regimes de caixa e competência, IR na fonte',
      'Adu. 4 e 7: despacho de exportação e normas especiais; Imposto de Importação e valor aduaneiro',
      'Cont. 4 e 5: operações financeiras, AVP, despesas e receitas antecipadas; folha de pagamento',
      'Inf. 1 e 2: conceitos de dados, analytics e visualização; governança e qualidade de dados',
      'Port. 4 e 11: coesão, conectivos e reescrita',
      'Red. 2: como montar a resposta + 1ª discursiva'] },
    { foco: 'Administração tributária, regimes aduaneiros e o ativo de longo prazo', rot: 'Regimes aduaneiros especiais são o maior bloco de Aduaneira: estude suspensão × isenção × restituição em quadro. Comece Direito Administrativo pelos princípios, poderes e atos.', tarefas: [
      'Leg. 10, 11 e 12: garantias, administração tributária e sigilo; tributos de cada ente e a reforma; Código de Defesa do Contribuinte (LC 225/2026)',
      'Esp. 5 e 6: IRPJ — exterior, preços de transferência, equivalência patrimonial e reorganizações; CSLL',
      'Adu. 5 e 6: regimes especiais — trânsito, temporários e depósitos; aperfeiçoamento, Repetro e áreas especiais',
      'Cont. 6 e 7: imobilizado e intangível; depreciação, amortização e exaustão',
      'Adm. 1, 2 e 3: princípios, poderes administrativos e atos administrativos',
      'Ing. 2 e 3: vocabulário em contexto; referência e conectivos',
      'RLM 3, 4 e 5: argumentos, proporção e porcentagem'] },
    { foco: 'Processo fiscal, Previdenciário e tributos sobre o consumo', rot: 'O Previdenciário é quase todo da Lei 8.212/1991: estude seguridade e segurados antes do custeio. PIS/Cofins e IPI estão em transição para a CBS (2027): saiba as regras atuais e o calendário da reforma.', tarefas: [
      'Leg. 13, 14 e 15: processo administrativo fiscal (Decreto 70.235/1972); seguridade social; legislação previdenciária e regimes',
      'Esp. 7 e 8: PIS/Pasep e Cofins; IPI',
      'Adu. 8: Imposto de Exportação e demais tributos na importação (IPI, IS, CBS, CIDE, AFRMM e taxas)',
      'Cont. 8 e 9: provisões e contingências; patrimônio líquido, apuração e destinação do resultado',
      'Const. 3, 4, 5, 6 e 7: remédios, organização do Estado, Administração Pública, Poderes e controle de constitucionalidade',
      'Inf. 3, 4 e 5: bancos relacionais e SQL; SQL na prática e NoSQL; Python e R',
      'Simulado curto (35 questões) + 2ª discursiva'] },
    { foco: 'Custeio, CBS e infrações aduaneiras', rot: 'Metade do programa já foi vista: a partir daqui, 30 min por dia de revisões programadas e questões erradas. A CBS é conteúdo novíssimo e já aparece no programa com detalhe: estude pela LC 214/2025.', tarefas: [
      'Leg. 16 e 17: segurados, dependentes, filiação, carência e qualidade de segurado; custeio da seguridade',
      'Esp. 9 e 10: IOF, ITR e CIDE-Combustíveis; CBS — incidência, fato gerador, base, alíquotas e sujeição passiva',
      'Adu. 9 e 10: tributação simplificada, especial e unificada (RTS, RTE, RTU), extravio e acréscimo; infrações, penalidades e processos aduaneiros',
      'Cont. 10: Balanço Patrimonial, DRE e DRA',
      'Adm. 4, 5, 6, 7 e 8: organização administrativa; Lei 8.112 (provimento, direitos, regime disciplinar); Lei 9.784/1999',
      'AG 1, 2, 3, 4 e 5: abordagens e PODC, planejamento, comportamento organizacional, gestão de pessoas, resultados, processos e projetos',
      'RLM 6, 7, 8, 9, 10, 11 e 12: gráficos, contagem, sequências, juros, estatística descritiva e geometria',
      'Port. 7, 8, 9 e 10: sintaxe, concordância, regência, crase e pontuação'] },
    { foco: 'Fechamento do programa e primeiro simulado completo', rot: 'Termine os tópicos que faltam e faça o primeiro simulado inteiro no horário da prova: manhã (8h às 12h, Básicos e discursiva) e tarde (15h às 19h, Específicos).', tarefas: [
      'Leg. 18 e 19: salário de contribuição, arrecadação, responsabilidade solidária e isenções; crimes contra a seguridade social',
      'Esp. 11, 12 e 13: CBS — extinção, não cumulatividade e ressarcimento; Imposto Seletivo; Simples Nacional',
      'Adu. 11: facilitação do comércio e conformidade (AFC, Quioto, OEA e Remessa Conforme)',
      'Cont. 11: DFC, DVA e DMPL',
      'Adm. 9 a 15 e Const. 8 a 11: improbidade, licitações, serviços e bens públicos, intervenção na propriedade, terceiro setor, LAI e LGPD; TCU, tributação e orçamento, funções essenciais, ordem econômica e social',
      'AG 6 a 11 e Inf. 6 a 11: riscos, administração pública, governança, governo digital, políticas públicas e finanças públicas; Git, Big Data, IA, IA generativa, ética da IA e segurança',
      'RLM 13 a 17 e Ing. 4 e 5: probabilidade, distribuições, inferência e regressão; gramática em contexto e inferência',
      'Red. 3: temas prováveis e respostas comentadas + 3ª discursiva',
      'Simulado 1 (140 questões, em dois turnos) + revisão dos erros por área'] },
    { foco: 'Reta final', rot: 'Nada de matéria nova: simulados, revisão dos Específicos (peso 2) e discursivas cronometradas. Na última semana, durma cedo e treine nos dois turnos da prova (horário de Brasília — o mesmo do RS).', tarefas: [
      'Simulados 2 e 3 (140 questões, com discursiva) + análise dos erros por área',
      'Revisão de Legislação Tributária e Aduaneira (44 questões de peso 2): Quadros, fichas e cartões',
      'Revisão do CTN (obrigação, responsabilidade, crédito, decadência) e da Lei 8.212: fichas de legislação',
      'Duas discursivas cronometradas (40 min cada), com autocorreção pelo espelho da FGV',
      'Revisão de erros: refazer todas as questões erradas',
      'Véspera: conferir o local (divulgado a partir de 15/03/2027), documento original com foto e caneta azul ou preta de corpo transparente; portões fecham às 7h30 e às 14h30'] }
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
  var PROVA = '2027-03-21';

  /* ================= configuração ================= */
  RFB.cfg = function () {
    var E = ETAPAS;
    DB.cfg = {
      ls: 'rfb1_',
      monta: function (LS) {
        var c = LS.get('cfgp', {}) || {};
        var ini = okISO(c.ini) ? c.ini : '2026-12-29', pv = okISO(c.prova) ? c.prova : PROVA;
        var plano = montaPlano(E, ini, pv);
        var prop = { port: 10, ing: 8, rlm: 8, const: 8, adm: 8, admg: 8, inf: 10, cont: 16, leg: 20, esp: 22, adu: 22 };
        return {
          id: 'rfb', app: 'estudos-rfb', arq: 'estudos-rfb-progresso.json', idb: 'estudos-rfb', sigla: 'Analista/RFB', ano: '2027',
          nomeApp: 'Estudos Analista/RFB', cargo: 'Analista-Tributário da Receita Federal do Brasil', banca: 'FGV', pdf: 'plano-rfb.pdf',
          prova: new Date(pv + 'T08:00:00-03:00'),
          provaTxt: 'Prova em ' + fmtBR(pv) + ', 8h',
          sub: 'Analista-Tributário da Receita Federal do Brasil (nível superior, qualquer área) · Edital 1/2026-RFB, FGV · 116 vagas, R$ 12.735,99.',
          hero: 'Provas objetiva e discursiva — ' + (pv === PROVA ? 'domingo, 21/03/2027: manhã das 8h às 12h e tarde das 15h às 19h (horário de Brasília)' : fmtBR(pv)),
          aprov: 'Aprovação na objetiva: pelo menos 30 acertos nas 60 de Conhecimentos Básicos e 40 nas 80 de Específicos (peso 2), sem zerar nenhuma disciplina. Discursiva: mínimo de 15 dos 30 pontos, corrigida só para os 464 primeiros (mais 174 candidatas).',
          estiloQ: 'Estilo FGV: 5 alternativas (A a E) e uma correta; casos curtos ("A sociedade empresária X, optante pelo lucro presumido, ..."), "Assinale a afirmativa correta", "Analise as afirmativas a seguir" (I, II e III) e julgamento em V e F ("Assinale a opção que indica a sequência correta"). Nos Específicos, cálculos simples (base de cálculo, depreciação, IR devido) e a letra da lei.',
          curto: { port: 'Português', ing: 'Inglês', rlm: 'RLM e Estatística', const: 'Dir. Constitucional', adm: 'Dir. Administrativo', admg: 'Adm. e Finanças Públicas', inf: 'Fluência em Dados', cont: 'Contabilidade', leg: 'Dir. Trib. e Previdenciário', esp: 'Legislação Tributária', adu: 'Legislação Aduaneira', red: 'Discursiva' },
          sign: { Port: 'Língua Portuguesa', Ing: 'Língua Inglesa', RLM: 'Raciocínio Lógico-Matemático e Estatística', Const: 'Direito Constitucional', Adm: 'Direito Administrativo', AG: 'Administração Geral e Pública e Finanças Públicas', Inf: 'Fluência em Dados', Cont: 'Contabilidade Geral', Leg: 'Direito Tributário e Previdenciário', Esp: 'Legislação Tributária', Adu: 'Legislação Aduaneira', Red: 'Discursiva' },
          icone: { ing: 'notas', const: 'const', adm: 'etica', admg: 'quadros', leg: 'priv', esp: 'trib', adu: 'aud', red: 'pdf' },
          prioTit: 'Prioridades dos Específicos',
          quadros: ['leg', 'esp', 'adu', 'cont', 'adm', 'const', 'admg', 'inf', 'rlm'],
          sim: { prop: prop, tot: 140, seg: 180,
            gerais: ['port', 'ing', 'rlm', 'const', 'adm', 'admg', 'inf'], esp: ['cont', 'leg', 'esp', 'adu'],
            minTxt: 'mínimo do edital: 30 acertos nos Básicos (50%) e 40 nos Específicos (50%), sem zerar nenhuma disciplina',
            txt: 'Sorteia questões na <b>mesma proporção da prova</b>: Conhecimentos Básicos com Português 10, Inglês 8, RLM e Estatística 8, Constitucional 8, Administrativo 8, Administração e Finanças Públicas 8 e Fluência em Dados 10 (peso 1); Conhecimentos Específicos com Contabilidade 16, Direito Tributário e Previdenciário 20, Legislação Tributária 22 e Legislação Aduaneira 22 (peso 2). A discursiva fica de fora — treine-a na área Discursiva.',
            bts: [[35, 'Curto — 35 questões (1h45)'], [70, 'Médio — 70 questões (3h30)'], [140, 'Completo — 140 questões (7h, como os dois turnos)']],
            real: [] },
          nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
          notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com regras, exceções, prazos, alíquotas, fórmulas e armadilhas. Acrescente o que aprender com os erros nas questões.',
          cicloEst: {
            ordem: ['leg', 'esp', 'adu', 'cont', 'port', 'inf', 'adm', 'const', 'admg', 'rlm', 'ing', 'red'], alvo: 4, simMin: 70,
            peso: { leg: 4, esp: 4, adu: 4, cont: 3, port: 2, inf: 2, adm: 2, const: 2, admg: 2, rlm: 2, ing: 2, red: 2 },
            porque: 'Ordem sugerida: primeiro os quatro Específicos (peso 2 e 160 dos 220 pontos da objetiva). Direito Tributário e Previdenciário, Legislação Tributária e Aduaneira têm 4 sessões por rodada por serem os blocos de 20 e 22 questões; Contabilidade tem 3. Português e Fluência em Dados (10 questões cada) vêm logo depois; Administrativo, Constitucional, Administração e Finanças Públicas, RLM e Estatística e Inglês (8 cada) completam a fila. A discursiva entra quando o CTN já estiver estudado.'
          },
          plano: plano,
          rotinaHTML: '<div class="rotina"><div><b>2h</b><span>Bloco específico: um ciclo de 90 min de Direito Tributário e Previdenciário, Legislação Tributária, Aduaneira ou Contabilidade (alterne) + 30 min de questões</span></div><div><b>1h</b><span>Bloco básico: Português, Fluência em Dados, Direito Constitucional ou Administrativo (alterne), com 15 min de Inglês ou Estatística</span></div><div><b>30 min</b><span>Revisões programadas do painel Hoje e cartões; uma discursiva por semana</span></div></div>' +
            '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">Os Específicos valem 160 dos 220 pontos da objetiva (80 questões de peso 2), e a discursiva (30 pontos) é de Direito Tributário e Previdenciário. Por isso o bloco específico é o maior.</p>',
          planoCfg: {
            html: function () {
              return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
                '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">A data provável da prova é <b>21/03/2027</b> (item 9.1 do edital). As ' + E.length + ' etapas são distribuídas do início do plano até a véspera. Se a FGV mudar a data, informe a nova aqui.</p>' +
                '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
                '<button class="btn" id="pcOk">Salvar datas</button>' + (pv !== PROVA ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Voltar para 21/03/2027</button>' : '') + '</div>' +
                (dif(ini, pv) < 40 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 40 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize Direito Tributário (com a discursiva), Legislação Tributária, Aduaneira, Contabilidade e Português.</p>' : '') + '</div>';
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
    return '<div class="card"><h2>🔎 Raio-X: Analista-Tributário da Receita Federal (edital 1/2026) e a FGV</h2>' +
      '<p><b>O cargo:</b> <b>Analista-Tributário da Receita Federal do Brasil (ATRFB)</b>, da Carreira Tributária e Aduaneira. Exige <b>diploma de curso superior em qualquer área</b>. Pelo art. 6º, § 2º, da Lei 10.593/2002, o Analista exerce atividades técnicas, <b>acessórias ou preparatórias</b> às atribuições privativas dos Auditores-Fiscais, atua no exame de matérias e processos administrativos e exerce, em caráter geral e concorrente, as demais atividades da Receita — na prática, atendimento, controle aduaneiro em portos, aeroportos e fronteiras, cadastro, cobrança, análise de declarações e de processos.</p>' +
      '<div class="tw"><table><tr><th>Item</th><th>O que diz o edital</th></tr>' +
      '<tr><td>Vagas</td><td><b>116</b> (76 de ampla concorrência, 6 para pessoas com deficiência, 29 para pessoas negras, 3 para indígenas e 2 para quilombolas). O Auditor-Fiscal tem outras 30.</td></tr>' +
      '<tr><td>Remuneração</td><td><b>R$ 12.735,99</b> de vencimento básico inicial (Lei 15.367/2026), mais auxílio-alimentação</td></tr>' +
      '<tr><td>Lotação</td><td>nas unidades da Receita Federal, conforme o quadro de lotações que o órgão ainda vai expedir (item 1.3). O edital <b>não garante</b> vagas no RS.</td></tr>' +
      '<tr><td>Inscrições</td><td>das 16h de <b>21/12/2026</b> até <b>04/02/2027</b>, em conhecimento.fgv.br/concursos/rfb26; taxa de <b>R$ 130</b>, paga até <b>05/02/2027</b></td></tr>' +
      '<tr><td>Isenção da taxa</td><td>pedido das 16h de 21/12/2026 às 16h de <b>05/01/2027</b>: hipossuficiência (CadÚnico com renda familiar per capita de até meio salário mínimo, ou outros documentos idôneos) ou doação de medula óssea</td></tr>' +
      '<tr><td>Provas</td><td>objetiva e discursiva em <b>21/03/2027 (data provável)</b>, em todas as capitais — inclusive Porto Alegre. <b>Manhã, 8h às 12h</b>: Básicos e discursiva. <b>Tarde, 15h às 19h</b>: Específicos. Portões fecham às 7h30 e às 14h30 (horário de Brasília); locais divulgados a partir de 15/03/2027</td></tr>' +
      '<tr><td>Etapas</td><td>1ª: objetiva, discursiva e pesquisa de vida pregressa. 2ª: <b>curso de formação de 160 horas</b>, presencial em <b>São Paulo/SP</b>, eliminatório, com prova objetiva no fim, e investigação social</td></tr>' +
      '<tr><td>Validade</td><td>24 meses a partir da homologação, prorrogável uma vez por igual período</td></tr></table></div></div>' +
      '<div class="card"><h2>Como é a prova</h2><div class="tw"><table><tr><th>Bloco</th><th>Disciplina</th><th>Questões</th><th>Pontos</th></tr>' +
      '<tr><td rowspan="7">Conhecimentos Básicos (manhã, peso 1)</td><td>Língua Portuguesa</td><td>10</td><td>10</td></tr><tr><td>Língua Inglesa</td><td>8</td><td>8</td></tr><tr><td>Raciocínio Lógico-Matemático e Estatística</td><td>8</td><td>8</td></tr><tr><td>Direito Constitucional</td><td>8</td><td>8</td></tr><tr><td>Direito Administrativo</td><td>8</td><td>8</td></tr><tr><td>Administração Geral e Pública e Finanças Públicas</td><td>8</td><td>8</td></tr><tr><td>Fluência em Dados</td><td>10</td><td>10</td></tr>' +
      '<tr><td rowspan="4">Conhecimentos Específicos (tarde, peso 2)</td><td>Contabilidade Geral</td><td>16</td><td>32</td></tr><tr><td>Direito Tributário e Previdenciário</td><td>20</td><td>40</td></tr><tr><td>Legislação Tributária</td><td>22</td><td>44</td></tr><tr><td>Legislação Aduaneira</td><td>22</td><td>44</td></tr>' +
      '<tr><th colspan="2">Prova objetiva</th><th>140</th><th>220</th></tr><tr><td colspan="2">Prova discursiva (manhã): 1 questão de Direito Tributário e Previdenciário, 20 a 30 linhas</td><td>—</td><td>30</td></tr><tr><th colspan="3">Nota final máxima</th><th>250</th></tr></table></div>' +
      '<ul><li><b>Aprovação na objetiva:</b> pelo menos <b>50% de acertos nos Básicos</b> (30 de 60) e <b>50% nos Específicos</b> (40 de 80), e <b>nenhuma disciplina zerada</b>.</li>' +
      '<li><b>Discursiva:</b> corrigida só para os aprovados na objetiva até <b>4 vezes as vagas em cada modalidade</b> — 464 correções (304 da ampla concorrência) — e para mais <b>174 candidatas</b> pela política afirmativa de gênero. Quem fica de fora está eliminado. Nota abaixo de <b>15 dos 30 pontos</b> também elimina. Nota zero se a resposta estiver a lápis, em branco ou ilegível; a folha definitiva não pode ter marca de identificação.</li>' +
      '<li><b>Nota final:</b> soma da objetiva (com os pesos) e da discursiva — até <b>250 pontos</b>.</li>' +
      '<li><b>Desempate:</b> idade de 60 anos ou mais; <b>maior nota na discursiva</b>; maior nota em Conhecimentos Específicos; exercício da função de jurado; o mais velho.</li>' +
      '<li><b>No dia:</b> permanência mínima de <b>3 horas</b> em cada turno; o caderno de questões só sai com o candidato no fim da prova. Sem consulta e sem calculadora.</li></ul>' +
      '<div class="box"><b>Conta rápida:</b> a discursiva só é corrigida para 304 candidatos da ampla concorrência, e as vagas são 76. O corte real fica muito acima do mínimo: mire <b>75% ou mais dos pontos da objetiva</b> — por exemplo, 42 de 60 nos Básicos e 62 de 80 nos Específicos (42 + 124 = 166 de 220). Um ponto nos Específicos vale o dobro: cada questão de Aduaneira vale tanto quanto duas de Português.</div></div>' +
      '<div class="card"><h2>Os concursos anteriores e a banca</h2><ul>' +
      '<li>O último concurso da Receita foi o de <b>2022</b>, também pela <b>FGV</b> (Auditor-Fiscal e Analista-Tributário). Antes, a ESAF fez os de 2012 (Analista) e 2014 (Auditor). A estrutura de 2026 é nova: entra <b>Fluência em Dados</b>, o Previdenciário volta junto com o Tributário, a <b>reforma tributária</b> (CBS e Imposto Seletivo) aparece no programa e a discursiva do Analista é <b>uma questão técnica</b>, não uma redação.</li>' +
      '<li>As provas de 2022 da FGV são o melhor treino de estilo: questões longas, com casos ("A pessoa jurídica X importou..."), cálculo direto e a letra do CTN, do Regulamento Aduaneiro e das leis de cada tributo. As da ESAF servem para o conteúdo.</li>' +
      '<li>A prova da Receita (21/03/2027) acontece <b>três semanas antes</b> da do Técnico do Banco Central (11/04/2027), também da FGV: Português, Constitucional, Administrativo, Administração Pública e dados se aproveitam nas duas.</li></ul>' +
      '<div class="box">As questões deste app são <b>autorais, no estilo da FGV</b>, com gabarito comentado; parte vem do material do Técnico do BCB, do AFRE, do ATRE e da Câmara de Porto Alegre (as reais de outras bancas aparecem no filtro <b>Outras bancas</b>). Para treinar com provas reais da FGV, use as provas de 2022 da própria Receita e as de outros concursos fiscais da banca.</div>' +
      '<div class="links"><a href="' + EDITAL + '" target="_blank" rel="noopener">🔗 Página do concurso (FGV)</a><a href="https://www.pciconcursos.com.br/provas/fgv" target="_blank" rel="noopener">🔗 Provas da FGV no PCI</a></div></div>' +
      '<div class="card"><h2>Formatos de questão da FGV</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Caso com cálculo</b></td><td>"A sociedade X, optante pelo lucro presumido, auferiu receita de... O IRPJ devido no trimestre é de" — números redondos, uma ou duas etapas.</td><td>Escreva a fórmula antes de fazer a conta (base × percentual × alíquota). As erradas usam a etapa esquecida.</td></tr>' +
      '<tr><td><b>Caso jurídico</b></td><td>"João, sócio-gerente da sociedade Y, ... Nesse caso, de acordo com o CTN, ..." — a resposta é o instituto que o caso descreve.</td><td>Dê nome ao caso antes de ler as alternativas (responsabilidade do art. 135? denúncia espontânea? drawback suspensão?).</td></tr>' +
      '<tr><td><b>Itens I, II e III</b></td><td>"Analise as afirmativas a seguir... Está correto o que se afirma em" — "I, apenas", "I e III, apenas", "I, II e III".</td><td>Julgue primeiro o item de que tem certeza e corte alternativas.</td></tr>' +
      '<tr><td><b>V e F</b></td><td>"Avalie se as afirmativas são verdadeiras (V) ou falsas (F)... Assinale a opção que indica a sequência correta".</td><td>Basta descobrir dois itens para sobrar uma sequência.</td></tr>' +
      '<tr><td><b>Letra da lei</b></td><td>Prazos, percentuais e competências (30 dias para impugnar, 5 anos para lançar, 1% ao mês na admissão temporária, 20% da contribuição patronal).</td><td>As fichas e os Quadros do app reúnem os números que mais caem.</td></tr></table></div></div>';
  }

  /* ================= painel Hoje ================= */
  function info2() {
    return '<div class="info2"><div class="card"><h2>A prova do Analista-Tributário (21/03/2027)</h2>' +
      '<div class="tw"><table><tr><th>Área</th><th>Questões</th><th>Tempo diário sugerido (~3h30)</th></tr>' +
      '<tr><td>Específicos: Dir. Tributário e Previdenciário, Legislação Tributária, Aduaneira, Contabilidade</td><td>80 (peso 2)</td><td><b>2h</b>: um ciclo de 90 min + 30 min de questões</td></tr>' +
      '<tr><td>Português e Fluência em Dados</td><td>10 + 10</td><td rowspan="3"><b>1h</b>, alternando, com 15 min de Inglês ou Estatística</td></tr><tr><td>Constitucional, Administrativo, Administração e Finanças Públicas</td><td>8 + 8 + 8</td></tr><tr><td>RLM e Estatística, Inglês</td><td>8 + 8</td></tr>' +
      '<tr><td>Discursiva</td><td>1 (30 pontos)</td><td>uma por semana; duas na reta final</td></tr></table></div>' +
      '<div class="box"><b>Mínimos:</b> 30 de 60 nos Básicos e 40 de 80 nos Específicos, sem zerar disciplina; discursiva ≥ 15 de 30. Para ter a discursiva corrigida (4 vezes as vagas), mire 75% dos pontos da objetiva.</div>' +
      '<p class="so-app muted" style="font-size:.86rem;margin:.6em 0 0">🖨️ Para imprimir: <a href="plano-rfb.pdf" target="_blank" rel="noopener">plano completo (PDF, 212 páginas)</a> · <a href="plano-rfb-especificos.pdf" target="_blank" rel="noopener">só Específicos e discursiva (PDF, 98 páginas)</a></p></div>' +
      '<div class="card"><h2>Datas do concurso</h2><div class="tw"><table>' +
      '<tr><td>Pedido de isenção</td><td>21/12/2026 a 05/01/2027 (16h)</td></tr><tr><td>Inscrições</td><td>21/12/2026 a 04/02/2027 — taxa R$ 130</td></tr><tr><td>Pagamento da taxa</td><td>até 05/02/2027</td></tr>' +
      '<tr><td>Locais de prova</td><td>a partir de 15/03/2027</td></tr><tr><td>Provas objetiva e discursiva</td><td>21/03/2027: 8h às 12h e 15h às 19h (data provável)</td></tr>' +
      '<tr><td>Gabarito preliminar</td><td>23/03/2027</td></tr><tr><td>Resultado definitivo da objetiva</td><td>17/05/2027</td></tr><tr><td>Resultado definitivo da discursiva</td><td>21/07/2027</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="' + EDITAL + '" target="_blank" rel="noopener">conhecimento.fgv.br/concursos/rfb26</a>.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 8 etapas até a prova).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>questões do tópico</b> e anote no <b>Meu resumo</b> o que errou.</li><li>Revise pelos <b>cartões</b>, pelos <b>Quadros</b> e pelas <b>fichas de legislação</b>.</li><li>Uma <b>discursiva por semana</b> a partir da etapa 3.</li></ol>' +
      '<p class="muted">O progresso da Receita é separado dos outros concursos: troque de concurso no menu lateral.</p></div></div>';
  }
})();
