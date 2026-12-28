/* Receita Federal (Analista-Tributário) — Discursiva (uma questão de Direito Tributário e Previdenciário), método
   (prioridades, quadros e fichas) e buscas de podcasts. No fim, os textos herdados de outras bancas e órgãos são
   trocados e os tópicos ficam em ordem numérica. */
(function () {
  var AT = window.ATRE, cl = AT.cl;
  var EDITAL = 'https://conhecimento.fgv.br/concursos/rfb26';

  /* ================= Discursiva ================= */
  window.RFB.disc = function () {
    var nova = AT.nova;

    nova('red', { t: '1. As regras da discursiva da Receita e como a FGV corrige', html: `
  <div class="box">A discursiva do Analista-Tributário <b>não é redação</b>: é <b>uma questão técnica de Direito Tributário e Previdenciário</b>, baseada no conteúdo programático, respondida em <b>20 a 30 linhas</b> e valendo <b>30 pontos</b> (item 9.7.2 do edital). Ela pesa mais que as 10 questões de Português juntas e é o <b>segundo critério de desempate</b>.</div>
  <h3>O que o edital diz (item 9.7)</h3>
  <ul><li><b>Correção limitada</b>: só são corrigidas as provas dos aprovados e classificados na objetiva até <b>4 vezes o número de vagas</b> em cada modalidade (464 correções), mais as correções adicionais da política afirmativa de gênero. Quem não tem a prova corrigida está <b>eliminado</b>.</li>
  <li><b>Critérios</b> (9.7.5): os <b>acertos das respostas</b>, o <b>grau de conhecimento do tema</b> e a <b>fluência e coerência da exposição</b>. A nota é <b>prejudicada proporcionalmente</b> se a abordagem for <b>tangencial, parcial ou diluída em divagações</b>, ou se houver <b>colagem</b> de textos ou de questões da prova. Não há consulta de qualquer natureza.</li>
  <li><b>Eliminação</b>: nota inferior a <b>50%</b> (menos de <b>15 dos 30 pontos</b>) — item 9.7.11.</li>
  <li>Manuscrita, <b>legível</b>, com caneta esferográfica <b>azul ou preta de material transparente</b>; só vale a <b>folha de textos definitivos</b> (o rascunho não é corrigido e a folha não é substituída por erro do candidato).</li>
  <li>O <b>espelho de correção</b> é divulgado com o resultado preliminar (prevista para <b>14/06/2027</b>), com prazo de recurso.</li></ul>
  <div class="tw"><table><tr><th>Situação</th><th>Consequência</th></tr>
  <tr><td>Texto a lápis ou com outra caneta (no todo ou em parte), em branco ou ilegível</td><td>nota zero (9.7.6)</td></tr>
  <tr><td>Assinatura, rubrica ou marca que identifique o candidato na folha definitiva</td><td><b>anulação e eliminação</b> (9.7.7)</td></tr>
  <tr><td>Resposta tangencial, parcial, com divagações ou cópia do enunciado</td><td>desconto proporcional (9.7.5)</td></tr>
  <tr><td>Nota abaixo de 15 pontos</td><td>eliminação (9.7.11)</td></tr></table></div>
  <h3>Como o espelho costuma ser montado</h3>
  <ul><li>Nas discursivas técnicas da FGV, o enunciado traz um <b>caso</b> e pede <b>2 a 4 pontos</b> (às vezes em itens "a", "b", "c"). O espelho distribui os pontos entre esses <b>quesitos de conteúdo</b> (o instituto correto, o fundamento legal, a aplicação ao caso, a conclusão) e reserva uma parte à <b>expressão</b> (fluência, coerência, norma-padrão).</li>
  <li>Consequência prática: <b>cada quesito vale pontos próprios</b>. Responder bem a um item e esquecer outro custa caro; responder a todos, mesmo de forma enxuta, garante a maior parte da nota.</li>
  <li>A banca premia a <b>resposta direta</b>: "Sim, o sócio responde, porque..." vale mais que dez linhas de introdução histórica.</li></ul>
  <h3>Tempo no turno da manhã</h3>
  <ul><li>São <b>4 horas</b> (8h às 12h) para as <b>60 questões de Básicos e a discursiva</b>. Sugestão: <b>2h40</b> para as objetivas e <b>1h10</b> para a discursiva — 10 min para ler o caso e listar os quesitos, 30 min de rascunho, 25 min para passar a limpo e 5 min para revisar —, com 10 min de folga para o cartão-resposta.</li>
  <li>Muitos candidatos fazem a discursiva <b>primeiro</b>, com a cabeça descansada, e deixam as objetivas para depois. Teste as duas ordens nos simulados.</li></ul>`,
      links: [['Edital nº 1/2026-RFB (FGV Conhecimento)', EDITAL], ['Videoaulas: discursivas da FGV em concursos fiscais', YT('discursiva FGV concursos fiscais direito tributário como responder')]] }, [
      { q: 'Segundo o edital do concurso, a prova discursiva de Analista-Tributário', o: ['consiste em uma redação dissertativa sobre tema da atualidade.', 'consiste em uma questão de Direito Tributário e Previdenciário, respondida entre 20 e 30 linhas e valendo 30 pontos.', 'consiste em duas questões, uma de Direito Tributário e outra de Legislação Aduaneira.', 'tem caráter apenas classificatório.', 'é corrigida para todos os candidatos que fizerem a objetiva.'], a: 1, e: 'Item 9.7.2. Duas questões (Tributário e Aduaneira) são do Auditor-Fiscal (9.7.1).' },
      { q: 'Será eliminado o candidato que obtiver, na prova discursiva, nota inferior a', o: ['10 pontos.', '12 pontos.', '15 pontos.', '18 pontos.', '20 pontos.'], a: 2, e: 'Item 9.7.11: menos de 50% do total da prova (30 pontos).' },
      { q: 'Um candidato rubricou a folha de textos definitivos para "não perdê-la". De acordo com o edital, a consequência é', o: ['a perda de 1 ponto.', 'a anulação da prova e a eliminação do concurso.', 'nenhuma, se a resposta estiver correta.', 'a correção pelo rascunho.', 'a nota mínima de aprovação.'], a: 1, e: 'Item 9.7.7.' },
      { q: 'Avalie se as afirmativas sobre a correção da discursiva são verdadeiras (V) ou falsas (F).<br>( ) São considerados os acertos das respostas, o grau de conhecimento do tema e a fluência e a coerência da exposição.<br>( ) A abordagem tangencial ou diluída em divagações prejudica a nota proporcionalmente.<br>( ) O texto escrito no espaço de rascunho é considerado se a folha definitiva ficar incompleta.<br>As afirmativas são, respectivamente,', o: ['V, V e V.', 'V, V e F.', 'V, F e F.', 'F, V e F.', 'F, F e V.'], a: 1, e: 'Itens 9.7.5 e 9.7.8: só vale a folha de textos definitivos.' }
    ], [
      ['Discursiva do Analista-Tributário: formato', '**1 questão** de Direito Tributário e Previdenciário, **20 a 30 linhas**, **30 pontos**; mínimo de **15** (50%).'],
      ['Critérios da FGV (9.7.5)', '**Acertos das respostas**, **grau de conhecimento do tema**, **fluência e coerência**. Desconto por abordagem tangencial, parcial, divagações ou colagem.'],
      ['Quem tem a discursiva corrigida', 'Aprovados na objetiva até **4 vezes as vagas** por modalidade (464), mais as correções da política de gênero. Sem correção = eliminado.'],
      ['Discursiva: nota zero e eliminação', 'Zero: lápis ou outra caneta, em branco, ilegível. **Eliminação**: identificação na folha definitiva ou nota abaixo de 15.']
    ]);

    nova('red', { t: '2. Como montar a resposta técnica: estrutura, fundamento legal e aplicação ao caso', html: `
  <h3>Um roteiro que cabe em 25 a 30 linhas</h3>
  <div class="tw"><table><tr><th>Bloco</th><th>Linhas</th><th>Conteúdo</th></tr>
  <tr><td><b>Abertura</b></td><td>3 a 4</td><td>identifique o <b>instituto</b> que o caso descreve e dê a <b>resposta-síntese</b> ("Trata-se de responsabilidade de terceiros, prevista no art. 135 do CTN, e o sócio responde porque...")</td></tr>
  <tr><td><b>Quesito 1</b></td><td>6 a 8</td><td><b>conceito</b> → <b>fundamento</b> (artigo de lei, súmula) → <b>aplicação aos fatos</b> do caso → conclusão parcial</td></tr>
  <tr><td><b>Quesito 2</b></td><td>6 a 8</td><td>mesma estrutura; use um <b>conectivo de transição</b> ("Quanto ao prazo...", "No que se refere à multa...")</td></tr>
  <tr><td><b>Quesito 3</b> (se houver)</td><td>5 a 6</td><td>idem</td></tr>
  <tr><td><b>Fecho</b></td><td>2 a 3</td><td>conclusão que responde, em uma frase, à pergunta do caso</td></tr></table></div>
  <h3>O que rende pontos</h3>
  <ul><li><b>Responder na ordem do enunciado</b>, um parágrafo por quesito: o corretor procura cada item do espelho.</li>
  <li><b>Fundamento legal preciso</b>: "art. 150, § 4º, do CTN", "Súmula 436 do STJ", "art. 30, VI, da Lei 8.212/1991". Se não lembrar o número, descreva a regra ("o CTN prevê que..."): <b>número errado</b> pesa mais que número omitido.</li>
  <li><b>Aplicar aos fatos</b>: o caso dá datas, valores e personagens de propósito. Use-os ("como a declaração foi entregue em 15/03/2020, o prazo prescricional se encerrou em 15/03/2025...").</li>
  <li><b>Vocabulário técnico correto</b>: lançamento × constituição definitiva; decadência × prescrição; suspensão × exclusão × extinção; contribuinte × responsável; solidariedade × subsidiariedade; isenção × imunidade × não incidência.</li>
  <li><b>Jurisprudência consolidada</b> (súmulas e temas repetitivos do STJ e do STF) só quando for certa e pertinente.</li></ul>
  <h3>O que tira pontos</h3>
  <ul><li><b>Copiar o enunciado</b> ou os textos de apoio (colagem é desconto expresso no edital).</li>
  <li><b>Divagar</b>: história do tributo, opinião pessoal, "crítica ao sistema tributário" sem pedido.</li>
  <li>Responder só a parte da pergunta (abordagem <b>parcial</b>) ou a outra pergunta (<b>tangencial</b>).</li>
  <li>Texto em tópicos soltos, sem frases completas: a FGV avalia <b>fluência e coerência</b>. Itens "a)", "b)" são aceitáveis quando o enunciado os usa, mas escreva cada um em prosa.</li>
  <li>Passar de 30 linhas (o excedente não é lido) ou ficar abaixo de 20.</li></ul>
  <h3>Lista de conferência antes de passar a limpo</h3>
  <ol><li>Respondi a <b>todos</b> os quesitos, na ordem?</li><li>Cada quesito tem <b>regra + fundamento + aplicação</b>?</li><li>Usei os <b>dados do caso</b> (datas, valores, sujeitos)?</li><li>A conclusão responde à pergunta em uma frase?</li><li>Cabe entre 20 e 30 linhas, sem rasuras graves e sem identificação?</li></ol>`,
      links: [['Videoaulas: como estruturar a resposta discursiva', YT('como fazer discursiva concurso fiscal estrutura resposta fundamentação legal')]] }, [
      { q: 'Na resposta a uma questão discursiva técnica que apresenta um caso com três quesitos, a estratégia mais adequada aos critérios da FGV é', o: ['dedicar a maior parte do texto ao primeiro quesito, que costuma valer mais.', 'responder a todos os quesitos na ordem do enunciado, com regra, fundamento legal e aplicação aos fatos de cada um.', 'reproduzir o enunciado para demonstrar compreensão do caso.', 'fazer uma introdução histórica sobre o tributo antes de responder.', 'listar os artigos de lei em tópicos, sem desenvolvê-los.'], a: 1, e: 'Cada quesito tem pontos próprios no espelho; colagem e divagações são descontadas (item 9.7.5).' },
      { q: 'Um candidato não se lembra do número exato do artigo do CTN que fundamenta sua resposta. A conduta mais segura é', o: ['inventar um número aproximado.', 'descrever a regra sem citar o número do artigo.', 'deixar o quesito em branco.', 'citar a Constituição no lugar do CTN.', 'copiar o artigo citado no enunciado.'], a: 1, e: 'Um fundamento errado prejudica o "acerto da resposta"; a regra bem descrita demonstra conhecimento do tema.' },
      { q: 'Em uma discursiva sobre prescrição de crédito tributário declarado e não pago, o caso informa a data de entrega da declaração e a data do ajuizamento da execução. Esses dados devem ser', o: ['ignorados, pois a banca avalia apenas a teoria.', 'usados para aplicar a regra aos fatos e concluir se houve ou não prescrição.', 'copiados integralmente na introdução.', 'substituídos por datas hipotéticas.', 'mencionados só na conclusão, sem cálculo.'], a: 1, e: 'Aplicar a regra ao caso é parte essencial do "acerto das respostas".' },
      { q: 'Analise as afirmativas sobre a forma da resposta discursiva.<br>I. Itens "a)" e "b)" podem ser usados quando o enunciado os apresenta, desde que cada um seja escrito em prosa.<br>II. O texto que ultrapassa 30 linhas é integralmente considerado.<br>III. A conclusão deve responder, de forma direta, à pergunta do caso.<br>Está correto o que se afirma em', o: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 2, e: 'A resposta deve ficar entre 20 e 30 linhas; o excedente não é considerado.' }
    ], [
      ['Estrutura da resposta discursiva', '**Abertura** (instituto + resposta-síntese) → **um parágrafo por quesito** (regra, fundamento, aplicação ao caso) → **fecho** direto.'],
      ['Discursiva: o que tira pontos', 'Colagem do enunciado, divagação, resposta **parcial** ou **tangencial**, tópicos soltos sem frases, fora de **20 a 30 linhas**.'],
      ['Fundamento legal na discursiva', 'Cite artigo e súmula **só quando tiver certeza**; na dúvida, descreva a regra ("o CTN prevê que...").']
    ]);

    nova('red', { t: '3. Temas prováveis e respostas comentadas (Tributário e Previdenciário)', html: `
  <h3>Temas com maior chance de cair</h3>
  <div class="tw"><table><tr><th>Tema</th><th>O que dominar</th><th>Tópico</th></tr>
  <tr><td>Responsabilidade tributária</td><td>sucessão (arts. 129 a 133), terceiros (arts. 134 e 135), redirecionamento da execução (Súmulas 430 e 435 do STJ), denúncia espontânea (art. 138; Súmula 360 do STJ)</td><td>Leg. 6</td></tr>
  <tr><td>Lançamento, decadência e prescrição</td><td>modalidades de lançamento; arts. 150, § 4º, 173 e 174; Súmula 436 do STJ; SV 8; causas de interrupção e suspensão</td><td>Leg. 7 e 9</td></tr>
  <tr><td>Suspensão, extinção e compensação</td><td>art. 151 (depósito, impugnação, parcelamento, liminar); compensação federal (Lei 9.430, art. 74) e art. 170-A; restituição e prazo de 5 anos</td><td>Leg. 8</td></tr>
  <tr><td>Princípios e imunidades</td><td>legalidade, anterioridade e noventena (e exceções); imunidades recíproca, de templos, partidos, entidades e livros</td><td>Leg. 1 e 2</td></tr>
  <tr><td>Processo administrativo fiscal</td><td>início do procedimento e perda da espontaneidade; impugnação em 30 dias; DRJ, CARF e voto de qualidade; Código de Defesa do Contribuinte (LC 225/2026) e devedor contumaz</td><td>Leg. 12 e 13</td></tr>
  <tr><td>Custeio da seguridade</td><td>contribuições da empresa (20% + RAT × FAP), segurados, salário de contribuição, retenção de 11% na cessão de mão de obra, solidariedade na construção civil e no grupo econômico</td><td>Leg. 17 e 18</td></tr>
  <tr><td>Crimes previdenciários</td><td>apropriação indébita (art. 168-A) e sonegação (art. 337-A); extinção da punibilidade pelo pagamento e a exceção do devedor contumaz (LC 225/2026)</td><td>Leg. 19</td></tr></table></div>
  <h3>Modelo comentado 1 — prescrição de tributo declarado e não pago</h3>
  <div class="box"><b>Caso.</b> A sociedade Alfa entregou, em 15/03/2020, declaração (DCTF) informando débito de Cofins vencido em 25/02/2020, sem pagá-lo. A União ajuizou a execução fiscal em 10/06/2025, e o juiz ordenou a citação em 20/06/2025. Não houve parcelamento nem outra causa de suspensão ou interrupção. <b>Pergunta:</b> houve decadência ou prescrição? Fundamente.</div>
  <p><b>Resposta-modelo (resumo dos pontos do espelho):</b></p>
  <ol><li><b>Constituição do crédito:</b> a Cofins sujeita-se ao lançamento por homologação. A entrega da declaração pelo contribuinte <b>constitui o crédito tributário</b>, dispensada qualquer outra providência do Fisco (<b>Súmula 436 do STJ</b>). Assim, <b>não há decadência</b>: o direito de lançar foi exercido pela própria declaração.</li>
  <li><b>Prescrição:</b> a ação de cobrança prescreve em <b>5 anos da constituição definitiva</b> (art. 174 do CTN). Para tributo declarado e não pago, o prazo conta da <b>data do vencimento ou da entrega da declaração, o que for posterior</b> — aqui, <b>15/03/2020</b>.</li>
  <li><b>Interrupção:</b> o <b>despacho do juiz que ordena a citação</b> interrompe a prescrição (art. 174, parágrafo único, I), com efeitos que <b>retroagem à data da propositura</b> da ação (entendimento do STJ em recurso repetitivo). Mesmo retroagindo a 10/06/2025, o prazo já se encerrara em 15/03/2025.</li>
  <li><b>Conclusão:</b> não houve decadência, mas o crédito está <b>prescrito</b>, o que extingue o crédito tributário (art. 156, V) e pode ser reconhecido de ofício.</li></ol>
  <h3>Modelo comentado 2 — denúncia espontânea</h3>
  <div class="box"><b>Caso.</b> A sociedade Beta declarou e pagou com atraso o IRPJ devido, sem multa. Em outra situação, apurou débito que <b>não havia declarado</b> e o pagou integralmente, com juros, antes de qualquer procedimento fiscal. Discuta a aplicação do art. 138 do CTN.</div>
  <ul><li>Na primeira situação <b>não há denúncia espontânea</b>: o tributo sujeito a lançamento por homologação, regularmente declarado e pago a destempo, não se beneficia do art. 138 (<b>Súmula 360 do STJ</b>); a multa de mora é devida.</li>
  <li>Na segunda, há denúncia espontânea: confissão do débito não declarado acompanhada do <b>pagamento integral do tributo e dos juros</b>, antes de qualquer procedimento fiscal; exclui-se a responsabilidade pela infração (inclusive a multa moratória, segundo o STJ).</li>
  <li>Não se considera espontânea a denúncia apresentada após o <b>início de qualquer procedimento administrativo ou medida de fiscalização</b> relacionados com a infração (art. 138, parágrafo único). No processo federal, o termo de início exclui a espontaneidade, que se restabelece se não houver novo ato escrito em <b>60 dias</b> (Decreto 70.235/1972, art. 7º, § 2º).</li></ul>
  <h3>Modelo comentado 3 — retenção de 11% e solidariedade</h3>
  <div class="box"><b>Caso.</b> A empresa Gama contratou a Delta para serviços de limpeza mediante <b>cessão de mão de obra</b>; a nota fiscal de março foi de R$ 50.000. Gama não fez a retenção. Em outro contrato, Gama contratou a construtora Épsilon para uma obra, por empreitada total. Quais são as obrigações e responsabilidades de Gama?</div>
  <ul><li><b>Cessão de mão de obra:</b> a contratante deve <b>reter 11%</b> do valor bruto da nota (R$ 5.500) e recolher a importância <b>em nome da empresa cedente</b> até o <b>dia 20 do mês seguinte</b> ao da emissão (Lei 8.212/1991, art. 31). O valor retido é compensado pela cedente com as contribuições sobre a sua folha. Não retendo, a contratante responde pelo valor que deveria ter retido.</li>
  <li><b>Construção civil:</b> o proprietário, o dono da obra ou o incorporador respondem <b>solidariamente</b> com o construtor pelas contribuições previdenciárias da obra, <b>sem benefício de ordem</b> (art. 30, VI), podendo reter importâncias para garantir o cumprimento das obrigações.</li>
  <li>Fecho: duas técnicas diferentes de garantia da arrecadação — <b>retenção na fonte</b> e <b>solidariedade</b>.</li></ul>
  <div class="box">Treine uma discursiva por semana a partir da etapa 3: escolha um tema da tabela, escreva em 40 minutos, à mão, em folha pautada de 30 linhas, e corrija com a lista de conferência do Tópico 2.</div>`,
      links: [['CTN — Lei 5.172/1966 (Planalto)', PL('leis/l5172compilado.htm')], ['Lei 8.212/1991 (Planalto)', PL('leis/l8212cons.htm')], ['Videoaulas: decadência e prescrição tributária', YT('decadência e prescrição tributária súmula 436 STJ discursiva')]] }, [
      { q: 'A sociedade X entregou declaração reconhecendo débito tributário, mas não o pagou. Segundo a Súmula 436 do STJ,', o: ['o Fisco ainda precisa lançar de ofício o débito, sob pena de decadência.', 'a entrega da declaração constitui o crédito tributário, dispensada qualquer outra providência do Fisco.', 'a declaração só interrompe a decadência.', 'o débito só pode ser cobrado após homologação expressa.', 'a declaração equivale à denúncia espontânea.'], a: 1, e: 'Com o crédito constituído pela declaração, passa a correr a prescrição (art. 174).' },
      { q: 'Tributo sujeito a lançamento por homologação, regularmente declarado, foi pago com atraso, sem multa, antes de qualquer procedimento fiscal. Nesse caso,', o: ['há denúncia espontânea, que afasta a multa de mora.', 'não há denúncia espontânea, e a multa de mora é devida.', 'o pagamento é nulo.', 'aplica-se multa de ofício de 75%.', 'há extinção da punibilidade sem pagamento de juros.'], a: 1, e: 'Súmula 360 do STJ.' },
      { q: 'A empresa contratante de serviços executados mediante cessão de mão de obra recebeu nota fiscal de R$ 80.000. A retenção previdenciária devida e o prazo de recolhimento são, respectivamente,', o: ['R$ 8.800, até o dia 20 do mês seguinte ao da emissão da nota, em nome da cedente.', 'R$ 8.800, até o dia 15 do mesmo mês, em nome da contratante.', 'R$ 16.000, até o dia 20 do mês seguinte, em nome da cedente.', 'R$ 3.500, até o dia 10 do mês seguinte.', 'R$ 8.000, até o dia 20 do mês seguinte, em nome da contratante.'], a: 0, e: '11% × 80.000 = 8.800, recolhidos em nome da cedente até o dia 20 do mês seguinte ao da emissão (Lei 8.212, art. 31).' },
      { q: 'Na construção civil, o proprietário da obra responde pelas contribuições previdenciárias da obra', o: ['subsidiariamente, após o esgotamento do patrimônio do construtor.', 'solidariamente com o construtor, sem benefício de ordem.', 'apenas se houver dolo.', 'só na obra pública.', 'em nenhuma hipótese.'], a: 1, e: 'Lei 8.212/1991, art. 30, VI.' }
    ], [
      ['Prescrição de tributo declarado e não pago', 'Crédito constituído pela **declaração** (Súmula 436); prescrição de **5 anos** contados do **vencimento ou da entrega, o que for posterior**; interrupção pelo **despacho que ordena a citação**, retroagindo à propositura.'],
      ['Denúncia espontânea × tributo declarado pago com atraso', '**Denúncia espontânea**: débito **não declarado** + pagamento integral com juros, antes do procedimento. **Declarado e pago a destempo**: sem benefício (Súmula 360); multa de mora devida.'],
      ['Retenção de 11% × solidariedade na construção civil', '**Retenção** (art. 31): contratante retém 11% da nota e recolhe em nome da cedente até o dia 20 do mês seguinte. **Solidariedade** (art. 30, VI): dono da obra responde com o construtor, sem benefício de ordem.']
    ]);
  };

  /* ================= método: prioridades, quadros e fichas ================= */
  window.RFB.metodo = function () {
    var F = DB.flash = DB.flash || [];
    var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
    M.prioTxt = {
      'muito alta': 'IRPF e IRPJ (lucro real e presumido, com as mudanças de 2026 e 2027), PIS/Cofins e a CBS: os tributos que mais rendem questões de cálculo e de letra da lei.',
      'alta': 'Deduções e a reforma do IR da Lei 15.270/2025, CSLL, IPI e Simples Nacional: itens próprios do programa, com 1 ou 2 questões cada.',
      'intermediária': 'Tributação internacional e preços de transferência, IOF, ITR, CIDE e Imposto Seletivo: menos questões, mas não deixe em branco.'
    };
    var P = function (id, l) { for (var i = 0; i < l.length; i += 2) l[i].forEach(function (n) { M.prio[id + ':' + n] = l[i + 1]; }); };
    P('esp', [[1, 3, 4, 7, 10, 11], 'muito alta', [2, 6, 8, 13], 'alta', [5, 9, 12], 'intermediária']);
    P('leg', [[5, 6, 7, 8, 9, 17, 18], 'muito alta', [1, 2, 3, 4, 10, 12, 13, 16], 'alta', [11, 14, 15, 19], 'intermediária']);
    P('adu', [[3, 5, 6, 7, 10], 'muito alta', [1, 4, 8, 9], 'alta', [2, 11], 'intermediária']);
    P('cont', [[3, 6, 9, 10, 11], 'muito alta', [1, 2, 4, 7, 8], 'alta', [5], 'intermediária']);
    M.prioNota = 'Legislação Tributária tem 22 questões de peso 2 para 13 tópicos: conte com 1 a 3 questões por tópico. Direito Tributário e Previdenciário, Legislação Aduaneira e Contabilidade também mostram a prioridade em cada tópico.';

    /* quadros reaproveitados (origem → Receita), sem os que tratam de Município, Câmara, RS ou Banco Central */
    var LOCAL = /Munic|Vereador|Porto Alegre|Lei Orgânica|Câmara Municipal|\bRS\b|gaúch|10\.098|45\.746|29-A|Prefeit|Governador|Banco Central|\bBCB\b|Bacen|ICMS|RICMS|Sefaz/;
    var nome = function (f) { return f.replace(/: qual é a diferença\?$/, ''); };
    var poe = function (k, c) { M.cmp[k] = M.cmp[k] || []; if (!M.cmp[k].some(function (x) { return x[0] === c[0]; })) M.cmp[k].push(c); };
    var copia = function (conc, de, para) {
      var m = DBS[conc] && DBS[conc].metodo, src = m && m.cmp && m.cmp[de];
      if (!src) return;
      src.forEach(function (c) { if (!LOCAL.test(c[0] + ' ' + c[1])) poe(para, cl(c)); });
    };
    ['port:0', 'port:1', 'port:2', 'port:3', 'port:4', 'port:5', 'port:6', 'port:7', 'port:8', 'port:9', 'port:10', 'port:11', 'port:12'].forEach(function (k) { copia('bcb', k, k); });
    for (var r = 0; r <= 11; r++) copia('bcb', 'rlm:' + r, 'rlm:' + r);
    copia('atre', 'rlm:13', 'rlm:12');
    [['const:1', 'atre', 'const:1'], ['const:2', 'bcb', 'adm:1'], ['const:3', 'atre', 'const:3'], ['const:4', 'atre', 'const:4'], ['const:5', 'bcb', 'adm:2'], ['const:6', 'bcb', 'adm:3'], ['const:7', 'atre', 'const:5'],
      ['adm:1', 'atre', 'adm:1'], ['adm:2', 'atre', 'adm:3'], ['adm:3', 'bcb', 'adm:4'], ['adm:4', 'atre', 'adm:2'], ['adm:5', 'bcb', 'adm:5'], ['adm:6', 'bcb', 'adm:6'], ['adm:7', 'bcb', 'etica:3'], ['adm:8', 'sefaz', 'adm:6'], ['adm:9', 'bcb', 'etica:4'], ['adm:10', 'sefaz', 'adm:14'], ['adm:11', 'atre', 'adm:5'], ['adm:14', 'sefaz', 'adm:8'], ['adm:15', 'sefaz', 'adm:10'],
      ['admg:1', 'assess', 'admg:1'], ['admg:2', 'bcb', 'adp:2'], ['admg:3', 'bcb', 'adp:6'], ['admg:3', 'bcb', 'adp:7'], ['admg:4', 'bcb', 'gp:4'], ['admg:4', 'bcb', 'gp:5'], ['admg:5', 'assess', 'admg:5'], ['admg:6', 'bcb', 'esp:1'], ['admg:7', 'assess', 'adp:1'], ['admg:8', 'bcb', 'adp:8'], ['admg:9', 'assess', 'adp:3'], ['admg:9', 'bcb', 'adp:5'], ['admg:11', 'assess', 'afo:3'],
      ['inf:3', 'bcb', 'inf:1'], ['inf:4', 'bcb', 'inf:2'], ['inf:5', 'sefaz', 'inf:5'], ['inf:7', 'sefaz', 'inf:2'], ['inf:8', 'bcb', 'inf:5'], ['inf:9', 'bcb', 'inf:6'], ['inf:11', 'bcb', 'inf:3'],
      ['cont:1', 'atre', 'cont:1'], ['cont:2', 'atre', 'cont:2'], ['cont:3', 'atre', 'cont:5'], ['cont:6', 'atre', 'cont:6'], ['cont:8', 'atre', 'cont:7'], ['cont:10', 'atre', 'cont:3'], ['cont:11', 'atre', 'cont:4']
    ].forEach(function (x) { copia(x[1], x[2], x[0]); });
    for (var l = 1; l <= 11; l++) copia('sefaz', 'leg:' + l, 'leg:' + l);

    /* os cartões "A × B" da Receita (e os herdados) também aparecem nos Quadros */
    F.forEach(function (c) {
      if (!/ × /.test(c.f) || c.cmp || !DB.areas[c.ar]) return;
      if (LOCAL.test(c.f + ' ' + c.v)) return;
      poe(c.ar + ':' + c.t, [nome(c.f), c.v]);
    });

    var NOVOS = {
      'leg:7': [['Lançamento de ofício × por declaração × por homologação', '**Ofício** (art. 149): o Fisco apura sozinho. **Declaração** (art. 147): o sujeito passivo informa e o Fisco lança. **Homologação** (art. 150): o sujeito passivo apura e antecipa o pagamento; o Fisco homologa, expressa ou tacitamente em 5 anos do fato gerador.']],
      'leg:9': [['Decadência × prescrição', '**Decadência**: perda do direito de **lançar** (arts. 150, § 4º, e 173). **Prescrição**: perda do direito de **cobrar** o crédito constituído — 5 anos da constituição definitiva (art. 174). Ambas extinguem o crédito (art. 156, V).']],
      'leg:13': [['Impugnação × recurso voluntário × recurso de ofício', '**Impugnação**: 30 dias da ciência do auto, à DRJ; instaura o litígio. **Recurso voluntário**: 30 dias da decisão de 1ª instância, ao CARF. **Recurso de ofício**: da própria DRJ quando exonera valor acima do limite fixado pelo Ministro.']],
      'leg:17': [['Contribuição da empresa × do segurado empregado', '**Empresa**: 20% sobre a remuneração dos empregados e avulsos (sem teto) + RAT de 1%, 2% ou 3% (× FAP) + 20% sobre a remuneração de contribuintes individuais. **Empregado**: alíquotas progressivas sobre o salário de contribuição, **limitado ao teto**, descontadas pela empresa.']],
      'esp:3': [['Adição × exclusão (lucro real)', '**Adição**: despesa contabilizada não dedutível (multas punitivas, brindes, provisões não dedutíveis) ou receita não contabilizada. **Exclusão**: receita contabilizada não tributável (dividendos de participação avaliada pelo custo, reversão de provisões adicionadas) ou incentivo.']],
      'esp:7': [['PIS/Cofins cumulativo × não cumulativo', '**Cumulativo** (lucro presumido e arbitrado): 0,65% + 3%, **sem créditos**. **Não cumulativo** (lucro real, em regra): 1,65% + 7,6%, **com créditos** sobre insumos, energia, aluguéis, depreciação e outros itens da lei.']],
      'esp:10': [['Não incidência × alíquota zero × redução de 60% (CBS)', '**Não incidência** (art. 6º): fora do campo do tributo (serviços prestados por empregados e administradores, transferência entre estabelecimentos do mesmo contribuinte, alienação de participação societária, fusão, cisão e incorporação, dividendos e JCP). **Alíquota zero**: cesta básica nacional e outros itens listados. **Redução de 60%**: saúde, educação, insumos agropecuários e outros do art. 128.']],
      'adu:3': [['Desembaraço × entrega × revisão aduaneira', '**Desembaraço**: ato que registra a conclusão da conferência. **Entrega**: liberação ao importador, após a prova do ICMS. **Revisão**: verificação **posterior** ao desembaraço, em até **5 anos** do registro da declaração.']],
      'adu:9': [['RTS × RTE × RTU', '**RTS**: remessas postais e encomendas até US$ 3.000 (20% até US$ 50; 60% − US$ 20 acima). **RTE**: bagagem acima da cota (II de 50%). **RTU**: microempresa que importa do Paraguai por via terrestre (alíquota única).']]
    };
    Object.keys(NOVOS).forEach(function (k) { NOVOS[k].forEach(function (c) { poe(k, c); }); });

    /* fichas de legislação */
    var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
    M.ficha['leg:12'] = Fi('LC 225/2026 — Código de Defesa do Contribuinte e devedor contumaz',
      'Direitos e deveres do contribuinte perante as administrações tributárias; programas de conformidade da Receita: **Confia** (conformidade cooperativa), **Sintonia** (estímulo à conformidade) e **Programa OEA**; caracterização do **devedor contumaz** em processo administrativo próprio.',
      'Devedor contumaz federal: inadimplência **substancial** (débitos acima de **R$ 15 milhões** e de **100% do patrimônio conhecido**), **reiterada** (**4 períodos consecutivos ou 6 alternados em 12 meses**) e **injustificada**; **30 dias** para regularizar ou apresentar defesa com efeito suspensivo; bônus de adimplência de **1%** na CSLL paga à vista, até **3%**.',
      '**Injustificada** = ausência de **motivos objetivos** que afastem a contumácia. Só conta o crédito em **situação irregular** (por exemplo, sem patrimônio conhecido que cubra o principal ou sem moratória — art. 11, § 3º). A vedação de novos vínculos com a administração não atinge os vigentes de quem presta **serviço público essencial** ou opera **infraestrutura crítica** (art. 13, § 1º).',
      'Devedor contumaz (art. 13): impedimento de fruir **benefícios fiscais** (inclusive remissão e anistia) e de usar prejuízo fiscal e base negativa da CSLL para quitar tributos; de participar de **licitações** e formar vínculos com a administração; de propor ou prosseguir em **recuperação judicial**; **inaptidão** da inscrição no cadastro; nos crimes dos arts. 168-A e 337-A do CP, **não se extingue a punibilidade** pelo pagamento quando o devedor contumaz estiver definitivamente declarado e inscrito no Cadin.',
      '"substancial, reiterada e injustificada"; "4 consecutivos" × "6 alternados"; Confia (grandes contribuintes, cooperação) × Sintonia (classificação de todos os contribuintes).');
    M.ficha['leg:13'] = Fi('Decreto 70.235/1972 — processo administrativo fiscal federal',
      'Lançamento por **Auditor-Fiscal** (auto de infração ou notificação de lançamento). Julgamento em 1ª instância pelas **DRJ** (órgãos colegiados da Receita) e em 2ª instância pelo **CARF**; recurso especial à **CSRF**.',
      'Termo de início exclui a espontaneidade; ela se restabelece após **60 dias** sem ato escrito que dê prosseguimento; **impugnação em 30 dias**; **recurso voluntário em 30 dias**; **recurso especial em 15 dias**; **embargos de declaração em 5 dias**.',
      'Não se conhece de matéria não impugnada (preclusão), salvo exceções; provas documentais na impugnação, salvo motivo de força maior, fato ou direito superveniente ou contraposição a fatos trazidos depois (art. 16, § 4º). O CARF não afasta lei por inconstitucionalidade.',
      'Empate no CARF: **voto de qualidade** do presidente da turma (Lei 14.689/2023), com exclusão das multas e cancelamento da representação fiscal para fins penais quando resolvido dessa forma a favor da Fazenda.',
      '"30 dias" (impugnação e recurso voluntário) × "15 dias" (recurso especial) × "5 dias" (embargos); DRJ (1ª instância) × CARF (2ª instância); impugnação suspende a exigibilidade (CTN, art. 151, III).');
    M.ficha['leg:17'] = Fi('Lei 8.212/1991 — custeio da seguridade social',
      'Competência da **Receita Federal** para arrecadar, fiscalizar e cobrar as contribuições (Lei 11.457/2007). A empresa desconta e recolhe as contribuições dos segurados a seu serviço (art. 30, I).',
      'Empresa: **20%** sobre a folha + **RAT 1%, 2% ou 3%** (× FAP de 0,5 a 2) + **20%** sobre contribuintes individuais (art. 22); empregador doméstico **8% + 0,8%** (art. 24); produtor rural pessoa física **1,2% + 0,1%** da receita (art. 25); agroindústria **2,5% + 0,1%** (art. 22-A); recolhimento até o **dia 20** do mês seguinte (contribuinte individual e facultativo: **dia 15**).',
      'Clubes de futebol profissional: **5% da receita bruta** de espetáculos e patrocínios, no lugar dos 20% (art. 22, § 6º). Desconto presumido: o desconto da contribuição do segurado presume-se feito (art. 33, § 5º).',
      'Não recolher, no prazo, contribuição descontada dos segurados: crime de **apropriação indébita previdenciária** (CP, art. 168-A); suprimir ou reduzir contribuição mediante omissão em folha ou GFIP: **sonegação** (art. 337-A).',
      '"dia 20" (empresa) × "dia 15" (contribuinte individual e facultativo); RAT "1%, 2% ou 3%" × FAP "0,5 a 2"; solidariedade da construção civil "sem benefício de ordem".');
    M.ficha['esp:10'] = Fi('LC 214/2025 — CBS (e IBS): incidência, base e sujeitos',
      'CBS: tributo da **União** administrado pela Receita; IBS: Estados, DF e Municípios, pelo **Comitê Gestor**. Contribuintes: fornecedores habituais; plataformas digitais respondem nas operações que intermediam (art. 22); adquirente responde se não usar o split payment ou pagar fora dele (art. 36).',
      '2026: CBS **0,9%** e IBS **0,1%**, compensáveis com PIS/Cofins (arts. 343 a 348); ressarcimento de créditos em **30, 60 ou 180 dias** conforme o caso (art. 39); créditos aproveitados em até **5 anos** (art. 54); cashback de **100%** da CBS em gás de cozinha, energia, água, esgoto e telecomunicações (art. 118).',
      'Fora da base: o próprio IBS e a CBS, o IPI, descontos incondicionais, reembolsos e, até 2032, ICMS, ISS, PIS e Cofins; o **Imposto Seletivo integra** a base (art. 12). Não contribuintes: condomínio edilício, consórcio, SCP, nanoempreendedor e certos fundos, salvo opção (art. 26).',
      'Bens de uso e consumo pessoal não dão crédito (art. 57). Débitos não pagos no split payment podem ser cobrados do adquirente.',
      '"redução de 30%" (profissões regulamentadas, art. 127) × "redução de 60%" (art. 128) × "alíquota zero" (cesta básica, art. 125); "não incidência" × "isenção".');
    M.ficha['adu:3'] = Fi('Regulamento Aduaneiro — despacho de importação, abandono e revisão',
      'Despacho pela **Receita**, com base na declaração registrada no Siscomex (DI ou **Duimp**); conferência aduaneira por Auditor-Fiscal; seleção parametrizada para os **canais verde, amarelo, vermelho e cinza**.',
      'Início do despacho em até **90 dias** da descarga (zona primária), **45 dias** após o prazo de permanência em zona secundária e **90 dias** do aviso de chegada da remessa postal (art. 546); **revisão aduaneira em 5 anos** do registro (art. 638).',
      'Abandono (art. 642): também **45 dias** após o entreposto ou da chegada da bagagem, **60 dias** da notificação e despacho **interrompido por 60 dias**; o importador pode iniciar o despacho antes da aplicação do perdimento, pagando tributos e despesas.',
      'Mercadoria abandonada: **perdimento**. Classificação NCM incorreta: **multa de 1%** do valor aduaneiro (mínimo R$ 500). Sem licença de importação: **30%**.',
      '"desembaraço" (conclusão da conferência) × "entrega" (após o ICMS); "amarelo" (documental) × "vermelho" (físico) × "cinza" (procedimento especial).');
    M.ficha['adu:10'] = Fi('DL 1.455/1976 (com a Lei 14.651/2023), DL 37/1966 e RA — infrações e perdimento',
      'Pena de perdimento aplicada por **Auditor-Fiscal**, em auto de infração com termo de apreensão; julgamento em **duas instâncias** na Receita desde a Lei 14.651/2023.',
      '**Impugnação em 20 dias**; **recurso à 2ª instância em 20 dias**; procedimento simplificado para mercadoria de **menos de US$ 500** em certas hipóteses; cessão de nome: **10%** da operação (mínimo **R$ 5.000**); preço declarado divergente: **100% da diferença**.',
      'Mercadoria não localizada, consumida ou revendida: o perdimento **converte-se em multa equivalente ao valor aduaneiro**. A destinação da mercadoria pode ser autorizada após a revelia ou a decisão de 1ª instância desfavorável.',
      'Perdimento da mercadoria (e do veículo, nas hipóteses legais); multas de 1%, 30%, 100% da diferença e R$ 5.000 por falta de informação de carga; sanções a intervenientes: advertência, suspensão, cancelamento ou cassação.',
      '"20 dias" (perdimento) × "30 dias" (impugnação do PAF comum); "multa equivalente ao valor aduaneiro" × "multa de 10% (cessão de nome)"; descaminho (tributo iludido) × contrabando (mercadoria proibida).');

    /* quadros viram cartões */
    var ja = {}; F.forEach(function (c) { ja[c.ar + ':' + c.t + ':' + c.f] = 1; });
    Object.keys(M.cmp).forEach(function (k) {
      if (!M.cmp[k].length) { delete M.cmp[k]; return; }
      var p = k.split(':');
      M.cmp[k].forEach(function (c) { if (!ja[k + ':' + c[0]] && !ja[k + ':' + c[0] + ': qual é a diferença?']) F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
    });

    F.push({ ar: 'esp', t: 1, f: 'Receita Federal: o que cai em Legislação Tributária?', v: '**22 questões** (peso 2 = 44 pontos): IR da pessoa física e jurídica (real, presumido, arbitrado, exterior e preços de transferência), CSLL, PIS/Cofins, IPI, IOF, ITR, CIDE-Combustíveis, **CBS e Imposto Seletivo** (LC 214/2025) e Simples Nacional.', ex: 0 });
    F.push({ ar: 'adu', t: 1, f: 'Receita Federal: o que cai em Legislação Aduaneira?', v: '**22 questões** (peso 2 = 44 pontos): jurisdição, controle de cargas, despacho de importação e exportação, regimes especiais e áreas especiais, II, IE e demais tributos, RTS/RTE/RTU, infrações e perdimento, facilitação (AFC, Quioto, OEA).', ex: 0 });
  };

  /* ================= podcasts (buscas no Spotify), textos herdados e ordem dos tópicos ================= */
  window.RFB.pod = function () {
    var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
    var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };
    var P = {
      ing: { 1: [B('english reading comprehension tips'), B('inglês instrumental para concursos')], 2: [B('false cognates english portuguese'), B('phrasal verbs english')], 3: [B('english linking words'), B('discourse markers english')], 4: [B('english modal verbs'), B('english conditionals')], 5: [B('english inference reading'), B('the economist podcast')] },
      inf: {
        1: [B('data analytics basics'), B('análise de dados para iniciantes')], 2: [B('governança de dados'), B('qualidade de dados')], 3: [B('banco de dados relacional'), B('modelagem de dados')], 4: [B('SQL para iniciantes'), B('NoSQL')],
        5: [B('python para dados pandas'), B('linguagem R estatística')], 6: [B('git e github'), B('controle de versão')], 7: [B('big data'), B('computação em nuvem')], 8: [B('machine learning'), B('inteligência artificial')],
        9: [B('IA generativa'), B('engenharia de prompt')], 10: [B('ética na inteligência artificial'), B('IA no setor público')], 11: [B('segurança da informação'), B('LGPD')]
      },
      cont: {
        1: [B('contabilidade para concursos'), B('estrutura conceitual contábil')], 2: [B('escrituração contábil'), B('SPED contábil')], 3: [B('contabilidade de estoques'), B('operações com mercadorias')], 4: [B('ajuste a valor presente'), B('operações financeiras contabilidade')],
        5: [B('folha de pagamento contabilização'), B('encargos sociais')], 6: [B('ativo imobilizado'), B('impairment')], 7: [B('depreciação contábil'), B('amortização e exaustão')], 8: [B('provisões e passivos contingentes'), B('CPC 25')],
        9: [B('destinação do resultado'), B('reservas de lucros dividendos')], 10: [B('balanço patrimonial e DRE'), B('demonstrações contábeis')], 11: [B('demonstração dos fluxos de caixa'), B('DVA demonstração do valor adicionado')]
      },
      leg: {
        1: [B('princípios tributários'), B('competência tributária')], 2: [B('imunidades tributárias'), B('direito tributário para concursos')], 3: [B('espécies tributárias'), B('contribuições especiais')], 4: [B('legislação tributária CTN'), B('interpretação e integração da legislação tributária')],
        5: [B('obrigação tributária'), B('fato gerador')], 6: [B('responsabilidade tributária'), B('denúncia espontânea')], 7: [B('lançamento tributário'), B('crédito tributário')], 8: [B('suspensão da exigibilidade do crédito tributário'), B('compensação tributária')],
        9: [B('decadência e prescrição tributária'), B('prescrição intercorrente execução fiscal')], 10: [B('garantias e privilégios do crédito tributário'), B('administração tributária sigilo fiscal')], 11: [B('reforma tributária'), B('IBS e CBS')],
        12: [B('código de defesa do contribuinte'), B('devedor contumaz')], 13: [B('processo administrativo fiscal'), B('CARF voto de qualidade')],
        14: [B('seguridade social'), B('previdência social')], 15: [B('regime geral de previdência social'), B('previdência complementar')], 16: [B('segurados do INSS'), B('carência e qualidade de segurado')],
        17: [B('contribuição previdenciária patronal'), B('RAT FAP')], 18: [B('retenção de 11% INSS'), B('salário de contribuição')], 19: [B('apropriação indébita previdenciária'), B('sonegação de contribuição previdenciária')]
      },
      esp: {
        1: [B('imposto de renda pessoa física'), B('imposto de renda como funciona')], 2: [B('isenção do imposto de renda até 5 mil'), B('declaração do imposto de renda')], 3: [B('lucro real'), B('planejamento tributário')], 4: [B('lucro presumido'), B('regimes tributários empresas')],
        5: [B('preços de transferência'), B('tributação internacional')], 6: [B('CSLL'), B('tributação de bancos')], 7: [B('PIS e Cofins'), B('créditos de PIS e Cofins')], 8: [B('IPI imposto sobre produtos industrializados'), B('indústria e tributação')],
        9: [B('IOF'), B('ITR imposto territorial rural')], 10: [B('CBS contribuição sobre bens e serviços'), B('reforma tributária do consumo')], 11: [B('split payment'), B('não cumulatividade reforma tributária')],
        12: [B('imposto seletivo'), B('imposto do pecado')], 13: [B('simples nacional'), B('MEI e simples nacional')]
      },
      adu: {
        1: [B('comércio exterior'), B('receita federal aduana')], 2: [B('logística internacional'), B('transporte marítimo de cargas')], 3: [B('despacho aduaneiro de importação'), B('Duimp portal único')], 4: [B('exportação passo a passo'), B('DU-E exportação')],
        5: [B('regimes aduaneiros especiais'), B('admissão temporária')], 6: [B('drawback'), B('zona franca de manaus')], 7: [B('imposto de importação'), B('valoração aduaneira')], 8: [B('tributos na importação'), B('imposto de exportação')],
        9: [B('remessa conforme'), B('cota de bagagem receita federal')], 10: [B('pena de perdimento'), B('contrabando e descaminho')], 11: [B('operador econômico autorizado'), B('facilitação do comércio OMC')]
      },
      rlm: { 13: [B('probabilidade condicional teorema de bayes'), B('estatística para concursos')], 14: [B('distribuição normal'), B('distribuição binomial')], 15: [B('intervalo de confiança'), B('amostragem estatística')], 16: [B('teste de hipóteses valor-p'), B('estatística inferencial')], 17: [B('regressão linear'), B('correlação estatística')] },
      red: { 1: [B('discursiva concurso fiscal'), B('prova discursiva FGV')], 2: [B('como escrever resposta discursiva'), B('fundamentação jurídica')], 3: [B('decadência e prescrição tributária'), B('responsabilidade tributária')] }
    };
    Object.keys(P).forEach(function (ar) {
      var A = DB.areas[ar]; if (!A) return;
      A.topicos.forEach(function (t) {
        var l = P[ar][parseInt(t.t, 10)]; if (!l) return;
        t.links = (t.links || []).filter(function (x) { return !/open\.spotify\.com/.test(x[1]); }).concat(l);
      });
    });

    /* cartões e textos herdados de outros concursos */
    DB.flash = DB.flash.filter(function (c) { return !/^(ATRE|IMA\/SC|IRGA|AFRE|Sefaz|Câmara|CMPA|Banco Central)\b/.test(c.f) && !/Porto Alegre|Lei Orgânica|Vereador|10\.098|45\.746/.test(c.f + ' ' + c.v); });
    DB.flash = DB.flash.filter(function (c) { return !/^FCC: (como é a prova|o que cai)/.test(c.f); });
    DB.flash.forEach(function (c) {
      c.f = c.f.replace(/^FCC: /, '');
      c.v = c.v.replace(' No Município: Legislativo 6%, Executivo 54%.', ' Na União: Executivo 40,9%, Judiciário 6%, Legislativo (com o TCU) 2,5% e MPU 0,6%.');
    });
    var TROCA = [['Questões de resumo (muito comuns na FURB)', 'Questões de resumo (muito comuns em provas de concurso)'], ['Na FURB, a pergunta costuma ser', 'Em muitas bancas, a pergunta costuma ser'],
      ['Pegadinha FURB:', 'Pegadinha comum:'], ['Questão típica FURB:', 'Questão típica:'], [' Foi exatamente o que a FURB cobrou em 2024.', ' É um modelo frequente em provas.'],
      [' (Cobrado literalmente pela FURB em 2024.)', ' (Já cobrado literalmente em prova.)'], ['https://irga.rs.gov.br/concursos', EDITAL],
      ['Pegadinha FCC:', 'Pegadinha comum:'], ['Questão típica FCC:', 'Questão típica:'], ['Pegadinha da FCC:', 'Pegadinha comum:'], ['a FCC costuma', 'as bancas costumam'], ['A FCC costuma', 'As bancas costumam'], ['A FCC adora', 'As bancas adoram'], ['a FCC adora', 'as bancas adoram'], ['pela FCC', 'em provas'], ['da FCC', 'de provas'], ['na FCC', 'em provas'], ['Propriedades que a FCC cobra', 'Propriedades que as bancas cobram'],
      ['O IMA publicou o edital.', 'A Receita Federal publicou o edital.'], ['O Banco Central publicou o edital.', 'A Receita Federal publicou o edital.'], ['sigla (IMA, CAR)', 'sigla (RFB, LGPD)'], ['sigla (BCB, LGPD)', 'sigla (RFB, LGPD)'],
      ['<h3>Complementos para o BCB: convenções, equivalência de capitais e descontos</h3>', '<h3>Complementos: convenções, equivalência de capitais e descontos</h3>'],
      [' — a Constituição do RS é de 3/10/1989', ''],
      ['<li><b>Constituição do RS</b> (art. 58): proposta de 1/3 dos Deputados, do Governador, de <b>mais de um quinto das Câmaras Municipais</b> ou de iniciativa popular; dois turnos, <b>3/5</b> dos membros da Assembleia; promulgação pela <b>Mesa da Assembleia</b>.</li>', ''],
      ['<li>No RS, a Taxa Única de Serviços Judiciais <b>não é devida</b> em habeas corpus e habeas data (Lei 14.634/2014, art. 6º).</li>', ''],
      [' (§ 3º; no RS, art. 16 da Constituição Estadual)', ' (§ 3º)'],
      [' — e "custas dos serviços forenses" (concorrente) explica por que o RS legisla sobre a sua Taxa Única de Serviços Judiciais.</li>', '; "custas dos serviços forenses" é competência legislativa concorrente.</li>'],
      ['(CF, arts. 70 a 75; no RS, o TCE-RS)', '(CF, arts. 70 a 75)'],
      ['<li>Em Porto Alegre, a Lei Orgânica já garante o direito de informação (arts. 22 e 104 — resposta em 30 dias), a publicação mensal da execução orçamentária (art. 119) e a das despesas com publicidade (art. 125).</li>', ''],
      ['Ex.: <b>IMA</b>, IBAMA, ICMBio, INSS.', 'Ex.: <b>INSS</b>, IBAMA, ICMBio, Banco Central.']];
    var IMA = /\n?\s*<li><b>IMA\/SC<\/b>:[^]*?<\/li>/;
    DB.flash.forEach(function (c) { TROCA.forEach(function (r) { c.v = c.v.split(r[0]).join(r[1]); }); });
    DB.ordem.forEach(function (id) {
      DB.areas[id].topicos.forEach(function (t) {
        TROCA.forEach(function (r) { t.html = t.html.split(r[0]).join(r[1]); });
        t.html = t.html.replace(IMA, '');
        (t.links || []).forEach(function (l) { if (typeof l[1] === 'string') l[1] = l[1].replace(/ (FUNDATEC|FCC|FURB)$/, ' FGV').replace(/%20(FUNDATEC|FCC|FURB)$/, '%20FGV'); });
      });
      DB.areas[id].topicos.sort(function (x, y) { return parseInt(x.t, 10) - parseInt(y.t, 10); });
    });
  };
})();
