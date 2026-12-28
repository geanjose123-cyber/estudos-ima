/* Receita Federal (Analista-Tributário) — Conhecimentos Básicos I: Português (Raio-X para a Receita), Língua Inglesa
   (tópicos novos) e Raciocínio Lógico-Matemático e Estatística (os tópicos do BCB + geometria e estatística inferencial). */
(function () {
  var AT = window.ATRE;

  window.RFB.gerais = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;
    var acha = function (id, n) { return DB.areas[id].topicos.findIndex(function (t) { return parseInt(t.t, 10) === n; }); };

    /* ================= Língua Portuguesa: Raio-X para a Receita ================= */
    DB.areas.port.topicos[acha('port', 0)] = { t: '0. Raio-X: como a FGV cobra Português na Receita Federal', html: `
  <h3>Como é a prova</h3>
  <ul><li>São <b>10 questões</b> de peso 1, no turno da manhã, junto com os outros Básicos e a discursiva. A FGV costuma usar um ou dois textos de nível superior (artigo de opinião, ensaio, reportagem sobre economia, tecnologia ou serviço público) e completar o bloco com frases soltas.</li>
  <li>O programa da Receita traz uma observação importante: os conteúdos serão cobrados <b>"sob a perspectiva textual"</b>, pela função que cumprem na organização e no sentido do texto, <b>sem ênfase em nomenclaturas ou exceções gramaticais descontextualizadas</b>. Na prática: menos "classifique a oração" e mais "qual o valor do conectivo", "o que o pronome retoma", "qual reescrita preserva o sentido".</li>
  <li>Comandos frequentes: "Segundo o texto...", "O texto permite inferir que...", "O termo X retoma...", "A substituição de X por Y mantém o sentido e a correção em...", "O deslocamento do adjunto...", "Assinale a frase que respeita o paralelismo".</li></ul>
  <h3>Formatos recorrentes (e onde estudar)</h3>
  <div class="tw"><table><tr><th>Formato</th><th>Exemplo de comando</th><th>Tópico</th></tr>
  <tr><td>Compreensão e inferência</td><td>"Segundo o texto, é correto afirmar que..." / "o autor sugere que..."</td><td>1</td></tr>
  <tr><td>Modo de organização</td><td>"O segundo parágrafo é predominantemente argumentativo / descritivo / narrativo"</td><td>2</td></tr>
  <tr><td>Referenciação e conectores</td><td>"O pronome 'isso' retoma..." / "'contudo' pode ser substituído, sem alteração de sentido, por..."</td><td>4</td></tr>
  <tr><td>Semântica</td><td>"A palavra X está empregada em sentido figurado em..." / sinônimos, antônimos e polissemia</td><td>3 e 11</td></tr>
  <tr><td>Tempos e modos verbais</td><td>"O futuro do pretérito em 'a medida reduziria...' indica..."</td><td>6</td></tr>
  <tr><td>Norma-padrão em frases</td><td>concordância, regência, crase, colocação pronominal e pontuação com efeito de sentido</td><td>8, 9 e 10</td></tr>
  <tr><td>Reescrita</td><td>substituição, deslocamento, paralelismo, preservação ou alteração do sentido; nível de formalidade</td><td>11</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Nas questões de "frase correta", procure o erro em cada alternativa (são quatro erradas): é mais seguro do que procurar a certa.</li>
  <li>Em reescrita, confira duas coisas: o <b>sentido</b> (o conector mudou a relação de concessão para causa?) e a <b>correção</b> (crase, concordância e pontuação continuam certas?).</li>
  <li>Releia o trecho no próprio texto: a FGV monta alternativas verdadeiras "no mundo", mas que o texto não diz — e alternativas com palavras extremas ("sempre", "todos", "exclusivamente").</li></ul>`,
      links: [['Provas da FGV no PCI', 'https://www.pciconcursos.com.br/provas/fgv'], ['Videoaulas: Português FGV nível superior', YT('português FGV questões comentadas nível superior reescrita')]] };

    /* ================= Língua Inglesa ================= */
    nova('ing', { t: '1. Raio-X da prova de Inglês e estratégias de leitura', html: `
  <div class="box">São <b>8 questões</b> (peso 1). O programa cobra só <b>compreensão de texto</b>: vocabulário e gramática aparecem <b>dentro do texto</b>, para construir o sentido. Não há questões de gramática isolada.</div>
  <h3>Como a FGV monta as questões</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Comando típico</th><th>Como atacar</th></tr>
  <tr><td>Ideia central / propósito</td><td>"The main purpose of the text is to..." / "The text is mainly about..."</td><td>leia título, primeira e última frases de cada parágrafo</td></tr>
  <tr><td>Informação explícita</td><td>"According to the text, ..." / "The text states that..."</td><td>localize a palavra-chave (scanning) e compare com cuidado</td></tr>
  <tr><td>Inferência</td><td>"It can be inferred from the text that..." / "The author implies..."</td><td>a resposta não está escrita, mas decorre do texto — sem exagero</td></tr>
  <tr><td>Vocabulário</td><td>"The word 'X' (line 5) is closest in meaning to..." / "could be replaced by..."</td><td>substitua no trecho e veja se o sentido se mantém</td></tr>
  <tr><td>Referência</td><td>"The pronoun 'it' (line 3) refers to..."</td><td>volte ao substantivo anterior compatível em número</td></tr>
  <tr><td>Conectivos</td><td>"'However' introduces an idea of..." (contrast, addition, cause...)</td><td>Tópico 3</td></tr>
  <tr><td>Verdadeiro ou falso</td><td>"Mark the statements as true (T) or false (F)"</td><td>dois itens certos já eliminam alternativas</td></tr></table></div>
  <h3>Estratégias de leitura</h3>
  <ul><li><b>Prediction</b>: antes de ler, use título, fonte (OECD, WTO, WCO, IMF, The Economist), data e imagens para prever o assunto.</li>
  <li><b>Skimming</b>: leitura rápida para captar a ideia geral. <b>Scanning</b>: busca de uma informação específica (número, nome, data).</li>
  <li><b>Cognatos</b> (taxation, revenue, compliance → conformidade, efficiency) ajudam muito; desconfie dos <b>falsos cognatos</b> (Tópico 2).</li>
  <li><b>Palavras repetidas</b> indicam o tema; <b>marcadores tipográficos</b> (aspas, itálico, números) indicam destaque.</li>
  <li>Leia as <b>perguntas antes do texto</b>: em 8 questões, cada minuto conta, e a manhã ainda tem a discursiva.</li></ul>
  <h3>Vocabulário de tributação e aduana que costuma aparecer</h3>
  <div class="tw"><table><tr><th>Inglês</th><th>Português</th><th>Inglês</th><th>Português</th></tr>
  <tr><td>tax / levy / duty</td><td>imposto / tributo / direito (aduaneiro)</td><td>customs</td><td>alfândega, aduana</td></tr>
  <tr><td>revenue</td><td>receita, arrecadação</td><td>tax authority / tax administration</td><td>administração tributária</td></tr>
  <tr><td>tax evasion</td><td>sonegação (ilegal)</td><td>tax avoidance</td><td>elisão, planejamento (em tese lícito)</td></tr>
  <tr><td>withholding tax</td><td>imposto retido na fonte</td><td>VAT (value-added tax)</td><td>imposto sobre valor agregado (como a CBS e o IBS)</td></tr>
  <tr><td>tariff</td><td>tarifa aduaneira</td><td>clearance</td><td>desembaraço</td></tr>
  <tr><td>smuggling</td><td>contrabando</td><td>counterfeit goods</td><td>produtos falsificados</td></tr>
  <tr><td>shipment / cargo</td><td>remessa, embarque / carga</td><td>bill of lading</td><td>conhecimento de embarque</td></tr>
  <tr><td>taxpayer</td><td>contribuinte</td><td>audit</td><td>auditoria, fiscalização</td></tr>
  <tr><td>compliance</td><td>conformidade, cumprimento</td><td>enforcement</td><td>aplicação (coercitiva) da lei</td></tr></table></div>`,
      links: [['Videoaulas: inglês instrumental para concursos', YT('inglês instrumental para concursos estratégias de leitura skimming scanning')], ['Questões de Inglês da FGV (busca)', G('questões FGV inglês interpretação de texto auditor fiscal')]] }, [
      { q: 'Read the excerpt.<br><br>"Customs administrations are increasingly using risk management to focus their controls on high-risk shipments, while allowing compliant traders to move goods across borders faster. This approach reduces costs for business and frees up resources for enforcement."<br><br>The main idea of the excerpt is that risk management', o: ['eliminates the need for customs controls.', 'allows customs to concentrate controls where risk is higher and speed up legitimate trade.', 'increases costs for compliant traders.', 'is used only by tax authorities, not by customs.', 'reduces the resources available for enforcement.'], a: 1, e: 'O trecho diz que a gestão de risco concentra controles nas cargas de alto risco e agiliza os operadores em conformidade. As demais alternativas contradizem o texto (custos e recursos diminuem/liberam) ou exageram ("eliminates").' },
      { q: 'In the excerpt above, the word "compliant" (in "compliant traders") is closest in meaning to', o: ['complaining.', 'law-abiding.', 'competitive.', 'foreign.', 'small.'], a: 1, e: '"Compliant" = que cumpre as regras (em conformidade): law-abiding. Atenção ao falso parentesco com "complaining" (que reclama).' },
      { q: 'A candidate needs to find, in a long report, the exact year in which a country adopted a value-added tax. The most efficient reading strategy for this purpose is', o: ['skimming.', 'scanning.', 'prediction based on the title.', 'reading every paragraph in detail.', 'translating the whole text.'], a: 1, e: 'Scanning é a busca de uma informação específica (data, número, nome). Skimming é a leitura rápida para a ideia geral.' },
      { q: 'The expression "tax evasion" refers to', o: ['the legal reduction of taxes through planning.', 'the illegal non-payment or underpayment of taxes.', 'the payment of taxes in advance.', 'a tax exemption granted by law.', 'the collection of taxes at the border.'], a: 1, e: 'Tax evasion = sonegação, ilegal. Tax avoidance = elisão (planejamento lícito, em princípio).' },
      { q: 'Read the sentence: "The tax authority will withhold 10% of dividends paid above the monthly threshold." The verb "withhold" means, in this context,', o: ['to refund.', 'to deduct at source.', 'to forgive.', 'to postpone.', 'to declare.'], a: 1, e: '"Withhold" = reter (na fonte). "Withholding tax" = imposto retido na fonte.' }
    ], [
      ['Skimming × scanning', '**Skimming**: leitura rápida para a ideia geral. **Scanning**: busca de uma informação específica (número, data, nome).'],
      ['Tax evasion × tax avoidance', '**Evasion**: sonegação, ilegal. **Avoidance**: elisão, redução lícita (em tese) por planejamento.'],
      ['"Customs" significa', '**Alfândega, aduana** (customs duties = direitos aduaneiros). Não confundir com "costume" (fantasia) nem com "custom" (costume, hábito).'],
      ['"Revenue" significa', '**Receita, arrecadação** (tax revenue = arrecadação tributária). "Receita Federal" costuma ser traduzida como Federal Revenue (Service).']
    ]);

    nova('ing', { t: '2. Vocabulário em contexto: falsos cognatos, prefixos e sufixos, phrasal verbs', html: `
  <h3>Falsos cognatos que mais caem</h3>
  <div class="tw"><table><tr><th>Inglês</th><th>Significa</th><th>Não significa</th></tr>
  <tr><td>actually</td><td>na verdade, de fato</td><td>atualmente (= currently, nowadays)</td></tr>
  <tr><td>eventually</td><td>finalmente, por fim</td><td>eventualmente (= occasionally)</td></tr>
  <tr><td>pretend</td><td>fingir</td><td>pretender (= intend)</td></tr>
  <tr><td>realize</td><td>perceber, dar-se conta</td><td>realizar (= carry out, accomplish)</td></tr>
  <tr><td>policy</td><td>política (diretriz, medida)</td><td>polícia (= police); politics = política partidária</td></tr>
  <tr><td>data</td><td>dados</td><td>data (= date)</td></tr>
  <tr><td>comprehensive</td><td>abrangente, completo</td><td>compreensivo (= understanding)</td></tr>
  <tr><td>sensible</td><td>sensato</td><td>sensível (= sensitive)</td></tr>
  <tr><td>assist / attend</td><td>ajudar / frequentar, comparecer</td><td>assistir (= watch) / atender (= answer, serve)</td></tr>
  <tr><td>resume</td><td>retomar, recomeçar</td><td>resumir (= summarize)</td></tr>
  <tr><td>record</td><td>registro, histórico</td><td>recorde (só em alguns contextos)</td></tr>
  <tr><td>prejudice</td><td>preconceito</td><td>prejuízo (= loss, damage)</td></tr>
  <tr><td>retire</td><td>aposentar-se</td><td>retirar (= withdraw, remove)</td></tr>
  <tr><td>fabric / lecture / library</td><td>tecido / palestra / biblioteca</td><td>fábrica / leitura / livraria</td></tr>
  <tr><td>exquisite / sympathetic</td><td>refinado / solidário</td><td>esquisito / simpático (= nice, friendly)</td></tr></table></div>
  <h3>Prefixos e sufixos (formação de palavras)</h3>
  <ul><li>Negação: <b>un-</b> (unfair), <b>in-/im-/il-/ir-</b> (inefficient, illegal, irregular), <b>dis-</b> (disagree), <b>non-</b> (non-compliance). <b>mis-</b> = errado (misreport, mislead). <b>over-</b> = excesso (overvalued); <b>under-</b> = insuficiente (underreport, undervaluation — subfaturamento).</li>
  <li><b>re-</b> = de novo (reassess); <b>pre-</b> = antes; <b>post-</b> = depois; <b>cross-border</b> = transfronteiriço.</li>
  <li>Substantivos: <b>-tion, -ment, -ness, -ity, -ance/-ence</b> (enforcement, fairness, liability, compliance). Adjetivos: <b>-ful</b> (useful), <b>-less</b> (useless), <b>-able</b> (taxable), <b>-ive</b> (effective), <b>-al</b> (fiscal). Advérbios: <b>-ly</b> (increasingly).</li></ul>
  <h3>Phrasal verbs comuns em textos de economia e governo</h3>
  <div class="tw"><table><tr><th>Phrasal verb</th><th>Sentido</th><th>Phrasal verb</th><th>Sentido</th></tr>
  <tr><td>carry out</td><td>realizar, executar</td><td>set up</td><td>estabelecer, criar</td></tr>
  <tr><td>phase out / phase in</td><td>eliminar / introduzir gradualmente</td><td>rule out</td><td>descartar</td></tr>
  <tr><td>crack down on</td><td>reprimir, endurecer contra</td><td>look into</td><td>investigar</td></tr>
  <tr><td>bring about</td><td>causar, provocar</td><td>put off</td><td>adiar</td></tr>
  <tr><td>cut down on</td><td>reduzir</td><td>turn down</td><td>recusar</td></tr>
  <tr><td>take over</td><td>assumir (o controle)</td><td>pay off</td><td>quitar; valer a pena</td></tr>
  <tr><td>figure out</td><td>descobrir, entender</td><td>keep up with</td><td>acompanhar</td></tr></table></div>
  <ul><li>O sentido de um phrasal verb nem sempre é a soma das partes: confirme no contexto. "The new system will <b>phase out</b> paper declarations" = vai eliminar gradualmente as declarações em papel.</li></ul>`,
      links: [['Videoaulas: falsos cognatos e phrasal verbs', YT('falsos cognatos inglês para concursos phrasal verbs')]] }, [
      { q: 'Read: "Governments have <b>actually</b> collected more revenue since the reform, contrary to early forecasts." The word "actually" can be translated as', o: ['atualmente.', 'na verdade.', 'eventualmente.', 'provavelmente.', 'raramente.'], a: 1, e: '"Actually" = na verdade, de fato. "Atualmente" = currently/nowadays. Falso cognato clássico.' },
      { q: 'In "The agency will <b>phase out</b> the old customs declaration by 2027", the phrasal verb means', o: ['to introduce suddenly.', 'to eliminate gradually.', 'to postpone indefinitely.', 'to investigate.', 'to double.'], a: 1, e: '"Phase out" = eliminar gradualmente; "phase in" = introduzir gradualmente.' },
      { q: 'The word "undervaluation", common in customs reports, refers to', o: ['declaring goods at a value higher than the real one.', 'declaring goods at a value lower than the real one.', 'the exemption of goods from duties.', 'the destruction of counterfeit goods.', 'a delay in clearance.'], a: 1, e: '"Under-" indica insuficiência: undervaluation = subvaloração, subfaturamento (declarar valor menor que o real), prática que reduz a base de cálculo dos tributos.' },
      { q: 'Assinale a opção em que a palavra em inglês está corretamente traduzida.', o: ['policy — polícia', 'pretend — pretender', 'comprehensive — abrangente', 'prejudice — prejuízo', 'resume — resumir'], a: 2, e: 'Comprehensive = abrangente. Policy = política (diretriz); pretend = fingir; prejudice = preconceito; resume = retomar.' },
      { q: 'In "The report <b>ruled out</b> a tax increase in the short term", the verb means', o: ['recommended.', 'announced.', 'excluded as a possibility.', 'approved.', 'calculated.'], a: 2, e: '"Rule out" = descartar, excluir como possibilidade.' }
    ], [
      ['Actually × currently', '**Actually**: na verdade, de fato. **Currently / nowadays**: atualmente.'],
      ['Eventually × occasionally', '**Eventually**: finalmente, por fim. **Occasionally**: eventualmente, de vez em quando.'],
      ['Policy × politics × police', '**Policy**: política pública, diretriz. **Politics**: política partidária. **Police**: polícia.'],
      ['Phase out × phase in', '**Phase out**: eliminar gradualmente. **Phase in**: introduzir gradualmente.'],
      ['Under- × over- (valuation)', '**Undervaluation**: subvaloração (subfaturamento). **Overvaluation**: supervaloração (superfaturamento).']
    ]);

    nova('ing', { t: '3. Referência pronominal e conectivos: as relações lógicas do texto', html: `
  <h3>Referência</h3>
  <ul><li>Pronomes retomam termos anteriores: <b>it/its</b> (singular), <b>they/them/their</b> (plural), <b>this/that</b> (singular, às vezes uma ideia inteira), <b>these/those</b> (plural), <b>which</b> (coisas), <b>who</b> (pessoas), <b>whose</b> (posse: "cujo"), <b>the former</b> (o primeiro de dois) × <b>the latter</b> (o último de dois).</li>
  <li>Para achar o referente, procure o substantivo anterior que <b>concorda em número</b> e faz sentido no lugar do pronome.</li>
  <li>"Countries that adopted electronic invoicing saw compliance rise; <b>those</b> that did not lagged behind" — "those" = countries.</li></ul>
  <h3>Conectivos por relação de sentido</h3>
  <div class="tw"><table><tr><th>Relação</th><th>Conectivos</th></tr>
  <tr><td><b>Adição</b></td><td>and, also, moreover, furthermore, in addition, besides, what is more</td></tr>
  <tr><td><b>Contraste / concessão</b></td><td>but, however, yet, nevertheless, nonetheless, still, although, though, even though, whereas, while, despite / in spite of (+ substantivo ou -ing), on the other hand</td></tr>
  <tr><td><b>Causa</b></td><td>because, since, as, due to, owing to, because of (+ substantivo)</td></tr>
  <tr><td><b>Consequência / conclusão</b></td><td>so, therefore, thus, hence, consequently, as a result, accordingly</td></tr>
  <tr><td><b>Condição</b></td><td>if, unless (= if not), provided (that), as long as, in case</td></tr>
  <tr><td><b>Finalidade</b></td><td>to, in order to, so as to, so that</td></tr>
  <tr><td><b>Exemplificação</b></td><td>for example, for instance, such as, namely (= isto é)</td></tr>
  <tr><td><b>Tempo / sequência</b></td><td>first, then, afterwards, meanwhile, until, as soon as, finally</td></tr>
  <tr><td><b>Resumo</b></td><td>in short, in brief, overall, to sum up</td></tr></table></div>
  <ul><li><b>Despite / in spite of</b> pedem substantivo ou -ing ("despite the crisis", "despite having..."); <b>although / though / even though</b> pedem oração ("although revenue rose, ...").</li>
  <li><b>Whereas / while</b> contrastam duas situações paralelas ("Country A taxes consumption heavily, whereas country B relies on income tax").</li>
  <li><b>Since</b> pode ser causa ("since the system is digital, ...") ou tempo ("since 2023") — decida pelo contexto.</li>
  <li><b>Unless</b> = "a menos que": "Goods will be released <b>unless</b> the risk analysis flags them" = serão liberadas se a análise de risco não as apontar.</li></ul>`,
      links: [['Videoaulas: conectivos em inglês (linking words)', YT('linking words conectivos inglês concursos however although therefore')]] }, [
      { q: 'Read: "Many countries have adopted value-added taxes. <b>However</b>, their rates and exemptions vary widely." The word "However" expresses', o: ['addition.', 'contrast.', 'cause.', 'condition.', 'exemplification.'], a: 1, e: '"However" introduz contraste: os países adotaram o IVA, mas as alíquotas e isenções variam.' },
      { q: 'Choose the option that correctly completes the sentence: "______ the increase in imports, customs revenue fell in the first quarter."', o: ['Although', 'Despite', 'Because', 'Unless', 'Therefore'], a: 1, e: '"Despite" + substantivo ("the increase"). "Although" exigiria oração ("Although imports increased, ..."). O sentido é de concessão: apesar do aumento das importações, a arrecadação caiu.' },
      { q: 'Read: "Brazil and Argentina signed the agreement in 2023; <b>the latter</b> ratified it a year later." "The latter" refers to', o: ['Brazil.', 'Argentina.', 'the agreement.', 'both countries.', 'the year 2023.'], a: 1, e: '"The former" = o primeiro de dois (Brazil); "the latter" = o último de dois (Argentina).' },
      { q: 'In "Shipments will be released automatically <b>unless</b> they are selected for inspection", the sentence means that shipments', o: ['are always inspected.', 'are released only if they are inspected.', 'are released if they are not selected for inspection.', 'cannot be released.', 'are selected after being released.'], a: 2, e: '"Unless" = "a menos que" (if not): liberação automática, salvo se selecionadas para inspeção.' },
      { q: 'Read: "Electronic invoicing reduced fraud; <b>as a result</b>, revenue increased." The connector introduces', o: ['a contrast.', 'a consequence.', 'a condition.', 'an example.', 'a purpose.'], a: 1, e: '"As a result" = como resultado, consequência (como therefore, thus, hence, consequently).' }
    ], [
      ['Although × despite', '**Although / though / even though** + oração ("although revenue rose"). **Despite / in spite of** + substantivo ou -ing ("despite the crisis").'],
      ['The former × the latter', '**The former**: o primeiro de dois termos citados. **The latter**: o último.'],
      ['Unless', '= **if not** ("a menos que"). "No refund unless the claim is filed" = sem restituição se o pedido não for apresentado.'],
      ['Therefore, thus, hence, consequently', 'Todos indicam **consequência / conclusão** ("portanto", "assim", "por isso").'],
      ['Moreover, furthermore, in addition, besides', 'Todos indicam **adição** ("além disso").']
    ]);

    nova('ing', { t: '4. Gramática a serviço do sentido: tempos verbais, modais, voz passiva, condicionais e comparações', html: `
  <h3>Tempos verbais e o que indicam</h3>
  <div class="tw"><table><tr><th>Tempo</th><th>Uso</th><th>Exemplo</th></tr>
  <tr><td>Simple present</td><td>fatos gerais, rotinas</td><td>Customs <b>controls</b> borders.</td></tr>
  <tr><td>Present continuous</td><td>ação em andamento, tendência atual</td><td>Countries <b>are adopting</b> e-invoicing.</td></tr>
  <tr><td>Simple past</td><td>ação concluída em tempo definido</td><td>Brazil <b>approved</b> the reform in 2023.</td></tr>
  <tr><td>Present perfect</td><td>passado sem tempo definido, ou que continua / tem efeito no presente</td><td>Revenue <b>has grown</b> since 2020.</td></tr>
  <tr><td>Past perfect</td><td>passado anterior a outro passado</td><td>The law <b>had been</b> approved before the elections.</td></tr>
  <tr><td>Future (will / be going to)</td><td>previsão, decisão, plano</td><td>The new tax <b>will replace</b> five old ones.</td></tr></table></div>
  <h3>Modais</h3>
  <ul><li><b>must</b>: obrigação forte ou dedução lógica ("Importers must file..."; "It must be a mistake"). <b>must not</b> = proibição. <b>don't have to / need not</b> = não é necessário.</li>
  <li><b>should / ought to</b>: recomendação, conselho. <b>may / might / could</b>: possibilidade (might = mais remota). <b>can</b>: capacidade, permissão, possibilidade. <b>would</b>: condicional, hipótese.</li>
  <li>Em textos de organismos internacionais, "countries <b>should</b> consider..." é recomendação — não obrigação. A FGV explora essa diferença.</li></ul>
  <h3>Voz passiva</h3>
  <ul><li><b>be + particípio</b>: "Taxes <b>are collected</b> by the Federal Revenue"; "The goods <b>were seized</b>"; "The rules <b>will be published</b>"; "has been approved".</li>
  <li>Estruturas impessoais: "<b>It is expected that</b> revenue will rise" = "Revenue <b>is expected to</b> rise" (espera-se que...).</li></ul>
  <h3>Condicionais</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Estrutura</th><th>Sentido</th></tr>
  <tr><td>Zero</td><td>If + present, present</td><td>verdade geral</td></tr>
  <tr><td>Primeira</td><td>If + present, will</td><td>possibilidade real no futuro</td></tr>
  <tr><td>Segunda</td><td>If + past, would</td><td>hipótese irreal ou improvável no presente</td></tr>
  <tr><td>Terceira</td><td>If + past perfect, would have + particípio</td><td>hipótese irreal no passado (não aconteceu)</td></tr></table></div>
  <h3>Comparações e quantificadores</h3>
  <ul><li>Comparativo: <b>-er than / more ... than</b>; superlativo: <b>the -est / the most</b>; igualdade: <b>as ... as</b>. "The more complex the system, the higher the compliance costs" = quanto mais..., mais...</li>
  <li><b>few</b> (poucos, quase nenhum) × <b>a few</b> (alguns); <b>little</b> × <b>a little</b> (incontáveis). <b>fewer</b> (contáveis) × <b>less</b> (incontáveis).</li></ul>`,
      links: [['Videoaulas: gramática inglesa para concursos', YT('gramática inglesa para concursos modal verbs passive voice conditionals')]] }, [
      { q: 'Read: "Revenue <b>has increased</b> steadily since the digital invoice was introduced." The present perfect indicates an action that', o: ['happened at a specific finished time in the past.', 'started in the past and continues or has effects up to now.', 'will happen in the future.', 'is a hypothetical situation.', 'happened before another past action.'], a: 1, e: 'Present perfect com "since": ação que começa no passado e continua até o presente.' },
      { q: 'In the recommendation "Tax administrations <b>should</b> invest in data analytics", the modal verb expresses', o: ['strong legal obligation.', 'prohibition.', 'advice or recommendation.', 'past ability.', 'certainty about the past.'], a: 2, e: '"Should" = recomendação, conselho. Obrigação forte seria "must"; proibição, "must not".' },
      { q: 'Choose the passive voice of "The customs officers seized the counterfeit goods."', o: ['The counterfeit goods seized the customs officers.', 'The counterfeit goods were seized by the customs officers.', 'The counterfeit goods have seized by the customs officers.', 'The customs officers were seized by the counterfeit goods.', 'The counterfeit goods are seizing by the customs officers.'], a: 1, e: 'Passiva = be (no mesmo tempo: simple past → were) + particípio (seized). O objeto (the goods) vira sujeito.' },
      { q: 'Read: "If the country <b>had adopted</b> the system earlier, it <b>would have reduced</b> fraud." The sentence means that the country', o: ['adopted the system early and reduced fraud.', 'did not adopt the system early.', 'will adopt the system soon.', 'always adopts new systems.', 'reduced fraud without the system.'], a: 1, e: 'Terceira condicional: hipótese irreal no passado. O país não adotou o sistema cedo (e por isso não reduziu a fraude como poderia).' },
      { q: 'Choose the correct sentence.', o: ['There were less inspections this year.', 'There were fewer inspections this year.', 'There were a little inspections this year.', 'There were much inspections this year.', 'There were few of inspection this year.'], a: 1, e: '"Inspections" é contável: fewer (menos), many, a few. "Less", "much" e "a little" são para incontáveis.' }
    ], [
      ['Simple past × present perfect', '**Simple past**: tempo definido e encerrado (in 2023). **Present perfect**: sem tempo definido ou até agora (since, for, already, yet).'],
      ['Must × should × may', '**Must**: obrigação forte ou dedução. **Should**: recomendação. **May / might**: possibilidade.'],
      ['Must not × don\'t have to', '**Must not**: proibição. **Don\'t have to / need not**: não é obrigatório.'],
      ['2ª × 3ª condicional', '**2ª** (if + past, would): hipótese no presente. **3ª** (if + past perfect, would have + particípio): hipótese irreal no passado — não aconteceu.'],
      ['Fewer × less', '**Fewer**: contáveis (fewer audits). **Less**: incontáveis (less revenue).']
    ]);

    nova('ing', { t: '5. Ideia principal, inferência, propósito do autor e relação entre textos', html: `
  <h3>Ideia principal × detalhes</h3>
  <ul><li>A <b>ideia principal</b> resume o texto inteiro; os <b>detalhes</b> (números, exemplos, citações) a sustentam. Alternativa que traz só um detalhe, mesmo verdadeiro, não é a ideia principal.</li>
  <li>Títulos e a primeira frase de cada parágrafo (topic sentence) costumam carregar a ideia central.</li></ul>
  <h3>Inferência</h3>
  <ul><li>Inferir é concluir algo que o texto <b>não diz com todas as letras</b>, mas que decorre logicamente dele. A inferência correta é <b>modesta</b>: alternativas com "always", "never", "all", "only", "completely" quase sempre extrapolam.</li>
  <li>Cuidado com alternativas verdadeiras "no mundo real" que o texto não autoriza: a pergunta é "according to the text".</li></ul>
  <h3>Propósito e tom</h3>
  <div class="tw"><table><tr><th>Propósito</th><th>Indícios</th></tr>
  <tr><td>to inform / to report</td><td>dados, fontes, linguagem neutra</td></tr>
  <tr><td>to persuade / to argue</td><td>opinião, should, it is essential, adjetivos avaliativos</td></tr>
  <tr><td>to warn</td><td>riscos, risk, threat, could lead to</td></tr>
  <tr><td>to criticize</td><td>fails to, lack of, however, problemas apontados</td></tr>
  <tr><td>to compare</td><td>whereas, while, unlike, similarly</td></tr></table></div>
  <ul><li>Tom: neutral/objective, critical, optimistic, skeptical, cautious ("may", "might", "it remains to be seen" indicam cautela).</li></ul>
  <h3>Relação entre dois textos</h3>
  <ul><li>A FGV pode trazer dois trechos curtos e perguntar se eles <b>concordam</b>, <b>discordam</b>, se um <b>exemplifica</b> o outro ou se tratam de aspectos <b>complementares</b> do mesmo tema.</li>
  <li>Monte uma frase-resumo de cada um antes de olhar as alternativas.</li></ul>`,
      links: [['Videoaulas: interpretação de textos em inglês', YT('interpretação de texto em inglês concursos inferência main idea')]] }, [
      { q: 'Read the text.<br><br>"Artificial intelligence is helping tax authorities detect fraud patterns that human auditors might miss. Yet experts warn that algorithms trained on biased data may unfairly target certain groups of taxpayers. Transparency and human oversight, they argue, remain essential."<br><br>The author\'s attitude toward the use of AI by tax authorities is best described as', o: ['enthusiastic and uncritical.', 'completely hostile.', 'balanced, recognizing benefits and risks.', 'indifferent.', 'humorous.'], a: 2, e: 'O texto aponta o benefício (detectar fraudes) e os riscos (viés), e defende transparência e supervisão humana: visão equilibrada.' },
      { q: 'Based on the same text, it can be inferred that', o: ['algorithms never make mistakes.', 'human auditors should be replaced entirely by AI.', 'the quality of training data affects the fairness of AI decisions.', 'AI is useless for detecting fraud.', 'all taxpayers are treated unfairly by AI.'], a: 2, e: 'Se dados enviesados podem levar a alvos injustos, infere-se que a qualidade dos dados afeta a justiça das decisões. As outras alternativas extrapolam ("never", "entirely", "all") ou contradizem o texto.' },
      { q: 'In the same text, the word "Yet" (second sentence) could be replaced, without change in meaning, by', o: ['Therefore', 'However', 'Moreover', 'For instance', 'Because'], a: 1, e: '"Yet" aqui é contraste ("no entanto"), equivalente a "However".' },
      { q: 'Text I: "Simplified tax regimes reduce compliance costs for small businesses." Text II: "In several countries, small firms spend more hours on tax paperwork than large companies, relative to their size." The relationship between the texts is that', o: ['Text II contradicts Text I.', 'Text II provides a reason why the measure in Text I matters.', 'both texts deal with customs procedures.', 'Text I is an example of Text II.', 'they are unrelated.'], a: 1, e: 'O texto II mostra o peso desproporcional da burocracia para pequenas empresas, o que justifica a importância dos regimes simplificados (texto I). Eles se complementam.' },
      { q: 'An alternative stating that "according to the text, all customs controls will be automated by 2030" when the text says only that "automation is expected to expand in the coming years" is wrong mainly because it', o: ['uses a synonym.', 'generalizes and adds information not present in the text.', 'repeats a detail from the text.', 'uses the passive voice.', 'refers to the main idea.'], a: 1, e: 'É o erro de extrapolação: "all" e "by 2030" não estão no texto, que fala apenas em expansão esperada.' }
    ], [
      ['Main idea × detail', '**Main idea**: resume o texto todo. **Detail**: dado ou exemplo que a sustenta — verdadeiro, mas parcial.'],
      ['Inference correta', 'Decorre do texto sem exagero. Desconfie de **always, never, all, only, completely**.'],
      ['Tom cauteloso', 'Indícios: **may, might, could, it remains to be seen, likely**.']
    ]);

    /* ================= Raciocínio Lógico-Matemático e Estatística ================= */
    DB.areas.rlm.topicos[acha('rlm', 0)] = { t: '0. Raio-X: como a FGV cobra Raciocínio Lógico e Estatística', html: `
  <h3>Como é a prova</h3>
  <ul><li>São <b>8 questões</b> (peso 1) para um programa que vai da lógica proposicional à <b>regressão logística</b>. Nas provas fiscais recentes da FGV, a estatística costuma ficar com metade ou mais do bloco, e a lógica com o resto.</li>
  <li>Não há calculadora: as contas são feitas para dar números redondos. Tabelas da normal, quando necessárias, vêm no enunciado (às vezes só os valores-chave, como P(Z < 1,96) = 0,975).</li></ul>
  <h3>O que estudar, por parte</h3>
  <div class="tw"><table><tr><th>Parte</th><th>Assuntos</th><th>Tópicos</th></tr>
  <tr><td>Lógica</td><td>proposições, conectivos, equivalências, negações, quantificadores e predicados, argumentos, diagramas</td><td>1, 2, 3 e 9</td></tr>
  <tr><td>Aritmética e álgebra</td><td>frações, proporção, porcentagem, juros, medidas, sequências, matrizes</td><td>4, 5, 8 e 10</td></tr>
  <tr><td>Contagem, geometria e gráficos</td><td>princípio multiplicativo, arranjos, combinações, geometria plana, plano cartesiano, tabelas e gráficos</td><td>6, 7 e 12</td></tr>
  <tr><td>Estatística descritiva</td><td>média, mediana, moda, variância, desvio padrão, quartis, boxplot</td><td>6 e 11</td></tr>
  <tr><td>Probabilidade</td><td>condicional, independência, Bayes, binomial, Poisson, normal, exponencial</td><td>7, 13 e 14</td></tr>
  <tr><td>Inferência e regressão</td><td>amostragem, estimação, intervalos de confiança, testes de hipóteses, valor-p, poder, correlação, regressão linear e logística</td><td>15, 16 e 17</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Em lógica, escreva a estrutura (p → q) antes de negar ou buscar a equivalente.</li>
  <li>Em estatística inferencial, muitas questões são <b>conceituais</b> (o que é erro tipo I, o que significa valor-p de 0,03, o que o R² mede): elas são mais rápidas do que as de conta e valem o mesmo.</li></ul>`,
      links: [['Questões de Estatística da FGV (busca)', G('questões FGV estatística auditor fiscal teste de hipóteses')], ['Videoaulas: estatística para a área fiscal', YT('estatística para concursos fiscais FGV')]] };

    pega('rlm', 12, 'atre', 'rlm', 13, { titulo: 'Geometria básica e plano cartesiano: ângulos, triângulos, polígonos, perímetro, área e distância', html: `
  <h3>Plano cartesiano</h3>
  <ul><li>Ponto P(x, y): x é a abscissa, y a ordenada. Quadrantes no sentido anti-horário a partir do 1º (x > 0, y > 0).</li>
  <li><b>Distância</b> entre A(x₁, y₁) e B(x₂, y₂): d = √[(x₂ − x₁)² + (y₂ − y₁)²] — é o teorema de Pitágoras aplicado às diferenças.</li>
  <li><b>Ponto médio</b>: M = ((x₁ + x₂)/2, (y₁ + y₂)/2).</li>
  <li><b>Reta</b>: y = ax + b; a (coeficiente angular) = (y₂ − y₁)/(x₂ − x₁); b é onde a reta corta o eixo y. Retas paralelas têm o mesmo a; perpendiculares têm a₁ · a₂ = −1.</li>
  <li>Área de triângulo com vértices conhecidos: metade do módulo do determinante das coordenadas (ou decomponha em retângulos).</li></ul>` });
    mais('rlm', 12, [
      { q: 'No plano cartesiano, a distância entre os pontos A(1, 2) e B(7, 10) é igual a', o: ['6.', '8.', '10.', '12.', '14.'], a: 2, e: 'd = √[(7 − 1)² + (10 − 2)²] = √(36 + 64) = √100 = 10.' },
      { q: 'A reta que passa pelos pontos (0, 3) e (2, 7) tem equação', o: ['y = 2x + 3.', 'y = 3x + 2.', 'y = 4x + 3.', 'y = x + 5.', 'y = 2x + 7.'], a: 0, e: 'a = (7 − 3)/(2 − 0) = 2; b = 3 (corta o eixo y em 3). Logo, y = 2x + 3.' },
      { q: 'Um terreno retangular tem 30 m de frente e área de 1.200 m². O perímetro do terreno é de', o: ['100 m.', '120 m.', '140 m.', '160 m.', '70 m.'], a: 2, e: 'Fundo = 1.200/30 = 40 m. Perímetro = 2 × (30 + 40) = 140 m.' }
    ], [['Distância entre dois pontos', 'd = √[(x₂ − x₁)² + (y₂ − y₁)²] (Pitágoras nas diferenças das coordenadas).'], ['Retas paralelas × perpendiculares', '**Paralelas**: mesmo coeficiente angular. **Perpendiculares**: produto dos coeficientes = **−1**.']]);

    nova('rlm', { t: '13. Probabilidade condicional, independência e Teorema de Bayes', html: `
  <h3>Probabilidade condicional</h3>
  <ul><li><b>P(A | B) = P(A ∩ B) / P(B)</b>, com P(B) > 0: a probabilidade de A sabendo que B ocorreu. O espaço amostral "encolhe" para B.</li>
  <li>Regra do produto: P(A ∩ B) = P(B) · P(A | B) = P(A) · P(B | A).</li>
  <li><b>Independência</b>: A e B são independentes se P(A ∩ B) = P(A) · P(B), ou seja, P(A | B) = P(A). Saber que B ocorreu não muda a chance de A.</li>
  <li>Não confunda <b>independentes</b> com <b>mutuamente exclusivos</b> (A ∩ B = ∅). Se A e B têm probabilidade positiva e são mutuamente exclusivos, <b>não</b> são independentes: saber que B ocorreu zera a chance de A.</li>
  <li>União: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Complementar: P(Ā) = 1 − P(A). "Pelo menos um" = 1 − P(nenhum).</li></ul>
  <h3>Probabilidade total e Bayes</h3>
  <ul><li>Se B₁, B₂, ..., Bₙ formam uma partição (excludentes e cobrem tudo): <b>P(A) = Σ P(Bᵢ) · P(A | Bᵢ)</b>.</li>
  <li><b>Teorema de Bayes</b>: P(Bᵢ | A) = P(Bᵢ) · P(A | Bᵢ) / P(A). Serve para "inverter" a condicional: da chance do sinal dado o evento para a chance do evento dado o sinal.</li>
  <li>Dica: monte uma <b>árvore</b> ou uma tabela com 1.000 casos hipotéticos. Exemplo fiscal: 10% das declarações têm irregularidade; o sistema de malha aponta 90% das irregulares e 20% das regulares. Em 1.000 declarações: 100 irregulares (90 apontadas) e 900 regulares (180 apontadas). P(irregular | apontada) = 90 / (90 + 180) = 1/3.</li>
  <li>Termos: P(Bᵢ) é a probabilidade <b>a priori</b>; P(Bᵢ | A), <b>a posteriori</b>. Em testes: <b>sensibilidade</b> = P(positivo | doente); <b>especificidade</b> = P(negativo | sadio); <b>falso positivo</b> = P(positivo | sadio).</li></ul>`,
      links: [['Videoaulas: probabilidade condicional e Teorema de Bayes', YT('probabilidade condicional teorema de bayes concursos')]] }, [
      { q: 'Em uma repartição, 60% dos processos são de pessoas jurídicas e 40% de pessoas físicas. Entre os de pessoas jurídicas, 25% têm pedido de restituição; entre os de pessoas físicas, 50%. Escolhido ao acaso um processo com pedido de restituição, a probabilidade de ser de pessoa física é de', o: ['20%.', '40%.', '50%.', '57,1%.', '60%.'], a: 3, e: 'P(restituição) = 0,6 × 0,25 + 0,4 × 0,5 = 0,15 + 0,20 = 0,35. P(PF | restituição) = 0,20 / 0,35 = 4/7 ≈ 57,1%.' },
      { q: 'Dois eventos A e B, com P(A) = 0,4 e P(B) = 0,5, são independentes. Então P(A ∪ B) é igual a', o: ['0,20.', '0,50.', '0,70.', '0,90.', '0,10.'], a: 2, e: 'Independentes: P(A ∩ B) = 0,4 × 0,5 = 0,2. P(A ∪ B) = 0,4 + 0,5 − 0,2 = 0,7.' },
      { q: 'Sobre eventos A e B com probabilidades positivas, analise as afirmativas.<br>I. Se A e B são mutuamente exclusivos, então são independentes.<br>II. Se A e B são independentes, então P(A | B) = P(A).<br>III. P(A | B) = P(B | A) sempre.<br>Está correto o que se afirma em', o: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 1, e: 'I: falso — excludentes com probabilidades positivas são dependentes (P(A ∩ B) = 0 ≠ P(A)P(B)). II: verdadeiro, é a definição. III: falso — só quando P(A) = P(B) (é o erro que Bayes corrige).' },
      { q: 'Um sistema de seleção de cargas aponta 80% das cargas irregulares e 10% das regulares. Sabe-se que 5% das cargas são irregulares. A probabilidade de uma carga apontada pelo sistema ser de fato irregular é, aproximadamente, de', o: ['5%.', '17%.', '30%.', '50%.', '80%.'], a: 2, e: 'Em 1.000 cargas: 50 irregulares (40 apontadas) e 950 regulares (95 apontadas). P(irregular | apontada) = 40 / 135 ≈ 29,6% ≈ 30%.' },
      { q: 'A probabilidade de um contribuinte cair na malha fina é de 0,1. Escolhidos 3 contribuintes, de forma independente, a probabilidade de pelo menos um cair na malha é de', o: ['0,100.', '0,271.', '0,300.', '0,729.', '0,001.'], a: 1, e: 'P(nenhum) = 0,9³ = 0,729. P(pelo menos um) = 1 − 0,729 = 0,271.' }
    ], [
      ['Probabilidade condicional', '**P(A | B) = P(A ∩ B) / P(B)**.'],
      ['Independentes × mutuamente exclusivos', '**Independentes**: P(A ∩ B) = P(A)·P(B). **Excludentes**: P(A ∩ B) = 0. Com probabilidades positivas, excludentes são **dependentes**.'],
      ['Teorema de Bayes', 'P(Bᵢ | A) = P(Bᵢ)·P(A | Bᵢ) / Σ P(Bⱼ)·P(A | Bⱼ). Dica: árvore ou tabela com 1.000 casos.'],
      ['"Pelo menos um"', '= 1 − P(nenhum).']
    ]);

    nova('rlm', { t: '14. Variáveis aleatórias e distribuições: binomial, Poisson, normal e exponencial', html: `
  <h3>Variável aleatória, esperança e variância</h3>
  <ul><li>Discreta (valores contáveis) ou contínua (intervalos). <b>E(X)</b> = Σ x · P(x); <b>Var(X)</b> = E(X²) − [E(X)]².</li>
  <li>Propriedades: E(aX + b) = a·E(X) + b; Var(aX + b) = a²·Var(X) (somar constante não muda a variância). Para X e Y independentes: Var(X + Y) = Var(X) + Var(Y).</li></ul>
  <h3>As quatro distribuições do programa</h3>
  <div class="tw"><table><tr><th>Distribuição</th><th>Quando usar</th><th>Fórmula</th><th>Média e variância</th></tr>
  <tr><td><b>Binomial</b> (n, p)</td><td>número de sucessos em n ensaios independentes, com a mesma probabilidade p</td><td>P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ</td><td>E = np; Var = np(1 − p)</td></tr>
  <tr><td><b>Poisson</b> (λ)</td><td>número de ocorrências em um intervalo de tempo ou espaço, a uma taxa média λ</td><td>P(X = k) = e^(−λ) λᵏ / k!</td><td>E = Var = λ</td></tr>
  <tr><td><b>Normal</b> (μ, σ²)</td><td>contínua, simétrica, em forma de sino; somas e médias de muitas variáveis (TCL)</td><td>padronização: Z = (X − μ)/σ</td><td>E = μ; Var = σ²</td></tr>
  <tr><td><b>Exponencial</b> (λ)</td><td>tempo até o próximo evento de um processo de Poisson</td><td>f(x) = λe^(−λx); P(X > x) = e^(−λx)</td><td>E = 1/λ; Var = 1/λ²</td></tr></table></div>
  <ul><li><b>Normal</b>: cerca de 68% dos valores ficam a 1 desvio padrão da média, 95% a 2 (exatamente 1,96) e 99,7% a 3. Média = mediana = moda. P(Z < 0) = 0,5; P(Z < 1,96) = 0,975; P(Z < 1,645) = 0,95.</li>
  <li><b>Exponencial</b> é a única contínua <b>sem memória</b>: P(X > s + t | X > s) = P(X > t).</li>
  <li>A Poisson aproxima a binomial quando n é grande e p é pequeno (λ = np). A normal aproxima a binomial quando np e n(1 − p) são grandes.</li>
  <li><b>Teorema Central do Limite</b>: a média amostral de n observações independentes tem distribuição aproximadamente normal, com média μ e desvio padrão σ/√n (o <b>erro padrão</b>), para n grande, qualquer que seja a distribuição original.</li></ul>`,
      links: [['Videoaulas: distribuições binomial, Poisson e normal', YT('distribuição binomial poisson normal exponencial concursos estatística')]] }, [
      { q: 'Um auditor seleciona 4 declarações ao acaso. A probabilidade de cada uma conter erro é de 0,5, de forma independente. A probabilidade de exatamente 2 declarações conterem erro é de', o: ['0,250.', '0,375.', '0,500.', '0,625.', '0,125.'], a: 1, e: 'Binomial: C(4, 2) × 0,5² × 0,5² = 6 × 0,0625 = 0,375.' },
      { q: 'O número de pedidos de atendimento que chegam a um balcão segue uma Poisson com média de 3 por hora. A variância do número de pedidos em uma hora é igual a', o: ['1.', '√3.', '3.', '6.', '9.'], a: 2, e: 'Na Poisson, média = variância = λ = 3.' },
      { q: 'O valor das restituições segue uma distribuição normal com média de R$ 2.000 e desvio padrão de R$ 500. A proporção de restituições acima de R$ 2.980 é de, aproximadamente (use P(Z < 1,96) = 0,975),', o: ['1,0%.', '2,5%.', '5,0%.', '47,5%.', '97,5%.'], a: 1, e: 'Z = (2.980 − 2.000)/500 = 1,96. P(Z > 1,96) = 1 − 0,975 = 0,025 = 2,5%.' },
      { q: 'O tempo, em minutos, entre a chegada de dois caminhões a um ponto de fronteira segue uma distribuição exponencial com média de 10 minutos. Sobre essa variável, é correto afirmar que', o: ['sua variância é de 10 minutos².', 'o parâmetro λ é igual a 10.', 'a probabilidade de esperar mais de 10 minutos é de e⁻¹.', 'ela tem memória: quem já esperou 5 minutos tem mais chance de ver o caminhão no minuto seguinte.', 'ela é simétrica em torno da média.'], a: 2, e: 'Média 1/λ = 10 → λ = 0,1. P(X > 10) = e^(−0,1 × 10) = e⁻¹. Variância = 1/λ² = 100. A exponencial é assimétrica e sem memória.' },
      { q: 'Se X tem média 50 e variância 16, a variável Y = 3X − 10 tem', o: ['média 150 e variância 48.', 'média 140 e variância 144.', 'média 140 e variância 48.', 'média 150 e variância 144.', 'média 140 e variância 38.'], a: 1, e: 'E(Y) = 3 × 50 − 10 = 140. Var(Y) = 3² × 16 = 144 (a constante −10 não altera a variância).' }
    ], [
      ['Binomial', 'P(X = k) = C(n,k) pᵏ(1−p)ⁿ⁻ᵏ; **E = np; Var = np(1−p)**.'],
      ['Poisson', 'P(X = k) = e^(−λ)λᵏ/k!; **E = Var = λ**.'],
      ['Exponencial', 'E = 1/λ; Var = 1/λ²; P(X > x) = e^(−λx); **sem memória**.'],
      ['Normal: 68–95–99,7', 'Cerca de 68%, 95% e 99,7% dos valores a 1, 2 e 3 desvios da média. P(Z < 1,96) = 0,975.'],
      ['Var(aX + b)', '= **a²·Var(X)**. Somar constante não muda a variância.']
    ]);

    nova('rlm', { t: '15. Inferência: amostragem, estimação pontual e intervalos de confiança', html: `
  <h3>Amostragem</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Como funciona</th></tr>
  <tr><td>Aleatória simples</td><td>todo elemento (e toda amostra de tamanho n) tem a mesma chance</td></tr>
  <tr><td>Sistemática</td><td>sorteia o primeiro e segue de k em k (a cada 10ª declaração)</td></tr>
  <tr><td>Estratificada</td><td>divide a população em estratos <b>homogêneos internamente</b> (porte da empresa, região) e sorteia em cada um, em geral proporcionalmente</td></tr>
  <tr><td>Por conglomerados</td><td>sorteia grupos inteiros (municípios, lotes), <b>heterogêneos internamente</b>, e examina todos os elementos dos grupos sorteados</td></tr>
  <tr><td>Não probabilísticas</td><td>por conveniência, por cotas, por julgamento: não permitem calcular o erro amostral com rigor</td></tr></table></div>
  <h3>Estimação pontual</h3>
  <ul><li>Estimador é a fórmula; estimativa é o número obtido. Média amostral x̄ estima μ; proporção amostral p̂ estima p; s² (com divisor <b>n − 1</b>) estima σ² sem viés.</li>
  <li>Propriedades desejáveis: <b>não viesado</b> (E(estimador) = parâmetro), <b>consistente</b> (converge ao parâmetro quando n cresce), <b>eficiente</b> (menor variância entre os não viesados).</li>
  <li><b>Erro padrão</b> da média: σ/√n. Para reduzir o erro padrão à metade, é preciso <b>quadruplicar</b> a amostra.</li></ul>
  <h3>Intervalo de confiança</h3>
  <ul><li>Para a média com σ conhecido: <b>x̄ ± z · σ/√n</b>. Com σ desconhecido e amostra pequena, usa-se s e a distribuição <b>t de Student</b> com n − 1 graus de liberdade.</li>
  <li>Para a proporção: p̂ ± z · √[p̂(1 − p̂)/n].</li>
  <li>z para 90%, 95% e 99%: <b>1,645</b>, <b>1,96</b> e <b>2,576</b>. A semi-amplitude (z · σ/√n) é a <b>margem de erro</b>.</li>
  <li>Mais confiança → intervalo <b>mais largo</b>; mais amostra → intervalo <b>mais estreito</b>.</li>
  <li>Tamanho da amostra para margem E: <b>n = (z · σ / E)²</b>.</li>
  <li>Interpretação correta de "95% de confiança": se repetíssemos o procedimento muitas vezes, cerca de 95% dos intervalos conteriam o parâmetro. Não é "95% de chance de μ estar neste intervalo já calculado" — μ é fixo.</li></ul>`,
      links: [['Videoaulas: intervalo de confiança e amostragem', YT('intervalo de confiança margem de erro tamanho da amostra concursos')]] }, [
      { q: 'Uma amostra de 100 declarações apresentou valor médio de imposto devido de R$ 4.000. O desvio padrão populacional é conhecido e igual a R$ 1.000. O intervalo de 95% de confiança para a média (z = 1,96) é', o: ['R$ 3.804 a R$ 4.196.', 'R$ 3.900 a R$ 4.100.', 'R$ 3.020 a R$ 4.980.', 'R$ 3.980,40 a R$ 4.019,60.', 'R$ 3.000 a R$ 5.000.'], a: 0, e: 'Erro padrão = 1.000/√100 = 100. Margem = 1,96 × 100 = 196. IC: 4.000 ± 196 = [3.804; 4.196].' },
      { q: 'Mantidos o nível de confiança e o desvio padrão, para reduzir à metade a margem de erro de uma estimativa da média, o tamanho da amostra deve ser', o: ['dividido por 2.', 'multiplicado por 2.', 'multiplicado por 4.', 'multiplicado por √2.', 'mantido.'], a: 2, e: 'A margem é proporcional a 1/√n. Para dividi-la por 2, √n dobra, ou seja, n quadruplica.' },
      { q: 'A Receita quer estimar o faturamento médio de empresas de um setor e divide a população por porte (micro, pequena, média e grande), sorteando empresas dentro de cada porte. Esse plano é de amostragem', o: ['por conglomerados.', 'sistemática.', 'estratificada.', 'por conveniência.', 'por cotas.'], a: 2, e: 'Estratos homogêneos internamente (porte), com sorteio em cada um: amostragem estratificada. Em conglomerados, sorteiam-se grupos inteiros heterogêneos.' },
      { q: 'Sobre estimadores, analise as afirmativas.<br>I. A média amostral é um estimador não viesado da média populacional.<br>II. A variância amostral calculada com divisor n é um estimador não viesado da variância populacional.<br>III. Um estimador consistente se aproxima do parâmetro à medida que o tamanho da amostra cresce.<br>Está correto o que se afirma em', o: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 2, e: 'I e III: corretas. II: errada — o estimador não viesado da variância usa divisor n − 1.' },
      { q: 'Um intervalo de 95% de confiança para a média calculado a partir de uma amostra foi [10; 14]. Mantida a amostra, o intervalo de 99% de confiança seria', o: ['mais estreito, com o mesmo centro.', 'mais largo, com o mesmo centro.', 'igual ao de 95%.', 'deslocado para a direita.', 'impossível de calcular.'], a: 1, e: 'Mais confiança exige z maior (2,576 em vez de 1,96): o intervalo fica mais largo, centrado na mesma média amostral (12).' }
    ], [
      ['Estratificada × conglomerados', '**Estratificada**: estratos homogêneos por dentro; sorteia em todos. **Conglomerados**: grupos heterogêneos por dentro; sorteia alguns grupos e examina tudo neles.'],
      ['Erro padrão da média', '**σ/√n**. Reduzir à metade exige **4×** a amostra.'],
      ['z de 90%, 95% e 99%', '**1,645; 1,96; 2,576**.'],
      ['Tamanho da amostra', 'n = (z·σ/E)², em que E é a margem de erro.'],
      ['Estimador não viesado da variância', 's² com divisor **n − 1**.']
    ]);

    nova('rlm', { t: '16. Testes de hipóteses: erros tipo I e II, nível de significância, valor-p e poder', html: `
  <h3>A lógica do teste</h3>
  <ul><li><b>H₀</b> (hipótese nula): a afirmação que se testa, em geral "não há efeito" ou "μ = valor". <b>H₁</b> (alternativa): o que se quer demonstrar (μ ≠, > ou < valor). O teste é <b>bilateral</b> se H₁ tem "≠" e <b>unilateral</b> se tem "<" ou ">".</li>
  <li>Calcula-se uma <b>estatística de teste</b> (ex.: Z = (x̄ − μ₀)/(σ/√n)) e compara-se com a <b>região crítica</b> ou calcula-se o <b>valor-p</b>.</li></ul>
  <h3>Os dois erros</h3>
  <div class="tw"><table><tr><th></th><th>H₀ verdadeira</th><th>H₀ falsa</th></tr>
  <tr><td><b>Rejeitar H₀</b></td><td>Erro tipo I (probabilidade <b>α</b>)</td><td>decisão correta (probabilidade 1 − β = <b>poder</b>)</td></tr>
  <tr><td><b>Não rejeitar H₀</b></td><td>decisão correta (1 − α)</td><td>Erro tipo II (probabilidade <b>β</b>)</td></tr></table></div>
  <ul><li><b>Nível de significância α</b>: probabilidade máxima de erro tipo I que se aceita (5%, 1%). Diminuir α, mantida a amostra, <b>aumenta β</b>.</li>
  <li><b>Poder do teste</b> = 1 − β = probabilidade de rejeitar H₀ quando ela é falsa. Aumenta com: amostra maior, efeito real maior, α maior, menor variabilidade.</li></ul>
  <h3>Valor-p</h3>
  <ul><li>É a probabilidade, <b>supondo H₀ verdadeira</b>, de obter uma estatística tão extrema quanto a observada (ou mais).</li>
  <li>Regra: <b>valor-p ≤ α → rejeita H₀</b>; valor-p > α → não rejeita. Valor-p de 0,03 rejeita H₀ a 5%, mas não a 1%.</li>
  <li>O valor-p <b>não</b> é a probabilidade de H₀ ser verdadeira, nem mede o tamanho do efeito. "Não rejeitar H₀" não prova que H₀ é verdadeira.</li>
  <li>Relação com intervalos: num teste bilateral a nível α, rejeita-se H₀: μ = μ₀ exatamente quando μ₀ fica <b>fora</b> do intervalo de confiança de (1 − α).</li></ul>`,
      links: [['Videoaulas: teste de hipóteses e valor-p', YT('teste de hipóteses erro tipo I tipo II valor-p poder do teste concursos')]] }, [
      { q: 'Em um teste de hipóteses, o erro tipo I consiste em', o: ['não rejeitar a hipótese nula quando ela é falsa.', 'rejeitar a hipótese nula quando ela é verdadeira.', 'rejeitar a hipótese alternativa quando ela é falsa.', 'aceitar a hipótese alternativa quando ela é verdadeira.', 'calcular errado o valor-p.'], a: 1, e: 'Erro tipo I: rejeitar H₀ verdadeira (probabilidade α). Erro tipo II: não rejeitar H₀ falsa (probabilidade β).' },
      { q: 'Um teste sobre a média resultou em valor-p de 0,03. Com base nesse resultado, é correto afirmar que', o: ['H₀ é rejeitada aos níveis de 5% e de 1%.', 'H₀ é rejeitada ao nível de 5%, mas não ao de 1%.', 'H₀ não é rejeitada a nenhum nível usual.', 'a probabilidade de H₀ ser verdadeira é de 3%.', 'o poder do teste é de 97%.'], a: 1, e: 'Rejeita-se H₀ quando valor-p ≤ α: 0,03 ≤ 0,05 (rejeita), 0,03 > 0,01 (não rejeita). O valor-p não é P(H₀ verdadeira) nem o poder.' },
      { q: 'Mantidos o nível de significância e a variabilidade dos dados, aumentar o tamanho da amostra de um teste de hipóteses tende a', o: ['aumentar a probabilidade de erro tipo I.', 'reduzir o poder do teste.', 'aumentar o poder do teste.', 'aumentar a probabilidade de erro tipo II.', 'não alterar nada.'], a: 2, e: 'Amostra maior reduz o erro padrão, o que diminui β e aumenta o poder (1 − β). α é fixado pelo pesquisador.' },
      { q: 'O poder de um teste de hipóteses é a probabilidade de', o: ['rejeitar H₀ quando H₀ é verdadeira.', 'não rejeitar H₀ quando H₀ é falsa.', 'rejeitar H₀ quando H₀ é falsa.', 'não rejeitar H₀ quando H₀ é verdadeira.', 'cometer qualquer um dos dois erros.'], a: 2, e: 'Poder = 1 − β = probabilidade de rejeitar H₀ quando ela é falsa (decisão correta).' },
      { q: 'O intervalo de 95% de confiança para o tempo médio de desembaraço foi [2,1; 3,5] dias. Num teste bilateral de H₀: μ = 4 dias ao nível de 5%, a decisão é', o: ['não rejeitar H₀, pois 4 está fora do intervalo.', 'rejeitar H₀, pois 4 está fora do intervalo.', 'não rejeitar H₀, pois o intervalo contém a média amostral.', 'rejeitar H₀ só se o teste fosse unilateral.', 'impossível de tomar sem o valor-p.'], a: 1, e: 'Teste bilateral a α e IC de 1 − α são equivalentes: se μ₀ está fora do intervalo, rejeita-se H₀.' }
    ], [
      ['Erro tipo I × tipo II', '**Tipo I (α)**: rejeitar H₀ verdadeira. **Tipo II (β)**: não rejeitar H₀ falsa.'],
      ['Poder do teste', '**1 − β**: rejeitar H₀ quando é falsa. Cresce com n, com o tamanho do efeito e com α.'],
      ['Valor-p: regra de decisão', '**valor-p ≤ α → rejeita H₀**. Não é a probabilidade de H₀ ser verdadeira.'],
      ['Teste bilateral × IC', 'Rejeita H₀: μ = μ₀ a α ⇔ μ₀ **fora** do IC de (1 − α).']
    ]);

    nova('rlm', { t: '17. Correlação e regressão: linear simples, linear múltipla e logística', html: `
  <h3>Correlação</h3>
  <ul><li><b>Covariância</b>: Cov(X, Y) = E[(X − μx)(Y − μy)] — o sinal indica a direção da relação, mas o valor depende das unidades.</li>
  <li><b>Coeficiente de correlação de Pearson</b>: r = Cov(X, Y)/(σx · σy), entre <b>−1 e 1</b>. Mede a força da relação <b>linear</b>: r = 0 não exclui relação não linear. Não muda se X ou Y forem multiplicados por constante positiva ou somados a constantes.</li>
  <li><b>Correlação não implica causalidade</b>: pode haver variável omitida (de confusão) ou coincidência.</li></ul>
  <h3>Regressão linear simples</h3>
  <ul><li>Modelo: Y = β₀ + β₁X + ε. Por mínimos quadrados: <b>b₁ = Cov(X, Y)/Var(X)</b> = r · (sy/sx) e <b>b₀ = ȳ − b₁x̄</b> — a reta passa pelo ponto (x̄, ȳ).</li>
  <li>b₁ é a variação média de Y para cada unidade a mais de X.</li>
  <li><b>R²</b> (coeficiente de determinação): proporção da variabilidade de Y explicada pelo modelo, entre 0 e 1. Na simples, <b>R² = r²</b>. R² = SQReg/SQTotal = 1 − SQRes/SQTotal.</li>
  <li>Hipóteses clássicas sobre os resíduos: média zero, variância constante (<b>homocedasticidade</b>), independência e, para inferência, normalidade.</li></ul>
  <h3>Regressão linear múltipla</h3>
  <ul><li>Y = β₀ + β₁X₁ + ... + βₖXₖ + ε. Cada βⱼ é o efeito de Xⱼ <b>mantidas constantes as demais</b> variáveis (ceteris paribus).</li>
  <li>O R² nunca diminui ao incluir variáveis; o <b>R² ajustado</b> penaliza variáveis inúteis e pode cair.</li>
  <li><b>Multicolinearidade</b>: variáveis explicativas muito correlacionadas entre si inflam a variância dos coeficientes (estimativas instáveis), sem viesar a previsão.</li>
  <li>Teste t para cada coeficiente (H₀: βⱼ = 0); teste F para o modelo inteiro (H₀: todos os βⱼ = 0).</li></ul>
  <h3>Regressão logística</h3>
  <ul><li>Para Y <b>binária</b> (0 ou 1: fraude ou não, inadimplente ou não). Modela a probabilidade: log[p/(1 − p)] = β₀ + β₁X₁ + ... — o lado esquerdo é o <b>logit</b>, o logaritmo da razão de chances (<b>odds</b>).</li>
  <li>p = 1/(1 + e^−(β₀ + β₁X₁ + ...)): a previsão fica sempre entre 0 e 1 (curva em S).</li>
  <li><b>e^βⱼ</b> é a <b>razão de chances</b> (odds ratio): quanto as chances de Y = 1 se multiplicam para cada unidade a mais de Xⱼ. β > 0 aumenta a chance; β < 0 reduz.</li>
  <li>Estimada por <b>máxima verossimilhança</b> (não por mínimos quadrados). É um modelo de <b>classificação</b> muito usado em seleção de contribuintes e cargas para fiscalização.</li></ul>`,
      links: [['Videoaulas: correlação e regressão linear', YT('correlação e regressão linear simples R2 concursos estatística')], ['Videoaulas: regressão logística explicada', YT('regressão logística odds ratio explicação')]] }, [
      { q: 'Em uma amostra, Cov(X, Y) = 12, Var(X) = 4, x̄ = 5 e ȳ = 20. A reta de regressão de Y em X, por mínimos quadrados, é', o: ['ŷ = 5 + 3x.', 'ŷ = 3 + 5x.', 'ŷ = 20 + 3x.', 'ŷ = 8 + 2,4x.', 'ŷ = 15 + 1x.'], a: 0, e: 'b₁ = 12/4 = 3. b₀ = 20 − 3 × 5 = 5. Logo, ŷ = 5 + 3x.' },
      { q: 'Numa regressão linear simples, o coeficiente de correlação entre X e Y é r = −0,8. O coeficiente de determinação R² é igual a', o: ['−0,80.', '−0,64.', '0,64.', '0,80.', '0,89.'], a: 2, e: 'Na regressão simples, R² = r² = 0,64: 64% da variabilidade de Y é explicada por X. O sinal negativo de r indica relação inversa.' },
      { q: 'Sobre correlação, assinale a afirmativa correta.', o: ['r = 0 garante que não existe nenhuma relação entre X e Y.', 'Uma correlação forte entre X e Y prova que X causa Y.', 'r não se altera quando X é medido em reais em vez de milhares de reais.', 'r pode assumir valores maiores que 1 quando a relação é muito forte.', 'A covariância é adimensional.'], a: 2, e: 'r é invariante a mudanças de escala positivas e de origem. r = 0 só exclui relação linear; correlação não prova causalidade; |r| ≤ 1; a covariância tem unidade (a de X vezes a de Y).' },
      { q: 'Um modelo de regressão logística estima a probabilidade de uma declaração ser irregular. O coeficiente da variável "número de dependentes declarados" é β = 0,693 (e^0,693 ≈ 2). A interpretação correta é que cada dependente a mais', o: ['aumenta em 0,693 a probabilidade de irregularidade.', 'dobra a probabilidade de irregularidade.', 'multiplica por 2 as chances (odds) de irregularidade.', 'reduz as chances de irregularidade à metade.', 'aumenta em 69,3 pontos percentuais a probabilidade.'], a: 2, e: 'Na logística, e^β é a razão de chances: cada unidade a mais multiplica as odds [p/(1 − p)] por e^0,693 ≈ 2. Isso não significa dobrar a probabilidade p.' },
      { q: 'Em uma regressão linear múltipla, a inclusão de uma variável explicativa sem nenhuma relação com Y tende a', o: ['reduzir o R².', 'manter ou aumentar ligeiramente o R² e poder reduzir o R² ajustado.', 'aumentar o R² ajustado sempre.', 'tornar o modelo não linear.', 'eliminar a multicolinearidade.'], a: 1, e: 'O R² nunca diminui ao incluir variáveis; o R² ajustado penaliza o número de variáveis e pode cair quando a nova variável é inútil.' }
    ], [
      ['Coeficiente angular da regressão simples', '**b₁ = Cov(X,Y)/Var(X)**; b₀ = ȳ − b₁x̄ (a reta passa por (x̄, ȳ)).'],
      ['R² na regressão simples', '**R² = r²**: fração da variabilidade de Y explicada pelo modelo.'],
      ['R² × R² ajustado', '**R²** nunca cai ao incluir variável. **R² ajustado** penaliza variáveis inúteis e pode cair.'],
      ['Regressão logística: e^β', '**Razão de chances (odds ratio)**: multiplica as odds de Y = 1 por e^β a cada unidade de X.'],
      ['Correlação × causalidade', 'Correlação forte **não** prova causa: pode haver variável omitida.']
    ]);
  };
})();
