/* Receita Federal (Analista-Tributário) — Contabilidade Geral (16 questões, peso 2).
   Reaproveita os tópicos do ATRE (estrutura conceitual, escrituração, estoques, imobilizado, provisões, BP/DRE, DFC/DVA/DMPL),
   com acréscimos, e escreve: operações financeiras e AVP, folha de pagamento, depreciação/amortização/exaustão e
   apuração e destinação do resultado. As NBC TG do edital correspondem aos pronunciamentos do CPC. */
(function () {
  var AT = window.ATRE;
  var LOCAL = /Porto Alegre|do RS\b|Rio Grande do Sul|gaúch|Santa Catarina|\bIMA\b|\bIRGA\b|Banco Central|\bBCB\b/i;
  var semLocal = function (q) { return !LOCAL.test(q.q + ' ' + q.o.join(' ') + ' ' + (q.e || '')); };
  var semLocalC = function (c) { return !LOCAL.test(c.f + ' ' + c.v); };
  var OP = function (o) { o = o || {}; o.filtro = semLocal; o.filtroC = semLocalC; return o; };

  window.RFB.cont = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;

    pega('cont', 1, 'atre', 'cont', 1, OP({ titulo: 'Estrutura conceitual (NBC TG Estrutura Conceitual = CPC 00), patrimônio e fatos contábeis', html: `
  <div class="box">O edital cita as normas pelo nome do CFC (<b>NBC TG</b>); o conteúdo é o dos pronunciamentos do CPC: NBC TG Estrutura Conceitual = CPC 00; NBC TG 04 = CPC 04 (intangível); NBC TG 16 = CPC 16 (estoques); NBC TG 25 = CPC 25 (provisões); NBC TG 27 = CPC 27 (imobilizado); NBC TG 12 = CPC 12 (ajuste a valor presente); NBC TG 03 = CPC 03 (DFC); NBC TG 09 = CPC 09 (DVA); NBC TG 26 = CPC 26 (apresentação das demonstrações).</div>
  <h3>Patrimônio e suas variações</h3>
  <ul><li><b>Patrimônio</b>: conjunto de bens, direitos e obrigações. <b>Ativo</b> (bens e direitos, aplicações de recursos), <b>passivo</b> (obrigações com terceiros, origens de recursos de terceiros) e <b>patrimônio líquido</b> (recursos próprios). Origens = aplicações: Passivo + PL = Ativo.</li>
  <li>Situações líquidas: <b>positiva</b> (A &gt; P), <b>nula</b> (A = P), <b>negativa ou passivo a descoberto</b> (A &lt; P). Patrimônio bruto = ativo total.</li></ul>
  <h3>Fatos contábeis</h3>
  <div class="tw"><table><tr><th>Fato</th><th>Efeito no PL</th><th>Exemplo</th></tr>
  <tr><td><b>Permutativo</b> (qualitativo)</td><td>não altera o PL — troca entre contas patrimoniais</td><td>compra de mercadoria a prazo; pagamento de fornecedor; depósito em banco</td></tr>
  <tr><td><b>Modificativo aumentativo</b></td><td>aumenta o PL (receita)</td><td>receita de serviços recebida; juros recebidos</td></tr>
  <tr><td><b>Modificativo diminutivo</b></td><td>diminui o PL (despesa)</td><td>pagamento de aluguel do mês; apropriação de salários</td></tr>
  <tr><td><b>Misto</b> (aumentativo ou diminutivo)</td><td>permuta + resultado ao mesmo tempo</td><td>venda de imobilizado com lucro; pagamento de duplicata com juros</td></tr></table></div>
  <ul><li>Integralização de capital em dinheiro <b>aumenta</b> o PL, mas não é receita (é transação com sócios). Distribuição de dividendos reduz o PL sem ser despesa.</li></ul>` }));
    mais('cont', 1, [
      { q: 'O pagamento de uma duplicata de R$ 10.000,00 com juros de mora de R$ 300,00, em dinheiro, constitui fato contábil', o: ['permutativo.', 'modificativo aumentativo.', 'misto diminutivo.', 'misto aumentativo.', 'modificativo diminutivo.'], a: 2, e: 'Há permuta (redução de caixa e de fornecedores em R$ 10.000) e despesa de juros (R$ 300) que reduz o PL: fato misto diminutivo.' },
      { q: 'Uma empresa possui bens de R$ 300.000, direitos de R$ 120.000 e obrigações de R$ 450.000. Sua situação líquida é', o: ['positiva de R$ 30.000.', 'nula.', 'negativa (passivo a descoberto) de R$ 30.000.', 'positiva de R$ 420.000.', 'negativa de R$ 450.000.'], a: 2, e: 'Ativo = 300.000 + 120.000 = 420.000; PL = 420.000 − 450.000 = −30.000: passivo a descoberto.' }
    ], [['Fato permutativo × modificativo × misto', '**Permutativo**: não altera o PL. **Modificativo**: só receita ou despesa (altera o PL). **Misto**: permuta + resultado.']]);

    pega('cont', 2, 'atre', 'cont', 2, OP({ titulo: 'Contas, plano de contas, escrituração (livros e SPED), balancete de verificação e operações com mercadorias', html: `
  <h3>Contas e plano de contas</h3>
  <ul><li><b>Contas patrimoniais</b> (ativo, passivo e PL: saldo transferido para o exercício seguinte) × <b>contas de resultado</b> (receitas e despesas: zeradas no encerramento do exercício, contra a apuração do resultado).</li>
  <li><b>Natureza do saldo</b>: devedora — ativo e despesas; credora — passivo, PL e receitas. <b>Contas retificadoras</b> têm saldo oposto ao grupo: depreciação acumulada, perdas estimadas em créditos, ações em tesouraria e prejuízos acumulados (no PL, saldo devedor), juros a apropriar.</li>
  <li><b>Plano de contas</b>: estrutura codificada (ex.: 1 Ativo, 2 Passivo e PL, 3 Receitas, 4 Custos e despesas) com função e funcionamento de cada conta. Contas <b>sintéticas</b> agrupam; <b>analíticas</b> recebem lançamentos.</li></ul>
  <h3>Escrituração</h3>
  <ul><li><b>Método das partidas dobradas</b>. Elementos do lançamento: local e data, conta debitada, conta creditada, histórico e valor. Fórmulas: <b>1ª</b> (1 débito e 1 crédito), <b>2ª</b> (1 débito e vários créditos), <b>3ª</b> (vários débitos e 1 crédito), <b>4ª</b> (vários e vários).</li>
  <li><b>Livro Diário</b>: obrigatório (Código Civil, art. 1.180), registra cronologicamente todas as operações; deve ser autenticado na Junta Comercial. <b>Razão</b>: organiza os lançamentos por conta; obrigatório pela legislação do IR (para o lucro real). Outros: Inventário, Registro de Duplicatas, Lalur/e-Lalur.</li>
  <li><b>SPED</b> (Decreto 6.022/2007): escrituração digital. <b>ECD</b> (Escrituração Contábil Digital: substitui o Diário, o Razão e os balancetes em papel), <b>ECF</b> (Escrituração Contábil Fiscal: apuração do IRPJ e da CSLL, com o e-Lalur e o e-Lacs; substituiu a DIPJ), <b>EFD ICMS/IPI</b>, <b>EFD-Contribuições</b> (PIS/Cofins), <b>EFD-Reinf</b> e <b>eSocial</b> (folha e retenções), <b>NF-e</b>.</li>
  <li><b>Correção de erros</b>: <b>estorno</b> (lançamento inverso ao errado, anulando-o), <b>transferência</b> (passa o valor da conta errada para a certa), <b>complementação</b> (lança a diferença a maior ou a menor). Não se rasura nem se apaga.</li></ul>
  <h3>Balancete de verificação</h3>
  <ul><li>Relação das contas com seus saldos devedores e credores em determinada data. <b>Soma dos saldos devedores = soma dos saldos credores</b> — mas a igualdade não garante a ausência de erros: lançamento omitido, lançado em duplicidade, em conta errada da mesma natureza ou com débito e crédito invertidos não são detectados.</li></ul>` }));
    mais('cont', 2, [
      { q: 'Em um balancete de verificação corretamente somado, os totais de saldos devedores e credores são iguais. Ainda assim, pode haver erro de', o: ['lançamento de débito sem o crédito correspondente.', 'lançamento omitido por completo.', 'soma errada de uma conta devedora.', 'transcrição de saldo credor como devedor.', 'débito lançado por valor diferente do crédito.'], a: 1, e: 'A omissão total (ou a duplicidade, ou a conta errada de mesma natureza) mantém a igualdade. As demais alternativas desequilibram o balancete.' },
      { q: 'A escrituração digital que substituiu a DIPJ e contém a apuração do IRPJ e da CSLL, incluindo o e-Lalur e o e-Lacs, é a', o: ['ECD.', 'ECF.', 'EFD-Contribuições.', 'EFD-Reinf.', 'NF-e.'], a: 1, e: 'ECF — Escrituração Contábil Fiscal. A ECD substitui os livros contábeis em papel (Diário, Razão).' },
      { q: 'São contas de natureza devedora:', o: ['fornecedores e capital social.', 'despesas de salários e depreciação acumulada.', 'caixa e prejuízos acumulados.', 'receita de vendas e reserva legal.', 'juros passivos a pagar e duplicatas descontadas.'], a: 2, e: 'Caixa (ativo) e prejuízos acumulados (retificadora do PL) têm saldo devedor. Depreciação acumulada é retificadora do ativo, de saldo credor; fornecedores, capital, receitas e reservas são credoras.' }
    ], [['Livro Diário × Razão', '**Diário**: ordem cronológica, obrigatório pelo Código Civil. **Razão**: por conta, obrigatório pela legislação do IR (lucro real).'], ['ECD × ECF', '**ECD**: escrituração contábil (Diário, Razão). **ECF**: apuração de IRPJ e CSLL (e-Lalur/e-Lacs); substituiu a DIPJ.'], ['Balancete equilibrado garante ausência de erros?', '**Não**: omissões, duplicidades e lançamentos em conta errada da mesma natureza passam despercebidos.']]);

    pega('cont', 3, 'atre', 'cont', 5, OP({ titulo: 'Operações com mercadorias e estoques (NBC TG 16): custo de aquisição, tributos recuperáveis, inventário e métodos de avaliação', html: `
  <h3>Tributos na compra e na venda de mercadorias (comércio)</h3>
  <div class="tw"><table><tr><th>Tributo</th><th>Na compra para revenda</th><th>Na venda</th></tr>
  <tr><td><b>ICMS</b> (até a transição para o IBS)</td><td>recuperável (crédito) — não entra no custo</td><td>dedução da receita bruta</td></tr>
  <tr><td><b>IPI</b></td><td>o comerciante não contribuinte <b>não recupera</b>: integra o custo; o industrial recupera o IPI dos insumos</td><td>destacado "por fora": não compõe a receita bruta na DRE (é cobrado do cliente e repassado)</td></tr>
  <tr><td><b>PIS e Cofins não cumulativos</b> (lucro real)</td><td>crédito de 1,65% + 7,6% = <b>9,25%</b> sobre o valor da compra <b>sem o ICMS</b> (Lei 14.592/2023) — não entra no custo</td><td>dedução da receita bruta</td></tr>
  <tr><td>PIS e Cofins cumulativos (lucro presumido)</td><td>sem crédito</td><td>0,65% + 3% sobre a receita</td></tr></table></div>
  <ul><li>Exemplo: comércio no lucro real compra mercadorias por R$ 10.000, com ICMS de 18% (R$ 1.800) recuperável. Desde a <b>Lei 14.592/2023</b>, o ICMS da aquisição não dá direito a crédito de PIS/Cofins (efeito espelho da exclusão do ICMS da base das contribuições nas vendas, decidida pelo STF no Tema 69): crédito = 9,25% × (10.000 − 1.800) = R$ 758,50. Custo = 10.000 − 1.800 − 758,50 = <b>R$ 7.441,50</b>.</li>
  <li>Exemplo com IPI: compra por R$ 10.000 + IPI de 10% (R$ 1.000), total da nota R$ 11.000, ICMS de 18% sobre 10.000 (R$ 1.800). Desconsiderando PIS/Cofins, para um comerciante (não recupera IPI, recupera ICMS): custo = 11.000 − 1.800 = <b>R$ 9.200</b>. Para uma indústria (recupera os dois): custo = 11.000 − 1.000 − 1.800 = <b>R$ 8.200</b>.</li>
  <li>Fretes e seguros pagos pelo comprador integram o custo (e geram crédito de ICMS e, no não cumulativo, de PIS/Cofins, quando tributados). Descontos <b>incondicionais</b> reduzem o custo; <b>condicionais</b> são receita financeira.</li></ul>
  <h3>Exemplo comparativo: PEPS × média ponderada móvel</h3>
  <div class="tw"><table><tr><th>Data</th><th>Movimento</th><th>PEPS</th><th>Média móvel</th></tr>
  <tr><td>01</td><td>estoque inicial 10 un × R$ 20</td><td>200</td><td>200 (média 20)</td></tr>
  <tr><td>05</td><td>compra 10 un × R$ 26</td><td>+260</td><td>460 / 20 un = média 23</td></tr>
  <tr><td>10</td><td>venda de 15 un</td><td>CMV = 10 × 20 + 5 × 26 = <b>330</b></td><td>CMV = 15 × 23 = <b>345</b></td></tr>
  <tr><td>—</td><td>estoque final (5 un)</td><td>5 × 26 = 130</td><td>5 × 23 = 115</td></tr></table></div>
  <ul><li>Com preços em alta, o PEPS dá CMV menor e lucro maior; o estoque final fica mais próximo do custo de reposição.</li></ul>` }));
    mais('cont', 3, [
      { q: 'Uma empresa comercial, tributada pelo lucro real (PIS/Cofins não cumulativos), adquiriu mercadorias para revenda por R$ 20.000,00, com ICMS de 12% incluído no preço. Pagou ainda frete de R$ 1.000,00, sem ICMS. Considerando crédito de PIS/Cofins de 9,25% sobre as compras e o frete, observada a legislação vigente quanto ao ICMS na base dos créditos, o custo das mercadorias é de', o: ['R$ 21.000,00.', 'R$ 18.600,00.', 'R$ 16.879,50.', 'R$ 16.657,50.', 'R$ 16.750,00.'], a: 2, e: 'ICMS: 12% × 20.000 = 2.400. Base do crédito de PIS/Cofins sem o ICMS (Lei 14.592/2023): 21.000 − 2.400 = 18.600; crédito = 9,25% × 18.600 = 1.720,50. Custo = 21.000 − 2.400 − 1.720,50 = 16.879,50. (R$ 16.657,50 seria o resultado com o ICMS na base do crédito, regra anterior.)' },
      { q: 'Em período de preços crescentes, em comparação com o custo médio ponderado, o método PEPS resulta em', o: ['CMV maior e lucro bruto menor.', 'CMV menor, lucro bruto maior e estoque final maior.', 'CMV e estoque final iguais.', 'estoque final menor e lucro maior.', 'CMV maior e estoque final maior.'], a: 1, e: 'No PEPS, saem primeiro as unidades mais antigas (mais baratas): CMV menor, lucro maior e estoque final (unidades recentes, mais caras) maior.' }
    ], [['IPI na compra por comerciante × indústria', '**Comerciante** (não contribuinte): IPI integra o custo. **Indústria**: recupera o IPI dos insumos.'], ['Crédito de PIS/Cofins não cumulativo', '**1,65% + 7,6% = 9,25%** sobre compras de bens para revenda e insumos (lucro real), **sem o ICMS** na base (Lei 14.592/2023).']]);

    nova('cont', { t: '4. Operações financeiras, ajuste a valor presente (NBC TG 12), despesas antecipadas, receitas antecipadas e perdas estimadas em créditos', html: `
  <h3>Empréstimos e financiamentos obtidos</h3>
  <ul><li>Captação com juros prefixados: o passivo é registrado pelo valor total a pagar, e os juros ainda não incorridos ficam em conta <b>retificadora do passivo</b> ("encargos financeiros a transcorrer" ou "juros a apropriar"), apropriados como <b>despesa financeira pela competência</b> (taxa efetiva).</li>
  <li>Exemplo: empréstimo de R$ 100.000 para pagar R$ 112.000 em 12 meses. Na captação: <b>D</b> Bancos 100.000 · <b>D</b> Encargos a transcorrer (retificadora) 12.000 · <b>C</b> Empréstimos 112.000. A cada mês, apropria-se a despesa: <b>D</b> Despesa financeira · <b>C</b> Encargos a transcorrer.</li>
  <li><b>Custos de transação</b> (tarifas, IOF na captação) são deduzidos do valor captado e apropriados ao resultado junto com os juros, pela taxa efetiva (CPC 08).</li>
  <li><b>Desconto de duplicatas</b>: a empresa antecipa o recebimento junto ao banco, mas continua responsável se o cliente não pagar — é <b>empréstimo</b> (passivo "duplicatas descontadas" ou "títulos descontados"), não baixa do contas a receber. A diferença entre o valor do título e o líquido recebido é despesa financeira a apropriar.</li>
  <li><b>Aplicações financeiras</b>: os rendimentos são reconhecidos como receita financeira pela competência ("pro rata temporis"); o IR retido na fonte é ativo (antecipação do IRPJ devido).</li></ul>
  <h3>Ajuste a valor presente (CPC 12 / NBC TG 12)</h3>
  <ul><li>Ativos e passivos de <b>longo prazo</b> são ajustados a valor presente obrigatoriamente; os de <b>curto prazo</b>, quando o efeito for <b>relevante</b> (Lei 6.404, art. 183, VIII, e art. 184, III).</li>
  <li>Venda a prazo com juros embutidos: a receita de vendas é reconhecida pelo <b>valor presente</b> (o valor à vista); a diferença vai para "<b>ajuste a valor presente</b>" (retificadora de clientes) e é reconhecida como <b>receita financeira</b> ao longo do prazo. Na compra a prazo, o estoque é registrado pelo valor presente e a diferença vira despesa financeira ao longo do tempo.</li>
  <li>Taxa de desconto: a que reflita as avaliações atuais de mercado quanto ao valor do dinheiro no tempo e aos riscos específicos do ativo ou passivo (antes dos impostos).</li></ul>
  <h3>Despesas antecipadas e receitas antecipadas</h3>
  <ul><li><b>Despesas pagas antecipadamente</b> (seguros, aluguéis, assinaturas pagos adiantado): registradas no <b>ativo</b> (circulante ou não circulante) e apropriadas como despesa à medida que o período transcorre. Seguro anual de R$ 12.000 pago em 1º/10: em 31/12, despesa de 3.000 e ativo remanescente de 9.000.</li>
  <li><b>Receitas recebidas antecipadamente</b> (adiantamentos de clientes, aluguéis recebidos adiantado): são <b>passivo</b> (obrigação de entregar o bem ou o serviço) até a entrega; então viram receita (CPC 47: receita reconhecida quando a obrigação de desempenho é satisfeita).</li>
  <li>Despesas incorridas e não pagas (salários de dezembro pagos em janeiro, juros incorridos): despesa no período e passivo. Receitas ganhas e não recebidas: receita e ativo.</li></ul>
  <h3>Perdas estimadas em créditos de liquidação duvidosa</h3>
  <ul><li>Conta <b>retificadora</b> do contas a receber (antiga "provisão para devedores duvidosos"), constituída contra despesa. Pelo CPC 48, usa-se o modelo de <b>perdas esperadas</b>. Baixa de um crédito incobrável já coberto: <b>D</b> Perdas estimadas · <b>C</b> Clientes (sem afetar o resultado). Recuperação posterior de crédito baixado: receita.</li>
  <li>Fiscalmente (lucro real), a dedutibilidade das perdas no recebimento de créditos segue os critérios da Lei 9.430/1996, arts. 9º a 14 (valores, prazos de vencimento e cobrança); o excesso contábil é adicionado no Lalur.</li></ul>`,
      links: [['Pronunciamentos do CPC (CPC 12, 08, 47 e 48)', 'https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos'], ['Videoaulas: ajuste a valor presente e encargos a transcorrer', YT('ajuste a valor presente contabilidade encargos financeiros a transcorrer concurso')]] }, [
      { q: 'Em 1º de novembro, uma empresa pagou R$ 18.000,00 por um seguro com vigência de 12 meses. No balanço de 31 de dezembro do mesmo ano, o saldo de seguros a apropriar e a despesa reconhecida no ano são, respectivamente,', o: ['R$ 18.000,00 e zero.', 'R$ 15.000,00 e R$ 3.000,00.', 'R$ 3.000,00 e R$ 15.000,00.', 'R$ 16.500,00 e R$ 1.500,00.', 'zero e R$ 18.000,00.'], a: 1, e: 'R$ 1.500 por mês; 2 meses transcorridos (novembro e dezembro): despesa de 3.000; ativo remanescente de 15.000.' },
      { q: 'Uma empresa descontou duplicatas de R$ 50.000,00 em um banco, recebendo líquido R$ 48.000,00, permanecendo responsável pelo pagamento se os clientes não pagarem. O registro correto, na data do desconto, inclui', o: ['baixa das duplicatas a receber de R$ 50.000,00 e despesa financeira de R$ 2.000,00.', 'crédito em duplicatas descontadas (passivo) de R$ 50.000,00, débito em bancos de R$ 48.000,00 e débito em encargos a apropriar de R$ 2.000,00.', 'receita financeira de R$ 2.000,00.', 'crédito em clientes de R$ 48.000,00.', 'débito em duplicatas descontadas de R$ 50.000,00.'], a: 1, e: 'O desconto com direito de regresso é um empréstimo: passivo de R$ 50.000 (duplicatas descontadas), entrada de R$ 48.000 e encargos de R$ 2.000 a apropriar como despesa financeira pela competência.' },
      { q: 'Em 20 de dezembro, uma empresa recebeu R$ 30.000,00 de um cliente como adiantamento por mercadorias que serão entregues em fevereiro. Em 31 de dezembro, esse valor deve figurar como', o: ['receita de vendas.', 'ativo circulante (clientes).', 'passivo circulante (adiantamentos de clientes).', 'patrimônio líquido.', 'receita financeira.'], a: 2, e: 'Enquanto não entregar as mercadorias, a empresa tem uma obrigação: passivo. A receita só é reconhecida quando a obrigação de desempenho é satisfeita (CPC 47).' },
      { q: 'Uma empresa vendeu mercadorias a prazo, para recebimento em 2 anos, por R$ 121.000,00; o preço à vista seria R$ 100.000,00. Segundo o CPC 12, na data da venda a empresa deve reconhecer', o: ['receita de vendas de R$ 121.000,00.', 'receita de vendas de R$ 100.000,00 e ajuste a valor presente de R$ 21.000,00, retificador de clientes, a ser apropriado como receita financeira.', 'receita financeira de R$ 21.000,00 imediatamente.', 'receita de vendas de R$ 100.000,00 e passivo de R$ 21.000,00.', 'nenhuma receita até o recebimento.'], a: 1, e: 'A venda de longo prazo é ajustada a valor presente: receita pelo valor à vista; os juros embutidos são receita financeira ao longo do prazo.' },
      { q: 'A baixa de um crédito considerado incobrável, cujo valor já estava coberto pelas perdas estimadas em créditos de liquidação duvidosa constituídas no período anterior, provoca', o: ['redução do resultado do período, pelo valor do crédito.', 'débito em perdas estimadas e crédito em clientes, sem efeito no resultado.', 'aumento do patrimônio líquido.', 'débito em clientes e crédito em despesas.', 'reversão das perdas estimadas como receita.'], a: 1, e: 'A despesa já foi reconhecida quando a perda estimada foi constituída; a baixa só usa a retificadora.' }
    ], [
      ['Encargos financeiros a transcorrer', 'Retificadora do **passivo** (juros prefixados ainda não incorridos), apropriada como despesa pela competência.'],
      ['Duplicatas descontadas', 'Com direito de regresso, é **empréstimo** (passivo), não baixa de clientes.'],
      ['AVP: longo × curto prazo', '**Longo prazo**: obrigatório. **Curto prazo**: quando o efeito for relevante.'],
      ['Despesa antecipada × receita antecipada', '**Despesa paga antecipadamente**: ativo. **Receita recebida antecipadamente** (adiantamento de cliente): passivo.'],
      ['Perdas estimadas em créditos', 'Retificadora do contas a receber; a baixa do incobrável já coberto **não afeta** o resultado.']
    ]);

    nova('cont', { t: '5. Folha de pagamento: salários, encargos sociais, retenções, férias e 13º salário', html: `
  <h3>Os lançamentos do mês</h3>
  <div class="tw"><table><tr><th>Item</th><th>Natureza</th><th>Lançamento (apropriação)</th></tr>
  <tr><td>Salário bruto</td><td><b>despesa</b> (ou custo de produção) da empresa</td><td>D Despesa com salários · C Salários a pagar</td></tr>
  <tr><td>INSS do empregado (retido, alíquotas progressivas de 7,5% a 14%)</td><td><b>não é despesa</b> da empresa: é desconto do salário, que ela recolhe</td><td>D Salários a pagar · C INSS a recolher</td></tr>
  <tr><td>IRRF do empregado</td><td>desconto do salário</td><td>D Salários a pagar · C IRRF a recolher</td></tr>
  <tr><td>Vale-transporte (até 6% do salário) e outros descontos</td><td>desconto do salário (a parte paga pela empresa além disso é despesa)</td><td>D Salários a pagar · C Vale-transporte a recuperar (ou a conta do benefício)</td></tr>
  <tr><td>INSS patronal (20% + RAT 1% a 3% × FAP + terceiros/Sistema S ≈ 5,8%)</td><td><b>despesa</b> da empresa (encargo)</td><td>D Despesa com encargos sociais · C INSS a recolher</td></tr>
  <tr><td>FGTS (8% do salário)</td><td><b>despesa</b> da empresa (não é descontado do empregado)</td><td>D Despesa com FGTS · C FGTS a recolher</td></tr>
  <tr><td>Salário-família e salário-maternidade pagos pela empresa</td><td>adiantados pela empresa e <b>deduzidos</b> do INSS a recolher</td><td>D INSS a recolher · C Salários a pagar</td></tr></table></div>
  <ul><li>Exemplo: salário bruto de R$ 10.000; INSS do empregado de R$ 900; IRRF de R$ 600; INSS patronal total de 27,8% (R$ 2.780); FGTS de 8% (R$ 800). <b>Despesa total da empresa</b> = 10.000 + 2.780 + 800 = <b>R$ 13.580</b>. <b>Salário líquido</b> a pagar = 10.000 − 900 − 600 = <b>R$ 8.500</b>. Passivo de INSS a recolher = 900 + 2.780 = 3.680.</li></ul>
  <h3>Férias e 13º salário: apropriação mensal por competência</h3>
  <ul><li>A cada mês, a empresa reconhece 1/12 do <b>13º salário</b> e 1/12 das <b>férias + 1/3</b>, mais os encargos (INSS patronal e FGTS) sobre esses valores: D Despesa com 13º (ou férias) · C 13º a pagar (ou férias a pagar) — passivos já certos, que muitos ainda chamam de "provisões".</li>
  <li>Férias: salário + 1/3 constitucional. Salário de R$ 3.000: férias mensais apropriadas = (3.000 + 1.000) ÷ 12 = R$ 333,33 por mês, mais encargos.</li>
  <li>No pagamento, baixa-se o passivo: D 13º a pagar · C Bancos (e as retenções). Diferenças entre o valor apropriado e o efetivamente pago (por reajustes) vão ao resultado.</li></ul>
  <h3>Outros pontos</h3>
  <ul><li><b>Pró-labore</b> dos sócios: despesa; sobre ele incide INSS patronal de 20% e retenção de 11% do contribuinte individual. Não há FGTS.</li>
  <li><b>Desoneração da folha (CPRB)</b>: para os setores alcançados (Lei 12.546/2011), a contribuição patronal de 20% sobre a folha é substituída por alíquota sobre a <b>receita bruta</b>; a Lei 14.973/2024 prevê a reoneração gradual a partir de 2025, com retorno integral à contribuição sobre a folha em 2028.</li>
  <li>Na indústria, a mão de obra direta e seus encargos compõem o <b>custo de produção</b> (estoque) e só vão ao resultado quando o produto é vendido (CPV).</li></ul>`,
      links: [['Videoaulas: contabilização da folha de pagamento', YT('contabilização folha de pagamento encargos INSS FGTS férias 13º concurso contabilidade')]] }, [
      { q: 'A folha de pagamento de uma empresa apresentou: salários brutos de R$ 50.000,00; INSS descontado dos empregados de R$ 4.500,00; IRRF de R$ 3.000,00; INSS patronal de R$ 13.900,00; FGTS de R$ 4.000,00. A despesa total da empresa com a folha do mês é de', o: ['R$ 50.000,00.', 'R$ 42.500,00.', 'R$ 67.900,00.', 'R$ 75.400,00.', 'R$ 63.900,00.'], a: 2, e: 'Despesa = salário bruto + encargos patronais = 50.000 + 13.900 + 4.000 = 67.900. O INSS e o IRRF descontados são retenções do empregado, não despesas adicionais.' },
      { q: 'No mesmo exemplo, o valor líquido dos salários a pagar aos empregados é de', o: ['R$ 50.000,00.', 'R$ 42.500,00.', 'R$ 46.000,00.', 'R$ 45.500,00.', 'R$ 32.100,00.'], a: 1, e: 'Líquido = 50.000 − 4.500 − 3.000 = 42.500. O FGTS e o INSS patronal não são descontados do empregado.' },
      { q: 'Sobre a contabilização do FGTS incidente sobre a folha de salários, é correto afirmar que', o: ['é descontado do salário do empregado.', 'constitui despesa da empresa, com contrapartida em passivo (FGTS a recolher).', 'é registrado no ativo como depósito judicial.', 'é receita do empregador.', 'só é contabilizado na rescisão do contrato de trabalho.'], a: 1, e: 'O FGTS (8%) é encargo do empregador: despesa (ou custo) com contrapartida no passivo até o recolhimento.' },
      { q: 'Um empregado recebe salário mensal de R$ 6.000,00. Desconsiderando encargos, a apropriação mensal de férias (com o adicional de 1/3) e de 13º salário, pelo regime de competência, totaliza', o: ['R$ 500,00.', 'R$ 666,67.', 'R$ 1.166,67.', 'R$ 1.000,00.', 'R$ 2.000,00.'], a: 2, e: '13º: 6.000 ÷ 12 = 500. Férias + 1/3: 8.000 ÷ 12 = 666,67. Total: 1.166,67 por mês.' }
    ], [
      ['INSS do empregado × INSS patronal', '**Do empregado**: desconto do salário (não é despesa da empresa). **Patronal**: despesa da empresa.'],
      ['FGTS', '**8%**, encargo do empregador (despesa); não é descontado do salário.'],
      ['Despesa total × salário líquido', '**Despesa**: bruto + encargos patronais. **Líquido**: bruto − retenções (INSS do empregado, IRRF, VT).'],
      ['Férias e 13º por competência', '1/12 por mês do **13º** e de **férias + 1/3**, com encargos.']
    ]);

    pega('cont', 6, 'atre', 'cont', 6, OP({ titulo: 'Ativo imobilizado (NBC TG 27), ativo intangível (NBC TG 04) e redução ao valor recuperável', html: `
  <h3>Intangível em mais detalhe (CPC 04)</h3>
  <ul><li>Exemplos: softwares (o adquirido separadamente é intangível; o sistema operacional de um computador integra o imobilizado), marcas e patentes adquiridas, direitos autorais, licenças, concessões, carteiras de clientes adquiridas, direitos de exploração.</li>
  <li><b>Mensuração inicial</b>: pelo custo — preço de compra e gastos diretamente atribuíveis à preparação para o uso. Adquirido em <b>combinação de negócios</b>: valor justo na data da aquisição (o goodwill é o excesso do preço sobre o valor justo líquido dos ativos identificáveis).</li>
  <li><b>Mensuração posterior</b>: método do custo (custo − amortização − perdas por impairment). A reavaliação é vedada pela lei societária brasileira (Lei 11.638/2007).</li>
  <li>Gastos que <b>não</b> geram intangível: pesquisa, treinamento, publicidade, gastos pré-operacionais, reorganização, marcas e listas de clientes geradas internamente.</li>
  <li>Amortização: pela vida útil definida, começando quando o ativo está disponível para uso; método que reflita o padrão de consumo (se não for possível determiná-lo, linear). Valor residual, em regra, zero.</li></ul>` }));

    nova('cont', { t: '7. Depreciação, amortização e exaustão: métodos, vida útil, valor residual e regras fiscais', html: `
  <h3>Conceitos</h3>
  <div class="tw"><table><tr><th>Figura</th><th>Incide sobre</th><th>Exemplos</th></tr>
  <tr><td><b>Depreciação</b></td><td>bens tangíveis do imobilizado sujeitos a desgaste, uso, ação da natureza ou obsolescência</td><td>edifícios, máquinas, veículos, móveis, computadores</td></tr>
  <tr><td><b>Amortização</b></td><td>intangíveis de vida útil definida e direitos com prazo limitado; benfeitorias em imóveis de terceiros (pelo prazo do contrato, se menor que a vida útil)</td><td>software, licenças, patentes, direitos de concessão</td></tr>
  <tr><td><b>Exaustão</b></td><td>recursos minerais e florestais (e outros recursos naturais) explorados</td><td>jazida, floresta destinada a corte</td></tr></table></div>
  <ul><li>Não se depreciam: <b>terrenos</b>, obras de arte e antiguidades que não perdem valor, bens que aumentam de valor com o tempo, e intangíveis de vida útil <b>indefinida</b> (sujeitos a teste de impairment anual).</li>
  <li><b>Valor depreciável = custo − valor residual</b>. Início: quando o bem está <b>disponível para uso</b> (não quando é comprado nem quando começa a ser usado). A depreciação não cessa quando o ativo fica ocioso (salvo no método das unidades produzidas).</li>
  <li><b>Componentes</b> significativos com vidas úteis diferentes são depreciados separadamente (ex.: motor e fuselagem de um avião).</li></ul>
  <h3>Métodos com exemplo (custo 50.000; residual 5.000; vida útil 5 anos)</h3>
  <div class="tw"><table><tr><th>Método</th><th>Cálculo</th><th>1º ano</th></tr>
  <tr><td><b>Linear (quotas constantes)</b></td><td>(50.000 − 5.000) ÷ 5</td><td><b>9.000</b> por ano</td></tr>
  <tr><td><b>Soma dos dígitos dos anos</b> (decrescente)</td><td>soma = 1+2+3+4+5 = 15; 1º ano = 5/15 × 45.000</td><td><b>15.000</b> (2º ano: 4/15 = 12.000...)</td></tr>
  <tr><td><b>Saldo decrescente</b></td><td>taxa fixa sobre o valor contábil remanescente</td><td>maior nos primeiros anos</td></tr>
  <tr><td><b>Unidades produzidas</b></td><td>45.000 × (unidades do período ÷ produção total estimada)</td><td>conforme o uso</td></tr></table></div>
  <ul><li>Revisão de vida útil, valor residual e método ao menos no fim de cada exercício: mudança de <b>estimativa</b>, com efeito <b>prospectivo</b>. Ex.: após 2 anos (depreciação acumulada de 18.000, valor contábil de 32.000), a vida útil remanescente é revista para 4 anos: nova quota = (32.000 − 5.000) ÷ 4 = 6.750.</li>
  <li><b>Baixa</b>: ganho ou perda = valor da venda − valor contábil (custo − depreciação acumulada − impairment), em outras receitas/despesas operacionais.</li></ul>
  <h3>Regras fiscais (IRPJ, lucro real)</h3>
  <ul><li>A Receita fixa <b>taxas anuais de depreciação</b> (IN RFB 1.700/2017, Anexo III). Referências: <b>edifícios 4%</b> (25 anos); <b>máquinas e equipamentos 10%</b> (10 anos); <b>móveis e utensílios 10%</b>; <b>veículos 20%</b> (5 anos); <b>computadores e periféricos 20%</b>.</li>
  <li><b>Depreciação acelerada por turnos</b> (bens móveis): coeficiente <b>1,0</b> para um turno de 8 horas, <b>1,5</b> para dois turnos e <b>2,0</b> para três turnos.</li>
  <li><b>Depreciação acelerada incentivada</b> (benefícios fiscais setoriais): feita só no e-Lalur, por exclusão, sem afetar a contabilidade; o total deduzido não pode passar do custo do bem e, depois, a depreciação contábil é adicionada.</li>
  <li>Bens de pequeno valor (até R$ 1.200) ou vida útil de até 1 ano podem ser deduzidos diretamente como despesa. Só é dedutível a depreciação de bens <b>intrinsecamente relacionados</b> com a produção ou comercialização.</li>
  <li>A diferença entre a depreciação contábil (vida útil econômica) e a fiscal (taxas da Receita) é ajustada no e-Lalur (Lei 12.973/2014), sem obrigar a contabilidade a seguir as taxas fiscais.</li></ul>`,
      links: [['IN RFB 1.700/2017 (Anexo III — taxas de depreciação)', G('IN RFB 1700 2017 anexo III taxas de depreciação')], ['Videoaulas: métodos de depreciação', YT('métodos de depreciação linear soma dos dígitos unidades produzidas concurso contabilidade')]] }, [
      { q: 'Uma máquina foi adquirida por R$ 120.000,00, com valor residual estimado de R$ 20.000,00 e vida útil de 4 anos. Pelo método da soma dos dígitos dos anos (decrescente), a depreciação do segundo ano é de', o: ['R$ 25.000,00.', 'R$ 30.000,00.', 'R$ 40.000,00.', 'R$ 36.000,00.', 'R$ 20.000,00.'], a: 1, e: 'Soma dos dígitos = 1+2+3+4 = 10. Valor depreciável = 100.000. 1º ano: 4/10 = 40.000; 2º ano: 3/10 = 30.000.' },
      { q: 'Um veículo adquirido por R$ 80.000,00 em 1º de abril, disponível para uso na mesma data, com vida útil de 5 anos e sem valor residual, será depreciado pelo método linear. A depreciação do primeiro exercício (encerrado em 31 de dezembro) é de', o: ['R$ 16.000,00.', 'R$ 12.000,00.', 'R$ 13.333,33.', 'R$ 8.000,00.', 'R$ 10.666,67.'], a: 1, e: 'Quota anual = 80.000 ÷ 5 = 16.000. De abril a dezembro: 9 meses → 16.000 × 9/12 = 12.000.' },
      { q: 'A redução do valor de uma jazida mineral em razão da extração dos recursos ao longo do tempo é registrada como', o: ['depreciação.', 'amortização.', 'exaustão.', 'impairment.', 'ajuste a valor presente.'], a: 2, e: 'Exaustão incide sobre recursos minerais e florestais. Depreciação: bens tangíveis; amortização: intangíveis e direitos de prazo limitado.' },
      { q: 'Um equipamento custou R$ 60.000,00, sem valor residual, com vida útil de 10 anos (linear). Após 4 anos, a empresa revisou a vida útil remanescente para 3 anos. A depreciação anual a partir do quinto ano será de', o: ['R$ 6.000,00.', 'R$ 12.000,00.', 'R$ 20.000,00.', 'R$ 8.571,43.', 'R$ 18.000,00.'], a: 1, e: 'Depreciação acumulada após 4 anos = 24.000; valor contábil = 36.000. Mudança de estimativa, prospectiva: 36.000 ÷ 3 = 12.000 por ano.' },
      { q: 'Para fins fiscais, um bem móvel utilizado em três turnos de oito horas pode ser depreciado com a aplicação, sobre a taxa normal, do coeficiente de', o: ['1,0.', '1,25.', '1,5.', '2,0.', '3,0.'], a: 3, e: 'Depreciação acelerada por turnos: 1,0 (um turno), 1,5 (dois turnos) e 2,0 (três turnos).' }
    ], [
      ['Depreciação × amortização × exaustão', '**Depreciação**: bens tangíveis. **Amortização**: intangíveis e direitos com prazo. **Exaustão**: recursos minerais e florestais.'],
      ['Soma dos dígitos (decrescente)', 'Fração do 1º ano = n/soma; ex.: 5 anos → 5/15, 4/15, 3/15...'],
      ['Mudança de vida útil', 'Mudança de **estimativa**, efeito **prospectivo**: valor contábil − residual ÷ vida remanescente.'],
      ['Taxas fiscais de referência', '**Edifícios 4%**; máquinas e móveis **10%**; veículos e computadores **20%**.'],
      ['Turnos (depreciação acelerada)', '**1,0 / 1,5 / 2,0** para um, dois e três turnos de 8 horas.']
    ]);

    pega('cont', 8, 'atre', 'cont', 7, OP({ titulo: 'Provisões, passivos contingentes e ativos contingentes (NBC TG 25)' }));
    mais('cont', 8, [
      { q: 'Uma empresa é ré em ação trabalhista; seus advogados avaliam a perda como provável e estimam o valor em R$ 200.000,00. Em outra ação, de natureza cível, a perda é considerada possível, com valor estimado de R$ 500.000,00. Segundo a NBC TG 25, a empresa deve', o: ['provisionar R$ 700.000,00.', 'provisionar R$ 200.000,00 e divulgar o passivo contingente de R$ 500.000,00 em nota explicativa.', 'provisionar R$ 500.000,00 e divulgar R$ 200.000,00.', 'apenas divulgar as duas ações em nota.', 'não registrar nem divulgar nenhuma das ações.'], a: 1, e: 'Provável com estimativa confiável: provisão (passivo). Possível: passivo contingente, só divulgação. Remota: nada.' }
    ], [['Provável × possível × remota (passivo)', '**Provável**: provisão. **Possível**: divulga em nota. **Remota**: nada.']]);

    nova('cont', { t: '9. Apuração e destinação do resultado: encerramento, participações, reservas de lucros, dividendos e juros sobre o capital próprio', html: `
  <h3>Apuração do resultado</h3>
  <ul><li>No encerramento, as contas de <b>receita e despesa</b> são transferidas para a conta transitória <b>Apuração do Resultado do Exercício (ARE)</b>: D Receitas · C ARE; D ARE · C Despesas. O saldo credor da ARE é lucro; devedor, prejuízo — transferido para <b>lucros (ou prejuízos) acumulados</b>.</li>
  <li><b>Ordem da DRE após o resultado antes dos tributos</b> (Lei 6.404, arts. 187 e 189 a 191): (−) provisão para IR e CSLL → (−) <b>participações</b> estatutárias, calculadas <b>sucessivamente</b>, nesta ordem: <b>debêntures</b>, <b>empregados</b>, <b>administradores</b> e <b>partes beneficiárias</b> → = <b>lucro líquido</b>. Cada participação é calculada sobre o lucro remanescente depois da anterior; antes, compensam-se os prejuízos acumulados (art. 189).</li></ul>
  <h3>Destinação do lucro líquido (Lei 6.404)</h3>
  <div class="tw"><table><tr><th>Reserva</th><th>Regra</th></tr>
  <tr><td><b>Reserva legal</b> (art. 193)</td><td>5% do lucro líquido, antes de qualquer outra destinação, até <b>20% do capital social</b>; é facultativa no exercício em que o saldo dela mais as reservas de capital exceder <b>30% do capital</b>. Só pode compensar prejuízos ou aumentar o capital.</td></tr>
  <tr><td><b>Reservas estatutárias</b> (art. 194)</td><td>previstas no estatuto, com finalidade, critérios e limite máximo definidos</td></tr>
  <tr><td><b>Reserva para contingências</b> (art. 195)</td><td>perda futura provável e estimável (ex.: geada que pode prejudicar a safra); revertida no exercício em que a perda deixar de existir ou ocorrer</td></tr>
  <tr><td><b>Reserva de incentivos fiscais</b> (art. 195-A)</td><td>parcela do lucro decorrente de doações ou subvenções governamentais para investimento; pode ser excluída da base do dividendo obrigatório</td></tr>
  <tr><td><b>Retenção de lucros</b> (art. 196)</td><td>para investimentos previstos em <b>orçamento de capital</b> aprovado pela assembleia</td></tr>
  <tr><td><b>Reserva de lucros a realizar</b> (art. 197)</td><td>quando o dividendo obrigatório excede a parcela realizada do lucro (ex.: resultado positivo de equivalência patrimonial, lucro em vendas de longo prazo)</td></tr>
  <tr><td><b>Reserva especial de dividendos não distribuídos</b> (art. 202, §§ 4º e 5º)</td><td>dividendo obrigatório não pago por incompatibilidade com a situação financeira</td></tr></table></div>
  <ul><li><b>Limite do saldo das reservas de lucros</b> (art. 199): exceto as para contingências, de incentivos fiscais e de lucros a realizar, não pode ultrapassar o <b>capital social</b>; atingido o limite, a assembleia decide aplicar o excesso na integralização ou no aumento do capital ou na distribuição de dividendos.</li>
  <li>Na S.A., não pode sobrar saldo positivo em <b>lucros acumulados</b> (Lei 11.638/2007): todo o lucro deve ser destinado.</li>
  <li><b>Reservas de capital</b> (art. 182) não vêm do lucro: ágio na emissão de ações, alienação de partes beneficiárias e de bônus de subscrição.</li></ul>
  <h3>Dividendo mínimo obrigatório (art. 202)</h3>
  <ul><li>O previsto no estatuto ou, se omisso, <b>metade do lucro líquido ajustado</b>: lucro líquido − reserva legal − reserva para contingências + reversão da reserva para contingências de exercícios anteriores. Se o estatuto for omisso e a assembleia o alterar para incluir a regra, o dividendo não pode ser inferior a <b>25%</b> do lucro ajustado.</li>
  <li>Os dividendos propostos acima do mínimo ficam no PL ("dividendo adicional proposto") até a aprovação; o mínimo obrigatório é passivo no balanço.</li></ul>
  <h3>Juros sobre o capital próprio (JCP — Lei 9.249/1995, art. 9º)</h3>
  <ul><li>Remuneração dos sócios calculada sobre as contas do <b>patrimônio líquido</b> (ajustadas), limitada à variação <b>pro rata dia da TJLP</b>. Dedutível na apuração do IRPJ e da CSLL no <b>lucro real</b>.</li>
  <li>Limite para a dedução: o maior entre <b>50% do lucro líquido do exercício</b> (antes da dedução dos JCP e depois da CSLL) e <b>50% dos lucros acumulados e reservas de lucros</b>.</li>
  <li>IR retido na fonte: <b>17,5%</b> desde 1º/1/2026 (era 15%; alteração da <b>LC 224/2025</b>). Para o beneficiário PJ do lucro real, é antecipação do devido; para PF, tributação definitiva.</li>
  <li>Podem ser <b>imputados ao dividendo mínimo obrigatório</b> pelo valor líquido do IR. Contabilmente, são distribuição de resultado (como dividendos), não despesa no resultado societário.</li></ul>`,
      links: [['Lei 6.404/1976 — S.A. (Planalto)', PL('leis/l6404consol.htm')], ['Lei 9.249/1995, art. 9º — JCP (Planalto)', PL('leis/l9249.htm')], ['Videoaulas: destinação do lucro e reservas', YT('destinação do lucro reserva legal dividendo mínimo obrigatório participações concurso contabilidade')]] }, [
      { q: 'Uma S.A. apurou lucro antes das participações de R$ 1.000.000,00 (já deduzidos IR e CSLL). O estatuto prevê participações de 10% para empregados e 10% para administradores. Não há debêntures, partes beneficiárias nem prejuízos acumulados. A participação dos administradores é de', o: ['R$ 100.000,00.', 'R$ 90.000,00.', 'R$ 81.000,00.', 'R$ 80.000,00.', 'R$ 200.000,00.'], a: 1, e: 'Cálculo sucessivo: empregados = 10% × 1.000.000 = 100.000; administradores = 10% × (1.000.000 − 100.000) = 90.000.' },
      { q: 'Uma companhia apurou lucro líquido de R$ 400.000,00. Seu capital social é de R$ 1.000.000,00; o saldo da reserva legal é de R$ 190.000,00 e não há reservas de capital. A reserva legal a constituir no exercício é de', o: ['R$ 20.000,00.', 'R$ 10.000,00.', 'R$ 40.000,00.', 'zero.', 'R$ 200.000,00.'], a: 1, e: '5% × 400.000 = 20.000, mas o limite é 20% do capital (200.000). Saldo atual de 190.000: só cabem 10.000.' },
      { q: 'O estatuto de uma companhia é omisso quanto ao dividendo obrigatório. O lucro líquido foi de R$ 600.000,00; constituiu-se reserva legal de R$ 30.000,00 e reserva para contingências de R$ 70.000,00, e houve reversão de reserva para contingências de exercício anterior de R$ 20.000,00. O dividendo mínimo obrigatório é de', o: ['R$ 300.000,00.', 'R$ 260.000,00.', 'R$ 250.000,00.', 'R$ 520.000,00.', 'R$ 130.000,00.'], a: 1, e: 'Lucro ajustado = 600.000 − 30.000 − 70.000 + 20.000 = 520.000. Estatuto omisso: metade = 260.000.' },
      { q: 'Sobre os juros sobre o capital próprio, assinale a afirmativa correta.', o: ['São indedutíveis na apuração do IRPJ.', 'São calculados sobre o passivo exigível, limitados à taxa Selic.', 'São calculados sobre contas do patrimônio líquido, limitados à variação pro rata dia da TJLP, e sujeitos a IR na fonte, atualmente de 17,5%.', 'Não podem ser imputados ao dividendo mínimo obrigatório.', 'Só podem ser pagos por empresas do lucro presumido.'], a: 2, e: 'Lei 9.249/1995, art. 9º: JCP sobre o PL, limitados à TJLP; dedutíveis no lucro real; IRRF de 17,5% (LC 224/2025); podem ser imputados ao dividendo obrigatório.' },
      { q: 'Segundo a Lei 6.404/1976, o saldo das reservas de lucros, exceto as para contingências, de incentivos fiscais e de lucros a realizar, não poderá ultrapassar', o: ['20% do capital social.', '30% do capital social.', 'o capital social.', 'o patrimônio líquido.', 'o lucro líquido do exercício.'], a: 2, e: 'Art. 199. Os 20% são o limite da reserva legal (art. 193); os 30% (com reservas de capital) tornam facultativa a reserva legal.' }
    ], [
      ['Ordem das participações (art. 190)', '**Debêntures → empregados → administradores → partes beneficiárias**, calculadas sucessivamente.'],
      ['Reserva legal', '**5%** do lucro líquido, até **20% do capital**; facultativa se ela + reservas de capital > **30% do capital**.'],
      ['Dividendo obrigatório com estatuto omisso', '**Metade** do lucro ajustado (LL − reserva legal − contingências + reversão de contingências).'],
      ['Limite das reservas de lucros (art. 199)', 'Não podem passar do **capital social** (exceto contingências, incentivos fiscais e lucros a realizar).'],
      ['JCP', 'Sobre o PL, limite da **TJLP**; dedutível no lucro real; **IRRF 17,5%** desde 2026 (LC 224/2025).']
    ]);

    pega('cont', 10, 'atre', 'cont', 3, OP({ titulo: 'Demonstrações contábeis I: Balanço Patrimonial, DRE e Demonstração do Resultado Abrangente (Lei 6.404/1976 e NBC TG 26)', html: `
  <h3>Demonstração do Resultado Abrangente (DRA)</h3>
  <ul><li>Exigida pelo CPC 26 (não pela Lei 6.404). Parte do <b>lucro líquido</b> e soma os <b>outros resultados abrangentes (ORA)</b> — receitas e despesas que, por norma, não transitam pelo resultado do período e ficam no PL, em <b>ajustes de avaliação patrimonial</b>: variações de valor justo de ativos financeiros classificados em "valor justo por meio de outros resultados abrangentes", <b>ajustes de conversão</b> de investidas no exterior, ganhos e perdas atuariais de planos de benefício definido, parte efetiva de hedge de fluxo de caixa, reflexos de ORA de coligadas e controladas.</li>
  <li><b>Resultado abrangente total</b> = lucro líquido + ORA (líquidos dos tributos). O CPC 26 permite apresentá-la junto com a DRE, em demonstração única com duas seções, ou como demonstração separada; a <b>DMPL</b> mostra o resultado abrangente como uma das mutações do PL.</li>
  <li>Alguns ORA são <b>reclassificados</b> para o resultado no futuro (ajuste de conversão, quando a investida é vendida); outros nunca (ganhos atuariais).</li></ul>
  <h3>Conjunto completo de demonstrações (CPC 26) × Lei 6.404</h3>
  <ul><li>CPC 26: balanço patrimonial; DRE; DRA; DMPL; DFC; <b>notas explicativas</b>; DVA (exigida no Brasil para companhias abertas, pela lei). Lei 6.404, art. 176: BP, DLPA (ou DMPL), DRE, DFC e, se companhia aberta, DVA.</li>
  <li>Classificação no BP pelo grau de liquidez (ativo) e exigibilidade (passivo), em ordem decrescente. Ativos e passivos fiscais diferidos são não circulantes.</li></ul>` }));
    mais('cont', 10, [
      { q: 'Uma empresa apurou lucro líquido de R$ 500.000,00. No mesmo exercício, registrou em ajustes de avaliação patrimonial um ganho de R$ 60.000,00 com ajustes de conversão de controlada no exterior e uma perda atuarial de R$ 20.000,00, ambos líquidos de tributos. O resultado abrangente total é de', o: ['R$ 500.000,00.', 'R$ 540.000,00.', 'R$ 560.000,00.', 'R$ 580.000,00.', 'R$ 480.000,00.'], a: 1, e: 'Resultado abrangente = LL + ORA = 500.000 + 60.000 − 20.000 = 540.000.' }
    ], [['DRA', 'Lucro líquido + **outros resultados abrangentes** (ajustes de avaliação patrimonial: conversão, valor justo por ORA, atuariais, hedge).']]);

    pega('cont', 11, 'atre', 'cont', 4, OP({ titulo: 'Demonstrações contábeis II: DFC (NBC TG 03), DVA (NBC TG 09) e DMPL', html: `
  <h3>DFC pelo método indireto: exemplo</h3>
  <div class="tw"><table><tr><th>Item</th><th>R$</th></tr>
  <tr><td>Lucro líquido</td><td>80.000</td></tr>
  <tr><td>(+) Depreciação</td><td>20.000</td></tr>
  <tr><td>(−) Lucro na venda de imobilizado (vai para investimento)</td><td>(5.000)</td></tr>
  <tr><td>(−) Aumento de clientes</td><td>(15.000)</td></tr>
  <tr><td>(+) Redução de estoques</td><td>10.000</td></tr>
  <tr><td>(+) Aumento de fornecedores</td><td>8.000</td></tr>
  <tr><td><b>= Caixa líquido das atividades operacionais</b></td><td><b>98.000</b></td></tr></table></div>
  <ul><li>Regra: <b>aumento de ativo</b> operacional e <b>redução de passivo</b> operacional <b>diminuem</b> o caixa; redução de ativo e aumento de passivo <b>aumentam</b>.</li>
  <li>A venda do imobilizado entra pelo <b>valor recebido</b> nas atividades de investimento.</li></ul>
  <h3>DMPL</h3>
  <ul><li>Colunas: capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros (legal, estatutárias...), ações em tesouraria, lucros ou prejuízos acumulados e total. Linhas: saldo inicial, ajustes de exercícios anteriores, aumentos de capital, lucro líquido, destinações (reservas, dividendos, JCP), outros resultados abrangentes, saldo final.</li>
  <li><b>Mutações que alteram o PL total</b>: lucro ou prejuízo, ORA, aumento de capital com recursos novos, dividendos e JCP, aquisição de ações próprias. <b>Mutações internas</b> (não alteram o total): constituição de reservas com lucros, aumento de capital com reservas, compensação de prejuízos com reservas.</li></ul>` }));
    mais('cont', 11, [
      { q: 'Uma empresa apresentou lucro líquido de R$ 150.000,00 e depreciação de R$ 30.000,00. No período, o saldo de clientes aumentou R$ 40.000,00, o de estoques diminuiu R$ 10.000,00 e o de fornecedores diminuiu R$ 20.000,00. O caixa líquido gerado pelas atividades operacionais (método indireto) foi de', o: ['R$ 130.000,00.', 'R$ 150.000,00.', 'R$ 170.000,00.', 'R$ 210.000,00.', 'R$ 90.000,00.'], a: 0, e: '150.000 + 30.000 − 40.000 (aumento de clientes) + 10.000 (redução de estoques) − 20.000 (redução de fornecedores) = 130.000.' },
      { q: 'Na DMPL, é exemplo de mutação que NÃO altera o valor total do patrimônio líquido', o: ['o lucro líquido do exercício.', 'a distribuição de dividendos.', 'o aumento de capital com a utilização de reservas de lucros.', 'o aumento de capital com integralização em dinheiro.', 'a aquisição de ações da própria companhia.'], a: 2, e: 'Aumento de capital com reservas apenas transfere valores entre contas do PL; as demais alternativas alteram o total.' }
    ], [['Mutação interna do PL', 'Não altera o total: constituição de reservas, aumento de capital com reservas, compensação de prejuízos com reservas.']]);
  };
})();
