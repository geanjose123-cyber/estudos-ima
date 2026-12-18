/* Sefaz/RS — Contabilidade (Geral, Avançada e de Custos) e Auditoria (Contábil e Fiscal).
   Normas: CPCs e Lei 6.404/1976; NBC TA (normas brasileiras de auditoria independente, convergidas às ISA). */
(function () {
  var FX = window.FXsefaz;

  /* ===================== Contabilidade ===================== */
  DB.add({
    id: 'cont', nome: 'Contabilidade', mod: 'Conhecimentos Específicos', qtd: 30, icon: '📊',
    intro: '30 questões em 2018. A FCC cobra muitos <b>casos práticos com cálculo</b>: CMV e operações com mercadorias (com ICMS recuperável), depreciação e impairment, estoques (PEPS × média), equivalência patrimonial, DFC e índices. A teoria vem da <b>Estrutura Conceitual (CPC 00)</b>, dos CPCs e da <b>Lei 6.404/1976</b>. Escreva os lançamentos antes de olhar as alternativas.',
    extras: [['Pronunciamentos do CPC (site oficial)', G('CPC pronunciamentos técnicos site cpc.org.br')], ['Lei 6.404/1976 (Planalto)', PL('leis/l6404consol.htm')], ['Questões de Contabilidade da FCC (busca)', G('questões FCC contabilidade auditor fiscal CMV equivalência patrimonial')]],
    topicos: [
      { t: '1. Estrutura conceitual (CPC 00) e patrimônio', html: `
  <h3>Objetivo e usuários</h3>
  <p>Fornecer informações financeiras <b>úteis a investidores, credores por empréstimo e outros credores</b>, existentes e potenciais, para decisões sobre fornecer recursos à entidade. Premissa subjacente: <b>continuidade operacional</b>.</p>
  <h3>Características qualitativas</h3>
  <div class="tw"><table><tr><th>Fundamentais</th><th>De melhoria</th></tr>
  <tr><td><b>Relevância</b> (valor preditivo, valor confirmatório; materialidade é aspecto da relevância)<br><b>Representação fidedigna</b> (completa, neutra e livre de erros; a neutralidade é apoiada pela prudência)</td><td><b>Comparabilidade</b>, <b>verificabilidade</b>, <b>tempestividade</b> e <b>compreensibilidade</b></td></tr></table></div>
  <p>Restrição: o <b>custo</b> de produzir a informação. A essência sobre a forma está contida na representação fidedigna.</p>
  <h3>Elementos</h3>
  <ul><li><b>Ativo</b>: recurso econômico presente controlado pela entidade como resultado de eventos passados (recurso econômico = direito com potencial de produzir benefícios econômicos).</li>
  <li><b>Passivo</b>: obrigação presente de transferir um recurso econômico como resultado de eventos passados.</li>
  <li><b>Patrimônio líquido</b>: participação residual nos ativos depois de deduzidos os passivos.</li>
  <li><b>Receitas</b>: aumentos de ativos ou reduções de passivos que aumentam o PL, exceto contribuições dos sócios. <b>Despesas</b>: o inverso, exceto distribuições aos sócios.</li></ul>
  <h3>Mensuração</h3>
  <ul><li><b>Custo histórico</b> e <b>valor atual</b>: valor justo (preço de venda de um ativo ou de transferência de um passivo em transação não forçada entre participantes do mercado), <b>valor em uso</b> (ativos) e valor de cumprimento (passivos), e custo corrente.</li></ul>
  <h3>Equação e situações patrimoniais</h3>
  <ul><li>Ativo = Passivo + PL. PL &gt; 0: situação positiva; PL = 0: nula; PL &lt; 0: passivo a descoberto.</li>
  <li><b>Partidas dobradas</b>: a todo débito corresponde crédito de igual valor. Ativo e despesa aumentam a <b>débito</b>; passivo, PL e receita aumentam a <b>crédito</b>.</li></ul>` },
      { t: '2. Escrituração, competência e operações com mercadorias', html: `
  <h3>Regime de competência</h3>
  <p>Receitas e despesas são reconhecidas quando ocorrem (quando o direito ou a obrigação surge), independentemente de recebimento ou pagamento. Ex.: o salário de dezembro pago em janeiro é despesa de dezembro.</p>
  <h3>Compras</h3>
  <ul><li>Custo de aquisição = preço + fretes e seguros pagos pelo comprador + tributos <b>não recuperáveis</b> − descontos <b>incondicionais</b> − tributos <b>recuperáveis</b> (ICMS e, se for o caso, IPI e PIS/Cofins não cumulativos).</li>
  <li>Exemplo — compra de R$ 1.000,00 com ICMS de 17%: <b>D</b> Estoques 830 · <b>D</b> ICMS a recuperar 170 · <b>C</b> Fornecedores 1.000.</li>
  <li>Descontos <b>condicionais</b> (financeiros, por pagamento antecipado) não reduzem o custo: são receitas financeiras.</li></ul>
  <h3>Vendas</h3>
  <ul><li>Receita líquida = receita bruta − devoluções e abatimentos − descontos incondicionais − tributos sobre vendas (ICMS, PIS, Cofins, ISS).</li>
  <li>Venda de R$ 2.000,00 com ICMS de 17%: <b>D</b> Clientes 2.000 · <b>C</b> Receita bruta 2.000; <b>D</b> ICMS sobre vendas (dedução) 340 · <b>C</b> ICMS a recolher 340.</li>
  <li>Apuração do ICMS: <b>D</b> ICMS a recolher 170 · <b>C</b> ICMS a recuperar 170 → saldo a recolher de 170.</li></ul>
  <h3>CMV e resultado</h3>
  <div class="box"><b>CMV = Estoque inicial + Compras líquidas − Estoque final.</b><br>Lucro bruto = Receita líquida − CMV.<br>No inventário periódico, o CMV sai dessa fórmula; no permanente, cada saída é baixada pelo custo (PEPS ou média).</div>
  <ul><li>Devolução de compra: reduz estoque e o ICMS a recuperar (estorno). Devolução de venda: reduz a receita, o ICMS a recolher e volta o custo ao estoque.</li>
  <li>Erros de inventário: estoque final <b>superavaliado</b> → CMV subavaliado → lucro <b>superavaliado</b> no período (e o inverso no período seguinte).</li></ul>` },
      { t: '3. Balanço Patrimonial e DRE (Lei 6.404/1976 e CPC 26)', html: `
  <h3>Balanço (art. 178)</h3>
  <div class="tw"><table><tr><th>Ativo</th><th>Passivo e PL</th></tr>
  <tr><td><b>Circulante</b><br><b>Não circulante</b>: realizável a longo prazo, investimentos, imobilizado e intangível</td><td><b>Circulante</b><br><b>Não circulante</b><br><b>Patrimônio líquido</b>: capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria e prejuízos acumulados</td></tr></table></div>
  <ul><li>Circulante: realizável ou exigível até o fim do <b>exercício seguinte</b> (ou no ciclo operacional, se maior).</li>
  <li>Vão para o <b>realizável a longo prazo</b>, mesmo vencendo no curto prazo, os créditos com sociedades coligadas ou controladas, diretores, acionistas ou participantes no lucro que não sejam negócios usuais da companhia (art. 179, II).</li>
  <li>Investimentos: participações permanentes e direitos não destinados à atividade (ex.: obras de arte, imóveis para renda — propriedade para investimento).</li></ul>
  <h3>DRE (art. 187)</h3>
  <div class="tw"><table><tr><th>Ordem</th></tr>
  <tr><td>Receita bruta<br>(−) Deduções: devoluções, abatimentos, descontos incondicionais, tributos sobre vendas<br>= <b>Receita líquida</b><br>(−) CMV / CPV / CSP<br>= <b>Lucro bruto</b><br>(−) Despesas com vendas, gerais e administrativas, outras despesas operacionais; (±) resultado financeiro; (±) equivalência patrimonial<br>= Resultado antes do IR e da CSLL<br>(−) IR e CSLL<br>(−) Participações: debêntures, empregados, administradores, partes beneficiárias<br>= <b>Lucro líquido</b></td></tr></table></div>
  <h3>Destinação do lucro</h3>
  <ul><li><b>Reserva legal</b>: 5% do lucro líquido, até 20% do capital social (pode deixar de ser constituída quando ela mais as reservas de capital excederem 30% do capital).</li>
  <li>Dividendo mínimo obrigatório: o do estatuto ou, na omissão, 50% do lucro líquido ajustado.</li>
  <li>Na S.A., a conta <b>lucros acumulados</b> não pode ter saldo positivo no balanço: todo o lucro deve ser destinado.</li>
  <li>DRA (resultado abrangente, CPC 26): lucro líquido + outros resultados abrangentes (ajustes de avaliação patrimonial, como variações de valor justo de certos ativos e ajustes de conversão).</li></ul>` },
      { t: '4. DFC, DVA e DMPL', html: `
  <h3>Demonstração dos Fluxos de Caixa (CPC 03)</h3>
  <div class="tw"><table><tr><th>Atividade</th><th>Exemplos</th></tr>
  <tr><td><b>Operacional</b></td><td>recebimentos de clientes, pagamentos a fornecedores, empregados e tributos</td></tr>
  <tr><td><b>Investimento</b></td><td>compra e venda de imobilizado, intangível e participações; empréstimos concedidos a terceiros</td></tr>
  <tr><td><b>Financiamento</b></td><td>captação e pagamento de empréstimos, integralização de capital, pagamento de dividendos</td></tr></table></div>
  <ul><li>Juros e dividendos: o CPC 03 permite classificar juros pagos e juros e dividendos recebidos como operacionais ou não, de forma consistente; dividendos pagos podem ir para financiamento ou operacional.</li>
  <li><b>Método indireto</b>: parte do lucro líquido, soma itens que não afetam o caixa (<b>depreciação</b>, amortização, perda estimada, equivalência negativa) e ajusta as variações do capital de giro: <b>aumento de ativo operacional diminui o caixa</b> (ex.: clientes subiu); <b>aumento de passivo operacional aumenta o caixa</b> (ex.: fornecedores subiu). Lucro na venda de imobilizado é subtraído (o valor recebido entra em investimento).</li>
  <li>Transações que não envolvem caixa (compra de imobilizado com financiamento direto, conversão de dívida em capital) não aparecem na DFC; vão para nota explicativa.</li>
  <li>Obrigatoriedade (Lei 6.404, art. 176): dispensada a companhia fechada com PL inferior a R$ 2 milhões na data do balanço.</li></ul>
  <h3>DVA (CPC 09)</h3>
  <ul><li>Mostra a <b>riqueza gerada</b> e sua <b>distribuição</b>: pessoal, impostos, taxas e contribuições, remuneração de capitais de terceiros (juros, aluguéis) e de capitais próprios (dividendos, lucros retidos). Obrigatória para <b>companhias abertas</b>.</li>
  <li>Valor adicionado bruto = receitas − insumos adquiridos de terceiros; líquido = bruto − depreciação; + valor adicionado recebido em transferência (equivalência, receitas financeiras).</li></ul>
  <h3>DMPL × DLPA</h3>
  <p>A Lei 6.404 exige a DLPA (lucros ou prejuízos acumulados), que pode ser incluída na <b>DMPL</b>; a DMPL mostra a movimentação de todas as contas do PL (exigida pela CVM e pelo CPC 26).</p>` },
      { t: '5. Estoques (CPC 16)', html: `
  <ul><li>Mensuração: pelo <b>menor</b> entre o <b>custo</b> e o <b>valor realizável líquido</b> (VRL = preço de venda estimado − custos para concluir − despesas de venda).</li>
  <li>O custo inclui: custos de compra (preço, tributos não recuperáveis, transporte, seguro, manuseio; menos descontos comerciais e abatimentos), custos de transformação (mão de obra direta e custos indiretos de produção fixos e variáveis) e outros custos para trazer o estoque à condição e ao local atuais.</li>
  <li><b>Não</b> incluem: perdas anormais de material ou mão de obra, armazenamento (salvo se necessário ao processo produtivo), despesas administrativas que não contribuam para trazer o estoque à condição atual e despesas de comercialização.</li></ul>
  <h3>Métodos de custeio das saídas</h3>
  <div class="tw"><table><tr><th>Método</th><th>Como baixa</th><th>Com preços subindo</th></tr>
  <tr><td><b>PEPS (FIFO)</b></td><td>primeiro que entra, primeiro que sai</td><td>CMV menor, estoque final maior, <b>lucro maior</b></td></tr>
  <tr><td><b>Custo médio ponderado</b></td><td>média recalculada a cada entrada (móvel) ou no período</td><td>intermediário</td></tr>
  <tr><td>UEPS (LIFO)</td><td>último que entra, primeiro que sai</td><td><b>vedado</b> pelo CPC 16 (e não aceito pelo fisco)</td></tr>
  <tr><td>Identificação específica</td><td>custo individual de cada item</td><td>para itens não intercambiáveis ou produzidos para projetos específicos</td></tr></table></div>
  <ul><li>A redução ao VRL é registrada como perda no resultado; se as circunstâncias mudarem, é revertida até o limite do custo.</li></ul>` },
      { t: '6. Imobilizado, intangível e redução ao valor recuperável', html: `
  <h3>Imobilizado (CPC 27)</h3>
  <ul><li>Custo: preço de compra, tributos não recuperáveis, custos diretamente atribuíveis para colocar o ativo em condições de uso (frete, instalação, testes) e a estimativa inicial de <b>desmontagem e remoção</b> e restauração do local.</li>
  <li><b>Depreciação</b>: valor depreciável = custo − <b>valor residual</b>, alocado ao longo da <b>vida útil</b>. Começa quando o ativo está <b>disponível para uso</b>. Métodos: linear (quotas constantes), saldo decrescente, unidades produzidas; soma dos dígitos é uma forma de saldo decrescente.</li>
  <li><b>Terrenos não se depreciam</b> (vida ilimitada); edifícios, sim — contabilizam-se separados.</li>
  <li>Vida útil, valor residual e método são revisados pelo menos <b>ao fim de cada exercício</b>; mudanças são de estimativa (efeito prospectivo, CPC 23).</li>
  <li>Baixa: ganho ou perda = valor recebido − valor contábil, no resultado (não é receita de vendas).</li></ul>
  <h3>Redução ao valor recuperável — impairment (CPC 01)</h3>
  <ul><li><b>Valor recuperável = o MAIOR</b> entre o valor justo líquido de despesas de venda e o <b>valor em uso</b> (valor presente dos fluxos de caixa futuros).</li>
  <li>Se o valor contábil for maior que o recuperável, reconhece-se a perda no resultado. A perda pode ser revertida depois (salvo a do ágio por expectativa de rentabilidade futura — goodwill).</li>
  <li>Teste anual obrigatório para intangível de vida útil indefinida, intangível ainda não disponível para uso e goodwill; para os demais, quando houver indício.</li></ul>
  <h3>Intangível (CPC 04)</h3>
  <ul><li>Ativo não monetário, identificável (separável ou de direitos contratuais/legais), sem substância física, controlado, que gera benefícios futuros.</li>
  <li>Gastos na fase de <b>pesquisa</b>: sempre despesa. Fase de <b>desenvolvimento</b>: ativo se cumpridos os critérios (viabilidade técnica, intenção e capacidade de concluir e usar ou vender, benefícios prováveis, recursos, mensuração confiável).</li>
  <li><b>Ágio (goodwill) gerado internamente</b>, marcas e carteiras de clientes gerados internamente: não se reconhecem.</li>
  <li>Vida útil <b>definida</b>: amortização; <b>indefinida</b>: não se amortiza, testa-se impairment anualmente.</li></ul>` },
      { t: '7. Passivos, provisões e contingências (CPC 25)', html: `
  <div class="tw"><table><tr><th>Probabilidade de saída de recursos</th><th>Passivo</th><th>Ativo</th></tr>
  <tr><td><b>Provável</b> (mais provável que sim do que não)</td><td><b>reconhece provisão</b> (se houver estimativa confiável)</td><td>ativo contingente: só <b>divulga</b></td></tr>
  <tr><td><b>Possível</b></td><td>passivo contingente: só <b>divulga</b> em nota</td><td>nada</td></tr>
  <tr><td><b>Remota</b></td><td>nada (nem divulga)</td><td>nada</td></tr>
  <tr><td>Praticamente certa (ativo)</td><td>—</td><td>deixa de ser contingente: <b>reconhece o ativo</b></td></tr></table></div>
  <ul><li>Provisão: passivo de <b>prazo ou valor incertos</b>. Reconhecimento: (1) obrigação presente, legal ou <b>não formalizada</b> (construtiva), resultante de evento passado; (2) saída de recursos provável; (3) estimativa confiável. Mensuração: a melhor estimativa; se o efeito do tempo for relevante, a valor presente.</li>
  <li>Não se provisionam <b>perdas operacionais futuras</b>. Contrato oneroso, sim. Reestruturação, só com plano formal e expectativa válida criada nos afetados.</li>
  <li>Não confunda: "provisões" que <b>retificam ativos</b> (perdas estimadas com créditos de liquidação duvidosa, depreciação acumulada) <b>não</b> são passivos.</li>
  <li>Folha e encargos: férias e 13º proporcionais são apropriados mês a mês por competência (passivos, não provisões propriamente ditas, por serem certos).</li></ul>` },
      { t: '8. Investimentos societários e equivalência patrimonial (CPC 18)', html: `
  <h3>Classificação</h3>
  <div class="tw"><table><tr><th>Relação</th><th>Critério</th><th>Método no balanço individual</th></tr>
  <tr><td>Controlada</td><td>poder sobre a investida (em regra, maioria dos votos)</td><td><b>equivalência patrimonial</b> (e consolidação)</td></tr>
  <tr><td>Coligada</td><td><b>influência significativa</b> sem controle — presumida com <b>20% ou mais</b> do capital votante</td><td><b>equivalência patrimonial</b></td></tr>
  <tr><td>Empreendimento controlado em conjunto (joint venture)</td><td>controle compartilhado por acordo</td><td><b>equivalência patrimonial</b></td></tr>
  <tr><td>Demais participações</td><td>sem influência significativa</td><td>valor justo (CPC 48) ou custo, nas hipóteses admitidas</td></tr></table></div>
  <h3>Como funciona a equivalência</h3>
  <ul><li>O investimento acompanha o PL da investida: Investimento = % de participação × PL da investida (ajustado).</li>
  <li><b>Lucro</b> da investida: <b>D</b> Investimento · <b>C</b> Resultado de equivalência patrimonial (receita).</li>
  <li><b>Dividendos</b> declarados pela investida: <b>D</b> Dividendos a receber (ou Caixa) · <b>C</b> Investimento — <b>reduzem o investimento</b>, não são receita (no método de custo, seriam receita).</li>
  <li>Outros resultados abrangentes da investida: ajuste reflexo no PL da investidora.</li>
  <li>Na aquisição, a diferença entre o custo e a parte no PL contábil separa-se em mais-valia de ativos líquidos (valor justo) e <b>goodwill</b>; compra vantajosa gera ganho no resultado.</li>
  <li>Lucros não realizados em operações entre investidora e investida (vendas de estoque que ainda não saíram do grupo) são eliminados.</li></ul>` },
      { t: '9. Análise das demonstrações contábeis', html: `
  <div class="tw"><table><tr><th>Índice</th><th>Fórmula</th><th>Leitura</th></tr>
  <tr><td>Liquidez corrente</td><td>AC ÷ PC</td><td>quanto há no curto prazo para cada R$ 1 de dívida de curto prazo</td></tr>
  <tr><td>Liquidez seca</td><td>(AC − Estoques) ÷ PC</td><td>sem depender da venda dos estoques</td></tr>
  <tr><td>Liquidez imediata</td><td>Disponível ÷ PC</td><td>só caixa e equivalentes</td></tr>
  <tr><td>Liquidez geral</td><td>(AC + RLP) ÷ (PC + PNC)</td><td>longo prazo</td></tr>
  <tr><td>Endividamento (participação de capitais de terceiros)</td><td>(PC + PNC) ÷ PL</td><td>dependência de terceiros</td></tr>
  <tr><td>Composição do endividamento</td><td>PC ÷ (PC + PNC)</td><td>quanto da dívida vence no curto prazo</td></tr>
  <tr><td>Margem líquida</td><td>Lucro líquido ÷ Receita líquida</td><td>—</td></tr>
  <tr><td>Giro do ativo</td><td>Receita líquida ÷ Ativo total</td><td>—</td></tr>
  <tr><td>ROA (retorno sobre o ativo)</td><td>LL ÷ Ativo = margem × giro (DuPont)</td><td>—</td></tr>
  <tr><td>ROE (retorno sobre o PL)</td><td>LL ÷ PL</td><td>—</td></tr></table></div>
  <h3>Prazos médios e ciclos</h3>
  <ul><li>PMRE (renovação dos estoques) = Estoque médio ÷ CMV × 360. PMRV (recebimento das vendas) = Clientes médio ÷ Vendas a prazo (ou brutas) × 360. PMPC (pagamento das compras) = Fornecedores médio ÷ Compras × 360.</li>
  <li><b>Ciclo operacional</b> = PMRE + PMRV. <b>Ciclo financeiro</b> (de caixa) = ciclo operacional − PMPC.</li>
  <li>Capital circulante líquido = AC − PC. Análise horizontal (evolução no tempo, base 100) × vertical (participação de cada conta no total).</li></ul>
  <div class="box">Na auditoria fiscal, índices fora do padrão do setor (margem bruta muito baixa, estoque crescendo sem vendas, PMPC muito alto) são indícios usados na seleção de contribuintes.</div>` },
      { t: '10. Contabilidade de custos', html: `
  <h3>Conceitos</h3>
  <ul><li><b>Gasto</b> (sacrifício financeiro) → <b>investimento</b> (ativado), <b>custo</b> (ligado à produção), <b>despesa</b> (para obter receita, fora da produção) ou <b>perda</b> (anormal, involuntária).</li>
  <li><b>Diretos</b> (medidos por produto: matéria-prima, mão de obra direta) × <b>indiretos</b> (precisam de rateio: aluguel da fábrica, supervisão). <b>Fixos</b> (não variam com o volume, no total) × <b>variáveis</b> (variam com o volume).</li></ul>
  <h3>Métodos de custeio</h3>
  <div class="tw"><table><tr><th></th><th>Absorção</th><th>Variável (direto)</th></tr>
  <tr><td>O que vai para o produto</td><td><b>todos</b> os custos de produção, fixos e variáveis</td><td>só os custos <b>variáveis</b>; os fixos vão direto ao resultado</td></tr>
  <tr><td>Aceitação</td><td><b>normas contábeis e fisco</b></td><td>uso gerencial</td></tr>
  <tr><td>Produção maior que vendas</td><td>lucro <b>maior</b> (parte do custo fixo fica no estoque)</td><td>lucro menor</td></tr></table></div>
  <ul><li>Custo de produção do período = MP + MOD + CIF. CPP − estoque final de produtos em elaboração + inicial = custo da produção acabada; CPV = EI de acabados + produção acabada − EF de acabados.</li>
  <li><b>ABC</b> (custeio baseado em atividades): rateia os indiretos por direcionadores de atividades.</li></ul>
  <h3>Margem de contribuição e ponto de equilíbrio</h3>
  <ul><li><b>MC unitária</b> = preço de venda − custos e despesas <b>variáveis</b> unitários.</li>
  <li>PE <b>contábil</b> = (custos + despesas fixos) ÷ MCu. PE <b>econômico</b> = (fixos + lucro mínimo desejado ou custo de oportunidade) ÷ MCu. PE <b>financeiro</b> = (fixos − depreciação e outros gastos não desembolsáveis) ÷ MCu.</li>
  <li>Margem de segurança = (vendas atuais − vendas no PE) ÷ vendas atuais. Grau de alavancagem operacional = variação % do lucro ÷ variação % das vendas.</li></ul>` }
    ],
    questoes: [
      { top: 1, q: 'De acordo com a Estrutura Conceitual (CPC 00), são características qualitativas fundamentais da informação contábil-financeira útil', o: ['comparabilidade e verificabilidade.', 'relevância e representação fidedigna.', 'tempestividade e compreensibilidade.', 'prudência e conservadorismo.', 'materialidade e custo.'], a: 1, e: 'Fundamentais: relevância e representação fidedigna. De melhoria: comparabilidade, verificabilidade, tempestividade e compreensibilidade. Materialidade é aspecto da relevância; custo é restrição.' },
      { top: 1, q: 'Segundo a Estrutura Conceitual, ativo é', o: ['todo bem de propriedade jurídica da entidade.', 'um recurso econômico presente controlado pela entidade como resultado de eventos passados.', 'qualquer gasto que gere benefício futuro, ainda que não controlado.', 'o valor residual após a dedução dos passivos.', 'um direito que já gerou caixa.'], a: 1, e: 'CPC 00 (R2), item 4.3. O controle, não a propriedade jurídica, é o que importa (ex.: bem arrendado com direito de uso). O valor residual após os passivos é o PL.' },
      { top: 2, q: 'Uma empresa comercial tinha estoque inicial de R$ 10.000,00. No período, comprou mercadorias por R$ 50.000,00, com ICMS de R$ 8.500,00 incluído no preço, e pagou frete de R$ 2.000,00 sobre essas compras (sem crédito de ICMS). O estoque final foi de R$ 12.000,00. O CMV do período foi', o: ['R$ 41.500,00', 'R$ 48.000,00', 'R$ 50.000,00', 'R$ 39.500,00', 'R$ 33.000,00'], a: 0, e: 'Compras líquidas = 50.000 − 8.500 (ICMS recuperável) + 2.000 (frete) = 43.500. CMV = 10.000 + 43.500 − 12.000 = 41.500.' },
      { top: 2, q: 'Se o estoque final de mercadorias de um exercício for superavaliado por erro de contagem, o lucro bruto desse exercício e o do exercício seguinte ficarão, respectivamente,', o: ['subavaliado e superavaliado.', 'superavaliado e subavaliado.', 'superavaliado e superavaliado.', 'subavaliado e subavaliado.', 'corretos, pois o erro se compensa no mesmo exercício.'], a: 1, e: 'Estoque final maior → CMV menor → lucro maior no ano. No ano seguinte, esse estoque é o inicial (maior) → CMV maior → lucro menor. Os efeitos se compensam em dois exercícios.' },
      { top: 3, q: 'De acordo com a Lei 6.404/1976, devem ser classificados no ativo realizável a longo prazo, ainda que vençam no exercício seguinte,', o: ['os estoques de giro lento.', 'os direitos derivados de adiantamentos ou empréstimos a sociedades coligadas ou controladas, diretores ou acionistas, que não constituírem negócios usuais na exploração do objeto da companhia.', 'as duplicatas a receber de clientes com prazo de 360 dias.', 'as aplicações financeiras de liquidez imediata.', 'os impostos a recuperar.'], a: 1, e: 'Art. 179, II, da Lei 6.404/1976. A regra evita inflar a liquidez com créditos de partes relacionadas.' },
      { top: 3, q: 'A reserva legal, nos termos da Lei 6.404/1976, corresponde a', o: ['10% do lucro líquido, até 30% do capital social.', '5% do lucro líquido, até 20% do capital social.', '5% do lucro bruto, sem limite.', '25% do lucro líquido ajustado.', '5% da receita líquida, até 20% do PL.'], a: 1, e: 'Art. 193: 5% do lucro líquido do exercício, antes de qualquer outra destinação, até 20% do capital social. A companhia pode deixar de constituí-la quando o saldo dela, somado às reservas de capital, exceder 30% do capital.' },
      { top: 4, q: 'Na DFC pelo método indireto, partindo do lucro líquido, um aumento do saldo de clientes (duplicatas a receber) no período deve ser', o: ['somado, por representar receita.', 'subtraído, pois parte das vendas ainda não entrou no caixa.', 'classificado nas atividades de investimento.', 'ignorado, por não afetar o caixa.', 'somado, por ser ativo circulante.'], a: 1, e: 'Aumento de ativo operacional consome caixa: vendas reconhecidas no lucro ainda não recebidas. Aumento de passivo operacional (fornecedores) é somado.' },
      { top: 4, q: 'A aquisição de uma máquina, à vista, e o pagamento de dividendos aos acionistas são classificados na DFC, respectivamente, nas atividades de', o: ['operacionais e de investimento.', 'investimento e de financiamento.', 'financiamento e operacionais.', 'investimento e de investimento.', 'operacionais e de financiamento.'], a: 1, e: 'CPC 03: compra de imobilizado é investimento; dividendos pagos, financiamento (podendo, por opção consistente, ser operacionais). A alternativa correta traz a classificação usual.' },
      { top: 5, q: 'Uma empresa adquiriu 100 unidades de uma mercadoria a R$ 10,00 e, em seguida, mais 100 unidades a R$ 12,00. Depois vendeu 150 unidades. Pelo PEPS e pelo custo médio ponderado móvel, o estoque final será, respectivamente,', o: ['R$ 600,00 e R$ 550,00', 'R$ 500,00 e R$ 550,00', 'R$ 600,00 e R$ 600,00', 'R$ 550,00 e R$ 600,00', 'R$ 1.600,00 e R$ 1.650,00'], a: 0, e: 'PEPS: saem as 100 de R$ 10 e 50 de R$ 12; ficam 50 × 12 = 600 (CMV 1.600). Média: (1.000 + 1.200) ÷ 200 = 11; ficam 50 × 11 = 550 (CMV 1.650). Com preços subindo, o PEPS dá estoque maior e lucro maior.' },
      { top: 5, q: 'De acordo com o CPC 16, os estoques devem ser mensurados', o: ['pelo valor justo.', 'pelo valor de custo ou pelo valor realizável líquido, dos dois o menor.', 'pelo maior entre o custo e o valor de mercado.', 'pelo custo de reposição.', 'pelo método UEPS, se os preços estiverem subindo.'], a: 1, e: 'CPC 16, item 9. O UEPS é vedado; o valor realizável líquido é o preço de venda estimado menos os custos para concluir e para vender.' },
      { top: 6, q: 'Uma máquina foi adquirida por R$ 120.000,00, com vida útil estimada de 10 anos e valor residual de R$ 20.000,00, depreciada pelo método linear. Ao final do quarto ano de uso, o seu valor contábil é', o: ['R$ 72.000,00', 'R$ 80.000,00', 'R$ 60.000,00', 'R$ 68.000,00', 'R$ 100.000,00'], a: 1, e: 'Valor depreciável = 120.000 − 20.000 = 100.000; depreciação anual = 10.000. Após 4 anos: 40.000 acumulados. Valor contábil = 120.000 − 40.000 = 80.000. (72.000 seria depreciar sem considerar o valor residual.)' },
      { top: 6, q: 'Um ativo imobilizado tem valor contábil de R$ 500.000,00. O seu valor justo líquido de despesas de venda é de R$ 420.000,00 e o seu valor em uso, de R$ 450.000,00. De acordo com o CPC 01, a perda por redução ao valor recuperável a ser reconhecida é de', o: ['R$ 80.000,00', 'R$ 50.000,00', 'R$ 30.000,00', 'zero', 'R$ 130.000,00'], a: 1, e: 'Valor recuperável = o maior entre 420.000 e 450.000 = 450.000. Perda = 500.000 − 450.000 = 50.000, no resultado.' },
      { top: 6, q: 'Segundo o CPC 04, os gastos incorridos na fase de pesquisa de um projeto interno', o: ['são reconhecidos como ativo intangível quando houver expectativa de lucro.', 'são reconhecidos como despesa quando incorridos.', 'são ativados e amortizados em cinco anos.', 'formam o goodwill gerado internamente.', 'são reconhecidos no ativo imobilizado.'], a: 1, e: 'Pesquisa: sempre despesa. Desenvolvimento: pode ser ativado se atendidos os critérios do CPC 04. Goodwill gerado internamente não é reconhecido.' },
      { top: 7, q: 'Uma empresa é ré em ação judicial cuja perda os advogados consideram possível, mas não provável. De acordo com o CPC 25, a empresa deve', o: ['reconhecer provisão pelo valor máximo da causa.', 'divulgar o passivo contingente em nota explicativa, sem reconhecer provisão.', 'não reconhecer nem divulgar.', 'reconhecer provisão pela metade do valor estimado.', 'reconhecer um ativo contingente.'], a: 1, e: 'Perda possível: passivo contingente, só divulgação. Provável (e estimável): provisão. Remota: nada.' },
      { top: 7, q: 'Considere: I. Provisão é um passivo de prazo ou de valor incertos. II. Devem ser reconhecidas provisões para perdas operacionais futuras. III. Ativo contingente cuja realização é praticamente certa deixa de ser contingente e é reconhecido. Está correto o que se afirma em', o: ['I, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I e II, apenas.', 'I, II e III.'], a: 1, e: 'I e III corretas (CPC 25, itens 10 e 33). II errada: perdas operacionais futuras não são provisionadas (item 63), pois não há obrigação presente.' },
      { top: 8, q: 'A Cia. Alfa detém 30% do capital votante da Cia. Beta, com influência significativa, e registrava o investimento por R$ 300.000,00. No exercício, Beta apurou lucro líquido de R$ 200.000,00 e declarou dividendos de R$ 50.000,00. Ao final do exercício, o investimento de Alfa em Beta será de', o: ['R$ 300.000,00', 'R$ 345.000,00', 'R$ 360.000,00', 'R$ 315.000,00', 'R$ 285.000,00'], a: 1, e: 'Equivalência: +30% × 200.000 = +60.000 (receita de equivalência). Dividendos: −30% × 50.000 = −15.000 (reduz o investimento, não é receita). 300.000 + 60.000 − 15.000 = 345.000.' },
      { top: 8, q: 'Pelo método da equivalência patrimonial, o recebimento de dividendos da investida é registrado pela investidora a débito de caixa e a crédito de', o: ['receita de dividendos.', 'investimento.', 'reserva de lucros.', 'resultado de equivalência patrimonial.', 'capital social.'], a: 1, e: 'Na equivalência, o lucro da investida já foi reconhecido como receita; o dividendo é só a realização desse lucro, reduzindo o investimento. No método de custo, o dividendo é receita.' },
      { top: 9, q: 'Uma empresa apresenta ativo circulante de R$ 300.000,00, dos quais R$ 100.000,00 em estoques, e passivo circulante de R$ 200.000,00. Os índices de liquidez corrente e seca são, respectivamente,', o: ['1,50 e 1,00', '1,00 e 1,50', '1,50 e 0,50', '0,67 e 1,00', '2,00 e 1,50'], a: 0, e: 'Corrente = 300.000 ÷ 200.000 = 1,50. Seca = (300.000 − 100.000) ÷ 200.000 = 1,00.' },
      { top: 9, q: 'Uma empresa tem prazo médio de renovação de estoques de 60 dias, prazo médio de recebimento das vendas de 45 dias e prazo médio de pagamento das compras de 30 dias. Os ciclos operacional e financeiro são, respectivamente, de', o: ['105 e 75 dias.', '135 e 75 dias.', '105 e 135 dias.', '75 e 105 dias.', '90 e 60 dias.'], a: 0, e: 'Ciclo operacional = PMRE + PMRV = 60 + 45 = 105. Ciclo financeiro = 105 − PMPC = 105 − 30 = 75.' },
      { top: 10, q: 'Uma empresa vende seu produto por R$ 50,00 a unidade. Os custos e despesas variáveis são de R$ 30,00 por unidade, e os custos e despesas fixos somam R$ 40.000,00 por mês. O ponto de equilíbrio contábil, em unidades, é', o: ['800', '1.333', '2.000', '4.000', '1.000'], a: 2, e: 'Margem de contribuição unitária = 50 − 30 = 20. PE = 40.000 ÷ 20 = 2.000 unidades.' },
      { top: 10, q: 'Em um período em que a quantidade produzida foi maior que a quantidade vendida, o lucro apurado pelo custeio por absorção, em comparação com o apurado pelo custeio variável, será', o: ['menor.', 'igual.', 'maior.', 'nulo.', 'indeterminado, pois depende do preço.'], a: 2, e: 'No custeio por absorção, parte dos custos fixos fica no estoque final (não vendido); no variável, todo o custo fixo vai ao resultado. Logo, o lucro por absorção é maior.' }
    ].map(FX)
  });

  /* ===================== Auditoria ===================== */
  DB.add({
    id: 'aud', nome: 'Auditoria', mod: 'Conhecimentos Específicos', qtd: 40, icon: '🔍',
    intro: '40 questões em 2018 (Auditoria Contábil e Fiscal). Duas metades: as <b>normas de auditoria independente</b> (NBC TA — objetivos, risco e materialidade, controle interno, evidência, amostragem, fraude, relatório) e a <b>auditoria fiscal</b> (roteiros de fiscalização do ICMS, presunções de omissão de receita, SPED e cruzamento de dados). A FCC gosta de trocar os tipos de opinião e as asserções.',
    extras: [['Normas de auditoria NBC TA (CFC)', G('NBC TA normas brasileiras de contabilidade auditoria independente CFC')], ['Portal do SPED (Receita Federal)', G('portal SPED Receita Federal EFD ICMS IPI guia prático')], ['Questões de Auditoria da FCC (busca)', G('questões FCC auditoria NBC TA auditor fiscal')]],
    topicos: [
      { t: '1. Conceitos, objetivos e princípios (NBC TA 200)', html: `
  <h3>Tipos de auditoria</h3>
  <ul><li><b>Independente (externa)</b>: emite opinião sobre as demonstrações contábeis para usuários externos; segue as NBC TA.</li>
  <li><b>Interna</b>: atividade da própria entidade, avalia controles, riscos e governança; reporta à administração.</li>
  <li><b>Fiscal (tributária)</b>: o fisco verifica o cumprimento das obrigações tributárias, principais e acessórias; a atividade é <b>vinculada</b> e, constatada a infração, o lançamento é obrigatório (CTN, art. 142).</li></ul>
  <h3>Objetivo do auditor independente (NBC TA 200)</h3>
  <ul><li>Obter <b>segurança razoável</b> de que as demonstrações, como um todo, estão livres de <b>distorção relevante</b>, causada por <b>fraude ou erro</b>, e expressar opinião sobre se foram elaboradas, em todos os aspectos relevantes, de acordo com a estrutura de relatório aplicável.</li>
  <li>Segurança razoável é um nível <b>alto, mas não absoluto</b>: há limitações inerentes (julgamento, amostragem, natureza da evidência, possibilidade de conluio).</li>
  <li><b>Ceticismo profissional</b>: postura questionadora, alerta a condições que indiquem possível distorção. <b>Julgamento profissional</b>: aplicação de conhecimento e experiência às decisões.</li>
  <li>Responsabilidade pelas demonstrações e pelos controles internos é da <b>administração</b>, não do auditor.</li>
  <li>Ética: integridade, objetividade, competência e zelo, confidencialidade, comportamento profissional; independência de fato e na aparência.</li></ul>` },
      { t: '2. Planejamento, materialidade e risco de auditoria', html: `
  <h3>Planejamento (NBC TA 300)</h3>
  <ul><li><b>Estratégia global</b> (alcance, época e direção) e <b>plano de auditoria</b> (natureza, época e extensão dos procedimentos). O planejamento é <b>contínuo e iterativo</b>, revisado ao longo do trabalho.</li></ul>
  <h3>Materialidade (NBC TA 320)</h3>
  <ul><li>Distorções são relevantes se, isoladas ou somadas, puderem influenciar as decisões econômicas dos usuários.</li>
  <li><b>Materialidade para as demonstrações como um todo</b> (com base em referenciais como lucro antes dos impostos, receita, ativo ou PL) e <b>materialidade para execução</b> — valor <b>menor</b>, para reduzir a probabilidade de que distorções não corrigidas e não detectadas, somadas, excedam a materialidade global.</li>
  <li>A materialidade é revista se surgirem informações que a teriam alterado.</li></ul>
  <h3>Risco de auditoria (NBC TA 200 e 315)</h3>
  <div class="box"><b>Risco de auditoria = Risco de distorção relevante (inerente × controle) × Risco de detecção</b></div>
  <ul><li><b>Risco inerente</b>: suscetibilidade de uma afirmação a distorção, antes dos controles (ex.: estimativas complexas, transações em espécie).</li>
  <li><b>Risco de controle</b>: o controle interno não prevenir ou detectar a distorção a tempo.</li>
  <li>Esses dois existem independentemente da auditoria: o auditor os <b>avalia</b>, não os controla.</li>
  <li><b>Risco de detecção</b>: os procedimentos do auditor não detectarem a distorção — é o único que o auditor <b>controla</b>, pela natureza, época e extensão dos procedimentos.</li>
  <li>Relação <b>inversa</b>: quanto maior o risco de distorção relevante avaliado, <b>menor</b> o risco de detecção aceitável → mais procedimentos substantivos, mais próximos da data-base, com amostras maiores.</li>
  <li><b>Riscos significativos</b> exigem resposta específica (procedimentos substantivos específicos; só procedimentos analíticos não bastam).</li></ul>` },
      { t: '3. Controle interno (COSO) e segregação de funções', html: `
  <h3>COSO — Estrutura Integrada de Controle Interno (2013)</h3>
  <ul><li>Objetivos: <b>operacionais</b>, de <b>divulgação</b> (relatórios) e de <b>conformidade</b>.</li>
  <li><b>Cinco componentes</b>: (1) <b>ambiente de controle</b> (integridade, valores éticos, estrutura, governança — "o tom do topo"); (2) <b>avaliação de riscos</b>; (3) <b>atividades de controle</b> (autorizações, conciliações, revisões, segregação de funções, controles de TI); (4) <b>informação e comunicação</b>; (5) <b>atividades de monitoramento</b>. Com 17 princípios.</li></ul>
  <h3>Tipos de controle</h3>
  <ul><li><b>Preventivos</b> (evitam o erro: autorização prévia, senha) × <b>detectivos</b> (descobrem depois: conciliação bancária, inventário rotativo) × corretivos.</li>
  <li>Manuais × automatizados; controles gerais de TI (acesso, mudanças, operação) × controles de aplicação.</li>
  <li><b>Segregação de funções</b>: separar <b>autorização</b>, <b>custódia</b> do ativo, <b>registro</b> contábil e <b>conferência</b>. Ex.: quem recebe o dinheiro não deve registrar as contas a receber.</li></ul>
  <h3>Limitações</h3>
  <p>Julgamento falho, erro humano, <b>conluio</b> entre pessoas, <b>burla dos controles pela administração</b> e a relação custo-benefício. Por isso o controle interno dá segurança razoável, não absoluta.</p>
  <h3>Na auditoria</h3>
  <ul><li>O auditor obtém entendimento do controle interno relevante para a auditoria (NBC TA 315). Se pretende confiar nos controles, faz <b>testes de controle</b> (eficácia operacional ao longo do período).</li>
  <li>Deficiências significativas são comunicadas <b>por escrito</b> aos responsáveis pela governança (NBC TA 265).</li></ul>` },
      { t: '4. Evidência de auditoria, procedimentos e asserções', html: `
  <h3>Evidência (NBC TA 500)</h3>
  <ul><li>Deve ser <b>suficiente</b> (quantidade) e <b>apropriada</b> (qualidade: <b>relevância e confiabilidade</b>).</li>
  <li>Confiabilidade maior quando: obtida de <b>fonte externa independente</b>; obtida <b>diretamente</b> pelo auditor (observação) em vez de indiretamente (indagação); em <b>documento</b> (papel ou eletrônico) em vez de oral; em <b>original</b> em vez de cópia; quando os controles da entidade são eficazes.</li></ul>
  <h3>Procedimentos</h3>
  <div class="tw"><table><tr><th>Procedimento</th><th>Exemplo</th></tr>
  <tr><td><b>Inspeção</b></td><td>exame de documentos, registros ou ativos físicos</td></tr>
  <tr><td><b>Observação</b></td><td>acompanhar um processo executado por outros (ex.: a <b>contagem física de estoques</b>, NBC TA 501)</td></tr>
  <tr><td><b>Confirmação externa</b> (NBC TA 505)</td><td>resposta escrita direta de terceiro (circularização de clientes, bancos, advogados). <b>Positiva</b>: o terceiro responde sempre; <b>negativa</b>: só se discordar (menos persuasiva)</td></tr>
  <tr><td><b>Recálculo</b></td><td>conferir a exatidão matemática (depreciação, juros)</td></tr>
  <tr><td><b>Reexecução</b></td><td>executar de novo um controle da entidade</td></tr>
  <tr><td><b>Procedimentos analíticos</b> (NBC TA 520)</td><td>relações plausíveis entre dados financeiros e não financeiros (margens, tendências, índices)</td></tr>
  <tr><td><b>Indagação</b></td><td>buscar informações com pessoas; sozinha, <b>não</b> é evidência suficiente</td></tr></table></div>
  <ul><li>Finalidades: procedimentos de <b>avaliação de riscos</b>, <b>testes de controle</b> e <b>procedimentos substantivos</b> (testes de detalhes e procedimentos analíticos substantivos). Para cada classe relevante de transações, saldos e divulgações, há sempre procedimento substantivo.</li></ul>
  <h3>Asserções</h3>
  <div class="tw"><table><tr><th>Asserção</th><th>Pergunta</th><th>Direção do teste</th></tr>
  <tr><td><b>Existência / ocorrência</b></td><td>o que está registrado existe/ocorreu?</td><td>do <b>registro</b> para o documento ou o bem (risco de superavaliação)</td></tr>
  <tr><td><b>Integridade</b> (completude)</td><td>tudo o que deveria estar registrado está?</td><td>do <b>documento/fonte</b> para o registro (risco de subavaliação — típico de passivos e receitas omitidas)</td></tr>
  <tr><td>Direitos e obrigações</td><td>a entidade detém o direito ou a obrigação?</td><td>—</td></tr>
  <tr><td>Exatidão, valorização e alocação</td><td>os valores estão corretos e bem mensurados?</td><td>—</td></tr>
  <tr><td><b>Corte</b></td><td>a transação foi registrada no período certo?</td><td>—</td></tr>
  <tr><td>Classificação e apresentação</td><td>contas e divulgações adequadas?</td><td>—</td></tr></table></div>` },
      { t: '5. Amostragem, fraude, continuidade, eventos subsequentes e documentação', html: `
  <h3>Amostragem (NBC TA 530)</h3>
  <ul><li><b>Risco de amostragem</b>: a conclusão com base na amostra ser diferente da que se teria examinando toda a população. Risco <b>não resultante da amostragem</b>: erro do auditor (procedimento inadequado, má interpretação).</li>
  <li>Distorção tolerável (testes de detalhes) e taxa tolerável de desvio (testes de controle).</li>
  <li>Seleção: <b>aleatória</b>, <b>sistemática</b> (intervalo fixo), por <b>unidade monetária</b> (itens maiores têm mais chance), <b>ao acaso</b> (sem viés consciente) e em bloco (raramente adequada).</li>
  <li>Amostragem estatística usa seleção aleatória e teoria da probabilidade para avaliar o resultado; a não estatística, não.</li></ul>
  <h3>Fraude (NBC TA 240)</h3>
  <ul><li><b>Erro</b> é não intencional; <b>fraude</b> é intencional — informações contábeis fraudulentas e apropriação indébita de ativos.</li>
  <li>A responsabilidade primária por prevenir e detectar fraude é da <b>administração e da governança</b>.</li>
  <li>O risco de não detectar fraude é maior que o de não detectar erro (ocultação, conluio, falsificação), e ainda maior quando cometida pela administração.</li>
  <li>Presume-se risco de fraude no <b>reconhecimento de receita</b>. A <b>burla de controles pela administração</b> é sempre risco significativo: testar lançamentos manuais, estimativas e transações fora do curso normal.</li></ul>
  <h3>Continuidade operacional (NBC TA 570)</h3>
  <p>O auditor avalia se o uso do pressuposto de continuidade é apropriado. Havendo <b>incerteza relevante</b> adequadamente divulgada, o relatório traz seção específica sobre a incerteza (a opinião não é modificada por isso); se não divulgada, opinião com ressalva ou adversa.</p>
  <h3>Eventos subsequentes (NBC TA 560)</h3>
  <ul><li>Eventos que evidenciam condições <b>já existentes</b> na data do balanço (ex.: falência de um cliente cujo crédito já era duvidoso) → <b>ajustam</b> as demonstrações.</li>
  <li>Eventos que indicam condições surgidas <b>depois</b> (ex.: incêndio após o encerramento) → <b>não ajustam</b>; divulgam-se, se relevantes.</li></ul>
  <h3>Documentação e representações</h3>
  <ul><li>Papéis de trabalho (NBC TA 230) pertencem ao auditor; devem permitir que um auditor experiente, sem envolvimento anterior, entenda o que foi feito. Montagem do arquivo final em até <b>60 dias</b> da data do relatório.</li>
  <li><b>Representações formais</b> (carta de representação, NBC TA 580): da administração, datadas o mais próximo possível da data do relatório; não substituem outras evidências.</li></ul>` },
      { t: '6. Relatório do auditor: opinião, ênfase e outros assuntos', html: `
  <div class="tw"><table><tr><th>Natureza do problema</th><th>Efeito relevante, <b>não</b> generalizado</th><th>Efeito relevante e <b>generalizado</b></th></tr>
  <tr><td>Demonstrações com <b>distorção relevante</b> (o auditor tem evidência)</td><td><b>Com ressalva</b></td><td><b>Adversa</b></td></tr>
  <tr><td><b>Impossibilidade</b> de obter evidência suficiente (limitação de escopo)</td><td><b>Com ressalva</b></td><td><b>Abstenção</b> de opinião</td></tr></table></div>
  <ul><li><b>Opinião não modificada</b> (NBC TA 700): as demonstrações apresentam adequadamente, em todos os aspectos relevantes, a posição patrimonial e financeira...</li>
  <li><b>Generalizado</b>: não se limita a elementos específicos, ou, se limitado, representa parte substancial das demonstrações, ou é fundamental para o entendimento dos usuários.</li>
  <li>Na opinião modificada, o relatório traz a seção "<b>Base para opinião com ressalva / adversa / abstenção</b>", descrevendo o assunto e, quando possível, quantificando os efeitos.</li></ul>
  <h3>Parágrafos de ênfase e de outros assuntos (NBC TA 706)</h3>
  <ul><li><b>Ênfase</b>: chama a atenção para assunto <b>apresentado ou divulgado</b> nas demonstrações, fundamental para o entendimento (ex.: litígio incomum, catástrofe com efeito relevante). <b>Não modifica</b> a opinião.</li>
  <li><b>Outros assuntos</b>: assunto <b>não apresentado nem divulgado</b> nas demonstrações, relevante para o entendimento da auditoria ou das responsabilidades do auditor.</li>
  <li><b>Principais assuntos de auditoria</b> (NBC TA 701): os de maior importância na auditoria do período; obrigatórios para entidades <b>listadas</b> em bolsa. Não substituem a opinião modificada.</li></ul>` },
      { t: '7. Auditoria fiscal: roteiros de fiscalização e presunções', html: `
  <h3>Etapas da fiscalização</h3>
  <ul><li>Seleção do contribuinte (cruzamentos, indicadores de risco, denúncias) → <b>termo de início</b> (afasta a espontaneidade) → intimações para apresentar livros, arquivos e documentos → execução dos roteiros → <b>lançamento</b> (auto de lançamento) e, se for o caso, representação fiscal para fins penais.</li>
  <li>O fisco pode examinar livros, mercadorias e documentos sem as limitações do direito comercial (CTN, art. 195) e <b>arbitrar</b> a base de cálculo quando os documentos forem omissos ou não merecerem fé (art. 148).</li></ul>
  <h3>Roteiros clássicos do ICMS</h3>
  <div class="tw"><table><tr><th>Roteiro</th><th>Lógica</th><th>Conclusão típica</th></tr>
  <tr><td><b>Levantamento quantitativo de estoques</b> (por espécie de mercadoria)</td><td>EI + entradas − saídas = estoque final calculado; compara-se com o inventariado</td><td>estoque real <b>menor</b> que o calculado → <b>saídas sem nota</b> (omissão de saídas). Real <b>maior</b> → <b>entradas sem nota</b> (omissão de entradas, pagas com receita não contabilizada)</td></tr>
  <tr><td><b>Conta Caixa</b></td><td>recompõe-se o caixa; o saldo não pode ficar negativo</td><td><b>saldo credor</b> (estouro) de caixa → presunção de pagamentos com receitas omitidas</td></tr>
  <tr><td><b>Suprimentos de caixa</b></td><td>aportes de sócios ou empréstimos sem comprovação de origem e efetiva entrega</td><td>presunção de omissão de receita</td></tr>
  <tr><td><b>Passivo fictício</b></td><td>obrigações já pagas mantidas no balanço, ou inexistentes</td><td>presunção de que o pagamento foi feito com recursos não contabilizados</td></tr>
  <tr><td><b>Cartões de crédito e débito</b></td><td>vendas informadas pelas administradoras × vendas declaradas</td><td>diferença → omissão de saídas</td></tr>
  <tr><td><b>Cruzamento NF-e × escrituração</b></td><td>notas emitidas contra o contribuinte e não escrituradas; créditos de notas inidôneas</td><td>omissão de entradas; <b>glosa de créditos</b></td></tr>
  <tr><td>Auditoria da ST e do DIFAL</td><td>recalcular base, MVA e alíquota</td><td>imposto retido a menor</td></tr></table></div>
  <ul><li>As presunções legais são <b>relativas</b>: cabe ao contribuinte provar que a receita não foi omitida. Só valem as presunções previstas em <b>lei</b>.</li>
  <li>Papéis de trabalho do fisco devem demonstrar a base de cálculo, o método e as provas — vícios aí levam à nulidade do lançamento.</li></ul>` },
      { t: '8. SPED, documentos eletrônicos e auditoria digital', html: `
  <h3>SPED (Decreto 6.022/2007)</h3>
  <div class="tw"><table><tr><th>Módulo</th><th>O que contém</th></tr>
  <tr><td><b>ECD</b> — Escrituração Contábil Digital</td><td>livro Diário, Razão e balancetes, assinados digitalmente</td></tr>
  <tr><td><b>ECF</b> — Escrituração Contábil Fiscal</td><td>apuração do IRPJ e da CSLL (substituiu a DIPJ)</td></tr>
  <tr><td><b>EFD ICMS/IPI</b></td><td>registros fiscais de entradas, saídas, apuração do ICMS e do IPI, inventário e produção</td></tr>
  <tr><td>EFD-Contribuições, EFD-Reinf, eSocial</td><td>PIS/Cofins; retenções; obrigações trabalhistas e previdenciárias</td></tr>
  <tr><td><b>NF-e, NFC-e, CT-e, MDF-e</b></td><td>documentos fiscais eletrônicos, autorizados em tempo real</td></tr></table></div>
  <h3>Blocos da EFD ICMS/IPI</h3>
  <ul><li><b>0</b> — abertura, identificação e cadastros (participantes, itens); <b>C</b> — documentos fiscais de mercadorias (C100 documento, C170 itens); <b>D</b> — documentos de serviços (transporte e comunicação); <b>E</b> — <b>apuração</b> do ICMS (E110 operações próprias; E200 ST; E300 DIFAL/FCP) e do IPI; <b>G</b> — CIAP (crédito do ativo permanente); <b>H</b> — <b>inventário físico</b>; <b>K</b> — controle da <b>produção e do estoque</b>; <b>1</b> — outras informações; <b>9</b> — controle e encerramento.</li></ul>
  <h3>Auditoria digital</h3>
  <ul><li>Cruzamentos automáticos ("malhas"): NF-e emitidas × EFD do emitente e do destinatário; EFD × informações de cartões e de meios de pagamento; inventário (Bloco H) × movimentação; crédito de ativo (Bloco G) × notas de aquisição.</li>
  <li>Indicadores de risco orientam a seleção: margens incompatíveis com o setor, crédito acumulado crescente, notas canceladas em excesso, inidoneidade de fornecedores.</li>
  <li>Programas de <b>autorregularização</b>: o fisco comunica a divergência antes de abrir a fiscalização, e o contribuinte pode corrigir e pagar.</li>
  <li>Ferramentas: SQL, planilhas, análise de dados (Python) e BI — o que liga esta área à de TI.</li></ul>` }
    ],
    questoes: [
      { top: 1, q: 'De acordo com a NBC TA 200, o objetivo geral do auditor independente é obter', o: ['segurança absoluta de que as demonstrações estão livres de qualquer erro.', 'segurança razoável de que as demonstrações contábeis como um todo estão livres de distorção relevante, independentemente se causada por fraude ou erro.', 'evidência de que não houve fraude na entidade.', 'garantia de que os controles internos são eficazes.', 'certeza sobre a continuidade da entidade.'], a: 1, e: 'Segurança razoável é alto nível de segurança, mas não absoluto, por causa das limitações inerentes da auditoria. A responsabilidade pelos controles e pela prevenção de fraudes é da administração.' },
      { top: 1, q: 'A postura que inclui uma mente questionadora e alerta para condições que possam indicar possível distorção devido a erro ou fraude é denominada', o: ['julgamento profissional.', 'ceticismo profissional.', 'independência na aparência.', 'zelo profissional.', 'objetividade.'], a: 1, e: 'Ceticismo profissional (NBC TA 200). Julgamento profissional é a aplicação de treinamento, conhecimento e experiência às decisões da auditoria.' },
      { top: 2, q: 'Quanto maior o risco de distorção relevante avaliado pelo auditor,', o: ['maior o risco de detecção que ele pode aceitar.', 'menor o risco de detecção aceitável, exigindo procedimentos substantivos mais extensos ou mais eficazes.', 'menor a necessidade de procedimentos substantivos.', 'maior a materialidade a ser adotada.', 'menor o risco de auditoria, automaticamente.'], a: 1, e: 'Relação inversa: para manter o risco de auditoria em nível aceitavelmente baixo, um RDM alto exige risco de detecção baixo — mais testes, mais perto da data-base, amostras maiores.' },
      { top: 2, q: 'O componente do risco de auditoria que o auditor pode controlar diretamente é o risco', o: ['inerente.', 'de controle.', 'de detecção.', 'de distorção relevante.', 'de negócio.'], a: 2, e: 'Risco inerente e de controle (que formam o risco de distorção relevante) existem independentemente da auditoria; o auditor os avalia. O risco de detecção depende da natureza, época e extensão dos procedimentos do auditor.' },
      { top: 2, q: 'Segundo a NBC TA 320, a materialidade para execução da auditoria', o: ['é sempre igual à materialidade para as demonstrações como um todo.', 'é fixada em valor menor que a materialidade global, para reduzir a probabilidade de que distorções não corrigidas e não detectadas, em conjunto, excedam a materialidade global.', 'é fixada em valor maior, para reduzir o trabalho.', 'só se aplica a entidades listadas.', 'não pode ser revisada durante a auditoria.'], a: 1, e: 'NBC TA 320, item 9. A materialidade pode ser revista se surgirem informações que a teriam alterado.' },
      { top: 3, q: 'Segundo o COSO, são componentes do controle interno', o: ['planejamento, execução, relatório, monitoramento e revisão.', 'ambiente de controle, avaliação de riscos, atividades de controle, informação e comunicação e atividades de monitoramento.', 'autorização, custódia, registro, conciliação e auditoria.', 'materialidade, risco, evidência, amostragem e opinião.', 'governança, compliance, riscos, auditoria e ética.'], a: 1, e: 'Os cinco componentes do COSO (2013), com 17 princípios. Autorização, custódia, registro e conferência são funções a segregar.' },
      { top: 3, q: 'Em uma empresa, o mesmo funcionário recebe os pagamentos dos clientes em dinheiro, registra a baixa das duplicatas e faz a conciliação das contas a receber. Essa situação viola, principalmente, o princípio de controle interno da', o: ['rotação de funcionários.', 'segregação de funções.', 'independência do auditor.', 'continuidade.', 'materialidade.'], a: 1, e: 'Custódia (receber o dinheiro), registro e conferência devem ser separados; juntos, permitem desviar recursos e esconder o desvio (lapping).' },
      { top: 3, q: 'Constitui limitação inerente do controle interno', o: ['a segregação de funções.', 'a possibilidade de conluio entre empregados e de burla dos controles pela administração.', 'a existência de auditoria interna.', 'a conciliação bancária mensal.', 'o uso de controles automatizados.'], a: 1, e: 'Mesmo bem desenhado, o controle interno dá segurança razoável: falha por erro humano, conluio, burla pela administração e pela relação custo-benefício.' },
      { top: 4, q: 'Para testar a asserção de integridade das contas a pagar (passivos não registrados), o procedimento mais adequado é', o: ['selecionar saldos registrados no razão de fornecedores e confrontar com as notas fiscais.', 'examinar pagamentos efetuados após a data do balanço e documentos de compras recebidos, verificando se as obrigações correspondentes estavam registradas.', 'recalcular os saldos de fornecedores.', 'observar a contagem física dos estoques.', 'indagar o contador sobre a existência de dívidas.'], a: 1, e: 'Integridade: parte-se da fonte (pagamentos posteriores, notas recebidas, faturas de fornecedores) para o registro. Partir do registro para o documento testa existência.' },
      { top: 4, q: 'Segundo a NBC TA 500, é, em regra, mais confiável a evidência', o: ['obtida por indagação ao pessoal da entidade.', 'obtida de fonte externa independente, em forma documental e original.', 'em cópia fornecida pela administração.', 'gerada internamente sem controles eficazes.', 'obtida oralmente do administrador.'], a: 1, e: 'A confiabilidade aumenta quando a evidência vem de fonte externa independente, é obtida diretamente pelo auditor, é documental e original, e quando os controles da entidade são eficazes.' },
      { top: 4, q: 'O procedimento em que o auditor acompanha a contagem física dos estoques realizada pelo pessoal da entidade é denominado', o: ['inspeção.', 'observação.', 'confirmação externa.', 'reexecução.', 'recálculo.'], a: 1, e: 'Observação: acompanhar processo executado por outros (NBC TA 501 exige o acompanhamento do inventário quando os estoques são relevantes). Inspeção é exame de documentos ou ativos; reexecução, refazer um controle.' },
      { top: 4, q: 'Na confirmação externa negativa (NBC TA 505), o terceiro consultado', o: ['responde sempre, concordando ou discordando.', 'responde apenas se discordar das informações fornecidas, o que a torna menos persuasiva que a positiva.', 'é a própria administração da entidade.', 'informa o saldo sem que ele conste do pedido.', 'deve ser escolhido pela entidade auditada.'], a: 1, e: 'Na positiva, há resposta em qualquer caso; na negativa, só em caso de discordância — por isso fornece evidência menos persuasiva e é usada só em condições específicas (RDM baixo, população grande de saldos pequenos).' },
      { top: 5, q: 'O risco de que a conclusão do auditor, com base em amostra, seja diferente da conclusão que seria alcançada se toda a população fosse submetida ao mesmo procedimento é o risco', o: ['de detecção não relacionado à amostragem.', 'de amostragem.', 'inerente.', 'de controle.', 'de negócio.'], a: 1, e: 'Definição da NBC TA 530. O risco não resultante da amostragem decorre de erro do auditor (procedimento inadequado, má interpretação da evidência).' },
      { top: 5, q: 'Após a data do balanço e antes da emissão do relatório do auditor, um cliente relevante, cujo crédito já apresentava sinais de dificuldade financeira em 31/12, teve a falência decretada. Esse evento', o: ['não deve ser considerado, por ter ocorrido após o encerramento.', 'deve ser apenas divulgado em nota explicativa.', 'deve gerar ajuste nas demonstrações, pois evidencia condição já existente na data do balanço.', 'exige abstenção de opinião.', 'deve ser registrado no exercício seguinte.'], a: 2, e: 'NBC TA 560 / CPC 24: eventos que evidenciam condições já existentes na data das demonstrações geram ajuste (perda estimada com o crédito). Condições surgidas depois só são divulgadas.' },
      { top: 5, q: 'De acordo com a NBC TA 240, o auditor deve presumir que há riscos de fraude', o: ['em todos os saldos do balanço.', 'no reconhecimento de receitas, e considerar sempre significativo o risco de burla dos controles pela administração.', 'apenas no caixa.', 'somente quando houver denúncia.', 'apenas em entidades sem auditoria interna.'], a: 1, e: 'A norma presume risco de fraude no reconhecimento da receita (presunção refutável, com justificativa) e trata a burla de controles pela administração como risco significativo em todas as auditorias.' },
      { top: 6, q: 'O auditor concluiu que as demonstrações contêm distorções relevantes e generalizadas. A opinião adequada é', o: ['com ressalva.', 'adversa.', 'abstenção de opinião.', 'não modificada, com parágrafo de ênfase.', 'não modificada, com parágrafo de outros assuntos.'], a: 1, e: 'Distorção relevante e generalizada → adversa. Relevante não generalizada → com ressalva. Impossibilidade de obter evidência com efeitos relevantes e generalizados → abstenção.' },
      { top: 6, q: 'O auditor não conseguiu obter evidência suficiente sobre os estoques, que representam parte substancial do ativo, e os possíveis efeitos são relevantes e generalizados. A opinião adequada é', o: ['adversa.', 'com ressalva.', 'abstenção de opinião.', 'não modificada.', 'não modificada com ênfase.'], a: 2, e: 'Limitação de escopo com efeitos possíveis relevantes e generalizados → abstenção. Se não fossem generalizados, caberia ressalva. Adversa exige evidência de distorção, não sua falta.' },
      { top: 6, q: 'O parágrafo de ênfase no relatório do auditor', o: ['modifica a opinião, tornando-a com ressalva.', 'refere-se a assunto apropriadamente apresentado ou divulgado nas demonstrações que, no julgamento do auditor, é fundamental para o entendimento dos usuários, sem modificar a opinião.', 'trata de assunto não divulgado nas demonstrações.', 'substitui a opinião adversa.', 'é obrigatório em todas as auditorias.'], a: 1, e: 'NBC TA 706. Assunto não apresentado nem divulgado vai para "outros assuntos". A ênfase não modifica a opinião.' },
      { top: 7, q: 'No levantamento quantitativo de estoques de determinada mercadoria, o fisco apurou: estoque inicial de 500 unidades, entradas com nota de 2.000 unidades, saídas com nota de 1.800 unidades e estoque final inventariado de 400 unidades. A conclusão é de', o: ['omissão de entradas de 300 unidades.', 'omissão de saídas de 300 unidades.', 'regularidade do estoque.', 'omissão de saídas de 700 unidades.', 'omissão de entradas de 100 unidades.'], a: 1, e: 'Estoque final calculado = 500 + 2.000 − 1.800 = 700. Inventariado = 400. Faltam 300 unidades: saíram sem nota fiscal (omissão de saídas), base para o lançamento do ICMS.' },
      { top: 7, q: 'Na auditoria da conta Caixa, a constatação de saldo credor (negativo) autoriza, nos termos da legislação que prevê a presunção,', o: ['o cancelamento da escrituração.', 'a presunção de omissão de receitas, ressalvada ao contribuinte a prova da improcedência.', 'a presunção absoluta de sonegação, sem direito a prova em contrário.', 'apenas a aplicação de multa formal.', 'o arbitramento automático do lucro, sem lançamento.'], a: 1, e: 'Caixa não pode ter saldo credor: o estouro indica pagamentos feitos com recursos não contabilizados. A presunção é legal e relativa (admite prova em contrário).' },
      { top: 7, q: 'A manutenção no balanço de obrigações já pagas ou inexistentes, que permite presumir que os pagamentos foram feitos com recursos não contabilizados, caracteriza', o: ['suprimento de caixa.', 'passivo fictício.', 'ativo oculto.', 'provisão indevida.', 'subavaliação de estoques.'], a: 1, e: 'Passivo fictício (ou não comprovado): presunção legal de omissão de receita, relativa.' },
      { top: 8, q: 'Na Escrituração Fiscal Digital (EFD ICMS/IPI), as informações do inventário físico e as do controle da produção e do estoque constam, respectivamente, dos blocos', o: ['C e D.', 'H e K.', 'E e G.', 'K e H.', '0 e 9.'], a: 1, e: 'Bloco H: inventário físico. Bloco K: controle da produção e do estoque. C: documentos de mercadorias; D: serviços; E: apuração; G: CIAP.' },
      { top: 8, q: 'O módulo do SPED que substituiu a DIPJ e contém a apuração do IRPJ e da CSLL é a', o: ['ECD.', 'ECF.', 'EFD-Contribuições.', 'EFD-Reinf.', 'EFD ICMS/IPI.'], a: 1, e: 'ECF (Escrituração Contábil Fiscal). A ECD traz os livros contábeis (Diário e Razão); a EFD-Contribuições, PIS/Cofins; a EFD-Reinf, retenções.' }
    ].map(FX)
  });
})();
