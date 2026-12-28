/* Banco Central (Técnico) — Conhecimentos Gerais: Português e RLM (Raio-X da FGV e matemática financeira),
   Letramento em Tecnologia (banco de dados, segurança da informação, LGPD e inteligência artificial) e Cidadania
   (ética, Código de Ética do Decreto 1.171/1994, regime disciplinar da Lei 8.112/1990 e improbidade). */
(function () {
  var AT = window.ATRE;

  window.BCB.gerais = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;
    var port = DB.areas.port, rlm = DB.areas.rlm;

    /* ================= Língua Portuguesa ================= */
    port.topicos[0] = { t: '0. Raio-X: como a FGV cobra Português', html: `
  <h3>Como é a prova</h3>
  <ul><li>São <b>10 questões</b>. A FGV costuma usar um texto principal (crônica, artigo de opinião, reportagem) com algumas questões e completar o bloco com <b>frases soltas</b>, tirinhas ou trechos curtos: "Assinale a frase em que...".</li>
  <li>O programa do BCB dá peso a <b>coesão</b> (referência, substituição, conectores, tempos e modos verbais), <b>morfossintaxe</b> e <b>reescrita</b> — inclusive passar um texto de um nível de formalidade para outro.</li>
  <li>Os comandos mais comuns: "Assinale a opção que...", "a forma de reescrever a frase que mantém o sentido original e a correção", "o termo sublinhado tem valor de...", "a frase que respeita a norma-padrão".</li></ul>
  <h3>Formatos recorrentes (e onde estudar)</h3>
  <div class="tw"><table><tr><th>Formato</th><th>Exemplo de comando</th><th>Tópico</th></tr>
  <tr><td>Compreensão e inferência</td><td>"Segundo o texto, é correto afirmar que..." / "O texto permite inferir que..."</td><td>1</td></tr>
  <tr><td>Modo de organização do texto</td><td>"O texto é predominantemente narrativo / descritivo / argumentativo / injuntivo / expositivo"</td><td>2</td></tr>
  <tr><td>Referenciação e conectores</td><td>"O pronome 'elas' retoma..." / "o conectivo 'embora' pode ser substituído, sem mudança de sentido, por..."</td><td>4</td></tr>
  <tr><td>Correlação de tempos e modos</td><td>"Se o candidato <i>trouxer</i>... <i>garantirá</i>"</td><td>6</td></tr>
  <tr><td>Norma-padrão em frases soltas</td><td>concordância, regência, crase, colocação pronominal e pontuação</td><td>8, 9 e 10</td></tr>
  <tr><td>Reescrita e formalidade</td><td>"A frase 'A gente vai mandar o documento pro setor' foi reescrita em linguagem formal..."</td><td>11</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Nas questões de "frase correta", procure o erro em cada alternativa (são quatro erradas): é mais seguro do que procurar a certa.</li>
  <li>Em reescrita, confira duas coisas: o <b>sentido</b> (o conector mudou a relação de causa para concessão?) e a <b>correção</b> (a nova frase tem crase, concordância e pontuação certas?).</li>
  <li>Releia o trecho citado no próprio texto: a FGV costuma montar alternativas que são verdadeiras "no mundo", mas não estão no texto.</li></ul>`,
      links: [['Provas da FGV no PCI', 'https://www.pciconcursos.com.br/provas/fgv'], ['Videoaulas: Português FGV', YT('português FGV questões comentadas nível médio')]] };

    mais('port', 1, [
      { q: 'Leia o trecho a seguir.<br><br>"Lançado em 2020, o Pix mudou a forma como os brasileiros pagam e recebem dinheiro. Em poucos anos, o meio de pagamento instantâneo superou o boleto e o cartão de débito em número de transações. O sucesso, porém, também atraiu golpistas, que passaram a explorar a pressa e a desatenção dos usuários."<br><br>Segundo o trecho, é correto afirmar que', o: ['o Pix substituiu completamente o boleto e o cartão de débito.', 'a popularidade do Pix teve também um efeito indesejado.', 'os golpes com o Pix decorrem de falhas técnicas do sistema.', 'o Pix foi criado para combater golpes financeiros.', 'o número de transações com boleto aumentou desde 2020.'], a: 1, e: 'O conector "porém" introduz o efeito negativo do sucesso: atraiu golpistas. O texto diz que o Pix superou os outros meios "em número de transações", não que os substituiu; e os golpes exploram "a pressa e a desatenção dos usuários", não falhas técnicas.' }
    ]);
    mais('port', 2, [
      { q: 'Um texto que orienta o usuário, passo a passo, a cadastrar uma chave Pix no aplicativo do banco, com verbos no imperativo ("acesse", "selecione", "confirme"), é predominantemente', o: ['narrativo.', 'descritivo.', 'injuntivo (instrucional).', 'argumentativo.', 'expositivo.'], a: 2, e: 'O texto injuntivo ou instrucional orienta a ação do leitor, com verbos no imperativo ou no infinitivo e passos em sequência (manuais, receitas, tutoriais).' }
    ]);
    mais('port', 4, [
      { q: 'No período "O Banco Central divulgou novas regras para o Pix; elas entram em vigor em março", o pronome "elas" retoma', o: ['"o Banco Central".', '"novas regras".', '"o Pix".', '"março".', '"novas regras para o Pix" e "o Banco Central", em conjunto.'], a: 1, e: 'O pronome feminino plural "elas" só concorda com "novas regras" — é um caso de referenciação anafórica (retoma um termo já dito).' },
      { q: 'No período "A inflação caiu, embora os juros continuem altos", a conjunção "embora" pode ser substituída, sem alteração do sentido e da correção, por', o: ['porque.', 'conquanto.', 'portanto.', 'desde que.', 'à medida que.'], a: 1, e: '"Embora" é concessiva, como "conquanto", "ainda que", "posto que" e "mesmo que" — todas pedem o verbo no subjuntivo ("continuem"). "Porque" é causal, "portanto" é conclusiva, "desde que" é condicional e "à medida que" é proporcional.' },
      { q: 'No período "O sistema ficou fora do ar, logo os pagamentos atrasaram", a oração iniciada por "logo" expressa', o: ['causa.', 'conclusão.', 'oposição.', 'condição.', 'finalidade.'], a: 1, e: '"Logo", depois do verbo da oração anterior e equivalendo a "portanto", é conjunção coordenativa conclusiva: os pagamentos atrasaram como consequência de o sistema ter ficado fora do ar.' }
    ]);
    mais('port', 6, [
      { q: 'Assinale a opção que preenche corretamente as lacunas da frase "Se o candidato ___ a documentação a tempo, ___ a vaga".', o: ['trouxesse / garantirá', 'trazer / garantiria', 'trouxer / garantirá', 'trazesse / garantiria', 'trouxe / garantiria'], a: 2, e: 'Futuro do subjuntivo (trouxer) se correlaciona com futuro do presente (garantirá); pretérito imperfeito do subjuntivo (trouxesse) se correlaciona com futuro do pretérito (garantiria). "Trazer" e "trazesse" não são formas da norma-padrão nesse contexto.' }
    ]);
    mais('port', 8, [
      { q: 'Assinale a frase que respeita a norma-padrão quanto à concordância.', o: ['Fazem dois anos que o concurso foi autorizado.', 'Houveram muitas inscrições no primeiro dia.', 'Seguem anexas as planilhas solicitadas.', 'É necessário a apresentação do documento original.', 'Mais de um candidato pediram isenção da taxa.'], a: 2, e: '"Anexo" concorda com o substantivo (as planilhas seguem anexas). "Fazer" indicando tempo e "haver" no sentido de existir são impessoais (Faz dois anos; Houve muitas inscrições). Com artigo, o adjetivo concorda: "É necessária a apresentação". "Mais de um" leva o verbo ao singular: "Mais de um candidato pediu".' }
    ]);
    mais('port', 9, [
      { q: 'Assinale a frase em que o acento grave indicativo da crase foi empregado corretamente.', o: ['O técnico se referiu à normas internas.', 'Entregou o relatório à diretora do departamento.', 'Os candidatos chegaram à partir das sete horas.', 'A reunião começará daqui à duas horas.', 'Ele começou à estudar para o concurso.'], a: 1, e: '"Entregar algo a alguém" + "a diretora" = à. Não há crase antes de palavra no plural com "a" singular (a normas), antes de verbo (a partir, a estudar) nem em "daqui a" com tempo futuro.' },
      { q: 'Assinale a frase em que a regência verbal está de acordo com a norma-padrão.', o: ['Os servidores preferem mais o teletrabalho do que o presencial.', 'O candidato aspirava ao cargo de técnico.', 'Esqueci do prazo da inscrição.', 'Assisti o jogo pela televisão.', 'Ela sempre obedece o regulamento.'], a: 1, e: '"Aspirar", no sentido de desejar, pede a preposição "a". "Preferir" não aceita "mais" nem "do que" (prefere-se uma coisa a outra); "esquecer" sem pronome não tem preposição (esqueci o prazo; esqueci-me do prazo); "assistir" no sentido de ver pede "a"; "obedecer" pede "a".' },
      { q: 'Assinale a frase em que a colocação do pronome átono segue a norma-padrão.', o: ['Não encontrei-o na sala.', 'Me informaram a data da prova.', 'Quando chamaram-me, eu já tinha saído.', 'Informaram-me a data da prova.', 'Tudo resolveu-se rapidamente.'], a: 3, e: 'Na norma-padrão, não se inicia período com pronome átono (Me informaram) e as palavras atrativas — negação (não), conjunções subordinativas (quando) e pronomes indefinidos (tudo) — exigem próclise: "Não o encontrei", "Quando me chamaram", "Tudo se resolveu".' }
    ]);
    mais('port', 10, [
      { q: 'Assinale a frase em que a vírgula foi empregada de acordo com a norma-padrão.', o: ['Os técnicos do Banco Central, analisaram os contratos.', 'O relatório, que estava sobre a mesa, desapareceu.', 'Entregamos ao diretor, o relatório final.', 'É preciso, que todos cheguem cedo.', 'A equipe que, trabalhou no projeto foi elogiada.'], a: 1, e: 'A oração adjetiva explicativa fica entre vírgulas. Não se separa o sujeito do verbo, o verbo de seus complementos ("Entregamos ao diretor o relatório"), nem a oração principal da subordinada substantiva ("É preciso que...").' }
    ]);
    mais('port', 11, [
      { q: 'A frase "A gente vai mandar o documento pro setor amanhã" foi reescrita em linguagem formal. Assinale a opção adequada.', o: ['Nós vamos mandar o documento pro setor amanhã.', 'Encaminharemos o documento ao setor amanhã.', 'A gente encaminhará o documento ao setor amanhã.', 'Encaminharemos o documento para o setor amanhã, tá?', 'Iremos estar encaminhando o documento ao setor amanhã.'], a: 1, e: 'Na linguagem formal: "nós" no lugar de "a gente", futuro simples (encaminharemos), verbo mais preciso que "mandar" e a preposição "a" (ao setor) em vez de "pro". "Iremos estar encaminhando" é gerundismo, e "tá?" é marca de oralidade.' },
      { q: 'Em "A decisão foi ratificada pela Diretoria Colegiada", o verbo "ratificar" significa', o: ['corrigir.', 'confirmar.', 'cancelar.', 'adiar.', 'divulgar.'], a: 1, e: '"Ratificar" é confirmar, validar. O parônimo "retificar" é corrigir. A FGV cobra pares assim também na Redação, em "seleção vocabular" (troca entre parônimos).' }
    ]);

    /* ================= Raciocínio Lógico Matemático ================= */
    rlm.topicos[0] = { t: '0. Raio-X: como a FGV cobra Raciocínio Lógico Matemático', html: `
  <h3>O programa do BCB, ponto a ponto</h3>
  <div class="tw"><table><tr><th>Item do edital</th><th>Como costuma aparecer</th><th>Tópico</th></tr>
  <tr><td>Lógica proposicional, tabelas-verdade, tautologia</td><td>valor lógico de proposições compostas; "é uma tautologia"</td><td>1</td></tr>
  <tr><td>Equivalências e negações (De Morgan, quantificadores)</td><td>"A negação lógica de 'Todos... e algum...' é"; contrapositiva do condicional</td><td>2</td></tr>
  <tr><td>Argumentação e diagramas</td><td>"Considerando verdadeiras as premissas, conclui-se que..."</td><td>3</td></tr>
  <tr><td>Sequências, orientação espacial e temporal, palitos</td><td>próximo termo; dia da semana; figuras com palitos de fósforo</td><td>8 e 9</td></tr>
  <tr><td>Contagem e probabilidade</td><td>comissões, senhas, anagramas; retiradas sem reposição</td><td>7</td></tr>
  <tr><td>Conjuntos e estatística básica</td><td>Venn; média, moda, mediana, desvio e variância; leitura de gráficos</td><td>6, 7 e 11</td></tr>
  <tr><td>Matemática financeira</td><td>juros, taxas equivalentes e reais, descontos, séries, SAC, Price, SAM, VPL, TIR e payback</td><td>10, 12 e 13</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Sem calculadora: a FGV dá potências prontas ("considere 1,1³ = 1,331"). Use-as, e escolha números redondos quando puder testar alternativas.</li>
  <li>Negação: "todo" vira "algum... não"; "e" vira "ou"; "se P, então Q" vira "P e não Q".</li>
  <li>Em problemas de palitos e figuras, conte os três primeiros casos e ache o padrão (geralmente uma progressão aritmética).</li>
  <li>Em financeira, desenhe o fluxo de caixa (seta para cima = entrada, para baixo = saída) e leve tudo para a mesma data.</li></ul>`,
      links: [['Provas da FGV no PCI', 'https://www.pciconcursos.com.br/provas/fgv'], ['Videoaulas: raciocínio lógico FGV', YT('raciocínio lógico FGV questões resolvidas')]] };

    rlm.topicos.forEach(function (t) {
      if (parseInt(t.t, 10) === 10) t.html += `
  <h3>Complementos para o BCB: convenções, equivalência de capitais e descontos</h3>
  <ul><li><b>Convenção exponencial</b>: juros compostos também na parte fracionária do prazo, M = C(1 + i)<sup>n</sup> com n fracionário. <b>Convenção linear</b>: compostos nos períodos inteiros e simples na fração: M = C(1 + i)<sup>k</sup>(1 + i·f). A linear dá montante um pouco <b>maior</b>.</li>
  <li><b>Equivalência de capitais</b>: dois fluxos são equivalentes se têm o mesmo valor numa mesma data (data focal). Nos juros <b>compostos</b>, a escolha da data focal não muda a conclusão; nos <b>simples</b>, muda — por isso as questões de juros simples dizem qual data usar.</li>
  <li><b>Desconto composto</b>: racional (por dentro) A = N ÷ (1 + i)<sup>n</sup>; comercial (por fora) A = N(1 − d)<sup>n</sup>.</li>
  <li><b>Taxa de desconto × taxa efetiva</b>: no desconto comercial simples, quem desconta paga, na verdade, uma taxa efetiva maior: i = d ÷ (1 − d·n). Ex.: desconto de 2% em 1 mês → paga 2 sobre 98 → taxa efetiva ≈ 2,04% a.m. O <b>desconto bancário</b> é o comercial acrescido de uma taxa administrativa sobre o valor nominal.</li>
  <li><b>Deslocar um valor no tempo</b>: para a frente, multiplique por (1 + i)<sup>n</sup>; para trás, divida.</li></ul>`;
    });

    nova('rlm', { t: '12. Séries de pagamentos e sistemas de amortização (SAC, Price e SAM)', html: `
  <h3>Séries uniformes</h3>
  <div class="tw"><table><tr><th>Série</th><th>Quando vence a 1ª parcela</th><th>Valor presente</th></tr>
  <tr><td><b>Postecipada</b></td><td>no fim do 1º período (sem entrada)</td><td>PV = PMT × a<sub>n,i</sub>, com a<sub>n,i</sub> = [1 − (1 + i)<sup>−n</sup>] ÷ i</td></tr>
  <tr><td><b>Antecipada</b></td><td>na data zero (com entrada)</td><td>PV = PMT × a<sub>n,i</sub> × (1 + i)</td></tr>
  <tr><td><b>Diferida</b></td><td>depois de uma carência de m períodos</td><td>calcule como postecipada e divida por (1 + i)<sup>m</sup></td></tr>
  <tr><td><b>Perpetuidade</b></td><td>parcelas sem fim</td><td>PV = PMT ÷ i</td></tr></table></div>
  <ul><li>Valor futuro de uma série postecipada: FV = PMT × [(1 + i)<sup>n</sup> − 1] ÷ i.</li>
  <li><b>Atalho de prova:</b> com 2 ou 3 parcelas, desconte cada uma separadamente. Ex.: 2 parcelas mensais de R$ 1.210, a primeira em 30 dias, juros de 10% a.m.: PV = 1.210/1,1 + 1.210/1,21 = 1.100 + 1.000 = <b>R$ 2.100</b>.</li>
  <li>Séries <b>variáveis</b> (parcelas diferentes): desconte uma a uma para a data focal.</li>
  <li>Para achar a taxa ou o prazo, a FGV costuma dar a tabela do fator ou testar alternativas.</li></ul>
  <h3>Sistemas de amortização</h3>
  <p>Em todos: <b>prestação = amortização + juros</b>, e os <b>juros do período = taxa × saldo devedor do início do período</b>.</p>
  <div class="tw"><table><tr><th></th><th>SAC</th><th>Price (francês)</th><th>SAM (misto)</th></tr>
  <tr><td>Amortização</td><td><b>constante</b> = PV ÷ n</td><td>crescente (cresce à taxa i)</td><td>média das duas</td></tr>
  <tr><td>Prestação</td><td><b>decrescente</b> (cai sempre o mesmo valor: A × i)</td><td><b>constante</b> = PV ÷ a<sub>n,i</sub></td><td>média aritmética das prestações SAC e Price</td></tr>
  <tr><td>Juros</td><td>decrescentes (em progressão aritmética)</td><td>decrescentes</td><td>decrescentes</td></tr>
  <tr><td>Total de juros</td><td>o menor dos três</td><td>o maior dos três</td><td>intermediário</td></tr>
  <tr><td>1ª prestação</td><td>a maior de todas</td><td>igual às demais</td><td>intermediária</td></tr></table></div>
  <h3>Exemplo: R$ 10.000 em 4 meses a 10% a.m.</h3>
  <div class="tw"><table><tr><th>Mês</th><th>SAC: juros</th><th>SAC: amortização</th><th>SAC: prestação</th><th>Price: juros</th><th>Price: amortização</th><th>Price: prestação</th></tr>
  <tr><td>1</td><td>1.000</td><td>2.500</td><td>3.500</td><td>1.000,00</td><td>2.154,71</td><td>3.154,71</td></tr>
  <tr><td>2</td><td>750</td><td>2.500</td><td>3.250</td><td>784,53</td><td>2.370,18</td><td>3.154,71</td></tr>
  <tr><td>3</td><td>500</td><td>2.500</td><td>3.000</td><td>547,51</td><td>2.607,20</td><td>3.154,71</td></tr>
  <tr><td>4</td><td>250</td><td>2.500</td><td>2.750</td><td>286,79</td><td>2.867,92</td><td>3.154,71</td></tr>
  <tr><th>Total</th><th>2.500</th><th>10.000</th><th>12.500</th><th>2.618,83</th><th>10.000</th><th>12.618,84</th></tr></table></div>
  <ul><li>Na 1ª parcela, os juros são iguais nos dois sistemas (10% de 10.000): o saldo inicial é o mesmo.</li>
  <li>SAM do mês 1: (3.500 + 3.154,71) ÷ 2 = <b>3.327,36</b>.</li>
  <li><b>Sistema americano</b>: paga só os juros a cada período e o principal inteiro no fim.</li>
  <li>Saldo devedor no Price depois de k parcelas = PMT × a<sub>n−k,i</sub> (o valor presente das parcelas que faltam).</li></ul>`,
      links: [['Videoaulas: SAC, Price e SAM', YT('sistema de amortização SAC Price SAM concurso')]] }, [
      { q: 'Um empréstimo de R$ 60.000,00 será pago pelo Sistema de Amortização Constante (SAC) em 10 prestações mensais, com juros de 2% ao mês sobre o saldo devedor. O valor da 3ª prestação é', o: ['R$ 6.000,00.', 'R$ 6.840,00.', 'R$ 6.960,00.', 'R$ 7.080,00.', 'R$ 7.200,00.'], a: 2, e: 'Amortização = 60.000 ÷ 10 = 6.000. Antes da 3ª prestação, já foram amortizados 2 × 6.000: saldo = 48.000. Juros = 2% de 48.000 = 960. Prestação = 6.000 + 960 = 6.960.' },
      { q: 'Uma loja vende um produto em 2 parcelas mensais iguais de R$ 1.210,00, a primeira um mês após a compra. Com juros compostos de 10% ao mês, o valor à vista equivalente é', o: ['R$ 2.000,00.', 'R$ 2.100,00.', 'R$ 2.178,00.', 'R$ 2.200,00.', 'R$ 2.420,00.'], a: 1, e: 'Leve cada parcela para a data zero: 1.210 ÷ 1,1 = 1.100 e 1.210 ÷ 1,21 = 1.000. Total: R$ 2.100,00.' },
      { q: 'Sobre os sistemas de amortização, assinale a afirmativa correta.', o: ['No SAC, as prestações são constantes e as amortizações, crescentes.', 'No sistema Price, as amortizações são constantes e os juros, crescentes.', 'No SAM, a prestação de cada período é a média aritmética das prestações calculadas pelo SAC e pelo Price.', 'Para o mesmo empréstimo, prazo e taxa, o total de juros pagos no SAC é maior que no Price.', 'Em qualquer sistema, os juros de um período incidem sobre o valor original do empréstimo.'], a: 2, e: 'No SAM, prestação = (SAC + Price) ÷ 2. No SAC a amortização é constante e a prestação cai; no Price a prestação é constante e a amortização cresce. O SAC amortiza mais rápido, por isso paga menos juros. Os juros incidem sempre sobre o saldo devedor do início do período.' },
      { q: 'Em um financiamento pelo Sistema de Amortização Misto (SAM), a prestação de determinado mês seria de R$ 1.300,00 pelo SAC e de R$ 1.100,00 pelo Price. A prestação desse mês pelo SAM é de', o: ['R$ 1.100,00.', 'R$ 1.150,00.', 'R$ 1.200,00.', 'R$ 1.250,00.', 'R$ 1.300,00.'], a: 2, e: 'No SAM, a prestação é a média aritmética: (1.300 + 1.100) ÷ 2 = 1.200.' },
      { q: 'Um financiamento de R$ 10.000,00 pelo sistema Price, em 4 prestações mensais, à taxa de 10% ao mês, tem prestação de R$ 3.154,71. Na primeira prestação, a parcela de amortização é de', o: ['R$ 1.000,00.', 'R$ 2.154,71.', 'R$ 2.500,00.', 'R$ 3.154,71.', 'R$ 3.500,00.'], a: 1, e: 'Juros do 1º mês = 10% de 10.000 = 1.000. Amortização = prestação − juros = 3.154,71 − 1.000 = 2.154,71.' },
      { q: 'Uma pessoa compra um bem com entrada e mais 2 parcelas mensais, todas de R$ 1.100,00, à taxa de juros compostos de 10% ao mês. O valor à vista equivalente é de, aproximadamente,', o: ['R$ 2.909,09.', 'R$ 3.000,00.', 'R$ 3.009,09.', 'R$ 3.190,91.', 'R$ 3.300,00.'], a: 2, e: 'Série antecipada (a primeira parcela é a entrada, na data zero): 1.100 + 1.100/1,1 + 1.100/1,21 = 1.100 + 1.000 + 909,09 = R$ 3.009,09. Somar as parcelas sem descontar (R$ 3.300,00) ignora os juros.' }
    ], [
      ['Série postecipada × antecipada', '**Postecipada**: 1ª parcela no fim do 1º período; PV = PMT × aₙ,ᵢ. **Antecipada** (com entrada): PV = PMT × aₙ,ᵢ × (1 + i).'],
      ['SAC × Price', '**SAC**: amortização constante, prestação decrescente, menos juros no total. **Price**: prestação constante, amortização crescente, mais juros no total.'],
      ['SAM: como calcular a prestação', 'Média aritmética das prestações do SAC e do Price no mesmo período.'],
      ['Juros de cada período (qualquer sistema)', 'Taxa × saldo devedor do início do período. Prestação = amortização + juros.']
    ]);

    nova('rlm', { t: '13. Análise de investimentos (VPL, TIR e payback); inflação, taxa real e custo efetivo', html: `
  <h3>Valor Presente Líquido (VPL)</h3>
  <p>VPL = − investimento inicial + soma dos fluxos futuros descontados pela <b>taxa mínima de atratividade (TMA)</b>: VPL = −I<sub>0</sub> + Σ FC<sub>t</sub> ÷ (1 + TMA)<sup>t</sup>.</p>
  <ul><li><b>VPL &gt; 0</b>: o projeto rende mais que a TMA → viável. <b>VPL = 0</b>: rende exatamente a TMA. <b>VPL &lt; 0</b>: inviável.</li>
  <li>Entre projetos mutuamente exclusivos, escolha o de <b>maior VPL</b>.</li>
  <li>Quanto maior a TMA, menor o VPL (os fluxos futuros valem menos hoje).</li>
  <li>Ex.: investe 10.000 e recebe 6.050 em 1 ano e 6.050 em 2 anos, TMA de 10%: 6.050/1,1 + 6.050/1,21 = 5.500 + 5.000 = 10.500 → <b>VPL = 500</b>.</li></ul>
  <h3>Taxa Interna de Retorno (TIR)</h3>
  <ul><li>É a taxa que <b>zera o VPL</b>. <b>TIR &gt; TMA</b> → viável; TIR &lt; TMA → inviável.</li>
  <li>Se os fluxos trocam de sinal mais de uma vez, pode haver <b>mais de uma TIR</b>.</li>
  <li>Quando VPL e TIR apontam projetos diferentes (escalas ou prazos diferentes), prefere-se o <b>VPL</b>.</li>
  <li>Ex.: investe 1.000 e recebe 1.100 em 1 ano → TIR = 10%.</li></ul>
  <h3>Payback</h3>
  <div class="tw"><table><tr><th>Simples</th><th>Descontado</th></tr>
  <tr><td>tempo para recuperar o investimento somando os fluxos <b>sem</b> descontar</td><td>tempo para recuperar o investimento com os fluxos <b>descontados</b> pela TMA</td></tr>
  <tr><td>ignora o valor do dinheiro no tempo</td><td>é sempre <b>maior ou igual</b> ao simples</td></tr></table></div>
  <p>Os dois <b>ignoram os fluxos depois da recuperação</b>: medem liquidez e risco, não rentabilidade.</p>
  <h3>Cenários condicionais</h3>
  <p>Com cenários e probabilidades, calcule o <b>valor esperado</b>: E(VPL) = Σ probabilidade × VPL do cenário. Ex.: 60% de chance de VPL 1.000 e 40% de VPL −500 → E = 600 − 200 = 400.</p>
  <h3>Inflação, poder de compra e taxa real</h3>
  <ul><li><b>Fórmula de Fisher</b>: (1 + taxa aparente) = (1 + taxa real) × (1 + inflação). Ex.: rendeu 12,2% com inflação de 2% → 1,122 ÷ 1,02 = 1,10 → <b>real de 10%</b> (e não 10,2%).</li>
  <li><b>Poder de compra</b>: se os preços sobem 25%, o mesmo dinheiro compra 1 ÷ 1,25 = 0,8 → perda de <b>20%</b> do poder de compra.</li>
  <li><b>Indexação</b> (correção monetária): valor corrigido = valor × índice final ÷ índice inicial.</li>
  <li><b>Custo efetivo</b> de uma operação: considere tudo o que se paga (juros, tarifas, tributos, seguros) sobre o que <b>efetivamente se recebe</b>. Ex.: empréstimo de 1.000 com tarifa de 50 descontada na hora, para pagar 1.100 em 1 mês: custo efetivo = 1.100 ÷ 950 − 1 ≈ <b>15,8%</b> a.m., e não 10%. No crédito ao consumidor, essa taxa é o <b>CET</b> (Custo Efetivo Total).</li></ul>`,
      links: [['Videoaulas: VPL, TIR e payback', YT('VPL TIR payback descontado concurso')]] }, [
      { q: 'Um projeto exige investimento inicial de R$ 10.000,00 e gera entradas de R$ 6.050,00 ao fim do 1º ano e de R$ 6.050,00 ao fim do 2º ano. Com taxa mínima de atratividade de 10% ao ano, o valor presente líquido do projeto é de', o: ['R$ 0,00.', 'R$ 500,00.', 'R$ 1.000,00.', 'R$ 1.050,00.', 'R$ 2.100,00.'], a: 1, e: 'Valor presente das entradas: 6.050/1,1 + 6.050/1,21 = 5.500 + 5.000 = 10.500. VPL = 10.500 − 10.000 = 500.' },
      { q: 'Um investimento de R$ 12.000,00 gera fluxos anuais de R$ 4.000,00, R$ 3.000,00, R$ 5.000,00 e R$ 6.000,00. O payback simples desse investimento é de', o: ['2 anos.', '2,5 anos.', '3 anos.', '3,5 anos.', '4 anos.'], a: 2, e: 'Acumulado: 4.000 (1º ano), 7.000 (2º) e 12.000 (3º). O investimento é recuperado exatamente ao fim do 3º ano.' },
      { q: 'Uma aplicação rendeu 12,2% em um ano em que a inflação foi de 2%. A taxa real de rendimento foi de', o: ['9,8%.', '10%.', '10,2%.', '11%.', '14,4%.'], a: 1, e: 'Fisher: 1,122 = (1 + r) × 1,02 → 1 + r = 1,10 → r = 10%. Subtrair (12,2 − 2 = 10,2%) é o erro que a banca coloca nas alternativas.' },
      { q: 'Sobre os critérios de avaliação de investimentos, assinale a afirmativa correta.', o: ['A TIR é a taxa que torna o VPL igual a zero; o projeto é viável quando a TIR supera a taxa mínima de atratividade.', 'O payback descontado é sempre menor que o payback simples.', 'O VPL aumenta quando a taxa mínima de atratividade aumenta.', 'O payback simples considera todos os fluxos de caixa do projeto, inclusive os posteriores à recuperação do investimento.', 'Projetos com VPL negativo rendem mais que a taxa mínima de atratividade.'], a: 0, e: 'A TIR zera o VPL; TIR > TMA → viável. O payback descontado é maior ou igual ao simples (os fluxos descontados são menores). Taxa maior → VPL menor. O payback ignora os fluxos depois da recuperação. VPL negativo significa rendimento abaixo da TMA.' },
      { q: 'Um empréstimo de R$ 1.000,00 cobra tarifa de R$ 50,00, descontada no ato da liberação, e deve ser quitado com um único pagamento de R$ 1.100,00 após um mês. O custo efetivo mensal da operação é de, aproximadamente,', o: ['5,0%.', '10,0%.', '10,5%.', '15,0%.', '15,8%.'], a: 4, e: 'O tomador recebe efetivamente 950 e paga 1.100: 1.100 ÷ 950 = 1,158 → custo efetivo ≈ 15,8% ao mês.' },
      { q: 'Se os preços em geral subirem 25% e a renda de uma família permanecer a mesma, o poder de compra dessa família', o: ['cairá 20%.', 'cairá 25%.', 'cairá 75%.', 'subirá 20%.', 'permanecerá o mesmo.'], a: 0, e: 'Com a mesma renda, a família compra 1 ÷ 1,25 = 0,80 do que comprava: perda de 20% do poder de compra.' }
    ], [
      ['VPL × TIR', '**VPL**: valor, em dinheiro de hoje, que o projeto agrega acima da TMA (viável se > 0). **TIR**: taxa que zera o VPL (viável se > TMA). Em conflito, prefira o VPL.'],
      ['Payback simples × descontado', '**Simples**: soma os fluxos sem descontar. **Descontado**: fluxos descontados pela TMA — sempre maior ou igual ao simples. Ambos ignoram os fluxos depois da recuperação.'],
      ['Taxa real (Fisher)', '(1 + aparente) = (1 + real) × (1 + inflação). Não basta subtrair.'],
      ['Custo efetivo de um empréstimo', 'Tudo o que se paga (juros, tarifas, tributos) sobre o valor efetivamente recebido. No crédito ao consumidor: CET.']
    ]);

    mais('rlm', 2, [
      { q: 'A negação lógica da sentença "Todos os técnicos chegaram cedo e alguma sala estava aberta" é', o: ['Nenhum técnico chegou cedo e nenhuma sala estava aberta.', 'Algum técnico não chegou cedo ou nenhuma sala estava aberta.', 'Algum técnico não chegou cedo e nenhuma sala estava aberta.', 'Todos os técnicos não chegaram cedo ou alguma sala estava fechada.', 'Nenhum técnico chegou cedo ou alguma sala não estava aberta.'], a: 1, e: 'De Morgan: ~(P e Q) = ~P ou ~Q. A negação de "todos chegaram cedo" é "algum não chegou cedo"; a de "alguma sala estava aberta" é "nenhuma sala estava aberta".' },
      { q: 'Uma sentença logicamente equivalente a "Se o sistema está atualizado, então o acesso é seguro" é', o: ['Se o acesso é seguro, então o sistema está atualizado.', 'Se o sistema não está atualizado, então o acesso não é seguro.', 'Se o acesso não é seguro, então o sistema não está atualizado.', 'O sistema está atualizado e o acesso não é seguro.', 'O sistema não está atualizado e o acesso é seguro.'], a: 2, e: 'A contrapositiva (~Q → ~P) é equivalente ao condicional. Também é equivalente "O sistema não está atualizado ou o acesso é seguro". A recíproca e a inversa não são equivalentes; "P e não Q" é a negação.' }
    ]);
    mais('rlm', 7, [
      { q: 'Uma urna tem 4 bolas azuis e 6 brancas. Retiram-se duas bolas, sucessivamente e sem reposição. A probabilidade de as duas serem azuis é', o: ['2/15', '4/25', '1/5', '3/10', '2/5'], a: 0, e: '4/10 × 3/9 = 12/90 = 2/15. Sem reposição, o total e o número de azuis diminuem na segunda retirada.' },
      { q: 'Uma comissão de 3 servidores será escolhida entre os 7 técnicos de um setor. O número de comissões diferentes que podem ser formadas é', o: ['21', '35', '42', '210', '343'], a: 1, e: 'Comissão: a ordem não importa → combinação C(7,3) = 7 × 6 × 5 ÷ (3 × 2 × 1) = 35. Se os cargos fossem distintos (presidente, relator, membro), seria arranjo: 210.' }
    ]);
    mais('rlm', 8, [
      { q: 'Com palitos de fósforo, formam-se quadrados enfileirados lado a lado, com um lado comum entre quadrados vizinhos: 1 quadrado usa 4 palitos; 2 quadrados, 7; 3 quadrados, 10. Para formar 25 quadrados, o número de palitos necessário é', o: ['73', '75', '76', '79', '100'], a: 2, e: 'Cada novo quadrado acrescenta 3 palitos: P(n) = 3n + 1. Para n = 25: 76.' }
    ]);
    mais('rlm', 11, [
      { q: 'Para o conjunto de dados {2, 3, 3, 5, 7, 10}, a média, a mediana e a moda são, respectivamente,', o: ['4, 5 e 3.', '5, 3 e 3.', '5, 4 e 3.', '5, 4 e 10.', '6, 4 e 3.'], a: 2, e: 'Média = 30 ÷ 6 = 5. Mediana (6 valores) = média dos dois centrais = (3 + 5) ÷ 2 = 4. Moda = 3 (o mais frequente).' }
    ]);
    mais('rlm', 10, [
      { q: 'No regime de juros compostos, a taxa de 21% ao bimestre é equivalente à taxa mensal de', o: ['7%.', '9,5%.', '10%.', '10,5%.', '11%.'], a: 2, e: '(1 + i)² = 1,21 → 1 + i = 1,1 → i = 10% a.m. A taxa proporcional (10,5%) só vale nos juros simples.' }
    ]);

    /* ================= Letramento em Tecnologia ================= */
    pega('inf', 1, 'atre', 'inf', 5, { titulo: 'Banco de dados: conceitos, SGBD, modelagem, chaves, normalização e SQL', troca: [['Exemplo fiscal:', 'Exemplo:'], [' (programa do técnico)', ''], ["uf_dest = 'RS'", "uf_dest = 'DF'"], ['notas para o RS', 'notas para o DF']] });

    nova('inf', { t: '2. SQL na prática, integridade dos dados e bancos NoSQL', html: `
  <h3>As quatro operações básicas (CRUD)</h3>
  <div class="tw"><table><tr><th>Operação</th><th>Comando SQL</th><th>Exemplo</th></tr>
  <tr><td>Inclusão (create)</td><td><b>INSERT</b></td><td>INSERT INTO servidor (matricula, nome) VALUES (101, 'Ana');</td></tr>
  <tr><td>Consulta (read)</td><td><b>SELECT</b></td><td>SELECT nome FROM servidor WHERE lotacao = 'POA' ORDER BY nome;</td></tr>
  <tr><td>Atualização (update)</td><td><b>UPDATE</b></td><td>UPDATE servidor SET lotacao = 'BSB' WHERE matricula = 101;</td></tr>
  <tr><td>Exclusão (delete)</td><td><b>DELETE</b></td><td>DELETE FROM servidor WHERE matricula = 101;</td></tr></table></div>
  <ul><li><b>UPDATE e DELETE sem WHERE</b> atingem <b>todas</b> as linhas da tabela.</li>
  <li>DELETE remove linhas (pode ter WHERE e ser desfeito com ROLLBACK dentro da transação); <b>TRUNCATE</b> esvazia a tabela inteira; <b>DROP</b> apaga a tabela (estrutura e dados).</li>
  <li>Funções de agregação: COUNT, SUM, AVG, MIN, MAX — com GROUP BY para agrupar e HAVING para filtrar os grupos.</li></ul>
  <h3>Integridade e restrições</h3>
  <div class="tw"><table><tr><th>Integridade</th><th>Garante que</th><th>Restrição (constraint)</th></tr>
  <tr><td>de entidade</td><td>cada linha é única e identificável</td><td>PRIMARY KEY (não nula, sem repetição)</td></tr>
  <tr><td>referencial</td><td>a chave estrangeira aponta para uma linha que existe</td><td>FOREIGN KEY ... REFERENCES; ON DELETE RESTRICT / CASCADE / SET NULL</td></tr>
  <tr><td>de domínio</td><td>o valor é do tipo e da faixa permitidos</td><td>tipo de dado, NOT NULL, CHECK, DEFAULT, UNIQUE</td></tr></table></div>
  <ul><li><b>Redundância</b> (o mesmo dado guardado em vários lugares) gera <b>anomalias</b>: de inclusão (não consigo cadastrar um setor sem servidor), de atualização (mudo o endereço do setor em uma linha e não nas outras) e de exclusão (apagar o último servidor apaga o setor). A <b>normalização</b> (1FN, 2FN, 3FN — Tópico 1) existe para eliminar essas anomalias e a redundância desnecessária.</li>
  <li>Em sistemas de análise (data warehouse), às vezes se <b>desnormaliza</b> de propósito, para consultar mais rápido.</li></ul>
  <h3>Relacional × NoSQL</h3>
  <div class="tw"><table><tr><th></th><th>Relacional (SQL)</th><th>Não relacional (NoSQL)</th></tr>
  <tr><td>Estrutura</td><td>tabelas com esquema fixo, definido antes</td><td>esquema flexível (documentos, pares chave-valor, colunas, grafos)</td></tr>
  <tr><td>Consulta</td><td>SQL padronizada, JOINs</td><td>APIs e linguagens próprias de cada produto</td></tr>
  <tr><td>Escala</td><td>em geral vertical (servidor mais potente)</td><td>em geral <b>horizontal</b> (mais servidores, dados distribuídos)</td></tr>
  <tr><td>Transações</td><td><b>ACID</b> (atomicidade, consistência, isolamento, durabilidade)</td><td>muitos seguem o modelo <b>BASE</b> (disponível, estado flexível, <b>consistência eventual</b>)</td></tr>
  <tr><td>Bom para</td><td>dados estruturados e transações (contas, folha, contratos)</td><td>grandes volumes, dados semiestruturados, alta disponibilidade (logs, sessões, catálogos, redes de relacionamento)</td></tr></table></div>
  <div class="tw"><table><tr><th>Tipo de NoSQL</th><th>Como guarda</th><th>Exemplos</th></tr>
  <tr><td>Documento</td><td>documentos JSON/BSON com campos variáveis</td><td>MongoDB, CouchDB</td></tr>
  <tr><td>Chave-valor</td><td>pares chave → valor, acesso muito rápido</td><td>Redis, DynamoDB</td></tr>
  <tr><td>Colunar (família de colunas)</td><td>dados agrupados por colunas</td><td>Cassandra, HBase</td></tr>
  <tr><td>Grafo</td><td>nós e arestas (relacionamentos)</td><td>Neo4j</td></tr></table></div>
  <p><b>Teorema CAP</b>: um sistema distribuído não garante ao mesmo tempo consistência, disponibilidade e tolerância a partições; diante de uma falha de rede, escolhe entre consistência e disponibilidade.</p>`,
      links: [['Videoaulas: SQL básico e NoSQL', YT('SQL básico concurso SELECT INSERT UPDATE DELETE NoSQL')]] }, [
      { q: 'Um técnico executou, em um banco de dados relacional, o comando <b>UPDATE servidor SET lotacao = \'BSB\';</b>, sem cláusula WHERE. Como resultado,', o: ['nenhuma linha é alterada, pois o comando exige WHERE.', 'apenas a primeira linha da tabela é alterada.', 'a lotação de todas as linhas da tabela passa a ser BSB.', 'a coluna lotacao é excluída da tabela.', 'é criada uma nova linha com lotação BSB.'], a: 2, e: 'Sem WHERE, o UPDATE atinge todas as linhas. O mesmo vale para o DELETE: apaga todas as linhas.' },
      { q: 'Relacione cada comando SQL à operação correspondente.<br>1. INSERT &nbsp; 2. SELECT &nbsp; 3. UPDATE &nbsp; 4. DELETE<br>( ) consulta de registros<br>( ) exclusão de registros<br>( ) inclusão de registros<br>( ) alteração de registros<br>Assinale a opção que indica a relação correta, na ordem apresentada.', o: ['2, 4, 1, 3', '1, 4, 2, 3', '2, 3, 1, 4', '3, 4, 1, 2', '2, 1, 4, 3'], a: 0, e: 'SELECT consulta (2), DELETE exclui (4), INSERT inclui (1) e UPDATE altera (3).' },
      { q: 'Em um banco de dados, a tabela CONTRATO tem a coluna id_fornecedor, que referencia a chave primária da tabela FORNECEDOR. A regra que impede o cadastro de um contrato com um id_fornecedor inexistente é a integridade', o: ['de domínio.', 'de entidade.', 'referencial.', 'semântica.', 'transacional.'], a: 2, e: 'A integridade referencial garante que toda chave estrangeira aponte para uma linha existente na tabela referenciada. A de entidade trata da chave primária; a de domínio, dos valores permitidos para cada coluna.' },
      { q: 'Sobre bancos de dados não relacionais (NoSQL), assinale a afirmativa correta.', o: ['Exigem esquema rígido, definido antes da inclusão de qualquer dado.', 'Não podem ser distribuídos entre vários servidores.', 'Incluem modelos como documento, chave-valor, colunar e grafo, e muitos priorizam escalabilidade horizontal e consistência eventual.', 'Usam obrigatoriamente a linguagem SQL padrão e JOINs.', 'São adequados apenas para dados estruturados em tabelas.'], a: 2, e: 'NoSQL tem esquema flexível, escala horizontalmente e muitos produtos adotam o modelo BASE (consistência eventual). Os quatro tipos clássicos são documento, chave-valor, colunar e grafo.' },
      { q: 'Uma tabela guarda, em cada linha de servidor, o nome e o endereço do setor em que ele trabalha. Ao mudar o endereço de um setor, a equipe corrigiu só algumas linhas, e o banco passou a ter endereços diferentes para o mesmo setor. Esse problema é uma anomalia de', o: ['inclusão, resolvida com índices.', 'atualização, causada pela redundância e evitada com a normalização.', 'exclusão, causada pela falta de backup.', 'concorrência, resolvida com criptografia.', 'domínio, evitada com o comando TRUNCATE.'], a: 1, e: 'O dado do setor está repetido em várias linhas (redundância). A normalização separa SETOR em tabela própria, e o endereço passa a ser gravado uma única vez.' },
      { q: 'Um banco de dados que representa pessoas, contas e transações como nós ligados por arestas, para encontrar rapidamente cadeias de transferências entre contas, é do tipo', o: ['chave-valor.', 'documento.', 'colunar.', 'grafo.', 'relacional hierárquico.'], a: 3, e: 'Bancos de grafos (como o Neo4j) guardam nós e relacionamentos e são próprios para percorrer redes — por exemplo, na análise de fraudes e de lavagem de dinheiro.' }
    ], [
      ['DELETE × TRUNCATE × DROP', '**DELETE**: remove linhas (aceita WHERE). **TRUNCATE**: esvazia a tabela. **DROP**: apaga a tabela (estrutura e dados).'],
      ['Integridade de entidade × referencial × de domínio', '**Entidade**: chave primária única e não nula. **Referencial**: chave estrangeira aponta para linha existente. **Domínio**: valores do tipo e da faixa permitidos.'],
      ['ACID × BASE', '**ACID** (relacionais): atomicidade, consistência, isolamento, durabilidade. **BASE** (muitos NoSQL): basicamente disponível, estado flexível, consistência eventual.'],
      ['Tipos de NoSQL', 'Documento (MongoDB), chave-valor (Redis), colunar (Cassandra), grafo (Neo4j).']
    ]);

    pega('inf', 3, 'atre', 'inf', 2, { titulo: 'Segurança da informação: princípios, autenticação, controle de acesso, ameaças e proteção', html: `
  <h3>Autenticação, autorização e controle de acesso</h3>
  <ul><li><b>Identificação</b> (quem diz ser: login) → <b>autenticação</b> (prova que é: senha, token, biometria) → <b>autorização</b> (o que pode fazer) → <b>auditoria/registro</b> (o que fez: logs).</li>
  <li><b>Autenticação multifator (MFA)</b>: combina fatores de categorias <b>diferentes</b> — algo que você <b>sabe</b> (senha, PIN), algo que você <b>tem</b> (celular, token, cartão) e algo que você <b>é</b> (digital, face, íris). Senha + PIN não é multifator: são do mesmo tipo.</li>
  <li><b>Biometria</b>: cômoda e difícil de compartilhar, mas não pode ser "trocada" se vazar; pode falhar por falsa aceitação ou falsa rejeição.</li>
  <li>Modelos de controle de acesso: <b>discricionário</b> (o dono do recurso decide), <b>obrigatório</b> (por níveis de classificação, como sigiloso e reservado) e <b>baseado em papéis — RBAC</b> (as permissões vão para o perfil "técnico de contratos", e as pessoas recebem o perfil).</li>
  <li><b>Princípio do menor privilégio</b>: cada usuário só tem os acessos necessários à sua função. <b>Gerenciamento de privilégios</b>: contas administrativas separadas e monitoradas, revisão periódica dos acessos e remoção imediata quando o servidor muda de setor ou sai.</li>
  <li><b>Segregação de funções</b>: quem cadastra o pagamento não é quem o aprova.</li></ul>
  <h3>Engenharia social e golpes</h3>
  <ul><li>Explora a confiança e a pressa, não falhas técnicas: <b>phishing</b> (e-mail), <b>smishing</b> (SMS), <b>vishing</b> (ligação), <b>pretexting</b> (história inventada: "sou do suporte e preciso da sua senha"), <b>baiting</b> (pen drive "perdido") e <b>tailgating</b> (entrar atrás de alguém pela porta controlada).</li>
  <li>Golpes de pagamento: falso funcionário do banco, link falso de boleto ou Pix, perfil falso pedindo dinheiro, "mão fantasma" (acesso remoto ao celular).</li></ul>
  <h3>Proteção do armazenamento, do compartilhamento e da transmissão</h3>
  <ul><li><b>Em repouso</b>: criptografia de disco e de banco, controle de acesso, backup. <b>Em trânsito</b>: HTTPS/TLS, VPN, e-mail criptografado. <b>No compartilhamento</b>: links restritos a pessoas nomeadas, prazo de expiração, nada de dados sigilosos em aplicativos pessoais.</li>
  <li><b>Atualizações (patches)</b> corrigem vulnerabilidades conhecidas: adiar a atualização deixa a porta aberta.</li>
  <li>Antivírus, firewall e backup são camadas complementares (<b>defesa em profundidade</b>): nenhuma substitui as outras.</li></ul>` });
    pega('inf', 3, 'irga', 'inf', 5, { so: 1 });
    mais('inf', 3, [
      { q: 'Para acessar o sistema de pagamentos, um servidor digita sua senha e, em seguida, um código gerado por aplicativo no seu celular. Esse procedimento é exemplo de', o: ['autenticação multifator, por combinar algo que o usuário sabe com algo que ele possui.', 'autorização baseada em papéis.', 'autenticação de fator único, pois os dois elementos são códigos.', 'criptografia assimétrica.', 'auditoria de acessos.'], a: 0, e: 'Senha = algo que se sabe; código do aplicativo no celular = algo que se tem. Fatores de categorias diferentes caracterizam a autenticação multifator.' },
      { q: 'A diretriz segundo a qual cada usuário deve receber apenas os acessos estritamente necessários ao desempenho de suas atribuições é o princípio do(a)', o: ['não repúdio.', 'menor privilégio.', 'disponibilidade.', 'irretratabilidade.', 'redundância.'], a: 1, e: 'Menor privilégio (least privilege): limita o dano de erros, de contas invadidas e de abusos. Combina com a revisão periódica dos acessos e com a segregação de funções.' },
      { q: 'Uma pessoa liga para um técnico dizendo ser do suporte de TI e, alegando uma atualização urgente, pede a senha dele. Essa técnica é', o: ['ransomware.', 'negação de serviço (DoS).', 'engenharia social.', 'força bruta.', 'SQL injection.'], a: 2, e: 'Engenharia social explora a confiança e a pressa da vítima (aqui, por telefone: vishing, com um pretexto). Nenhuma equipe de suporte legítima pede a senha do usuário.' },
      { q: 'Avalie se as afirmativas sobre proteção da informação são verdadeiras (V) ou falsas (F).<br>( ) O HTTPS protege os dados em trânsito entre o navegador e o servidor.<br>( ) Um firewall bem configurado dispensa o uso de antivírus.<br>( ) Atualizar o sistema operacional corrige vulnerabilidades já conhecidas.<br>Assinale a opção que indica a sequência correta.', o: ['V, V, V', 'V, F, V', 'F, F, V', 'V, F, F', 'F, V, F'], a: 1, e: 'HTTPS (TLS) cifra a comunicação; firewall e antivírus são camadas complementares (o firewall filtra tráfego, o antivírus detecta códigos maliciosos); atualizações corrigem falhas conhecidas.' }
    ], [
      ['Autenticação × autorização', '**Autenticação**: provar quem é (senha, token, biometria). **Autorização**: o que pode fazer depois de autenticado.'],
      ['Fatores de autenticação', 'Algo que você **sabe** (senha), **tem** (celular, token) e **é** (biometria). Multifator = categorias diferentes.'],
      ['Menor privilégio × segregação de funções', '**Menor privilégio**: só o acesso necessário. **Segregação**: tarefas críticas divididas entre pessoas (quem cadastra não aprova).']
    ]);

    pega('inf', 4, 'ima', 'adm', 10, { titulo: 'Proteção de dados pessoais (LGPD) e gestão de incidentes de segurança', html: `
  <h3>Segurança e incidentes na LGPD</h3>
  <ul><li><b>Art. 46</b>: os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas, para proteger os dados de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão.</li>
  <li><b>Art. 48</b>: o <b>controlador</b> deve comunicar à <b>ANPD</b> e ao <b>titular</b> o incidente de segurança que possa acarretar <b>risco ou dano relevante</b> aos titulares. A comunicação descreve os dados afetados, os titulares envolvidos, as medidas de segurança, os riscos e as medidas para reverter ou reduzir os prejuízos. O regulamento da ANPD (Resolução CD/ANPD nº 15/2024) fixou o prazo de <b>3 dias úteis</b> a partir do conhecimento do incidente.</li>
  <li>O <b>encarregado</b> (DPO) é o canal entre o controlador, os titulares e a ANPD.</li></ul>
  <h3>Gestão de incidentes de segurança da informação</h3>
  <div class="tw"><table><tr><th>Fase</th><th>O que se faz</th></tr>
  <tr><td>1. Preparação</td><td>política, equipe de resposta (ETIR/CSIRT), contatos, ferramentas, treinamento e exercícios</td></tr>
  <tr><td>2. Detecção e análise</td><td>identificar o evento, confirmar se é incidente, classificar a gravidade, registrar</td></tr>
  <tr><td>3. Contenção, erradicação e recuperação</td><td>isolar a máquina ou a conta, remover a causa (malware, acesso indevido), restaurar a partir de backup confiável</td></tr>
  <tr><td>4. Pós-incidente</td><td>lições aprendidas, ajuste de controles, relatório e comunicação às autoridades quando exigida</td></tr></table></div>
  <ul><li><b>Evento</b> × <b>incidente</b>: evento é qualquer ocorrência observável; incidente é o evento adverso, confirmado ou suspeito, que compromete a confidencialidade, a integridade ou a disponibilidade.</li>
  <li><b>Medidas preventivas</b> (evitam: atualização, MFA, treinamento, controle de acesso), <b>detectivas</b> (descobrem: logs, alertas, auditoria) e <b>corretivas</b> (reparam: restauração de backup, troca de senhas, correção da falha).</li>
  <li>Diante de um incidente, o usuário deve <b>comunicar imediatamente</b> à equipe responsável e <b>não apagar evidências</b> (não formatar a máquina por conta própria).</li></ul>` });
    mais('inf', 4, [
      { q: 'Segundo a LGPD, o incidente de segurança que possa acarretar risco ou dano relevante aos titulares deve ser comunicado', o: ['pelo operador, apenas ao titular dos dados.', 'pelo controlador, à Autoridade Nacional de Proteção de Dados e ao titular.', 'pelo encarregado, ao Ministério Público, que decide se avisa o titular.', 'pelo controlador, somente à polícia.', 'por qualquer agente, apenas se o incidente for de grande repercussão na imprensa.'], a: 1, e: 'Art. 48 da LGPD: o controlador comunica à ANPD e ao titular. O regulamento da ANPD fixou o prazo de 3 dias úteis.' },
      { q: 'Um servidor percebe que os arquivos de sua pasta de rede foram cifrados e que aparece uma mensagem pedindo resgate. A conduta mais adequada é', o: ['pagar o resgate para recuperar os arquivos o quanto antes.', 'formatar o computador imediatamente, sem avisar ninguém.', 'desconectar a máquina da rede e comunicar de imediato a equipe de tratamento de incidentes.', 'copiar os arquivos cifrados para um pen drive pessoal.', 'continuar trabalhando e aguardar a próxima atualização do antivírus.'], a: 2, e: 'Contenção (isolar a máquina) e comunicação imediata à equipe de resposta. Pagar não garante a devolução; formatar por conta própria apaga evidências; copiar para mídia pessoal pode espalhar o malware.' },
      { q: 'Na gestão de incidentes de segurança da informação, a atividade de registrar as lições aprendidas e ajustar os controles para evitar a repetição do problema pertence à fase de', o: ['preparação.', 'detecção.', 'contenção.', 'erradicação.', 'pós-incidente.'], a: 4, e: 'Depois de conter, erradicar e recuperar, a fase pós-incidente analisa as causas, documenta as lições e melhora os controles.' },
      { q: 'São exemplos de medidas detectivas de segurança da informação:', o: ['restauração de backup e troca de senhas.', 'registro e análise de logs e alertas de acesso fora do padrão.', 'treinamento de usuários e uso de autenticação multifator.', 'contratação de seguro contra ataques cibernéticos.', 'eliminação dos dados pessoais desnecessários.'], a: 1, e: 'Medidas detectivas descobrem o problema (logs, alertas, auditorias). Restauração e troca de senhas são corretivas; treinamento e MFA, preventivas; seguro é transferência do risco.' }
    ], [
      ['LGPD: incidente de segurança (art. 48)', 'O **controlador** comunica à **ANPD** e ao **titular** o incidente que possa gerar risco ou dano relevante; prazo do regulamento da ANPD: **3 dias úteis**.'],
      ['Fases da resposta a incidentes', 'Preparação → detecção e análise → contenção, erradicação e recuperação → pós-incidente (lições aprendidas).'],
      ['Medidas preventivas × detectivas × corretivas', '**Preventivas** evitam (MFA, atualização, treinamento). **Detectivas** descobrem (logs, alertas). **Corretivas** reparam (backup, troca de senhas).']
    ]);

    nova('inf', { t: '5. Inteligência artificial: conceitos, aprendizado de máquina e dados de treinamento', html: `
  <h3>IA, aprendizado de máquina e aprendizado profundo</h3>
  <ul><li><b>Inteligência artificial (IA)</b>: sistemas que executam tarefas que associamos à inteligência humana — reconhecer padrões, entender linguagem, prever, recomendar, decidir.</li>
  <li><b>Aprendizado de máquina (machine learning)</b>: subárea da IA em que o sistema <b>aprende padrões a partir de dados</b>, em vez de seguir regras escritas uma a uma pelo programador.</li>
  <li><b>Aprendizado profundo (deep learning)</b>: subárea do aprendizado de máquina que usa <b>redes neurais com muitas camadas</b>; é o que funciona melhor com dados não estruturados (imagens, voz, texto). Exige muitos dados e muito processamento.</li>
  <li>Relação: <b>IA ⊃ aprendizado de máquina ⊃ aprendizado profundo</b>. Um sistema de regras ("se o valor &gt; X, alerte") é IA simbólica, mas não aprendizado de máquina.</li>
  <li><b>IA estreita</b> (ou fraca): faz uma tarefa específica — é toda a IA que existe hoje. <b>IA geral</b>: hipotética, com capacidade humana em qualquer tarefa.</li></ul>
  <h3>Tipos de aprendizado</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Dados</th><th>Tarefas típicas</th><th>Exemplo</th></tr>
  <tr><td><b>Supervisionado</b></td><td><b>rotulados</b> (cada exemplo tem a resposta certa)</td><td><b>classificação</b> (categoria) e <b>regressão</b> (valor numérico)</td><td>separar e-mails em spam ou não; prever o valor de um contrato</td></tr>
  <tr><td><b>Não supervisionado</b></td><td><b>sem rótulo</b></td><td><b>agrupamento</b> (clusters), detecção de anomalias, associação</td><td>agrupar transações parecidas; achar operações fora do padrão</td></tr>
  <tr><td><b>Por reforço</b></td><td>interação com um ambiente</td><td>um agente aprende por <b>recompensas e penalidades</b></td><td>jogos, robôs, otimização de rotas</td></tr></table></div>
  <h3>Dados de treinamento, validação e teste</h3>
  <ul><li><b>Treinamento</b>: dados usados para ajustar o modelo. <b>Validação</b>: para comparar versões e ajustar configurações (hiperparâmetros). <b>Teste</b>: dados <b>nunca vistos</b>, usados só no fim para medir o desempenho real.</li>
  <li><b>Sobreajuste (overfitting)</b>: o modelo "decora" o treino e vai mal em dados novos. <b>Subajuste (underfitting)</b>: modelo simples demais, vai mal até no treino.</li>
  <li><b>Qualidade dos dados</b>: dados incompletos, desatualizados ou enviesados produzem modelos ruins ("lixo entra, lixo sai"). Dados históricos com discriminação reproduzem a discriminação.</li>
  <li><b>Erros de classificação</b>: <b>falso positivo</b> (aponta fraude onde não há) e <b>falso negativo</b> (deixa passar a fraude). Reduzir um costuma aumentar o outro: a escolha depende do custo de cada erro.</li></ul>
  <h3>Aplicações em organizações</h3>
  <ul><li><b>Automação</b> de tarefas repetitivas (triagem de documentos, extração de dados de notas fiscais por OCR). A automação por robôs de software (RPA) segue regras fixas; com IA, ela passa a lidar com variações.</li>
  <li><b>Classificação</b> (assunto de um requerimento), <b>reconhecimento de padrões</b> (imagens, voz, texto), <b>previsão</b> (demanda, inadimplência) e <b>apoio à decisão</b> (priorizar casos para análise humana).</li>
  <li>No setor público, a IA apoia, mas a decisão que afeta direitos continua exigindo <b>motivação</b> e responsabilidade do agente público.</li></ul>`,
      links: [['Videoaulas: inteligência artificial para concursos', YT('inteligência artificial machine learning deep learning concurso')]] }, [
      { q: 'Sobre inteligência artificial (IA), aprendizado de máquina (AM) e aprendizado profundo (AP), assinale a afirmativa correta.', o: ['IA, AM e AP são sinônimos.', 'O AP é uma subárea do AM, que por sua vez é uma subárea da IA.', 'O AM é uma subárea do AP, que não pertence à IA.', 'Todo sistema baseado em regras escritas pelo programador é aprendizado profundo.', 'O AP dispensa dados para ser treinado.'], a: 1, e: 'IA ⊃ aprendizado de máquina ⊃ aprendizado profundo. O AP usa redes neurais com muitas camadas e exige grandes volumes de dados.' },
      { q: 'Um modelo é treinado com milhares de transações já marcadas como "fraude" ou "legítima" para classificar transações novas. Trata-se de aprendizado', o: ['não supervisionado, do tipo agrupamento.', 'supervisionado, do tipo classificação.', 'por reforço.', 'supervisionado, do tipo regressão.', 'simbólico, sem uso de dados.'], a: 1, e: 'Dados rotulados (com a resposta) caracterizam o aprendizado supervisionado; prever uma categoria (fraude ou não) é classificação. Regressão preveria um número.' },
      { q: 'Uma equipe quer separar, sem nenhuma classificação prévia, os atendimentos ao público em grupos de demandas parecidas. A técnica adequada é', o: ['regressão linear.', 'agrupamento (clusterização), de aprendizado não supervisionado.', 'aprendizado por reforço.', 'classificação supervisionada.', 'normalização de banco de dados.'], a: 1, e: 'Sem rótulos e com o objetivo de formar grupos semelhantes: agrupamento (clustering), aprendizado não supervisionado.' },
      { q: 'Um modelo de IA acertou 99% dos casos nos dados usados para treiná-lo, mas apenas 60% nos dados novos de teste. O problema mais provável é', o: ['subajuste (underfitting).', 'sobreajuste (overfitting).', 'falta de criptografia.', 'excesso de dados de teste.', 'uso de aprendizado por reforço.'], a: 1, e: 'Desempenho ótimo no treino e ruim em dados nunca vistos: o modelo "decorou" o treino (sobreajuste). Por isso o teste precisa usar dados separados.' },
      { q: 'Na construção de um modelo de aprendizado de máquina, o conjunto de dados de teste deve', o: ['ser o mesmo usado no treinamento, para garantir coerência.', 'conter apenas exemplos que o modelo já acertou.', 'ser formado por dados não usados no treinamento, para medir o desempenho em situações novas.', 'ser descartado quando o modelo for implantado.', 'substituir o conjunto de treinamento a cada nova consulta.'], a: 2, e: 'O teste mede a capacidade de generalizar: só funciona com dados que o modelo não viu no treinamento nem na validação.' },
      { q: 'Em um sistema de IA que aponta transações suspeitas, um falso negativo ocorre quando o sistema', o: ['marca como suspeita uma transação legítima.', 'deixa de apontar uma transação que era de fato fraudulenta.', 'acerta a classificação de uma fraude.', 'acerta a classificação de uma transação legítima.', 'interrompe o processamento por falta de dados.'], a: 1, e: 'Falso negativo: o sistema diz "não é fraude" e era. Falso positivo: diz "é fraude" e não era. Em prevenção de fraudes, o falso negativo costuma custar mais caro.' }
    ], [
      ['IA × aprendizado de máquina × aprendizado profundo', 'IA ⊃ aprendizado de máquina (aprende com dados) ⊃ aprendizado profundo (redes neurais com muitas camadas).'],
      ['Supervisionado × não supervisionado × por reforço', '**Supervisionado**: dados rotulados (classificação, regressão). **Não supervisionado**: sem rótulo (agrupamento, anomalias). **Reforço**: recompensas e penalidades.'],
      ['Treinamento × validação × teste', '**Treino** ajusta o modelo; **validação** compara versões e ajusta hiperparâmetros; **teste** mede o desempenho final com dados nunca vistos.'],
      ['Sobreajuste × subajuste', '**Overfitting**: decora o treino, falha nos dados novos. **Underfitting**: simples demais, falha até no treino.'],
      ['Falso positivo × falso negativo', '**Falso positivo**: alarme sem fraude. **Falso negativo**: fraude não detectada.']
    ]);

    nova('inf', { t: '6. IA generativa, modelos de linguagem (LLMs) e prompts; limitações, ética e supervisão humana', html: `
  <h3>IA generativa e LLMs</h3>
  <ul><li><b>IA generativa</b>: produz conteúdo novo — texto, imagem, áudio, código — a partir dos padrões aprendidos em grandes volumes de dados.</li>
  <li><b>Modelo de linguagem de grande escala (LLM)</b>: rede neural treinada em enormes quantidades de texto para <b>prever a próxima palavra (token)</b>. Gera respostas fluentes porque aprendeu padrões da língua — <b>não</b> porque consulta uma base de fatos verificados.</li>
  <li>Etapas: <b>pré-treinamento</b> (textos em massa) → <b>ajuste fino</b> (exemplos de tarefas) → <b>alinhamento</b> com avaliação humana. Conceitos úteis: <b>token</b> (pedaço de palavra), <b>janela de contexto</b> (quanto texto o modelo considera de uma vez), <b>data de corte</b> do treinamento (o modelo não sabe o que aconteceu depois, salvo se puder consultar fontes).</li>
  <li><b>Geração aumentada por recuperação (RAG)</b>: o sistema busca documentos (normas internas, manuais) e os entrega ao modelo junto com a pergunta, para fundamentar a resposta.</li></ul>
  <h3>Prompts</h3>
  <ul><li><b>Prompt</b> é a instrução dada ao modelo. Um bom prompt traz <b>contexto</b>, <b>tarefa clara</b>, <b>formato da resposta</b>, <b>público</b> e <b>restrições</b> ("responda em até 5 itens, com base apenas no texto abaixo").</li>
  <li><b>Zero-shot</b>: só a instrução. <b>Few-shot</b>: a instrução com alguns exemplos do resultado esperado. Dividir uma tarefa grande em etapas e pedir que o modelo indique as fontes ajudam a conferir.</li></ul>
  <h3>Limitações</h3>
  <div class="tw"><table><tr><th>Limitação</th><th>O que é</th></tr>
  <tr><td><b>Alucinação</b></td><td>resposta plausível e bem escrita, mas falsa — inclusive leis, números e referências inventados</td></tr>
  <tr><td><b>Viés algorítmico</b></td><td>o modelo reproduz preconceitos e distorções presentes nos dados de treinamento</td></tr>
  <tr><td><b>Erros de classificação</b></td><td>falsos positivos e falsos negativos</td></tr>
  <tr><td><b>Dependência dos dados</b></td><td>dados ruins, incompletos ou desatualizados geram resultados ruins</td></tr>
  <tr><td><b>Opacidade</b></td><td>dificuldade de explicar como o modelo chegou ao resultado ("caixa-preta")</td></tr>
  <tr><td><b>Riscos de segurança e privacidade</b></td><td>vazamento de dados digitados em ferramentas externas; instruções maliciosas escondidas em textos (prompt injection)</td></tr></table></div>
  <h3>Ética, transparência e supervisão humana</h3>
  <ul><li>Princípios de uso responsável: <b>transparência</b> (informar quando há IA), <b>explicabilidade</b>, <b>privacidade</b> e proteção de dados (LGPD), <b>não discriminação</b>, <b>segurança</b> e <b>responsabilização</b> — quem responde pelo resultado é a pessoa ou a instituição que usou a ferramenta, não a máquina.</li>
  <li><b>Supervisão humana</b>: decisões que afetam direitos devem ter revisão humana (human in the loop). A LGPD (art. 20) garante ao titular pedir revisão de decisões tomadas unicamente por tratamento automatizado.</li>
  <li><b>Avaliação crítica</b>: confira fatos, números, leis e fontes antes de usar o resultado; não insira dados pessoais ou sigilosos em ferramentas não autorizadas pela instituição.</li></ul>`,
      links: [['Videoaulas: IA generativa e prompts', YT('IA generativa LLM prompt alucinação concurso')]] }, [
      { q: 'Um servidor pediu a uma ferramenta de IA generativa um resumo da legislação sobre contratos, e a resposta citou com segurança um artigo de lei que não existe. Esse fenômeno é chamado de', o: ['sobreajuste.', 'alucinação.', 'criptografia.', 'viés de confirmação do usuário.', 'aprendizado por reforço.'], a: 1, e: 'Alucinação: o modelo gera conteúdo plausível, mas falso. Por isso o resultado precisa ser conferido nas fontes oficiais.' },
      { q: 'Os modelos de linguagem de grande escala (LLMs) geram texto essencialmente', o: ['consultando, a cada pergunta, uma base de dados de fatos verificados.', 'prevendo a sequência mais provável de palavras (tokens) com base nos padrões aprendidos no treinamento.', 'copiando trechos inteiros de um único documento de referência.', 'executando regras gramaticais escritas manualmente pelo programador.', 'traduzindo a pergunta para SQL e consultando um banco relacional.'], a: 1, e: 'O LLM prevê o próximo token a partir de padrões estatísticos da língua; por isso pode errar com fluência. Técnicas como RAG acrescentam documentos para fundamentar a resposta.' },
      { q: 'Assinale a opção que apresenta o prompt mais adequado para obter de uma ferramenta de IA um resumo útil de um relatório interno não sigiloso.', o: ['"Resuma."', '"Faça algo com este texto."', '"Você é um assistente da área de logística. Resuma o relatório abaixo em até 5 itens, para a chefia, destacando prazos e valores, usando apenas as informações do texto."', '"Escreva o que quiser sobre logística."', '"Resuma o relatório e invente os dados que faltarem."'], a: 2, e: 'Um bom prompt dá contexto (papel), tarefa, público, formato (5 itens), foco (prazos e valores) e restrição (apenas o texto). Pedir que invente dados aumenta o risco de erro.' },
      { q: 'Um sistema de IA treinado com decisões antigas de concessão de crédito passou a recusar com mais frequência pedidos de moradores de certos bairros, repetindo padrões discriminatórios do passado. Esse problema é um exemplo de', o: ['alucinação.', 'viés algorítmico.', 'falso negativo.', 'aprendizado por reforço.', 'consistência eventual.'], a: 1, e: 'Viés algorítmico: o modelo reproduz distorções presentes nos dados de treinamento. Exige avaliação dos dados, testes de equidade e supervisão humana.' },
      { q: 'Sobre o uso ético de inteligência artificial no setor público, assinale a afirmativa correta.', o: ['A responsabilidade por uma decisão tomada com apoio de IA é transferida ao fornecedor da ferramenta.', 'Decisões que afetam direitos devem permitir revisão humana, e o resultado da ferramenta deve ser avaliado criticamente antes do uso.', 'Dados pessoais podem ser inseridos em qualquer ferramenta pública de IA, desde que para fins de trabalho.', 'A explicabilidade é dispensável quando o sistema tem alta taxa de acerto.', 'O uso de IA dispensa a motivação dos atos administrativos.'], a: 1, e: 'A supervisão humana e a avaliação crítica são exigências do uso responsável; a responsabilidade continua com o agente e a instituição; dados pessoais seguem a LGPD; atos administrativos continuam exigindo motivação.' },
      { q: 'A técnica em que o sistema busca trechos de documentos da própria instituição e os fornece ao modelo de linguagem, junto com a pergunta, para fundamentar a resposta, é conhecida como', o: ['few-shot.', 'geração aumentada por recuperação (RAG).', 'normalização.', 'aprendizado não supervisionado.', 'tokenização.'], a: 1, e: 'RAG (retrieval-augmented generation): recupera documentos relevantes e os inclui no contexto, o que reduz (mas não elimina) as alucinações.' }
    ], [
      ['Alucinação × viés algorítmico', '**Alucinação**: resposta plausível e falsa (lei ou fonte inventada). **Viés**: reprodução de distorções dos dados de treino.'],
      ['Como o LLM gera texto', 'Prevê o próximo **token** com base em padrões aprendidos; não consulta, por si, uma base de fatos verificados.'],
      ['Zero-shot × few-shot', '**Zero-shot**: só a instrução. **Few-shot**: instrução + alguns exemplos do resultado esperado.'],
      ['Supervisão humana (human in the loop)', 'Decisões que afetam direitos passam por revisão humana; LGPD, art. 20: revisão de decisões automatizadas.']
    ]);

    /* ================= Cidadania ================= */
    pega('etica', 1, 'atre', 'etica', 1, { titulo: 'Ética e moral, princípios e valores, ética e democracia, ética e função pública', troca: [
      ['a FCC costuma cobrar a distinção acima', 'a maioria das bancas cobra a distinção acima'],
      ['No RS, os deveres e vedações do servidor estão no <b>Código de Ética do Executivo</b> (Decreto 45.746/2008, Tópico 2) e no <b>Estatuto</b> (LC 10.098/1994, em Direito Administrativo). A referência nacional é o Código de Ética do servidor federal (Decreto 1.171/1994).', 'No Executivo federal, os deveres e vedações do servidor estão no Código de Ética (Decreto 1.171/1994, Tópico 2) e no regime disciplinar da Lei 8.112/1990 (Tópico 3).']] });

    nova('etica', { t: '2. Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto 1.171/1994)', html: `
  <div class="box">O Decreto 1.171/1994 tem um anexo com o Código, dividido em <b>regras deontológicas</b> (incisos I a XIII), <b>deveres</b> (inciso XIV), <b>vedações</b> (inciso XV) e <b>Comissões de Ética</b> (inciso XVI em diante). A FGV cobra a letra: decore as palavras-chave.</div>
  <h3>Regras deontológicas (as mais cobradas)</h3>
  <ul><li><b>I</b> — A <b>dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais</b> são primados maiores que devem nortear o servidor, no cargo ou fora dele.</li>
  <li><b>II</b> — O servidor não pode desprezar o elemento ético: decidirá entre o legal e o ilegal, o justo e o injusto, o conveniente e o inconveniente, o oportuno e o inoportuno, mas <b>principalmente entre o honesto e o desonesto</b>.</li>
  <li><b>III</b> — A moralidade não se limita à distinção entre o bem e o mal: o <b>fim é sempre o bem comum</b>; o equilíbrio entre a legalidade e a finalidade é que consolida a moralidade do ato.</li>
  <li><b>IV</b> — A remuneração do servidor é custeada pelos tributos pagos por todos, <b>inclusive por ele próprio</b>.</li>
  <li><b>VI</b> — A função pública integra-se na <b>vida particular</b>: atos da vida privada podem acrescer ou diminuir o bom conceito na vida funcional.</li>
  <li><b>VII</b> — Salvo segurança nacional, investigações policiais ou interesse superior do Estado, em processo previamente declarado sigiloso, a <b>publicidade</b> de qualquer ato administrativo é requisito de <b>eficácia e moralidade</b>.</li>
  <li><b>VIII</b> — Toda pessoa tem <b>direito à verdade</b>: o servidor não pode omiti-la ou falseá-la, ainda que contrária aos interesses da própria pessoa ou da Administração.</li>
  <li><b>IX e X</b> — Tratar mal quem paga tributos causa <b>dano moral</b>; deixar pessoas à espera, permitindo <b>longas filas</b> ou atraso, é <b>grave dano moral</b> aos usuários.</li>
  <li><b>XII</b> — Toda <b>ausência injustificada</b> é fator de desmoralização do serviço público.</li></ul>
  <h3>Deveres (inciso XIV, alguns)</h3>
  <ul><li>Desempenhar a tempo as atribuições; exercê-las com <b>rapidez, perfeição e rendimento</b>, resolvendo situações procrastinatórias, principalmente filas.</li>
  <li>Ser <b>probo, reto, leal e justo</b>, escolhendo sempre, entre duas opções, a melhor para o bem comum; <b>jamais retardar prestação de contas</b>.</li>
  <li>Ser cortês, ter urbanidade, disponibilidade e atenção, <b>sem preconceito</b> de raça, sexo, nacionalidade, cor, idade, religião, cunho político e posição social.</li>
  <li>Ter respeito à hierarquia, <b>sem temor de representar</b> contra comprometimento indevido da estrutura do Poder Estatal; <b>resistir a pressões</b> de superiores, contratantes e interessados que visem vantagens indevidas, e <b>denunciá-las</b>.</li>
  <li>Comunicar imediatamente aos superiores ato ou fato contrário ao interesse público; ser assíduo; manter o local de trabalho em ordem; apresentar-se com vestimenta adequada; manter-se atualizado com as normas; facilitar a fiscalização.</li>
  <li>Abster-se de exercer a função com <b>finalidade estranha ao interesse público</b>, mesmo observando as formalidades legais.</li></ul>
  <h3>Vedações (inciso XV, algumas)</h3>
  <ul><li>Usar o cargo, amizades, tempo, posição e influências para obter <b>favorecimento</b> para si ou para outrem.</li>
  <li>Ser <b>conivente</b>, por espírito de solidariedade, com erro ou infração ao Código.</li>
  <li>Usar artifícios para <b>procrastinar ou dificultar</b> o exercício regular de direito.</li>
  <li>Deixar de usar os <b>avanços técnicos e científicos</b> ao seu alcance.</li>
  <li>Permitir que <b>simpatias, antipatias, caprichos</b> ou interesses pessoais interfiram no trato com o público ou com colegas.</li>
  <li>Pleitear ou receber <b>ajuda financeira, gratificação, prêmio, comissão, doação</b> ou vantagem de qualquer espécie para cumprir sua missão.</li>
  <li><b>Alterar ou deturpar</b> documentos; <b>iludir</b> quem precisa do atendimento; desviar servidor para interesse particular; retirar documento ou bem sem autorização.</li>
  <li>Fazer uso de <b>informações privilegiadas</b> em benefício próprio, de parentes, amigos ou terceiros.</li>
  <li>Apresentar-se <b>embriagado no serviço ou fora dele habitualmente</b>; ligar o nome a empreendimentos de cunho duvidoso.</li></ul>
  <h3>Comissões de Ética</h3>
  <ul><li>Devem existir em <b>todos os órgãos e entidades</b> da Administração federal direta e indireta, para <b>orientar e aconselhar</b> sobre a ética profissional e conhecer de imputações de conduta censurável.</li>
  <li>A <b>única pena</b> que a Comissão aplica é a <b>censura</b>, fundamentada em parecer assinado por todos os integrantes, com ciência do faltoso.</li>
  <li>A Comissão fornece os registros sobre a conduta ética para instruir <b>promoções</b> e demais procedimentos da carreira.</li>
  <li>Para fins de apuração ética, <b>servidor público</b> é todo aquele que, por lei, contrato ou qualquer ato jurídico, preste serviços de natureza permanente, temporária ou excepcional, <b>ainda que sem retribuição financeira</b>.</li>
  <li>O Decreto 6.029/2007 organiza o <b>Sistema de Gestão da Ética do Poder Executivo Federal</b>; cada Comissão tem 3 membros titulares e 3 suplentes, com mandatos não coincidentes de 3 anos.</li></ul>`,
      links: [['Decreto 1.171/1994 (Planalto)', PL('decreto/d1171.htm')], ['Videoaulas: Código de Ética do servidor federal', YT('Decreto 1171 código de ética servidor público federal concurso')]] }, [
      { q: 'De acordo com o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto 1.171/1994), a pena aplicável pela Comissão de Ética ao servidor público é a de', o: ['advertência.', 'suspensão de até 30 dias.', 'censura.', 'demissão.', 'multa.'], a: 2, e: 'A única pena da Comissão de Ética é a censura, com parecer fundamentado e assinado por todos os integrantes. Advertência, suspensão e demissão são penalidades disciplinares da Lei 8.112.' },
      { q: 'Segundo o Decreto 1.171/1994, deixar o servidor público qualquer pessoa à espera de solução que compete ao seu setor, permitindo a formação de longas filas,', o: ['é conduta indiferente para a ética, se o servidor estiver cumprindo o horário.', 'caracteriza grave dano moral aos usuários dos serviços públicos.', 'é falta punível apenas com demissão.', 'só é antiética se houver reclamação formal do usuário.', 'é permitido nos períodos de maior demanda.'], a: 1, e: 'O inciso X diz que essa conduta não caracteriza apenas atitude contra a ética ou ato de desumanidade, "mas principalmente grave dano moral aos usuários dos serviços públicos".' },
      { q: 'Considerando o Código de Ética do servidor público federal, analise as afirmativas.<br>I. A função pública deve ser tida como exercício profissional e integra-se na vida particular do servidor.<br>II. O servidor deve resistir a pressões de superiores hierárquicos que visem obter vantagens indevidas e denunciá-las.<br>III. Para fins de apuração do comprometimento ético, só é considerado servidor quem ocupa cargo efetivo e recebe remuneração.<br>Está correto o que se afirma em', o: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 2, e: 'I (inciso VI) e II (dever do inciso XIV, "i") estão corretas. III está errada: para o Código, servidor é todo aquele que presta serviço de natureza permanente, temporária ou excepcional, ainda que sem retribuição financeira.' },
      { q: 'Um servidor recebe de uma empresa interessada em um processo sob sua análise um "presente de agradecimento" pelo andamento rápido do caso. À luz do Decreto 1.171/1994, essa conduta', o: ['é permitida, pois o processo já estava em andamento.', 'é vedada, pois o servidor não pode receber vantagem de qualquer espécie para o cumprimento da sua missão.', 'é permitida se o valor for pequeno e o chefe for avisado depois.', 'só é vedada se o presente for em dinheiro.', 'é dever funcional, como forma de cortesia.'], a: 1, e: 'Vedação do inciso XV, "g": pleitear, solicitar, provocar, sugerir ou receber qualquer tipo de ajuda financeira, gratificação, prêmio, comissão, doação ou vantagem de qualquer espécie para o cumprimento da sua missão.' },
      { q: 'Segundo o Código de Ética do servidor federal, salvo os casos de segurança nacional, investigações policiais ou interesse superior do Estado, preservados em processo previamente declarado sigiloso, a publicidade de qualquer ato administrativo', o: ['é facultativa, a critério do chefe da repartição.', 'constitui requisito de eficácia e moralidade.', 'depende de requerimento do interessado.', 'só é exigida para atos de nomeação.', 'é proibida antes do julgamento do Tribunal de Contas.'], a: 1, e: 'Inciso VII: a publicidade é requisito de eficácia e moralidade, e sua omissão compromete eticamente quem a negar.' },
      { q: 'Constitui vedação ao servidor público, segundo o Decreto 1.171/1994,', o: ['participar de estudos para a melhoria do exercício de suas funções.', 'fazer uso de informações privilegiadas obtidas no âmbito interno de seu serviço em benefício próprio ou de terceiros.', 'comunicar a seus superiores ato contrário ao interesse público.', 'manter-se atualizado com as normas do órgão.', 'representar contra comprometimento indevido da estrutura do Poder Estatal.'], a: 1, e: 'O uso de informação privilegiada é vedação (XV, "m"). As demais alternativas são deveres do inciso XIV.' }
    ], [
      ['Decreto 1.171: pena da Comissão de Ética', '**Censura** — a única; parecer fundamentado, assinado por todos os integrantes, com ciência do faltoso.'],
      ['Decreto 1.171: filas e espera', 'Deixar pessoas à espera, com longas filas, é **grave dano moral** aos usuários (inciso X).'],
      ['Decreto 1.171: quem é servidor para fins éticos', 'Todo aquele que presta serviço permanente, temporário ou excepcional, por lei, contrato ou ato jurídico, **ainda que sem retribuição**.'],
      ['Decreto 1.171: publicidade', 'Requisito de **eficácia e moralidade**, salvo segurança nacional, investigação policial ou interesse superior do Estado em processo declarado sigiloso.'],
      ['Decreto 1.171: primados maiores (inciso I)', 'Dignidade, decoro, zelo, eficácia e consciência dos princípios morais.']
    ]);

    nova('etica', { t: '3. Lei 8.112/1990: regime disciplinar — deveres, proibições, acumulação, responsabilidades e penalidades (arts. 116 a 142)', html: `
  <div class="box">Este tópico também é o regime disciplinar de <b>Direito Administrativo</b> (o edital lista os arts. 116 a 142 nas duas matérias). Decore as listas que levam a cada penalidade e os prazos.</div>
  <h3>Deveres (art. 116)</h3>
  <ul><li>Exercer com <b>zelo e dedicação</b>; ser <b>leal</b> às instituições; observar as normas; <b>cumprir as ordens superiores, exceto quando manifestamente ilegais</b>.</li>
  <li>Atender com presteza o público (ressalvadas as informações sigilosas), a expedição de <b>certidões</b> para defesa de direito e as requisições para defesa da Fazenda Pública.</li>
  <li><b>Levar as irregularidades</b> de que tiver ciência ao conhecimento da autoridade superior ou, se houver suspeita de envolvimento desta, de outra autoridade competente.</li>
  <li>Zelar pela economia do material e pelo patrimônio; <b>guardar sigilo</b> sobre assunto da repartição; conduta compatível com a moralidade; ser <b>assíduo e pontual</b>; tratar com <b>urbanidade</b>; <b>representar</b> contra ilegalidade, omissão ou abuso de poder (pela via hierárquica, apreciada pela autoridade superior àquela contra a qual é formulada, com ampla defesa ao representando).</li></ul>
  <h3>Proibições (art. 117) e a penalidade de cada uma</h3>
  <div class="tw"><table><tr><th>Incisos</th><th>Proibição</th><th>Penalidade</th></tr>
  <tr><td>I a VIII e XIX</td><td>ausentar-se sem autorização do chefe; retirar documento sem anuência; recusar fé a documento público; resistência injustificada ao andamento de processo; manifestação de apreço ou desapreço na repartição; cometer a estranho atribuição sua; coagir subordinado a filiar-se a sindicato ou partido; manter sob chefia imediata, em cargo ou função de confiança, cônjuge, companheiro ou parente até o 2º grau; recusar-se a atualizar dados cadastrais</td><td><b>advertência</b> (art. 129)</td></tr>
  <tr><td>IX a XVI</td><td>valer-se do cargo para proveito pessoal; participar de gerência ou administração de sociedade privada ou exercer o comércio (salvo como acionista, cotista ou comanditário); atuar como procurador junto a repartições (salvo benefícios previdenciários ou assistenciais de parentes até o 2º grau e cônjuge); receber propina, presente ou vantagem; aceitar comissão, emprego ou pensão de estado estrangeiro; usura; desídia; usar pessoal ou recursos da repartição em atividades particulares</td><td><b>demissão</b> (art. 132, XIII)</td></tr>
  <tr><td>XVII e XVIII</td><td>cometer a outro servidor atribuições estranhas ao cargo (salvo emergência e transitoriedade); exercer atividade incompatível com o cargo ou com o horário</td><td><b>suspensão</b> (art. 130)</td></tr></table></div>
  <p>A proibição de gerir sociedade privada (X) não se aplica à participação em conselhos de administração e fiscal de empresas em que a União tenha participação, ou de cooperativas de serviço aos membros, nem durante a licença para tratar de interesses particulares (observada a lei de conflito de interesses).</p>
  <h3>Acumulação (arts. 118 a 120)</h3>
  <ul><li>Ressalvados os casos da Constituição (dois de professor; professor + técnico ou científico; dois de profissional de saúde, com profissão regulamentada), é <b>vedada a acumulação remunerada</b> de cargos — inclusive em autarquias, fundações, empresas públicas e sociedades de economia mista de qualquer ente — e sempre depende de <b>compatibilidade de horários</b>.</li>
  <li>Também é proibido acumular vencimento de cargo efetivo com proventos de inatividade, salvo se os cargos forem acumuláveis na atividade.</li>
  <li>Não se pode exercer <b>mais de um cargo em comissão</b> (salvo interinidade) nem ser remunerado pela participação em órgão de deliberação coletiva (ressalvados os conselhos de administração e fiscal de estatais).</li>
  <li><b>Acumulação ilegal detectada</b> (art. 133): o servidor é notificado para optar em <b>10 dias improrrogáveis</b>. Se não optar, abre-se <b>procedimento sumário</b> (instauração, instrução sumária e julgamento), concluído em <b>30 dias</b>, prorrogáveis por até 15. Se optar até o último dia do prazo de defesa, presume-se a <b>boa-fé</b> e a opção vira pedido de exoneração do outro cargo; provada a <b>má-fé</b>, demissão (ou destituição ou cassação) quanto aos cargos acumulados.</li></ul>
  <h3>Responsabilidades (arts. 121 a 126-A)</h3>
  <ul><li>O servidor responde <b>civil, penal e administrativamente</b>; as sanções são <b>independentes e cumuláveis</b>.</li>
  <li><b>Civil</b>: ato omissivo ou comissivo, <b>doloso ou culposo</b>, que cause prejuízo ao erário ou a terceiros. Dano a terceiro: o servidor responde perante a Fazenda em <b>ação regressiva</b>. A obrigação de reparar passa aos <b>sucessores, até o limite da herança</b>.</li>
  <li>A responsabilidade administrativa é <b>afastada</b> se a absolvição criminal <b>negar a existência do fato ou a sua autoria</b> (absolvição por falta de provas não afasta).</li>
  <li>Ninguém pode ser responsabilizado por <b>dar ciência</b> à autoridade de crime ou improbidade de que saiba (art. 126-A).</li></ul>
  <h3>Penalidades (art. 127)</h3>
  <div class="tw"><table><tr><th>Penalidade</th><th>Quando</th></tr>
  <tr><td><b>Advertência</b> (escrita)</td><td>art. 117, I a VIII e XIX; inobservância de dever que não justifique pena mais grave</td></tr>
  <tr><td><b>Suspensão</b> (até <b>90 dias</b>)</td><td>reincidência em falta de advertência; demais proibições que não levem à demissão. <b>15 dias</b> para quem se recusa, sem justificativa, à inspeção médica. Pode ser convertida em <b>multa de 50% por dia</b> de remuneração, com o servidor em serviço.</td></tr>
  <tr><td><b>Demissão</b> (art. 132)</td><td>crime contra a administração; <b>abandono de cargo</b> (ausência intencional por mais de <b>30 dias consecutivos</b>); <b>inassiduidade habitual</b> (<b>60 dias interpolados em 12 meses</b>, sem justa causa); improbidade; incontinência pública e conduta escandalosa na repartição; insubordinação grave; ofensa física em serviço (salvo legítima defesa); aplicação irregular de dinheiro público; revelação de segredo; lesão aos cofres públicos; corrupção; acumulação ilegal; art. 117, IX a XVI</td></tr>
  <tr><td><b>Cassação de aposentadoria ou disponibilidade</b></td><td>falta punível com demissão praticada na atividade</td></tr>
  <tr><td><b>Destituição de cargo em comissão</b> ou de função comissionada</td><td>para quem não é efetivo, nas infrações sujeitas a suspensão ou demissão</td></tr></table></div>
  <ul><li>Na aplicação, consideram-se a natureza e a gravidade da infração, os danos ao serviço, as agravantes e atenuantes e os antecedentes; o ato sempre menciona o fundamento legal e a causa (art. 128).</li>
  <li><b>Cancelamento dos registros</b> (art. 131): advertência após <b>3 anos</b> e suspensão após <b>5 anos</b> de efetivo exercício sem nova infração, sem efeitos retroativos.</li>
  <li>Demissão por improbidade, aplicação irregular de dinheiro público, lesão aos cofres e corrupção: <b>indisponibilidade dos bens e ressarcimento</b> ao erário (art. 136). Demissão por valer-se do cargo ou por atuar como procurador (art. 117, IX e XI): <b>5 anos</b> sem nova investidura federal (art. 137). O parágrafo único do art. 137, que proibia para sempre o retorno em certos casos, foi declarado inconstitucional pelo STF (ADI 2.975).</li></ul>
  <h3>Competência e prescrição</h3>
  <ul><li><b>Demissão e cassação</b>: Presidente da República, Presidentes das Casas do Legislativo e dos Tribunais Federais e PGR, conforme o Poder. <b>Suspensão acima de 30 dias</b>: autoridades imediatamente inferiores a essas. <b>Advertência e suspensão até 30 dias</b>: chefe da repartição e outras autoridades previstas em regimento. <b>Destituição de cargo em comissão</b>: quem nomeou.</li>
  <li><b>Prescrição</b> (art. 142): <b>5 anos</b> (demissão, cassação, destituição), <b>2 anos</b> (suspensão), <b>180 dias</b> (advertência), contados da data em que o fato <b>se tornou conhecido</b>. Infração que também é crime: prazos da lei penal. A abertura de sindicância ou de PAD <b>interrompe</b> a prescrição até a decisão final.</li></ul>`,
      links: [['Lei 8.112/1990 — texto compilado (Planalto)', PL('leis/l8112cons.htm')], ['Videoaulas: regime disciplinar da Lei 8.112', YT('Lei 8.112 regime disciplinar deveres proibições penalidades concurso')]] }, [
      { q: 'Segundo a Lei 8.112/1990, configura abandono de cargo a ausência intencional do servidor ao serviço por mais de', o: ['15 dias consecutivos.', '30 dias consecutivos.', '30 dias interpolados no período de 12 meses.', '60 dias consecutivos.', '60 dias interpolados no período de 12 meses.'], a: 1, e: 'Abandono: mais de 30 dias consecutivos (art. 138). Inassiduidade habitual: 60 dias interpolados em 12 meses, sem causa justificada (art. 139). Ambos levam à demissão.' },
      { q: 'Um servidor federal mantém sob sua chefia imediata, em função de confiança, o próprio irmão. De acordo com a Lei 8.112/1990, essa conduta', o: ['é permitida, se o irmão for servidor efetivo.', 'é proibida e sujeita o servidor à penalidade de advertência.', 'é proibida e sujeita o servidor à demissão.', 'é proibida e sujeita o servidor à suspensão de 90 dias.', 'só é proibida se o irmão receber remuneração superior à do chefe.'], a: 1, e: 'Art. 117, VIII (cônjuge, companheiro ou parente até o 2º grau civil sob chefia imediata em cargo ou função de confiança) é punido com advertência (art. 129). Irmão é parente de 2º grau.' },
      { q: 'De acordo com a Lei 8.112/1990, a penalidade de suspensão', o: ['não pode exceder 30 dias.', 'não pode exceder 90 dias e, havendo conveniência para o serviço, pode ser convertida em multa de 50% por dia de remuneração, permanecendo o servidor em serviço.', 'é aplicada sempre que houver violação de qualquer proibição do art. 117.', 'tem seu registro cancelado após 3 anos de efetivo exercício.', 'só pode ser aplicada pelo Presidente da República.'], a: 1, e: 'Art. 130: até 90 dias; § 2º: conversão em multa de 50% por dia. O registro da suspensão é cancelado após 5 anos (o da advertência, após 3). Suspensão de até 30 dias é aplicada pelo chefe da repartição.' },
      { q: 'Sobre as responsabilidades do servidor na Lei 8.112/1990, assinale a afirmativa correta.', o: ['As sanções civis, penais e administrativas são excludentes: aplicada uma, não se aplicam as outras.', 'A absolvição criminal por insuficiência de provas afasta a responsabilidade administrativa.', 'A responsabilidade administrativa é afastada no caso de absolvição criminal que negue a existência do fato ou sua autoria.', 'A obrigação de reparar o dano não se estende aos sucessores do servidor.', 'Pelo dano causado a terceiros, o servidor responde diretamente perante a vítima, sem participação da Fazenda Pública.'], a: 2, e: 'Art. 126. As sanções são independentes e cumuláveis (art. 125); a obrigação de reparar passa aos sucessores até o limite da herança; no dano a terceiros, a Fazenda responde e cobra do servidor em ação regressiva.' },
      { q: 'Detectada a acumulação ilegal de cargos, a autoridade notificará o servidor para apresentar opção no prazo improrrogável de', o: ['5 dias.', '10 dias.', '15 dias.', '30 dias.', '60 dias.'], a: 1, e: 'Art. 133: 10 dias improrrogáveis, contados da ciência. Na omissão, procedimento sumário, concluído em 30 dias, prorrogáveis por até 15. A opção até o último dia do prazo de defesa configura boa-fé.' },
      { q: 'Segundo a Lei 8.112/1990, a ação disciplinar prescreve em', o: ['5 anos para a advertência, 2 anos para a suspensão e 180 dias para a demissão.', '5 anos para a demissão, 2 anos para a suspensão e 180 dias para a advertência, contados da data em que o fato se tornou conhecido.', '2 anos para qualquer penalidade, contados da data do fato.', '5 anos para qualquer penalidade, contados da data do fato.', '180 dias para qualquer penalidade, contados da instauração do processo.'], a: 1, e: 'Art. 142: 5 anos (demissão, cassação e destituição), 2 anos (suspensão) e 180 dias (advertência), da data em que o fato se tornou conhecido. A abertura de sindicância ou PAD interrompe a prescrição.' },
      { q: 'Analise as condutas a seguir, praticadas por servidor regido pela Lei 8.112/1990.<br>I. Receber presente de empresa em razão de suas atribuições.<br>II. Recusar-se a atualizar seus dados cadastrais quando solicitado.<br>III. Utilizar o carro oficial da repartição para levar a família à praia.<br>São punidas com demissão as condutas', o: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 2, e: 'I (art. 117, XII) e III (XVI: usar recursos materiais da repartição em atividades particulares) estão entre os incisos IX a XVI, punidos com demissão. II (XIX) é punida com advertência.' },
      { q: 'Um servidor recebeu ordem do chefe para inserir dados falsos em um relatório. À luz da Lei 8.112/1990, o servidor deve', o: ['cumprir a ordem, pois o dever de obediência é absoluto.', 'cumprir a ordem e, depois, pedir a sua revisão.', 'deixar de cumpri-la, pois a ordem é manifestamente ilegal, e representar contra a ilegalidade.', 'cumprir a ordem se ela for dada por escrito.', 'pedir exoneração do cargo.'], a: 2, e: 'Art. 116, IV: cumprir as ordens superiores, exceto quando manifestamente ilegais; XII: representar contra ilegalidade, omissão ou abuso de poder.' }
    ], [
      ['Abandono de cargo × inassiduidade habitual', '**Abandono**: ausência intencional por mais de **30 dias consecutivos**. **Inassiduidade**: **60 dias interpolados em 12 meses**, sem causa justificada. Ambos: demissão.'],
      ['Lei 8.112: proibições e penalidades', 'Art. 117 **I a VIII e XIX** → advertência. **IX a XVI** → demissão. **XVII e XVIII** → suspensão.'],
      ['Advertência × suspensão (registros)', 'Advertência: cancelada após **3 anos**. Suspensão (até **90 dias**; conversível em multa de 50%): cancelada após **5 anos**.'],
      ['Prescrição disciplinar (art. 142)', '**5 anos** demissão/cassação/destituição; **2 anos** suspensão; **180 dias** advertência — da data em que o fato se tornou conhecido.'],
      ['Acumulação ilegal: prazos', 'Opção em **10 dias** improrrogáveis; procedimento sumário em **30 dias** (+15). Opção até o fim da defesa = boa-fé.']
    ]);

    pega('etica', 4, 'atre', 'const', 9, { titulo: 'Improbidade administrativa — Lei 8.429/1992: disposições gerais e atos de improbidade' });
  };
})();
