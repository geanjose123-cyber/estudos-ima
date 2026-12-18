/* Sefaz/RS — Direito Constitucional e Administrativo.
   Base: a área de Administração Pública do IMA (CF, atos, processo, LAI, improbidade, LGPD...), mais quatro
   tópicos próprios: poderes e responsabilidade do Estado, licitações (Lei 14.133/2021), organização dos
   Poderes e controle de constitucionalidade, e o Estatuto do servidor do RS (LC 10.098/1994, do material do IRGA). */
(function () {
  var FX = window.FXsefaz, cl = function (o) { return JSON.parse(JSON.stringify(o)); };
  var adm = cl(DBS.ima.areas.adm);
  adm.nome = 'Direito Constitucional e Administrativo';
  adm.qtd = 20;
  adm.icon = '🏛️';
  adm.intro = '20 questões em 2018. Constitucional: direitos e garantias, organização do Estado e dos Poderes, administração pública (arts. 37 a 41) e controle de constitucionalidade. Administrativo: princípios, organização, poderes, atos, processo, licitações (Lei 14.133/2021), responsabilidade do Estado, improbidade e servidores. A FCC cobra muita <b>letra da lei e da Constituição</b>. Os tópicos 1 a 12 vêm do material do IMA; os tópicos 13 a 16 foram escritos para a Sefaz.';
  adm.extras = [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Lei 14.133/2021 (Planalto)', PL('_ato2019-2022/2021/lei/l14133.htm')], ['Questões de Dir. Administrativo da FCC (busca)', G('questões FCC direito administrativo auditor fiscal')]];
  adm.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });

  adm.topicos.push({ t: '13. Poderes administrativos, responsabilidade civil do Estado e controle', html: `
  <h3>Poderes administrativos</h3>
  <div class="tw"><table><tr><th>Poder</th><th>Ideia</th></tr>
  <tr><td>Vinculado × discricionário</td><td>no vinculado, a lei fixa todos os elementos; no discricionário, há margem de <b>conveniência e oportunidade</b> (no motivo e no objeto), sempre dentro da lei</td></tr>
  <tr><td>Hierárquico</td><td>organizar, ordenar, fiscalizar, rever, <b>delegar e avocar</b> dentro da estrutura do mesmo órgão/entidade</td></tr>
  <tr><td>Disciplinar</td><td>apurar infrações e aplicar penalidades a <b>servidores</b> e a quem tem <b>vínculo especial</b> com a administração (contratados)</td></tr>
  <tr><td>Regulamentar (normativo)</td><td>editar decretos e regulamentos para fiel execução da lei (CF, art. 84, IV); decreto autônomo só nas hipóteses do art. 84, VI</td></tr>
  <tr><td>De polícia</td><td>condicionar e restringir o uso de bens, atividades e direitos em favor do interesse público (CTN, art. 78). Atributos: <b>discricionariedade, autoexecutoriedade e coercibilidade</b>. Fundamenta a cobrança de <b>taxa</b></td></tr></table></div>
  <ul><li><b>Abuso de poder:</b> <b>excesso</b> (o agente vai além da sua competência) ou <b>desvio de finalidade</b> (age dentro da competência, mas com fim diverso do previsto em lei).</li>
  <li>Lei 9.784/1999: não podem ser delegados a edição de atos normativos, a decisão de recursos administrativos e as matérias de competência exclusiva.</li></ul>
  <h3>Responsabilidade civil do Estado (CF, art. 37, § 6º)</h3>
  <ul><li>Pessoas jurídicas de direito público e as de direito privado <b>prestadoras de serviço público</b> respondem pelos danos que seus agentes, <b>nessa qualidade</b>, causarem a terceiros — responsabilidade <b>objetiva</b> (teoria do <b>risco administrativo</b>): basta conduta, dano e nexo causal.</li>
  <li>Excludentes ou atenuantes: culpa exclusiva ou concorrente da vítima, caso fortuito ou força maior, fato de terceiro.</li>
  <li><b>Ação regressiva</b> contra o agente, nos casos de <b>dolo ou culpa</b>. Pelo STF (Tema 940), a vítima deve acionar o Estado (ou a prestadora), não o agente diretamente.</li>
  <li><b>Omissão</b>: a jurisprudência tende a exigir a demonstração de falha do serviço (culpa anônima), salvo quando o Estado tinha o dever específico de agir (ex.: custódia de presos).</li>
  <li>Prazo para a ação de reparação contra a Fazenda: 5 anos (Decreto 20.910/1932).</li></ul>
  <h3>Controle da administração</h3>
  <ul><li><b>Autotutela</b> (Súmula 473 do STF): a administração pode <b>anular</b> seus atos ilegais e <b>revogar</b> os inconvenientes ou inoportunos, respeitados os direitos adquiridos. Prazo para anular atos favoráveis ao destinatário: <b>5 anos</b>, salvo má-fé (Lei 9.784, art. 54).</li>
  <li><b>Controle externo</b>: Legislativo com auxílio do Tribunal de Contas (CF, arts. 70 a 75; no RS, o TCE-RS). O Judiciário controla a <b>legalidade</b> (inclusive razoabilidade e proporcionalidade), não o mérito.</li></ul>`,
    links: [['Lei 9.784/1999 (Planalto)', PL('leis/l9784.htm')], ['Videoaulas: poderes administrativos', YT('poderes administrativos poder de polícia concurso')]] });

  adm.topicos.push({ t: '14. Licitações e contratos — Lei 14.133/2021', html: `
  <h3>Princípios e fases</h3>
  <ul><li>Além dos princípios do art. 37 da CF: planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável (art. 5º).</li>
  <li>Fases (art. 17): preparatória → divulgação do edital → apresentação de propostas e lances → <b>julgamento</b> → <b>habilitação</b> → recursal → homologação. Em regra, o julgamento vem <b>antes</b> da habilitação; a inversão é possível, motivadamente, se prevista no edital.</li>
  <li>Preferencialmente <b>eletrônica</b>; agente de contratação conduz a licitação (pregoeiro, no pregão; comissão de no mínimo 3 membros em bens ou serviços especiais).</li></ul>
  <h3>Modalidades (art. 28)</h3>
  <div class="tw"><table><tr><th>Modalidade</th><th>Para quê</th></tr>
  <tr><td><b>Pregão</b></td><td>bens e serviços <b>comuns</b> (inclusive serviços comuns de engenharia); critério menor preço ou maior desconto</td></tr>
  <tr><td><b>Concorrência</b></td><td>bens e serviços especiais, obras e serviços comuns e especiais de engenharia</td></tr>
  <tr><td><b>Concurso</b></td><td>trabalho técnico, científico ou artístico, com prêmio ou remuneração ao vencedor</td></tr>
  <tr><td><b>Leilão</b></td><td>alienação de imóveis ou de móveis inservíveis ou apreendidos</td></tr>
  <tr><td><b>Diálogo competitivo</b></td><td>contratações de inovação, quando a administração precisa dialogar com licitantes previamente selecionados para desenvolver alternativas</td></tr></table></div>
  <p>Tomada de preços e convite <b>deixaram de existir</b>. É vedada a criação de outras modalidades ou a combinação delas.</p>
  <h3>Contratação direta</h3>
  <ul><li><b>Inexigibilidade</b> (art. 74): <b>inviabilidade de competição</b> — fornecedor exclusivo, artista consagrado, serviços técnicos especializados de natureza predominantemente intelectual com profissional de notória especialização, credenciamento, imóvel cujas características tornem necessária a escolha. Rol exemplificativo.</li>
  <li><b>Dispensa</b> (art. 75): a competição seria possível, mas a lei a dispensa — baixo valor (valores atualizados anualmente por decreto), emergência ou calamidade (contrato de até 1 ano, vedada a prorrogação), licitação deserta ou fracassada, entre outras. Rol taxativo.</li>
  <li><b>Licitação dispensada</b> (art. 76): alienações em hipóteses específicas (ex.: dação em pagamento, doação a outro órgão).</li></ul>
  <h3>Contratos</h3>
  <ul><li>Cláusulas exorbitantes: alteração unilateral (acréscimos ou supressões até <b>25%</b>; reforma de edifício ou equipamento, acréscimos até <b>50%</b>), extinção unilateral, fiscalização, aplicação de sanções e ocupação provisória.</li>
  <li>Sanções (art. 156): advertência, multa, <b>impedimento de licitar e contratar</b> (no âmbito do ente, até 3 anos) e <b>declaração de inidoneidade</b> (todos os entes, de 3 a 6 anos).</li>
  <li>Duração: serviços e fornecimentos contínuos até 5 anos, prorrogáveis até 10.</li></ul>`,
    links: [['Lei 14.133/2021 (Planalto)', PL('_ato2019-2022/2021/lei/l14133.htm')], ['Videoaulas: nova lei de licitações', YT('lei 14.133 licitações modalidades dispensa inexigibilidade concurso')]] });

  adm.topicos.push({ t: '15. Organização dos Poderes, processo legislativo e controle de constitucionalidade', html: `
  <h3>Organização do Estado</h3>
  <ul><li>Federação: União, Estados, DF e Municípios, autônomos. Competências legislativas: <b>privativas da União</b> (art. 22 — direito civil, comercial, penal, processual...), <b>concorrentes</b> (art. 24 — <b>direito tributário</b>, financeiro, econômico, orçamento): a União edita normas gerais e os Estados suplementam; sem lei federal, o Estado exerce competência plena, suspensa a eficácia da lei estadual no que contrariar a lei federal superveniente.</li></ul>
  <h3>Processo legislativo (arts. 59 a 69)</h3>
  <ul><li>Espécies: emendas à Constituição, leis complementares, leis ordinárias, leis delegadas, medidas provisórias, decretos legislativos e resoluções.</li>
  <li><b>Lei complementar</b>: maioria <b>absoluta</b>; matérias reservadas expressamente (em tributário: normas gerais, conflitos de competência, limitações ao poder de tributar — art. 146 —, empréstimos compulsórios, impostos residuais, imposto sobre grandes fortunas). <b>Lei ordinária</b>: maioria simples.</li>
  <li><b>Medida provisória</b>: relevância e urgência; vigência de 60 dias, prorrogável uma vez por igual período. Não pode tratar de matéria reservada a lei complementar. MP que <b>institua ou majore impostos</b> (exceto II, IE, IPI, IOF e o extraordinário de guerra) só produz efeitos no exercício seguinte se convertida em lei até o último dia daquele em que foi editada (art. 62, § 2º).</li>
  <li><b>Emenda constitucional</b>: proposta por 1/3 da Câmara ou do Senado, pelo Presidente ou por mais da metade das Assembleias Legislativas; aprovação em 2 turnos, em cada Casa, por <b>3/5</b>. Não se emenda na vigência de intervenção federal, estado de defesa ou de sítio. Cláusulas pétreas (art. 60, § 4º): forma federativa, voto direto, secreto, universal e periódico, separação dos Poderes, direitos e garantias individuais.</li></ul>
  <h3>Controle de constitucionalidade</h3>
  <ul><li><b>Difuso</b> (qualquer juiz, no caso concreto; efeitos entre as partes) × <b>concentrado</b> (STF: ADI, ADC, ADPF, ADO; efeitos <b>erga omnes</b> e vinculantes).</li>
  <li>Legitimados da ADI (art. 103): Presidente, Mesas do Senado, da Câmara e das Assembleias, Governador, PGR, Conselho Federal da OAB, partido com representação no Congresso, confederação sindical ou entidade de classe de âmbito nacional.</li>
  <li><b>Cláusula de reserva de plenário</b> (art. 97 e SV 10): tribunais só declaram a inconstitucionalidade pela maioria absoluta de seus membros ou do órgão especial.</li>
  <li><b>Súmula vinculante</b>: aprovada por 2/3 do STF; vincula o Judiciário e a administração direta e indireta (cabe reclamação).</li></ul>`,
    links: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Videoaulas: controle de constitucionalidade', YT('controle de constitucionalidade concurso difuso concentrado')]] });

  /* tópico 16: Estatuto do servidor do RS — os três tópicos de LC 10.098 do IRGA num só */
  var IL = DBS.irga.areas.leg, partes = IL.topicos.filter(function (t) { return /^[123]\./.test(t.t); });
  if (partes.length) {
    adm.topicos.push({ t: '16. Estatuto dos Servidores Civis do RS (LC 10.098/1994)', html: partes.map(function (t) { return '<h3 style="border-top:2px solid var(--pri2);padding-top:.5em">' + t.t.replace(/^\d+\.\s*/, '') + '</h3>' + t.html; }).join(''),
      links: [].concat.apply([], partes.map(function (t) { return t.links || []; })).filter(function (x, i, a) { return a.findIndex(function (y) { return y[1] === x[1]; }) === i; }) });
    IL.questoes.filter(function (q) { return q.top >= 1 && q.top <= 3; }).forEach(function (q) { var c = cl(q); c.top = 16; if (c.src) c.outra = 1; adm.questoes.push(c); });
  }

  [
    { top: 13, q: 'O ato praticado por agente público competente, mas com finalidade diversa daquela prevista, explícita ou implicitamente, na regra de competência caracteriza', o: ['excesso de poder.', 'desvio de finalidade.', 'vício de forma.', 'usurpação de função.', 'função de fato.'], a: 1, e: 'Desvio de finalidade (ou de poder): o agente é competente, mas busca fim diverso do previsto em lei. Excesso de poder: o agente extrapola a sua competência. Ambos são espécies de abuso de poder.' },
    { top: 13, q: 'De acordo com o Código Tributário Nacional, o exercício regular do poder de polícia', o: ['não pode ser remunerado por tributo.', 'é fato gerador de taxa.', 'é fato gerador de contribuição de melhoria.', 'só pode ser remunerado por preço público.', 'é fato gerador de imposto.'], a: 1, e: 'CF, art. 145, II, e CTN, arts. 77 e 78: as taxas têm como fato gerador o exercício regular do poder de polícia ou a utilização de serviço público específico e divisível.' },
    { top: 13, q: 'Sobre a responsabilidade civil do Estado prevista no art. 37, § 6º, da Constituição, é correto afirmar:', o: ['aplica-se apenas às pessoas jurídicas de direito público.', 'exige a comprovação de culpa do agente pela vítima.', 'é objetiva e abrange as pessoas jurídicas de direito privado prestadoras de serviço público, assegurado o direito de regresso contra o agente nos casos de dolo ou culpa.', 'impede a ação regressiva contra o agente.', 'não admite excludentes, por adotar a teoria do risco integral.'], a: 2, e: 'Art. 37, § 6º: responsabilidade objetiva (risco administrativo, que admite excludentes) das pessoas de direito público e das de direito privado prestadoras de serviço público, com regresso contra o agente por dolo ou culpa.' },
    { top: 14, q: 'Nos termos da Lei 14.133/2021, a modalidade de licitação obrigatória para a aquisição de bens e serviços comuns é', o: ['a concorrência.', 'o pregão.', 'a tomada de preços.', 'o convite.', 'o diálogo competitivo.'], a: 1, e: 'Art. 29: o pregão é adotado sempre que o objeto possuir padrões de desempenho e qualidade que possam ser objetivamente definidos pelo edital (bens e serviços comuns). Tomada de preços e convite não existem na Lei 14.133.' },
    { top: 14, q: 'A contratação de serviço técnico especializado de natureza predominantemente intelectual, com profissional ou empresa de notória especialização, é hipótese de', o: ['dispensa de licitação.', 'licitação dispensada.', 'inexigibilidade de licitação.', 'diálogo competitivo.', 'concurso obrigatório.'], a: 2, e: 'Art. 74, III: inexigibilidade, por inviabilidade de competição (vedada para serviços de publicidade e divulgação). A dispensa (art. 75) ocorre quando a competição é possível, mas a lei a afasta.' },
    { top: 14, q: 'Considere: I. Na Lei 14.133/2021, em regra, a fase de julgamento precede a de habilitação. II. A declaração de inidoneidade impede o responsável de licitar ou contratar no âmbito de todos os entes federativos. III. É permitida a combinação de modalidades de licitação, desde que motivada. Está correto o que se afirma em', o: ['I, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I e III, apenas.', 'I, II e III.'], a: 1, e: 'I: art. 17 (a inversão é exceção motivada). II: art. 156, § 5º (prazo de 3 a 6 anos). III está errada: o art. 28, § 2º, veda a criação de outras modalidades e a combinação das existentes.' },
    { top: 15, q: 'De acordo com a Constituição Federal, compete à União, aos Estados e ao Distrito Federal legislar concorrentemente sobre', o: ['direito civil e comercial.', 'direito penal e processual.', 'direito tributário, financeiro e econômico.', 'desapropriação.', 'trânsito e transporte.'], a: 2, e: 'Art. 24, I. Direito civil, comercial, penal, processual, desapropriação e trânsito são competências privativas da União (art. 22).' },
    { top: 15, q: 'Uma medida provisória que majore o ICMS', o: ['produz efeitos imediatamente, por ser o ICMS imposto extrafiscal.', 'é inconstitucional, pois o ICMS é de competência estadual e não pode ser majorado por medida provisória federal.', 'produz efeitos no exercício seguinte, se convertida em lei até o fim do exercício da edição.', 'depende de aprovação por maioria absoluta.', 'pode ser editada pelo Presidente da República em caso de relevância e urgência.'], a: 1, e: 'A União não tem competência sobre o ICMS (art. 155, II): uma MP federal não pode majorá-lo. Nos Estados cuja Constituição prevê medida provisória, o STF admite que o Governador a edite, observadas as regras do art. 62; a majoração do ICMS, de todo modo, é matéria do próprio Estado.' },
    { top: 15, q: 'Segundo a Constituição Federal, a súmula vinculante', o: ['pode ser aprovada por maioria simples do STF.', 'vincula o Poder Legislativo no exercício da função legislativa.', 'é aprovada por dois terços dos membros do STF e vincula os demais órgãos do Judiciário e a administração pública direta e indireta.', 'só vincula a administração pública federal.', 'não admite reclamação ao STF em caso de descumprimento.'], a: 2, e: 'Art. 103-A: decisão de 2/3 dos membros, após reiteradas decisões sobre matéria constitucional; efeito vinculante em relação ao Judiciário e à administração direta e indireta de todas as esferas; descumprimento enseja reclamação. Não vincula o Legislativo na função de legislar.' }
  ].forEach(function (q) { adm.questoes.push(FX(q)); });
  DB.add(adm);
})();
