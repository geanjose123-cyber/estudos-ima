/* ATRE — método: prioridades, quadros comparativos (que também viram cartões) e fichas de legislação.
   Os cartões de cada tópico já entraram pelos outros arquivos de data/atre (cópias dos do Sefaz, IRGA e IMA e os
   escritos para o ATRE). Aqui os quadros e fichas do Sefaz e do IRGA são remapeados para a numeração do ATRE. */
(function () {
  var F = DB.flash = DB.flash || [];
  var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
  var SZ = DBS.sefaz.metodo || {}, IR = DBS.irga.metodo || {};
  var cl = window.ATRE.cl;

  /* ----- prioridades ----- */
  M.prioTxt = {
    'muito alta': 'A regra-matriz do ICMS, as obrigações acessórias e o sistema tributário da Constituição do RS — o miolo do programa de Legislação Tributária Estadual.',
    'alta': 'Base de cálculo e créditos do ICMS, IPVA, ITCD e as taxas estaduais (fato gerador, contribuinte e responsável).',
    'intermediária': 'Substituição tributária, DIFAL e a transição para o IBS: cobrados em menor escala no cargo de Analista.'
  };
  var P = function (id, l) { for (var i = 0; i < l.length; i += 2) l[i].forEach(function (n) { M.prio[id + ':' + n] = l[i + 1]; }); };
  P('esp', [[1, 2, 6], 'muito alta', [3, 7, 8, 9], 'alta', [4, 5, 10], 'intermediária']);
  P('leg', [[3, 5], 'muito alta', [1, 2, 4, 6, 7], 'alta', [8], 'intermediária']);
  P('cont', [[2, 3, 5, 6], 'muito alta', [4, 7, 8, 9], 'alta', [1, 10, 11], 'intermediária']);
  P('adm', [[3, 4, 7, 8, 9], 'muito alta', [1, 2, 5, 6], 'alta', [10, 11], 'intermediária']);
  P('const', [[2, 6, 7], 'muito alta', [3, 4, 5, 8, 9], 'alta', [1], 'intermediária']);
  P('etica', [[2, 3], 'alta', [1, 4], 'intermediária']);
  M.prioNota = 'Legislação Tributária Estadual e Direito Tributário somam 20 questões na prova 2 (referência de 2018): pouco peso por item, então não deixe que tomem o tempo de Contabilidade, Direito Administrativo e Constitucional.';

  /* ----- quadros e fichas reaproveitados (origem → ATRE) ----- */
  var MAPA_SZ = { 'esp:1': 'esp:2', 'esp:2': 'esp:3', 'esp:3': 'esp:4', 'esp:4': 'esp:5', 'esp:6': 'esp:8',
    'leg:1': 'leg:1', 'leg:3': 'leg:3', 'leg:5': 'leg:5', 'leg:6': 'leg:6',
    'cont:5': 'cont:5', 'cont:6': 'cont:6', 'cont:7': 'cont:7', 'cont:8': 'cont:8', 'cont:10': 'cont:10',
    'adm:13': 'adm:3', 'priv:7': 'const:7' };
  var MAPA_IR = { 'leg:1': 'adm:7', 'leg:3': 'adm:9', 'leg:5': 'etica:2', 'leg:6': 'adm:10', 'leg:7': 'adm:11' };
  Object.keys(MAPA_SZ).forEach(function (k) { if (SZ.cmp && SZ.cmp[k]) M.cmp[MAPA_SZ[k]] = cl(SZ.cmp[k]); });
  Object.keys(MAPA_IR).forEach(function (k) { if (IR.cmp && IR.cmp[k]) M.cmp[MAPA_IR[k]] = cl(IR.cmp[k]); });
  var FSZ = { 'esp:2': 'esp:3', 'esp:6': 'esp:8', 'esp:7': 'esp:7' };
  var FIR = { 'leg:1': 'adm:7', 'leg:2': 'adm:8', 'leg:3': 'adm:9', 'leg:5': 'etica:2', 'leg:6': 'adm:10', 'leg:7': 'adm:11' };
  Object.keys(FSZ).forEach(function (k) { if (SZ.ficha && SZ.ficha[k]) M.ficha[FSZ[k]] = cl(SZ.ficha[k]); });
  Object.keys(FIR).forEach(function (k) { if (IR.ficha && IR.ficha[k]) M.ficha[FIR[k]] = cl(IR.ficha[k]); });
  if (SZ.extra && SZ.extra['esp:2']) M.extra['esp:3'] = SZ.extra['esp:2'];

  /* ----- quadros dos tópicos novos ----- */
  var NOVOS = {
    'adm:5': [
      ['Concessão × permissão × autorização', '**Concessão**: contrato, PJ ou consórcio, prazo determinado, concorrência ou diálogo competitivo. **Permissão**: contrato de **adesão**, precário, PF ou PJ. **Autorização**: ato unilateral e precário.'],
      ['Encampação × caducidade', '**Encampação**: **interesse público**, lei autorizativa específica e **indenização prévia**. **Caducidade**: **culpa da concessionária** (inexecução), por decreto, após processo administrativo.'],
      ['Afetação × desafetação', '**Afetado** (uso comum ou especial): inalienável. **Desafetado** (dominical): pode ser alienado, observada a lei.']],
    'const:1': [
      ['Eficácia contida × limitada', '**Contida**: o direito vale **desde já**; a lei pode **restringir**. **Limitada**: o direito **depende de lei** para ser exercido por inteiro.'],
      ['Poder originário × derivado', '**Originário**: cria a Constituição; inicial, ilimitado juridicamente e incondicionado. **Derivado** (reformador, revisor, decorrente): limitado e condicionado.']],
    'const:3': [
      ['Habeas data × LAI × mandado de segurança', '**HD**: informação **sobre o próprio impetrante** (exige recusa prévia). **LAI**: informação de interesse geral ou de terceiros, por pedido administrativo. **MS**: direito líquido e certo violado que não seja de HC ou HD.'],
      ['Ação popular × ação civil pública', '**Popular**: autor é o **cidadão**; anula ato lesivo ao patrimônio público, à moralidade e ao meio ambiente. **ACP**: MP, Defensoria, entes públicos e associações; interesses difusos e coletivos.']],
    'const:4': [
      ['Privativa (art. 22) × concorrente (art. 24)', '**Privativa**: só a União legisla (civil, penal, processual, trabalho); **delegável** por LC. **Concorrente**: União (normas gerais) + Estados e DF (suplementar): **tributário, financeiro, econômico, custas forenses**.']],
    'const:6': [
      ['Governador: crime de responsabilidade × crime comum', '**Responsabilidade**: **Assembleia Legislativa** (presidida pelo Presidente do TJ; 2/3). **Comum**: **STJ**.'],
      ['Emenda à CE-RS × lei complementar estadual', '**Emenda**: 2 turnos, **3/5**, promulgada pela Mesa; sem sanção. **LC**: **maioria absoluta**, com sanção ou veto do Governador.']],
    'const:8': [
      ['Falsidade material × ideológica', '**Material**: a **forma** do documento é forjada ou alterada. **Ideológica**: documento formalmente verdadeiro com **conteúdo falso**.'],
      ['Moeda falsa × estelionato', '**Moeda falsa**: falsificação capaz de enganar (Justiça Federal). Falsificação **grosseira**: **estelionato**, na Justiça Estadual (Súmula 73 do STJ).']],
    'cont:11': [
      ['Custo amortizado × valor justo (CPC 48)', '**Custo amortizado**: modelo de **manter para receber** (juros pela taxa efetiva). **VJORA**: receber **e vender** (variação no PL). **VJR**: os demais (variação no resultado).'],
      ['Goodwill × compra vantajosa', '**Goodwill**: pagou **mais** que o valor justo líquido; fica no ativo, sem amortizar. **Compra vantajosa**: pagou **menos**; **ganho no resultado**.']],
    'leg:7': [
      ['Microempresa × empresa de pequeno porte', '**ME**: receita bruta anual até **R$ 360 mil**. **EPP**: acima disso até **R$ 4,8 milhões** (ICMS e ISS no Simples até R$ 3,6 milhões).'],
      ['FPE × FPM', '**FPE**: 21,5% do IR + IPI. **FPM**: 22,5% + 3 pontos (1% em julho, setembro e dezembro).']],
    'esp:1': [
      ['CF × Constituição do RS sobre a seletividade do ICMS', '**CF** (art. 155, § 2º, III): o ICMS **poderá** ser seletivo. **CE-RS** (art. 145, § 4º): **será** seletivo, preferencialmente com base nas cestas de consumo familiar.']],
    'esp:9': [
      ['Taxa de Serviços Diversos × Taxa Única de Serviços Judiciais', '**TSD** (Lei 8.109/1985): atividade especial dirigida ao contribuinte; base em **UPF-RS**; paga **antes** do serviço. **TUSJ** (Lei 14.634/2014): serviços **forenses**; base no **valor da causa** (2,5%), em **URC**.'],
      ['Taxa × preço público', '**Taxa**: tributo, compulsória, criada por lei. **Preço público**: contratual e facultativo (Súmula 545 do STF).']],
    'etica:1': [
      ['Ética × moral', '**Moral**: conjunto de normas e costumes de um grupo, em dado tempo. **Ética**: reflexão crítica e teórica sobre a moral — o "porquê" das regras.']]
  };
  Object.keys(NOVOS).forEach(function (k) { M.cmp[k] = (M.cmp[k] || []).concat(NOVOS[k]); });

  /* ----- fichas dos tópicos novos ----- */
  var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
  M.ficha['esp:9'] = { lei: 'Lei 8.109/1985 (Taxa de Serviços Diversos) e Lei 14.634/2014 (Taxa Única de Serviços Judiciais)', l: [
    ['Fato gerador', '**TSD**: atividade especial dirigida ao contribuinte (Tabela de Incidência). **TUSJ**: prestação de serviços públicos **forenses**.'],
    ['Contribuinte', '**TSD**: quem recebe o serviço especial ou pratica ato sujeito ao poder de polícia. **TUSJ**: quem **solicita** o serviço; o ente público e a autarquia **quando vencidos**; a parte vencida em certos casos.'],
    ['Responsável', '**TUSJ**: solidários os com **interesse comum** e os **servidores judiciais** pelos atos praticados por eles ou perante eles (afastada se avisarem o fisco antes da ação fiscal).'],
    ['Prazos e valores', '**TSD**: base = UPF-RS do mês anterior; pagamento **antes** do serviço; alvarás anuais até **31/3**, mensais até o dia **5**. **TUSJ**: **2,5%** do valor da causa (5 a 1.000 URC); **1%** em embargos e cumprimento de sentença.'],
    ['Isenções', '**TSD**: licenciamento de veículo, 1ª via da identidade, micro e pequenos, entidades beneficentes... **TUSJ**: entes públicos, AJG, MP, ação popular, ACP, ECA; não é devida em **HC e HD**; alimentos.'],
    ['Termos que a banca pode trocar', '"Secretaria da Fazenda" × "da Segurança" (fiscaliza a TSD); "UPF-RS" × "URC"; "valor da causa" × "valor da condenação"; "não admite analogia".']] };
  M.ficha['const:6'] = Fi('Constituição do Estado do RS — Poderes',
    'Assembleia julga as contas e os crimes de responsabilidade do Governador; **TJ** julga Vice (crime comum), Deputados, Prefeitos e Secretários; **STJ** julga o Governador nos crimes comuns.',
    '**55** Deputados; sessão **1º/2–16/7** e **1º/8–22/12**; Mesa de **2 anos**; veto em **15 dias úteis** e apreciação em **30 dias**; lei vigora no **10º dia**; ausência máxima de **15 dias**; posse em **10 dias**; contas até **15 de abril**.',
    'Não há medida provisória no texto estadual; a substituição segue Vice → Presidente da Assembleia → Presidente do TJ.',
    'Ausência sem licença: **perda do cargo**. Crime de responsabilidade: perda do cargo e **inabilitação por 8 anos** (2/3 dos votos).',
    '"maioria absoluta" × "dois terços" (rejeição do veto); "15 dias úteis" × "15 dias"; "STJ" × "TJ" (crime comum do Governador).');
  M.ficha['esp:1'] = Fi('Constituição do Estado do RS, arts. 140 a 145',
    'Benefícios fiscais e dilatação de prazo só com **autorização legislativa**; convênios ratificados pela **Assembleia**; nenhuma lei limita o **direito de fiscalizar**.',
    'Regulamentação consolidada **no máximo a cada 2 anos**; repasse aos Municípios **até o 10º dia** do mês seguinte.',
    'ICMS não incide sobre operações de **microempresas e microprodutores rurais** e sobre minerais brutos para **obras públicas do Estado**.',
    'Atraso no repasse aos Municípios: **atualização monetária**.',
    '"será seletivo" (CE-RS) × "poderá ser seletivo" (CF); ITCD "será progressivo"; IPVA "deverá ser progressivo".');

  /* ----- quadros viram cartões ----- */
  var ja = {}; F.forEach(function (c) { ja[c.ar + ':' + c.t + ':' + c.f] = 1; });
  Object.keys(M.cmp).forEach(function (k) {
    var p = k.split(':');
    M.cmp[k].forEach(function (c) { if (!ja[k + ':' + c[0]]) F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
  });

  /* ----- Raio-X ----- */
  F.push({ ar: 'rlm', t: 0, f: 'FCC: o que cai em Matemática e Raciocínio Lógico no ATRE?', v: 'Lógica (proposições, equivalências, argumentos), **álgebra** (equações, PA e PG, matrizes e sistemas), **geometria e trigonometria**, problemas aritméticos (razão, porcentagem, contagem e probabilidade) e **matemática financeira**.', ex: 0 });
  F.push({ ar: 'etica', t: 1, f: 'ATRE: o que cai em Ética na Administração Pública?', v: 'Ética e moral, valores e cidadania; **Código de Ética do RS** (Decreto 45.746/2008); **LAI** (Lei 12.527/2011); transparência e controle no RS (Leis 13.888/2011 e 13.596/2010). São **10 questões** na prova 1 (referência de 2018).', ex: 0 });
})();
