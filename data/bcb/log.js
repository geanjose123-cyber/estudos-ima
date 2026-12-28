/* Banco Central (Técnico) — Gestão Logística e Patrimonial: recursos materiais, nível de serviço e ética;
   previsão de demanda e reposição de estoques; compras e contratações; armazenagem; administração patrimonial;
   documentação. Chamado no fim de BCB.gestao (data/bcb/gestao.js). */
(function () {
  var AT = window.ATRE;
  var LOCAL = /Municip|Vereador|Porto Alegre|Lei Orgânica|Câmara Municipal|do RS\b|gaúch/i;
  var semLocal = function (q) { return !LOCAL.test(q.q + ' ' + q.o.join(' ')); };
  var semLocalC = function (c) { return !LOCAL.test(c.f + ' ' + c.v); };

  window.BCB.logistica = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;

    nova('log', { t: '1. Recursos materiais e patrimoniais: definição e objetivos; nível de serviço; ética na administração de materiais', html: `
  <h3>Recursos materiais e patrimoniais</h3>
  <ul><li><b>Recursos materiais</b>: itens que a organização consome ou usa em suas atividades — sobretudo os <b>materiais de consumo</b>, que formam os estoques (papel, toner, peças de reposição, material de limpeza).</li>
  <li><b>Recursos patrimoniais</b>: bens duráveis que compõem o <b>ativo imobilizado</b> — imóveis, instalações, máquinas, equipamentos, veículos, mobiliário — e são usados por vários anos (material permanente).</li>
  <li><b>Administração de materiais</b>: garantir o material <b>certo</b>, na <b>quantidade</b> certa, no <b>local</b> certo, no <b>momento</b> certo, com a <b>qualidade</b> certa e ao <b>menor custo</b> total, sem interromper as atividades.</li>
  <li><b>Objetivos</b>: preço baixo, alto giro de estoques (pouco capital parado), baixo custo de aquisição e de posse, continuidade do fornecimento, qualidade consistente, bom relacionamento com fornecedores e registros confiáveis.</li>
  <li><b>Funções</b> (como no edital): <b>suprimento</b> (previsão, reposição e compras), <b>armazenagem</b> (receber, classificar, guardar e distribuir), <b>administração patrimonial</b> (controlar o imobilizado) e <b>documentação</b>.</li>
  <li><b>Conflito clássico</b>: a área financeira quer estoque <b>baixo</b> (menos capital parado); os usuários querem estoque <b>alto</b> (nunca faltar); compras quer lotes <b>grandes</b> (desconto). Cabe à administração de materiais equilibrar esses interesses.</li>
  <li><b>Logística</b>: planejar, executar e controlar o fluxo e a armazenagem eficientes de materiais e de informações, da origem ao ponto de consumo, para atender às necessidades do usuário.</li></ul>
  <h3>Nível de serviço</h3>
  <p>Mede quanto o sistema logístico atende ao usuário. As três dimensões do edital:</p>
  <div class="tw"><table><tr><th>Dimensão</th><th>Pergunta</th><th>Indicador típico</th></tr>
  <tr><td><b>Atendimento</b> (disponibilidade)</td><td>o material estava disponível quando pedido?</td><td><b>nível de atendimento</b> = pedidos atendidos ÷ pedidos recebidos; índice de ruptura (falta)</td></tr>
  <tr><td><b>Pontualidade</b></td><td>chegou no prazo prometido?</td><td>% de entregas no prazo; tempo médio de ciclo do pedido</td></tr>
  <tr><td><b>Flexibilidade</b></td><td>consegue atender a pedidos urgentes, fora do padrão ou a mudanças?</td><td>tempo de resposta a pedidos especiais</td></tr></table></div>
  <ul><li>Outras dimensões: confiabilidade (consistência), qualidade (sem avarias, item correto) e informação ao usuário.</li>
  <li><b>Trade-off</b>: aumentar o nível de serviço exige mais estoque de segurança e mais custo. Nível de 100% é, em geral, <b>antieconômico</b>: busca-se o nível adequado à criticidade de cada item (itens críticos — classe Z — merecem nível mais alto).</li></ul>
  <h3>Ética na administração de materiais</h3>
  <ul><li>Lida com dinheiro público e com fornecedores interessados: exige <b>impessoalidade</b>, <b>isonomia</b> entre fornecedores, <b>probidade</b> e <b>transparência</b>.</li>
  <li>Condutas vedadas: receber presentes ou vantagens de fornecedores; <b>direcionar</b> a especificação para uma marca ou um fornecedor sem justificativa técnica; <b>fracionar</b> a despesa para fugir da modalidade de licitação ou cair na dispensa por valor; revelar o conteúdo de propostas sigilosas; atestar entrega que não ocorreu; usar bens públicos para fins particulares.</li>
  <li><b>Lei 14.133/2021</b>: o agente público não pode admitir cláusulas que restrinjam a competição ou estabelecer preferências impertinentes (art. 9º); os agentes da contratação devem ser, preferencialmente, servidores efetivos e não podem ser cônjuges ou parentes de licitantes ou contratados (art. 7º); vale a <b>segregação de funções</b> — quem pede, quem compra, quem recebe e quem paga não devem ser a mesma pessoa.</li>
  <li><b>Conflito de interesses</b> (Lei 12.813/2013): o servidor não pode atuar em favor de interesse privado, nem usar informação privilegiada, nem receber presente de quem tenha interesse em decisão sua.</li>
  <li><b>Sustentabilidade</b>: o desenvolvimento nacional sustentável é princípio das licitações — critérios ambientais nas especificações, logística reversa e descarte adequado.</li></ul>`,
      links: [['Videoaulas: administração de materiais', YT('administração de materiais nível de serviço concurso')]] }, [
      { q: 'O conjunto de atividades que busca disponibilizar o material certo, na quantidade certa, no local e no momento certos, com qualidade e ao menor custo, caracteriza a', o: ['administração patrimonial.', 'administração de materiais.', 'auditoria interna.', 'gestão de documentos.', 'contabilidade de custos.'], a: 1, e: 'É a definição clássica de administração de materiais, que reúne suprimento, armazenagem e distribuição.' },
      { q: 'Em um almoxarifado, de 500 requisições recebidas no mês, 470 foram atendidas integralmente no ato. O nível de atendimento foi de', o: ['6%.', '47%.', '90%.', '94%.', '97%.'], a: 3, e: '470 ÷ 500 = 0,94 = 94%. Os 6% restantes medem a ruptura (falta de material).' },
      { q: 'Sobre o nível de serviço logístico, assinale a afirmativa correta.', o: ['Deve ser sempre de 100%, qualquer que seja o custo.', 'Aumentar o nível de serviço costuma exigir mais estoque e elevar os custos, por isso se busca o nível adequado à criticidade de cada item.', 'A flexibilidade é a capacidade de entregar sempre no mesmo prazo.', 'A pontualidade mede a quantidade de itens em estoque.', 'O nível de serviço não se relaciona com o estoque de segurança.'], a: 1, e: 'Há trade-off entre nível de serviço e custo. Flexibilidade é atender a pedidos fora do padrão; pontualidade, cumprir o prazo; o estoque de segurança é o principal meio de elevar a disponibilidade.' },
      { q: 'Um servidor dividiu a compra anual de um mesmo material em várias aquisições pequenas, todas abaixo do limite de dispensa por valor, para evitar a licitação. Essa conduta', o: ['é recomendada, por dar mais agilidade.', 'configura fracionamento indevido da despesa, vedado pela legislação e contrário à ética na administração de materiais.', 'é permitida se o fornecedor for sempre o mesmo.', 'é obrigatória para materiais de consumo.', 'só é irregular em obras de engenharia.'], a: 1, e: 'O fracionamento para fugir da modalidade adequada ou enquadrar-se em dispensa é vedado (Lei 14.133, art. 75, § 1º, manda somar as despesas do mesmo ramo no exercício). O planejamento (PCA) ajuda a evitá-lo.' },
      { q: 'A segregação de funções nas contratações públicas significa', o: ['concentrar em um único servidor todas as etapas da compra, para maior controle.', 'evitar que as funções mais suscetíveis a riscos, como solicitar, contratar, receber e pagar, fiquem com a mesma pessoa.', 'separar os fornecedores por região.', 'impedir que servidores efetivos participem das licitações.', 'dispensar a fiscalização dos contratos.'], a: 1, e: 'Princípio do art. 5º da Lei 14.133 e regra do art. 7º, § 1º: reduz a chance de erro e de fraude ocultos.' }
    ], [
      ['Administração de materiais: os "certos"', 'Material certo, quantidade certa, local certo, momento certo, qualidade certa, menor custo.'],
      ['Nível de serviço: dimensões do edital', '**Atendimento** (disponibilidade), **pontualidade** (prazo) e **flexibilidade** (pedidos fora do padrão).'],
      ['Nível de atendimento', 'Pedidos atendidos ÷ pedidos recebidos. O restante é ruptura (falta).'],
      ['Ética em materiais: duas condutas vedadas', '**Direcionar** a especificação para uma marca e **fracionar** a despesa para fugir da licitação.']
    ]);

    nova('log', { t: '2. Função suprimento: previsão da demanda; reposição de estoques, estoque de segurança e ponto de pedido; economicidade', html: `
  <h3>Previsão da demanda</h3>
  <ul><li><b>Métodos qualitativos</b>: opinião de especialistas, método <b>Delphi</b> (rodadas anônimas de especialistas até o consenso), pesquisa com usuários, analogia. Úteis quando não há histórico.</li>
  <li><b>Métodos quantitativos</b> (séries temporais): usam o histórico de consumo. Componentes da série: <b>tendência</b>, <b>sazonalidade</b> (padrão que se repete no ano), ciclo e variação aleatória.</li></ul>
  <div class="tw"><table><tr><th>Método</th><th>Como calcula</th><th>Exemplo (consumo: jan 100, fev 120, mar 110, abr 130)</th></tr>
  <tr><td><b>Último período</b> (ingênuo)</td><td>a previsão é o último consumo</td><td>maio = 130</td></tr>
  <tr><td><b>Média aritmética</b></td><td>média de todo o histórico</td><td>(100 + 120 + 110 + 130) ÷ 4 = 115</td></tr>
  <tr><td><b>Média móvel</b> (n períodos)</td><td>média dos n últimos; a cada mês, entra o novo e sai o mais antigo</td><td>3 meses: (120 + 110 + 130) ÷ 3 = 120</td></tr>
  <tr><td><b>Média móvel ponderada</b></td><td>pesos maiores para os períodos recentes (soma dos pesos = 1)</td><td>pesos 0,2 / 0,3 / 0,5: 24 + 33 + 65 = 122</td></tr>
  <tr><td><b>Suavização (ajustamento) exponencial</b></td><td>P<sub>nova</sub> = P<sub>anterior</sub> + α × (real − P<sub>anterior</sub>), com 0 &lt; α &lt; 1</td><td>previsão de abr = 115, real 130, α = 0,2: 115 + 0,2 × 15 = 118</td></tr>
  <tr><td><b>Mínimos quadrados</b> (regressão)</td><td>reta de tendência y = a + bx ajustada aos dados</td><td>quando há crescimento ou queda consistente</td></tr></table></div>
  <p>Quanto maior o α, mais a previsão reage aos dados recentes; quanto maior o n da média móvel, mais "suave" e lenta ela fica.</p>
  <h3>Reposição de estoques</h3>
  <ul><li><b>Estoque de segurança (ES)</b> ou mínimo: protege contra <b>aumento do consumo</b> e <b>atraso na entrega</b>. Quanto maior o nível de serviço desejado e a incerteza, maior o ES.</li>
  <li><b>Ponto de pedido (PP)</b>: nível de estoque em que se deve emitir novo pedido. <b>PP = consumo médio × tempo de reposição + ES</b>. Ex.: consumo de 20 un./dia, reposição em 10 dias, ES de 50 → PP = 250 unidades.</li>
  <li><b>Tempo de reposição</b> (lead time): da emissão do pedido até o material estar disponível — inclui preparar o pedido, o fornecedor produzir e entregar e o recebimento e a conferência.</li>
  <li><b>Estoque máximo</b> = ES + lote de compra. <b>Estoque médio</b> = ES + lote ÷ 2.</li>
  <li><b>Sistema de revisão contínua</b> (ponto de pedido, "máximos e mínimos"): quantidade fixa, intervalo variável. <b>Revisão periódica</b>: intervalo fixo (ex.: todo mês), quantidade variável — pede-se o necessário para voltar ao máximo.</li>
  <li><b>Lote econômico de compra (LEC)</b>: equilibra o custo de <b>pedir</b> (cada pedido tem custo administrativo) e o de <b>manter</b> estoque (capital, espaço, seguro, perdas). LEC = √(2 × D × C<sub>p</sub> ÷ C<sub>m</sub>), com D = demanda anual, C<sub>p</sub> = custo por pedido, C<sub>m</sub> = custo anual de manter uma unidade. No LEC, custo total de pedir = custo total de manter.</li>
  <li><b>Giro do estoque</b> = consumo no período ÷ estoque médio. <b>Cobertura</b> = estoque ÷ consumo médio diário (em quantos dias o estoque acaba). Giro alto = pouco capital parado.</li>
  <li><b>Just in time / kanban</b>: estoques mínimos, reposição puxada pelo consumo, exige fornecedores confiáveis.</li></ul>
  <h3>Compras e economicidade na função suprimento</h3>
  <ul><li><b>Economicidade</b> é obter o resultado ao <b>menor custo total</b>, não só ao menor preço: considerar custos de posse, manutenção, consumo de energia, durabilidade e descarte — o <b>custo do ciclo de vida</b> (Lei 14.133, art. 11, I, e art. 34, § 1º).</li>
  <li>Compras urgentes e sem planejamento custam mais; o <b>Plano de Contratações Anual (PCA)</b>, a padronização, as compras compartilhadas e o sistema de registro de preços aumentam a escala e reduzem custos.</li>
  <li>Ciclo de compras: requisição → especificação → pesquisa de preços → seleção do fornecedor (licitação ou contratação direta) → contrato ou empenho → acompanhamento da entrega → recebimento.</li></ul>`,
      links: [['Videoaulas: previsão de demanda e ponto de pedido', YT('previsão de demanda média móvel ponto de pedido estoque de segurança concurso')]] }, [
      { q: 'Um almoxarifado consome, em média, 30 unidades de um item por dia. O tempo de reposição é de 8 dias e o estoque de segurança é de 60 unidades. O ponto de pedido é de', o: ['240 unidades.', '270 unidades.', '300 unidades.', '360 unidades.', '420 unidades.'], a: 2, e: 'PP = consumo médio × tempo de reposição + ES = 30 × 8 + 60 = 300.' },
      { q: 'O consumo mensal de um material foi: janeiro 80, fevereiro 90, março 100 e abril 110. Pela média móvel de 3 meses, a previsão para maio é de', o: ['90.', '95.', '100.', '105.', '110.'], a: 2, e: 'Média dos 3 últimos meses: (90 + 100 + 110) ÷ 3 = 100.' },
      { q: 'Pelo método da suavização exponencial, com coeficiente α = 0,3, uma previsão de 200 unidades para um mês em que o consumo real foi de 250 unidades gera, para o mês seguinte, a previsão de', o: ['200.', '215.', '225.', '235.', '250.'], a: 1, e: 'P = 200 + 0,3 × (250 − 200) = 200 + 15 = 215.' },
      { q: 'Sobre o estoque de segurança, assinale a afirmativa correta.', o: ['Serve para atender ao consumo normal entre dois pedidos.', 'Protege contra variações no consumo e atrasos na entrega, e tende a crescer quanto maior o nível de serviço desejado.', 'Deve ser sempre igual a zero na administração pública.', 'Não interfere no cálculo do ponto de pedido.', 'Corresponde ao lote econômico de compra.'], a: 1, e: 'O ES absorve incertezas (consumo e prazo). Entra no cálculo do PP (PP = C × TR + ES) e do estoque máximo (ES + lote).' },
      { q: 'Um item tem consumo anual de 1.200 unidades e estoque médio de 100 unidades. O giro anual do estoque e a cobertura aproximada são, respectivamente,', o: ['12 vezes e 1 mês.', '10 vezes e 36 dias.', '6 vezes e 2 meses.', '12 vezes e 12 meses.', '1,2 vez e 10 meses.'], a: 0, e: 'Giro = 1.200 ÷ 100 = 12 vezes no ano. Cobertura = 12 meses ÷ 12 = 1 mês (o estoque médio dura cerca de 30 dias).' },
      { q: 'O lote econômico de compra é a quantidade que', o: ['maximiza o desconto do fornecedor, independentemente do custo de estocagem.', 'minimiza a soma dos custos de fazer pedidos e de manter estoques.', 'elimina a necessidade de estoque de segurança.', 'corresponde ao consumo de um ano.', 'é sempre igual ao ponto de pedido.'], a: 1, e: 'No LEC, o custo total (pedir + manter) é mínimo; nesse ponto, os dois custos se igualam.' }
    ], [
      ['Ponto de pedido', '**PP = consumo médio × tempo de reposição + estoque de segurança.**'],
      ['Estoque máximo e estoque médio', 'Máximo = ES + lote. Médio = ES + lote ÷ 2.'],
      ['Média móvel × suavização exponencial', '**Média móvel**: média dos n últimos períodos. **Suavização exponencial**: P nova = P anterior + α × (real − P anterior).'],
      ['Giro × cobertura', '**Giro** = consumo ÷ estoque médio. **Cobertura** = estoque ÷ consumo diário (em dias).'],
      ['Lote econômico de compra', 'Minimiza custo de pedir + custo de manter. LEC = √(2·D·Cp ÷ Cm).']
    ]);

    pega('log', 3, 'assess', 'adm', 7, { titulo: 'Compras e contratações: princípios, modalidades e critérios de julgamento; seleção de fornecedores; registro de preços e pregão eletrônico', filtro: semLocal, filtroC: semLocalC,
      troca: [['<h3>Pregão: da Lei 10.520/2002 à Lei 14.133/2021</h3>', '<h3>Pregão na Lei 14.133/2021</h3>'], ['O edital de 2022 ainda citava a Lei 10.520/2002, que foi revogada (fim da transição em 30/12/2023). ', 'A Lei 10.520/2002 (antiga lei do pregão) foi revogada (fim da transição em 30/12/2023). ']], html: `
  <h3>Seleção de fornecedores e propostas</h3>
  <ul><li><b>Habilitação</b> (art. 62): <b>jurídica</b> (existência e capacidade da empresa), <b>técnica</b> (aptidão para o objeto: atestados, equipe), <b>fiscal, social e trabalhista</b> (regularidade com tributos, FGTS e débitos trabalhistas) e <b>econômico-financeira</b> (capacidade de cumprir o contrato: balanço, índices).</li>
  <li><b>Julgamento das propostas</b>: pelo critério do edital (menor preço, maior desconto, técnica e preço...). Propostas com preço <b>inexequível</b> são desclassificadas — em obras e serviços de engenharia, presume-se inexequível o valor inferior a <b>75%</b> do orçado pela Administração (art. 59, § 4º).</li>
  <li><b>Cadastro e pré-qualificação</b>: registro cadastral unificado no PNCP (art. 87) e pré-qualificação de licitantes ou de bens (art. 80), que agilizam as compras.</li>
  <li><b>Avaliação de fornecedores</b>: registrar o desempenho na execução (qualidade, prazo, atendimento) — o contratante emite documento de avaliação do desempenho do contratado, que fica no registro cadastral (art. 88, § 3º).</li></ul>
  <h3>Sistema de registro de preços (SRP) — arts. 82 a 86</h3>
  <ul><li>Conjunto de procedimentos para o <b>registro formal de preços</b> para <b>contratações futuras</b>, quando não se sabe exatamente a quantidade ou o momento: compras frequentes, entregas parceladas, atendimento a vários órgãos.</li>
  <li>Feito por <b>pregão ou concorrência</b> (ou por contratação direta, nos casos da lei); gera a <b>ata de registro de preços</b>, com validade de <b>1 ano, prorrogável por igual período</b> se comprovado que o preço é vantajoso.</li>
  <li>A ata <b>não obriga</b> a Administração a contratar: ela compra quando e quanto precisar, até o limite registrado.</li>
  <li><b>Órgão gerenciador</b> (conduz o procedimento), <b>participantes</b> (entram desde o início) e <b>não participantes</b> (aderem depois — "carona"), com limites: cada adesão até <b>50%</b> dos quantitativos de cada item e, no total, até o <b>dobro</b> do registrado.</li></ul>
  <h3>Pregão eletrônico</h3>
  <ul><li>Para bens e serviços <b>comuns</b>; critério <b>menor preço</b> ou <b>maior desconto</b>. Licitações são <b>preferencialmente eletrônicas</b>; a forma presencial exige motivação e gravação da sessão (art. 17, § 2º).</li>
  <li>Sessão: propostas iniciais → <b>lances</b> sucessivos (modo aberto, fechado ou combinado) → negociação do pregoeiro com o primeiro colocado → aceitação da proposta → habilitação do vencedor → recurso (intenção manifestada na sessão; razões em 3 dias úteis) → adjudicação e homologação.</li>
  <li>Divulgação obrigatória no <b>Portal Nacional de Contratações Públicas (PNCP)</b>.</li></ul>` });
    mais('log', 3, [
      { q: 'Sobre o sistema de registro de preços, na Lei 14.133/2021, assinale a afirmativa correta.', o: ['A ata de registro de preços obriga a Administração a adquirir todo o quantitativo registrado.', 'A ata de registro de preços tem validade de 1 ano, prorrogável por igual período, desde que comprovado o preço vantajoso.', 'O registro de preços só pode ser feito na modalidade leilão.', 'A adesão de órgãos não participantes é ilimitada.', 'O SRP é vedado para compras frequentes.'], a: 1, e: 'Art. 84: vigência de 1 ano, prorrogável por igual período. A ata não obriga a contratar; o SRP é feito por pregão ou concorrência; a adesão ("carona") tem limites de 50% por órgão e o dobro no total.' },
      { q: 'Na habilitação de licitantes, a comprovação de regularidade perante a Fazenda, o FGTS e a Justiça do Trabalho refere-se à habilitação', o: ['jurídica.', 'técnica.', 'fiscal, social e trabalhista.', 'econômico-financeira.', 'ambiental.'], a: 2, e: 'Art. 68 da Lei 14.133. A jurídica comprova a existência da empresa; a técnica, a aptidão; a econômico-financeira, a capacidade de suportar o contrato.' }
    ]);

    pega('log', 4, 'assess', 'admg', 6, { titulo: 'Função armazenagem: especificação, classificação e codificação; classificação ABC; estocagem e movimentação; recebimento; inventário e acurácia; avaliação e custos dos estoques', filtro: semLocal, filtroC: semLocalC,
      troca: [[' — em Porto Alegre, também LO, art. 12', '']], html: `
  <h3>Classificação, especificação e codificação</h3>
  <ul><li><b>Classificar</b> é agrupar os materiais por características comuns (por tipo, aplicação, valor, criticidade, perecibilidade). Atributos de uma boa classificação: <b>abrangência</b>, <b>flexibilidade</b> e <b>praticidade</b>.</li>
  <li>Etapas: <b>identificação</b> (análise das características do item) → <b>especificação</b> (descrição precisa e completa: nome, características físicas, dimensões, normas técnicas, unidade) → <b>classificação</b> (agrupamento) → <b>codificação</b> (código que identifica o item sem ambiguidade) → <b>catalogação</b> (catálogo de materiais).</li>
  <li>Codificação <b>alfabética</b>, <b>alfanumérica</b> ou <b>numérica</b> (a mais usada; no Federal Supply Classification, grupo + classe + número de identificação). No governo federal, o <b>CATMAT</b> (materiais) e o <b>CATSER</b> (serviços) padronizam a descrição dos itens. Código de barras e RFID agilizam o controle.</li>
  <li><b>Especificação correta</b> evita compras erradas e direcionamento: descreve o desempenho e a qualidade necessários, sem marca (salvo justificativa técnica).</li></ul>
  <h3>Estocagem, movimentação e embalagens</h3>
  <ul><li>Técnicas de estocagem: <b>carga unitária</b> (agrupar volumes em pallets para mover de uma vez), <b>caixas e gavetas</b> (itens pequenos), <b>prateleiras</b>, <b>porta-pallets</b>, <b>empilhamento</b> (respeitando o limite de peso e a estabilidade), <b>raques</b> (itens longos: tubos, barras) e <b>containers</b>.</li>
  <li>Princípios do layout: itens de <b>maior giro</b> perto da expedição; pesados embaixo; aproveitamento vertical; corredores livres; <b>endereçamento</b> (rua, prateleira, nível, posição) para localizar rapidamente.</li>
  <li><b>Movimentação</b>: reduzir distâncias e manuseios (cada manuseio adiciona custo e risco de avaria), usar equipamentos adequados (paleteiras, empilhadeiras, esteiras), fluxo em linha.</li>
  <li><b>Embalagens de proteção</b>: protegem contra choque, umidade, poeira e corrosão, facilitam o manuseio e identificam o conteúdo; embalagem primária (contato com o produto), secundária e de transporte.</li></ul>
  <h3>Inventário físico e acurácia</h3>
  <ul><li><b>Inventário</b>: contagem física dos itens e comparação com os registros. <b>Geral</b> (todos os itens, de uma vez, em geral anual) ou <b>rotativo</b> (grupos de itens ao longo do ano — itens A contados mais vezes; não paralisa o almoxarifado).</li>
  <li><b>Acurácia</b> = itens com registro correto ÷ itens contados (ou valor correto ÷ valor total). Ex.: 190 de 200 itens corretos → <b>95%</b>. As diferenças devem ser analisadas (erro de registro, perda, furto) antes do ajuste.</li></ul>
  <h3>Avaliação financeira dos estoques</h3>
  <div class="tw"><table><tr><th>Método</th><th>Como valora as saídas</th><th>Efeito em alta de preços</th></tr>
  <tr><td><b>PEPS</b> (FIFO)</td><td>pelo custo das <b>primeiras</b> entradas</td><td>saídas mais baratas; estoque final a preços recentes (maior)</td></tr>
  <tr><td><b>UEPS</b> (LIFO)</td><td>pelo custo das <b>últimas</b> entradas</td><td>saídas mais caras; estoque final menor (não aceito pela legislação fiscal brasileira nem pelas normas contábeis)</td></tr>
  <tr><td><b>Custo médio ponderado</b></td><td>a cada entrada, recalcula o custo médio (valor total ÷ quantidade)</td><td>intermediário — <b>método adotado no setor público</b> (Lei 4.320, art. 106, III: preço médio ponderado das compras)</td></tr></table></div>
  <p>Ex.: estoque de 100 un. a R$ 10; entram 100 un. a R$ 12. Custo médio = (1.000 + 1.200) ÷ 200 = <b>R$ 11</b>. Saída de 50 un.: R$ 550 (média), R$ 500 (PEPS) ou R$ 600 (UEPS).</p>
  <h3>Custos na função armazenagem</h3>
  <ul><li><b>Custo de armazenagem (de manter estoque)</b>: capital empatado (custo de oportunidade), espaço (aluguel, depreciação do prédio), pessoal, equipamentos, seguro, energia, perdas por obsolescência, deterioração, furto e avaria.</li>
  <li>Costuma ser expresso como uma taxa sobre o valor médio do estoque: <b>custo de armazenagem = estoque médio × preço unitário × taxa de armazenagem × tempo</b>.</li></ul>` });
    mais('log', 4, [
      { q: 'Um almoxarifado tinha 100 unidades de um item a R$ 10,00 cada e recebeu mais 300 unidades a R$ 14,00 cada. Pelo custo médio ponderado, o valor unitário do estoque passa a ser de', o: ['R$ 11,00.', 'R$ 12,00.', 'R$ 13,00.', 'R$ 13,50.', 'R$ 14,00.'], a: 2, e: '(100 × 10 + 300 × 14) ÷ 400 = (1.000 + 4.200) ÷ 400 = 5.200 ÷ 400 = R$ 13,00.' },
      { q: 'No inventário de um almoxarifado, foram contados 250 itens, e 235 tinham saldo físico igual ao registrado no sistema. A acurácia dos estoques foi de', o: ['6%.', '85%.', '90%.', '94%.', '98%.'], a: 3, e: 'Acurácia = 235 ÷ 250 = 0,94 = 94%.' },
      { q: 'O inventário em que os itens são contados por grupos, em datas programadas ao longo do ano, com maior frequência para os itens de maior valor, sem paralisar o almoxarifado, é o inventário', o: ['geral.', 'rotativo.', 'de extinção.', 'inicial.', 'por amostragem única anual.'], a: 1, e: 'Inventário rotativo: distribui as contagens no ano (itens A mais vezes). O geral conta tudo de uma vez, normalmente com o almoxarifado parado.' },
      { q: 'Na especificação de um material a ser comprado por órgão público, recomenda-se', o: ['indicar sempre a marca preferida do usuário.', 'descrever as características de desempenho e qualidade necessárias de forma precisa, sem indicar marca, salvo justificativa técnica.', 'usar descrições genéricas, para ampliar a liberdade do fornecedor.', 'copiar a descrição do catálogo de um único fabricante.', 'deixar a especificação a cargo do vencedor da licitação.'], a: 1, e: 'Especificação precisa e sem direcionamento garante a competição e evita compras inadequadas. A Lei 14.133 (art. 41) só admite indicar marca em hipóteses justificadas.' },
      { q: 'Em período de preços crescentes, o método de avaliação de estoques que atribui às saídas o custo das primeiras entradas (PEPS) resulta em', o: ['estoque final avaliado a preços mais antigos.', 'custo das saídas mais alto que pelo UEPS.', 'estoque final avaliado a preços mais recentes e custo das saídas menor.', 'mesmo resultado do custo médio ponderado.', 'estoque final igual a zero.'], a: 2, e: 'No PEPS saem primeiro os itens mais antigos (mais baratos); o estoque final fica com os preços recentes (mais altos).' }
    ], [
      ['PEPS × UEPS × custo médio', '**PEPS**: saídas pelas primeiras entradas. **UEPS**: pelas últimas (não aceito no Brasil). **Custo médio ponderado**: recalculado a cada entrada — o do setor público (Lei 4.320, art. 106).'],
      ['Inventário geral × rotativo', '**Geral**: tudo de uma vez (anual). **Rotativo**: grupos ao longo do ano, itens A mais vezes, sem parar o almoxarifado.'],
      ['Acurácia dos estoques', 'Itens com registro correto ÷ itens contados.'],
      ['Etapas da classificação de materiais', 'Identificação → especificação → classificação → codificação → catalogação.']
    ]);

    nova('log', { t: '5. Administração patrimonial: ativo imobilizado; controle, depreciação, tombamento e baixa; imóveis, serviços gerais e manutenção (preventiva, corretiva e preditiva)', html: `
  <h3>Ativo imobilizado</h3>
  <ul><li>Bens <b>tangíveis</b> mantidos para uso na prestação de serviços ou para fins administrativos, com expectativa de uso por <b>mais de um exercício</b>: imóveis, instalações, máquinas, equipamentos de informática, veículos, móveis.</li>
  <li><b>Reconhecimento</b> (normas contábeis do setor público): quando é provável que o bem gere benefícios econômicos futuros ou <b>potencial de serviços</b> e seu custo pode ser medido com confiabilidade. Registra-se pelo <b>custo de aquisição ou construção</b> (preço + gastos para colocá-lo em funcionamento: frete, instalação); bens recebidos em doação, pelo valor justo.</li>
  <li><b>Gastos posteriores</b>: os que aumentam a vida útil ou a capacidade (reforma, ampliação) somam-se ao custo do bem; a manutenção de rotina é despesa do período.</li>
  <li>Material <b>permanente × de consumo</b> (critérios da Portaria STN 448/2002): é de consumo o que perde a identidade ou tem durabilidade limitada a cerca de <b>2 anos</b>, por <b>durabilidade, fragilidade, perecibilidade, incorporabilidade</b> ou <b>transformabilidade</b>.</li></ul>
  <h3>Administração e controle do patrimônio</h3>
  <ul><li><b>Recebimento e incorporação</b>: conferido o bem, registra-se a entrada no sistema patrimonial e na contabilidade.</li>
  <li><b>Tombamento</b>: registro do bem permanente com um <b>número de patrimônio</b> (plaqueta, etiqueta ou código de barras). <b>Carga patrimonial</b>: o bem fica sob a responsabilidade de um servidor (agente responsável), formalizada em <b>termo de responsabilidade</b>.</li>
  <li><b>Movimentação</b>: transferência entre unidades sempre registrada, com novo termo. <b>Inventário anual</b> e, ainda, inicial, de transferência (troca de responsável), de extinção ou transformação da unidade e eventual.</li>
  <li><b>Baixa patrimonial</b>: retirada do bem do patrimônio por <b>alienação</b> (venda — em regra por <b>leilão</b> —, permuta, doação), inservibilidade, extravio, furto, roubo ou sinistro (com apuração de responsabilidade, por sindicância ou processo administrativo quando houver indício de culpa). Bens <b>inservíveis</b> classificam-se como <b>ociosos</b> (em condições de uso, mas sem aproveitamento), <b>recuperáveis</b> (o conserto custa até 50% do valor de mercado), <b>antieconômicos</b> (manutenção cara ou rendimento precário) e <b>irrecuperáveis</b> (sem condições de uso). No Executivo federal, o Decreto 9.373/2018 trata da destinação dos bens inservíveis.</li></ul>
  <h3>Depreciação, amortização e exaustão</h3>
  <div class="tw"><table><tr><th>Termo</th><th>Aplica-se a</th></tr>
  <tr><td><b>Depreciação</b></td><td>redução do valor de bens <b>tangíveis</b> pelo uso, desgaste ou obsolescência (máquinas, veículos, prédios)</td></tr>
  <tr><td><b>Amortização</b></td><td>redução do valor de <b>intangíveis</b> com vida útil definida (softwares, licenças, direitos)</td></tr>
  <tr><td><b>Exaustão</b></td><td>recursos naturais explorados (jazidas, florestas)</td></tr></table></div>
  <ul><li><b>Método das quotas constantes (linear)</b>, o mais usado: <b>depreciação anual = (custo − valor residual) ÷ vida útil</b>. Ex.: veículo de R$ 100.000, residual de R$ 20.000, vida útil de 5 anos → R$ 16.000 por ano; após 2 anos, valor contábil = 100.000 − 32.000 = <b>R$ 68.000</b>.</li>
  <li>Outros métodos: soma dos dígitos (depreciação maior nos primeiros anos) e unidades produzidas (pelo uso).</li>
  <li><b>Terrenos não se depreciam</b>; bens de valor cultural e histórico, em regra, também não. A depreciação começa quando o bem está em condições de uso.</li>
  <li><b>Reavaliação</b> (ajuste ao valor justo) e <b>redução ao valor recuperável</b> (impairment, quando o bem vale menos que o registrado) mantêm o valor contábil realista.</li></ul>
  <h3>Imóveis, serviços gerais e manutenção</h3>
  <ul><li><b>Administração de imóveis</b>: cadastro dos imóveis (no governo federal, o SPIUnet, gerido pela Secretaria do Patrimônio da União), ocupação e uso racional dos espaços, contratos de locação, condomínio, segurança predial, acessibilidade, licenças e laudos (bombeiros, elevadores).</li>
  <li><b>Serviços gerais</b>: limpeza, conservação, vigilância, recepção, copa, transporte, telefonia, energia e água — geralmente <b>terceirizados</b>, por contratos de serviços contínuos, com fiscalização de qualidade e de obrigações trabalhistas.</li></ul>
  <div class="tw"><table><tr><th>Manutenção</th><th>Quando</th><th>Exemplo</th></tr>
  <tr><td><b>Corretiva</b></td><td><b>depois</b> da falha (pode ser não planejada ou planejada)</td><td>trocar o compressor quebrado do ar-condicionado</td></tr>
  <tr><td><b>Preventiva</b></td><td>em <b>intervalos programados</b> (tempo ou uso), antes da falha</td><td>limpeza de filtros a cada 3 meses; revisão do gerador a cada 6 meses</td></tr>
  <tr><td><b>Preditiva</b></td><td>conforme a <b>condição</b> medida do equipamento (monitoramento)</td><td>análise de vibração, termografia, análise de óleo — intervém quando os sinais indicam desgaste</td></tr></table></div>
  <p>Sistemas prediais: elétrico, hidrossanitário, climatização (o PMOC — Plano de Manutenção, Operação e Controle — é exigido por lei para sistemas de ar-condicionado de uso coletivo), elevadores, combate a incêndio, cabeamento. A <b>preditiva</b> evita paradas e trocas desnecessárias; a preventiva reduz falhas; a corretiva deve ser exceção nos sistemas críticos.</p>`,
      links: [['Videoaulas: administração patrimonial no setor público', YT('administração patrimonial tombamento depreciação baixa bens setor público')]] }, [
      { q: 'Um equipamento foi adquirido por R$ 50.000,00, com valor residual estimado de R$ 5.000,00 e vida útil de 10 anos. Pelo método linear, a depreciação anual e o valor contábil ao fim do 4º ano são, respectivamente,', o: ['R$ 5.000,00 e R$ 30.000,00.', 'R$ 4.500,00 e R$ 32.000,00.', 'R$ 4.500,00 e R$ 18.000,00.', 'R$ 5.000,00 e R$ 25.000,00.', 'R$ 4.000,00 e R$ 34.000,00.'], a: 1, e: '(50.000 − 5.000) ÷ 10 = 4.500 por ano. Após 4 anos: 4 × 4.500 = 18.000 de depreciação acumulada; valor contábil = 50.000 − 18.000 = 32.000.' },
      { q: 'A manutenção realizada com base no monitoramento das condições do equipamento, como análise de vibração e termografia, intervindo quando os indicadores apontam desgaste, é a manutenção', o: ['corretiva não planejada.', 'preventiva por tempo.', 'preditiva.', 'emergencial.', 'de rotina.'], a: 2, e: 'Preditiva = baseada na condição medida. Preventiva = em intervalos programados. Corretiva = depois da falha.' },
      { q: 'A redução do valor de um software adquirido pelo órgão, com vida útil definida, ao longo do tempo é registrada como', o: ['depreciação.', 'amortização.', 'exaustão.', 'reavaliação.', 'provisão.'], a: 1, e: 'Intangíveis com vida útil definida sofrem amortização. Depreciação é para tangíveis; exaustão, para recursos naturais.' },
      { q: 'Um bem móvel em condições de uso, mas sem aproveitamento no órgão, é classificado, quanto à inservibilidade, como', o: ['irrecuperável.', 'antieconômico.', 'recuperável.', 'ocioso.', 'obsoleto irrecuperável.'], a: 3, e: 'Ocioso: em perfeitas condições, mas sem aproveitamento. Recuperável: conserto viável; antieconômico: manutenção onerosa ou rendimento precário; irrecuperável: sem condições de uso.' },
      { q: 'Sobre o controle patrimonial, assinale a afirmativa correta.', o: ['O tombamento é a baixa do bem do patrimônio.', 'O termo de responsabilidade formaliza a carga patrimonial, isto é, a responsabilidade de um servidor pela guarda e conservação do bem.', 'Terrenos sofrem depreciação anual.', 'Materiais de consumo devem receber número de patrimônio.', 'A troca do servidor responsável por um setor dispensa inventário.'], a: 1, e: 'Tombamento é o registro com número de patrimônio (só para material permanente). Terrenos não se depreciam. Na troca de responsável, faz-se inventário de transferência.' }
    ], [
      ['Depreciação linear', '(Custo − valor residual) ÷ vida útil. Valor contábil = custo − depreciação acumulada. Terreno não deprecia.'],
      ['Depreciação × amortização × exaustão', '**Depreciação**: tangíveis. **Amortização**: intangíveis. **Exaustão**: recursos naturais.'],
      ['Manutenção corretiva × preventiva × preditiva', '**Corretiva**: depois da falha. **Preventiva**: intervalos programados. **Preditiva**: pela condição monitorada (vibração, termografia).'],
      ['Bens inservíveis', 'Ocioso, recuperável, antieconômico e irrecuperável.'],
      ['Tombamento × carga patrimonial', '**Tombamento**: número de patrimônio. **Carga**: responsabilidade do servidor, em termo de responsabilidade.']
    ]);

    pega('log', 6, 'assist', 'trab', 1, { titulo: 'Função documentação: protocolo, distribuição, classificação e arquivamento; sigilo e proteção da documentação; tabela de temporalidade', filtro: semLocal, filtroC: semLocalC, html: `
  <h3>Sigilo e proteção da documentação</h3>
  <ul><li><b>Regra: publicidade</b>; sigilo é exceção (LAI — Lei 12.527/2011). Informações cuja divulgação ponha em risco a segurança da sociedade ou do Estado podem ser <b>classificadas</b>:</li></ul>
  <div class="tw"><table><tr><th>Grau</th><th>Prazo máximo de restrição</th><th>Quem classifica (no Executivo federal)</th></tr>
  <tr><td><b>Ultrassecreta</b></td><td><b>25 anos</b> (prorrogável uma vez)</td><td>Presidente e Vice-Presidente da República, Ministros e autoridades equivalentes, Comandantes das Forças Armadas, chefes de missões diplomáticas no exterior</td></tr>
  <tr><td><b>Secreta</b></td><td><b>15 anos</b></td><td>as anteriores e os titulares de autarquias, fundações, empresas públicas e sociedades de economia mista</td></tr>
  <tr><td><b>Reservada</b></td><td><b>5 anos</b></td><td>as anteriores e quem exerce funções de direção, comando ou chefia de nível DAS 101.5 ou superior (ou equivalente)</td></tr></table></div>
  <ul><li><b>Informações pessoais</b> (intimidade, vida privada, honra e imagem): acesso restrito por até <b>100 anos</b>, independentemente de classificação, salvo consentimento ou hipóteses legais.</li>
  <li><b>Sigilos previstos em outras leis</b> continuam valendo — no Banco Central, por exemplo, o <b>sigilo bancário</b> (LC 105/2001) protege as operações das instituições financeiras e de seus clientes.</li>
  <li><b>Proteção física e lógica</b>: controle de acesso ao arquivo e aos sistemas, registro de quem consultou, cópias de segurança, documentos sigilosos em envelopes lacrados com o grau de sigilo e recibo de entrega, descarte seguro (fragmentação) de documentos eliminados conforme a tabela de temporalidade.</li>
  <li><b>Documento digital</b>: o processo eletrônico (como o SEI no governo federal) exige assinatura eletrônica, níveis de acesso (público, restrito, sigiloso) e preservação digital de longo prazo.</li></ul>` });
    mais('log', 6, [
      { q: 'De acordo com a Lei 12.527/2011, o prazo máximo de restrição de acesso à informação classificada como secreta é de', o: ['5 anos.', '10 anos.', '15 anos.', '25 anos.', '100 anos.'], a: 2, e: 'Ultrassecreta: 25 anos; secreta: 15 anos; reservada: 5 anos. Informações pessoais: até 100 anos.' }
    ]);
  };
})();
