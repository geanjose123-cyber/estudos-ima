/* Câmara de Porto Alegre — Redação Oficial (Português, tópico 12), área de Redação (prova discursiva),
   método (prioridades e quadros comparativos) e as buscas de podcasts. No fim, os tópicos ficam em ordem numérica. */
(function () {
  var AT = window.ATRE, cl = AT.cl;

  /* ================= Português 12 e Redação ================= */
  window.CMPA.red = function (v) {
    var ass = v === 'assess', nova = AT.nova;
    var MR = ['Manual de Redação da Presidência da República (3ª ed., 2018)', 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf'];

    nova('port', { t: '12. Redação Oficial: ata, memorando e ofício (padrão ofício) e atos administrativos', html: `
  <div class="box">Item 6 do programa de Português dos dois cargos: <b>Redação oficial — Ata; Atos Administrativos; Memorando; Ofício</b>. A base é o Manual de Redação da Presidência da República (3ª edição, 2018), que a FCC usa como referência.</div>
  <h3>Atributos da redação oficial</h3>
  <p><b>Clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização</b> e uso da <b>norma-padrão</b>. A impessoalidade decorre do fato de quem comunica ser sempre o serviço público, do destinatário ser o público ou outro órgão e do caráter impessoal do assunto. Evitam-se jargões, gírias, adjetivação excessiva e opiniões pessoais.</p>
  <h3>Padrão ofício</h3>
  <p>Na 3ª edição do Manual, <b>aviso, memorando e ofício</b> passaram a ter <b>uma única forma, o ofício</b>, mantida a nomenclatura "memorando" quando o órgão quiser identificar a comunicação <b>interna</b> (entre unidades do mesmo órgão) — que é como os editais ainda a cobram.</p>
  <div class="tw"><table><tr><th>Parte</th><th>Como fica</th></tr>
  <tr><td>Cabeçalho</td><td>nome do órgão (e, se for o caso, da unidade), centralizado, no topo da primeira página</td></tr>
  <tr><td>Identificação do expediente</td><td>tipo e número do documento, ano e sigla do órgão e da unidade: <b>OFÍCIO Nº 25/2027/DL/CMPA</b>, alinhado à esquerda</td></tr>
  <tr><td>Local e data</td><td>por extenso, alinhado à direita: <b>Porto Alegre, 2 de fevereiro de 2027.</b></td></tr>
  <tr><td>Endereçamento</td><td>vocativo de endereçamento, nome, cargo e endereço: <b>A Sua Excelência o Senhor</b> (para V. Exa.) ou <b>Ao Senhor</b> (para V. Sa.)</td></tr>
  <tr><td>Assunto</td><td>resumo do teor, em poucas palavras: <b>Assunto: Encaminhamento do relatório anual.</b></td></tr>
  <tr><td>Texto</td><td>vocativo ("Senhor Presidente,"), introdução (com o objetivo, sem "Tenho a honra de" ou "Venho por meio deste"), desenvolvimento e conclusão. No mero encaminhamento, informa-se o documento encaminhado (tipo, data, origem, assunto).</td></tr>
  <tr><td><b>Fecho</b></td><td><b>Respeitosamente,</b> para autoridades de hierarquia <b>superior</b>; <b>Atenciosamente,</b> para a mesma hierarquia, hierarquia inferior e demais casos</td></tr>
  <tr><td>Assinatura</td><td>nome e cargo de quem assina, sem linha para a assinatura</td></tr>
  <tr><td>Numeração das páginas</td><td>obrigatória a partir da segunda página</td></tr></table></div>
  <h3>Ata</h3>
  <ul><li><b>Registro fiel e resumido</b> das ocorrências, discussões e deliberações de uma reunião, sessão ou assembleia — na Câmara, as atas das sessões e das reuniões de comissão.</li>
  <li>Conteúdo: data, hora e local (por extenso), presentes, quem preside e quem secretaria, pauta (ordem do dia), deliberações e encerramento; assinada pelo presidente e pelo secretário (ou pelos presentes).</li>
  <li>Forma tradicional (livro): texto <b>contínuo, sem parágrafos e sem espaços em branco</b>, números <b>por extenso</b>, verbos no <b>pretérito perfeito</b>, sem rasuras. Erros: <b>"digo"</b>, durante a redação; <b>"em tempo"</b>, depois de lavrada.</li></ul>
  <h3>Atos administrativos (documentos)</h3>
  <div class="tw"><table><tr><th>Ato</th><th>O que é</th></tr>
  <tr><td><b>Decreto</b></td><td>ato privativo do <b>chefe do Executivo</b> (Prefeito): regulamenta leis (decreto regulamentar) ou dispõe sobre organização, nos limites da CF. (O <b>decreto legislativo</b> é da Câmara.)</td></tr>
  <tr><td><b>Portaria</b></td><td>ato de autoridades <b>abaixo do chefe do Executivo</b> (Secretários, Presidente da Câmara, diretores): designações, instruções, abertura de sindicância</td></tr>
  <tr><td><b>Resolução</b></td><td>ato de <b>órgão colegiado</b> (na Câmara, do Plenário ou da Mesa), sobre matéria de sua competência</td></tr>
  <tr><td><b>Instrução normativa / ordem de serviço / circular</b></td><td>orientam a execução de leis e regulamentos; determinações internas; comunicação igual a vários destinatários</td></tr>
  <tr><td><b>Despacho</b></td><td>decisão ou encaminhamento da autoridade em processo ou expediente</td></tr>
  <tr><td><b>Parecer</b></td><td>opinião técnica ou jurídica fundamentada sobre matéria submetida: <b>ementa, relatório, fundamentação (análise) e conclusão</b></td></tr>
  <tr><td><b>Requerimento</b></td><td>pedido formal a autoridade competente, com a identificação do requerente e fecho "Nestes termos, pede deferimento."</td></tr>
  <tr><td><b>Atestado × certidão</b></td><td>atestado declara fato ou situação, em geral <b>transitória</b>, de que se tem conhecimento; certidão <b>transcreve</b> o que consta de registros e assentamentos (fato <b>permanente</b>)</td></tr>
  <tr><td><b>Edital / alvará</b></td><td>edital: aviso oficial público (convocações, concursos, licitações); alvará: licença ou autorização dada pela autoridade</td></tr></table></div>`,
      links: [MR, ['Videoaulas: Redação Oficial para concursos', YT('redação oficial manual da presidência padrão ofício concurso')]] }, [
      { q: 'Segundo o Manual de Redação da Presidência da República (3ª edição), o fecho "Respeitosamente," deve ser empregado nas comunicações dirigidas a autoridades', o: ['de mesma hierarquia.', 'de hierarquia inferior.', 'de hierarquia superior.', 'estrangeiras, apenas.', 'de qualquer hierarquia, indistintamente.'], a: 2, e: '"Respeitosamente," é para autoridades de hierarquia superior; "Atenciosamente," para as de mesma hierarquia, de hierarquia inferior e demais casos.' },
      { q: 'Na 3ª edição do Manual de Redação da Presidência da República, o aviso, o memorando e o ofício', o: ['continuam a ter diagramações distintas e obrigatórias.', 'passaram a ter uma forma única de diagramação, denominada padrão ofício, e a ser tratados como ofício.', 'foram extintos e substituídos pelo e-mail.', 'só podem ser assinados pelo chefe do Executivo.', 'dispensam a identificação do expediente.'], a: 1, e: 'O padrão ofício unificou a forma dessas comunicações. O memorando continua a designar, na prática de muitos órgãos e nos editais, a comunicação interna entre unidades.' },
      { q: 'Na redação de uma ata em livro próprio, segundo a forma tradicional, o erro percebido durante a redação deve ser corrigido com a expressão', o: ['"em tempo".', '"digo".', '"errata".', '"ad referendum".', '"sem efeito".'], a: 1, e: '"Digo" corrige o erro no próprio curso da redação; "em tempo" é usado para retificar depois que a ata foi lavrada. A ata não admite rasuras nem espaços em branco.' },
      { q: 'O ato administrativo expedido por autoridade de nível inferior ao do chefe do Poder Executivo, como um Secretário Municipal, para designar servidores, baixar instruções ou instaurar sindicância, é a', o: ['portaria.', 'lei delegada.', 'medida provisória.', 'resolução do Plenário.', 'decreto regulamentar.'], a: 0, e: 'Portaria é ato de autoridades abaixo do chefe do Executivo. O decreto é privativo do chefe do Executivo; a resolução, de órgão colegiado.' },
      { q: 'Documento que transcreve, a pedido do interessado, aquilo que consta de livros, processos ou assentamentos de uma repartição denomina-se', o: ['atestado.', 'certidão.', 'declaração de vontade.', 'parecer.', 'despacho.'], a: 1, e: 'A certidão reproduz o que consta dos registros (fato permanente). O atestado declara um fato ou situação de que a autoridade tem conhecimento, em geral transitório.' },
      { q: 'No padrão ofício, a identificação do expediente adequada é', o: ['Ofício número vinte e cinco, de 2027.', 'OFÍCIO Nº 25/2027/DL/CMPA', 'Of. 25 — Câmara — 2027 — urgente', 'Memo/2027 nº 25 — Prezado Senhor', 'Nº 25/OFÍCIO/2027/Excelentíssimo'], a: 1, e: 'A identificação traz o tipo (em maiúsculas), o número, o ano e as siglas do órgão e da unidade, alinhada à esquerda.' },
      { q: 'O parecer, como documento oficial, compõe-se tradicionalmente de', o: ['vocativo, assunto e fecho, apenas.', 'ementa, relatório, fundamentação e conclusão.', 'cabeçalho e assinatura, apenas.', 'introdução e pedido de deferimento.', 'termo de abertura e termo de encerramento.'], a: 1, e: 'O parecer resume a matéria (ementa), expõe o caso (relatório), analisa-o (fundamentação) e opina (conclusão). "Nestes termos, pede deferimento" é fecho de requerimento.' },
      { q: 'Assinale a alternativa que apresenta introdução adequada a um ofício, segundo o Manual de Redação da Presidência da República.', o: ['"Tenho a honra de encaminhar a Vossa Senhoria o relatório..."', '"Venho, por meio deste, encaminhar o relatório..."', '"Encaminho a Vossa Senhoria o relatório anual da Diretoria Legislativa, para conhecimento."', '"Cumpre-me levar ao conhecimento de V. Sa., com os protestos de estima e consideração..."', '"Pelo presente, vimos mui respeitosamente encaminhar..."'], a: 2, e: 'O Manual recomenda introdução direta, com o objetivo da comunicação, evitando fórmulas como "Tenho a honra de", "Venho por meio deste" e "Cumpre-me informar".' }
    ], [
      ['Fecho no padrão ofício', '"Respeitosamente," para hierarquia superior; "Atenciosamente," para mesma hierarquia, inferior e demais casos.'],
      ['Endereçamento', '"A Sua Excelência o Senhor" (para V. Exa.) e "Ao Senhor" (para V. Sa.).'],
      ['Ata: correções', '"Digo" durante a redação; "em tempo" depois de lavrada. Sem parágrafos, sem rasuras, números por extenso.'],
      ['Atestado × certidão', 'Atestado: declara fato ou situação (transitória). Certidão: transcreve registros (permanente).']
    ]);

    /* ---------- área Redação ---------- */
    var temaMeu = ass ? 'A importância da educação política para o exercício da cidadania — com os aspectos (1) a legislação positiva frente às demandas sociais e (2) o papel do Legislativo municipal no processo de desenvolvimento local'
      : 'As formas de ampliação da participação social no desenvolvimento democrático por meio de tecnologias — com os aspectos (1) as práticas legislativas que coíbem o abuso e asseguram a liberdade de expressão e (2) "deve existir, e qual é, o limite da tecnologia para a democracia?"';
    var temaOutro = ass ? 'Assistente: participação social no desenvolvimento democrático por meio de tecnologias' : 'Assessor: a importância da educação política para o exercício da cidadania';
    nova('red', { t: '1. As regras da redação e o espelho de correção', html: `
  <h3>O que o edital de 2022 exigiu (e a FCC costuma repetir)</h3>
  <ul><li>Texto <b>dissertativo-argumentativo</b> sobre tema atual, com <b>20 a 30 linhas</b> no corpo, <b>título</b> obrigatório, à mão, com caneta preta.</li>
  <li>Peso: <b>30% da nota final</b> (objetiva 70%). Só são corrigidas as redações dos mais bem classificados na objetiva: em 2022, os ${ass ? '100' : '300'} primeiros (mais as cotas).</li>
  <li>O <b>título não é avaliado</b> no critério de tema: o tema tem de estar no <b>corpo</b> do texto.</li></ul>
  <h3>Nota zero (edital 2022, item 8.2.11)</h3>
  <p>Fuga ao <b>tema ou ao gênero</b>; <b>identificação</b> (nome, rubrica, sinal, iniciais); em branco; texto não articulado verbalmente; outra língua; letra ilegível; texto fora do espaço; cópia predominante da coletânea; anulação proposital; <b>ausência de proposta de intervenção</b> na conclusão; <b>menos de 20 linhas</b> (sem contar o título).</p>
  <h3>Espelho de correção de 2022</h3>
  <div class="tw"><table><tr><th>Critério</th><th>Pontos</th><th>O que vale</th></tr>
  <tr><td><b>Conteúdo</b></td><td><b>50</b></td><td>abordar <b>plenamente</b> o tema e <b>os dois aspectos</b> pedidos; capacidade argumentativa, originalidade e criatividade. Faixas: excelente 50; muito bom 37,5; bom 25 (só um aspecto, ou argumentos de senso comum); satisfatório 12,5; insatisfatório 0</td></tr>
  <tr><td><b>Estrutura</b></td><td><b>30</b></td><td>título que <b>sintetize</b> tema e argumento; introdução com o <b>ponto de vista</b> do candidato; desenvolvimento com <b>tese</b> e argumentos que a comprovem; conclusão-síntese com <b>ao menos uma proposta de solução</b>. Faixas: 30; 22,5; 15; 7,5; 0</td></tr>
  <tr><td><b>Expressão</b></td><td><b>20</b></td><td>norma-padrão: adequação vocabular, pontuação, sintaxe, concordância e regência, ortografia e acentuação. Até 2 erros: 20 a 19; 3 a 4: 18 a 17; ... ; mais de 20 erros: 0 (cerca de 1 ponto por erro)</td></tr></table></div>
  <h3>Os temas de 2022</h3>
  <ul><li><b>Este cargo:</b> ${temaMeu}.</li>
  <li><b>O outro cargo:</b> ${temaOutro}.</li></ul>
  <p class="muted">Repare no padrão: tema ligado à <b>democracia, à cidadania e ao papel do Legislativo</b>, com <b>dois aspectos obrigatórios</b>. Quem trata só de um cai para "bom" (25 de 50) no conteúdo. Com a FCC, o formato pode mudar: confira o novo edital (número de linhas, critérios e quantos são corrigidos).</p>`,
      links: [['Espelho de correção 2022 — ' + (ass ? 'Assessor' : 'Assistente') + ' (Legalle)', 'https://cdn.legalleconcursos.com.br/edital/102/2081/' + (ass ? '17b5891c94b5c90607a041cd33b8ad0d' : '679c3a2bcfda8162815bafa4e0e7b7d5') + '.pdf'],
        ['Edital 01/2022 (Legalle)', 'https://cdn.legalleconcursos.com.br/edital/102/2081/b550c985a87bc81173e0cb54ad42547c.pdf'], ['Temas de redação da FCC (busca)', G('FCC tema redação discursiva concurso câmara assembleia legislativa')]] }, [
      { q: 'Segundo o edital de 2022 do concurso da Câmara Municipal de Porto Alegre, recebe nota zero a redação que', o: ['tiver 25 linhas no corpo do texto.', 'não apresentar, na conclusão, ao menos uma proposta de intervenção.', 'usar primeira pessoa do plural.', 'tiver título com mais de cinco palavras.', 'citar dados estatísticos.'], a: 1, e: 'A ausência de proposta de intervenção (solução para o problema discutido) gera nota zero (item 8.2.11, j). Também zeram fuga ao tema, identificação e texto com menos de 20 linhas.' },
      { q: 'No espelho de correção de 2022, um texto que desenvolve bem o tema, mas aborda apenas um dos dois aspectos exigidos, com argumentos próximos do senso comum, foi classificado, no critério Conteúdo, como', o: ['excelente (50 pontos).', 'muito bom (37,5 pontos).', 'bom (25 pontos).', 'insatisfatório (0 ponto), sempre.', 'nota zero na redação inteira.'], a: 2, e: 'Apenas um aspecto, com argumentos razoáveis: "bom" (25 de 50). Para "excelente", é preciso tratar os dois aspectos com argumentos qualificados e um conjunto lógico.' },
      { q: 'Na correção da redação prevista no edital de 2022, o título', o: ['é dispensável.', 'é obrigatório, mas não é considerado na avaliação do tema, que só se aprecia pelo corpo do texto.', 'conta como uma das 20 linhas mínimas.', 'deve repetir literalmente o tema proposto.', 'vale 10 pontos no critério Conteúdo.'], a: 1, e: 'A redação deve ter título (critério Estrutura), mas ele não conta para o tema (item 8.2.12) nem para o mínimo de 20 linhas.' },
      { q: 'No critério Expressão do espelho de 2022, um texto com 9 erros ou inadequações de norma-padrão recebe', o: ['20 pontos.', 'entre 12 e 11 pontos.', 'entre 16 e 15 pontos.', '0 ponto.', 'entre 6 e 5 pontos.'], a: 1, e: 'Faixas: até 2 erros, 20 a 19; 3 a 4, 18 a 17; 5 a 6, 16 a 15; 7 a 8, 14 a 13; 9 a 10, 12 a 11; e assim por diante, até zero acima de 20 erros.' }
    ], [
      ['Redação CMPA 2022: formato', 'Dissertativo-argumentativo, 20 a 30 linhas, título obrigatório (não avaliado no tema), 30% da nota final.'],
      ['Redação CMPA 2022: espelho', 'Conteúdo 50 (dois aspectos), Estrutura 30 (tese + proposta), Expressão 20 (cerca de 1 ponto por erro).'],
      ['Redação: nota zero', 'Fuga ao tema ou gênero, identificação, menos de 20 linhas, cópia da coletânea, sem proposta de intervenção.']
    ]);
    nova('red', { t: '2. Estrutura do texto dissertativo-argumentativo e proposta de intervenção', html: `
  <h3>Plano de 4 parágrafos para 25 a 30 linhas</h3>
  <div class="tw"><table><tr><th>Parágrafo</th><th>Linhas</th><th>O que escrever</th></tr>
  <tr><td><b>Título</b></td><td>—</td><td>curto, sintetiza tema e ponto de vista ("Tecnologia a serviço da participação, não do ruído")</td></tr>
  <tr><td><b>Introdução</b></td><td>5 a 7</td><td>contextualização (fato, dado, lei ou citação) + <b>tese</b>: o seu ponto de vista sobre o tema, anunciando os dois aspectos</td></tr>
  <tr><td><b>Desenvolvimento 1</b></td><td>7 a 8</td><td><b>aspecto 1</b>: tópico frasal + argumento + exemplo ou repertório (lei, caso de Porto Alegre, dado) + fechamento que volta à tese</td></tr>
  <tr><td><b>Desenvolvimento 2</b></td><td>7 a 8</td><td><b>aspecto 2</b>, com a mesma estrutura; responda à pergunta do tema, se houver</td></tr>
  <tr><td><b>Conclusão</b></td><td>5 a 6</td><td>síntese da tese + <b>proposta de intervenção</b> detalhada</td></tr></table></div>
  <h3>Proposta de intervenção completa</h3>
  <p>Responda a cinco perguntas: <b>quem</b> age (agente: a Câmara, a Prefeitura, as escolas), <b>o quê</b> (ação), <b>como</b> (meio: lei, programa, plataforma, audiência pública), <b>para quê</b> (finalidade) e um <b>detalhamento</b>.</p>
  <p class="muted">Exemplo: "Cabe à Câmara Municipal, por meio de resolução que crie uma plataforma digital de consulta pública aos projetos em tramitação, com sessões presenciais nos bairros para quem não tem acesso à internet, ampliar a participação dos cidadãos, a fim de que as leis reflitam as demandas reais da cidade."</p>
  <h3>Conectivos que dão coesão</h3>
  <ul><li><b>Adição</b>: além disso, ademais, também. <b>Oposição</b>: contudo, entretanto, todavia, embora (com subjuntivo). <b>Causa</b>: porque, visto que, uma vez que. <b>Conclusão</b>: portanto, logo, assim, dessa forma. <b>Exemplificação</b>: a exemplo de, como demonstra. <b>Retomada</b>: nesse contexto, diante disso, esse cenário.</li></ul>
  <h3>Armadilhas que custam pontos</h3>
  <ul><li>Primeira pessoa do singular e marcas de oralidade ("a gente", "tipo"); perguntas retóricas em excesso; frases longas sem pontuação.</li>
  <li>Repertório "de bolso" que não se liga ao tema; proposta genérica ("o governo deve fazer mais").</li>
  <li><b>Contar as linhas</b> no rascunho: 20 é o mínimo absoluto — mire 26 a 30. Não escreva nada que identifique você.</li></ul>`,
      links: [['Videoaulas: redação dissertativo-argumentativa para concursos', YT('redação dissertativo-argumentativa concurso público estrutura tese proposta de intervenção')]] }, [
      { q: 'Em um texto dissertativo-argumentativo, a tese corresponde', o: ['ao título do texto.', 'ao ponto de vista que o autor defende sobre o tema, sustentado ao longo do desenvolvimento.', 'à proposta de intervenção da conclusão.', 'à citação de um especialista.', 'ao resumo da coletânea de textos.'], a: 1, e: 'A tese é o posicionamento do autor, apresentado na introdução e comprovado pelos argumentos. A proposta de intervenção fica na conclusão.' },
      { q: 'Assinale a proposta de intervenção mais completa, segundo os critérios de agente, ação, meio e finalidade.', o: ['"É preciso que alguém faça alguma coisa."', '"O governo deve melhorar a democracia."', '"Cabe à Câmara Municipal criar, por resolução, uma plataforma de consulta pública aos projetos em tramitação, a fim de ampliar a participação popular nas decisões legislativas."', '"A tecnologia é importante para todos."', '"Espera-se que a situação melhore com o tempo."'], a: 2, e: 'A alternativa correta indica quem age (Câmara), o quê (criar plataforma), como (por resolução) e para quê (ampliar a participação). As demais são genéricas.' },
      { q: 'O conectivo que introduz uma ideia de oposição em relação à anterior é', o: ['além disso.', 'portanto.', 'contudo.', 'visto que.', 'a exemplo de.'], a: 2, e: '"Contudo" (entretanto, todavia) indica oposição. "Além disso" é adição; "portanto", conclusão; "visto que", causa; "a exemplo de", exemplificação.' },
      { q: 'Um candidato escreveu 19 linhas no corpo do texto e um título de uma linha. Pelas regras do edital de 2022, a redação', o: ['é aceita, porque o título completa as 20 linhas.', 'recebe nota zero, porque o mínimo de 20 linhas não conta o título.', 'perde apenas 10 pontos em Estrutura.', 'perde apenas pontos de Expressão.', 'é corrigida normalmente, pois 19 linhas estão dentro da margem de tolerância.'], a: 1, e: 'Item 8.2.11, l: nota zero para menos de 20 linhas, sem contar o título.' }
    ], [
      ['Plano de 4 parágrafos', 'Introdução com tese (5–7 linhas), D1 aspecto 1 (7–8), D2 aspecto 2 (7–8), conclusão com proposta (5–6).'],
      ['Proposta de intervenção', 'Agente + ação + meio + finalidade + detalhamento.']
    ]);
    nova('red', { t: '3. Temas prováveis e repertório para a Câmara de Porto Alegre', html: `
  <h3>Eixos que combinam com uma prova de Câmara</h3>
  <div class="tw"><table><tr><th>Eixo</th><th>Repertório que você pode usar</th></tr>
  <tr><td><b>Participação popular e democracia</b></td><td>CF, art. 1º, parágrafo único ("todo o poder emana do povo") e art. 14 (plebiscito, referendo, iniciativa popular); LO-POA: iniciativa popular de 5%, plebiscito, <b>Tribuna Popular</b> e conselhos (arts. 98 a 104); <b>orçamento participativo</b> de Porto Alegre (1989), referência internacional</td></tr>
  <tr><td><b>Tecnologia, desinformação e democracia</b></td><td>governo digital (Lei 14.129/2021); LGPD; Marco Civil da Internet (Lei 12.965/2014: liberdade de expressão e responsabilidade); inclusão digital; desinformação nas eleições; sessões transmitidas e votação de projetos pela internet</td></tr>
  <tr><td><b>Educação política e cidadania</b></td><td>Bobbio: a democracia como "governo do poder público em público"; Tocqueville: o município como escola da liberdade; Câmara Mirim e programas de educação para a cidadania; LAI e portais da transparência</td></tr>
  <tr><td><b>Papel do Legislativo municipal</b></td><td>legislar, <b>fiscalizar</b> o Executivo (com o TCE), julgar contas, aprovar o orçamento, ouvir a população em audiências públicas; emendas impositivas (0,65% da RCL)</td></tr>
  <tr><td><b>Cidade e clima</b></td><td>as <b>enchentes de maio de 2024</b> em Porto Alegre: diques, casas de bombas, plano diretor e gestão de riscos; adaptação climática; Estatuto da Cidade (Lei 10.257/2001, gestão democrática da cidade)</td></tr>
  <tr><td><b>Serviço público e eficiência</b></td><td>inteligência artificial no setor público; desburocratização; atendimento ao cidadão (Lei 13.460/2017); integridade e combate à corrupção</td></tr>
  <tr><td><b>Questões sociais urbanas</b></td><td>mobilidade, população em situação de rua, envelhecimento da população, acessibilidade, violência contra a mulher</td></tr></table></div>
  <h3>Como treinar (uma por semana)</h3>
  <ol><li>Escolha um eixo e escreva a <b>tese em uma frase</b> antes de qualquer outra coisa.</li>
  <li>Defina os <b>dois aspectos</b> (como o espelho de 2022 exige) e um repertório para cada.</li>
  <li>Escreva em folha pautada, à mão, com tempo: <b>até 1 hora</b>.</li>
  <li>Corrija com o espelho do Tópico 1: conteúdo (dois aspectos?), estrutura (tese e proposta?) e conte os erros de expressão.</li>
  <li>Reescreva os parágrafos fracos e guarde frases-coringa de introdução e conclusão.</li></ol>`,
      links: [['Marco Civil da Internet — Lei 12.965/2014 (Planalto)', PL('_ato2011-2014/2014/lei/l12965.htm')], ['Estatuto da Cidade — Lei 10.257/2001 (Planalto)', PL('leis/leis_2001/l10257.htm')], ['Câmara Municipal de Porto Alegre — notícias', 'https://www.camarapoa.rs.gov.br/']] }, [
      { q: 'Um candidato quer usar, em redação sobre participação popular, um instrumento previsto na Lei Orgânica de Porto Alegre que permite a entidades se manifestarem no Plenário da Câmara. Trata-se da', o: ['Tribuna Popular.', 'Comissão Representativa.', 'Mesa Diretora.', 'Ordem do Dia.', 'Comissão Parlamentar de Inquérito.'], a: 0, e: 'A Tribuna Popular (art. 100 da LO) abre espaço para entidades da sociedade civil no Plenário. Iniciativa popular, plebiscito e conselhos também são bons repertórios de participação.' },
      { q: 'Para sustentar, em uma redação, que a democracia se fortalece com a participação dos cidadãos nas decisões de governo, é repertório constitucional pertinente', o: ['o art. 1º, parágrafo único, da Constituição Federal: "Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente".', 'o art. 22 da Constituição, sobre competências privativas da União.', 'a regra de ouro do art. 167, III.', 'o art. 155, sobre o ICMS.', 'o art. 41, sobre a estabilidade dos servidores.'], a: 0, e: 'O parágrafo único do art. 1º combina democracia representativa e direta; o art. 14 lista plebiscito, referendo e iniciativa popular.' },
      { q: 'Em uma redação que discute o papel do Legislativo municipal, a afirmação correta sobre as funções da Câmara é que ela', o: ['apenas aprova leis, sem função de controle.', 'legisla e fiscaliza o Executivo, inclusive julgando as contas do Prefeito com o auxílio do Tribunal de Contas.', 'executa obras e serviços públicos.', 'julga os crimes comuns do Prefeito.', 'nomeia os Secretários Municipais.'], a: 1, e: 'As funções típicas do Legislativo são legislar e fiscalizar (CF, art. 31; LO-POA). Executar obras é do Executivo; o crime comum do Prefeito é julgado pelo Tribunal de Justiça.' }
    ], [
      ['Repertório: participação', 'CF art. 1º par. único e art. 14; LO-POA arts. 98–104 (iniciativa popular 5%, plebiscito, Tribuna Popular); orçamento participativo (1989).'],
      ['Repertório: cidade e clima', 'Enchentes de maio de 2024; plano diretor; Estatuto da Cidade (gestão democrática).']
    ]);
  };

  /* ================= método: prioridades e quadros ================= */
  window.CMPA.metodo = function (v) {
    var F = DB.flash = DB.flash || [];
    var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
    var AM = DBS.atre.metodo || {}, SZ = DBS.sefaz.metodo || {};
    M.prioTxt = {
      'muito alta': 'A Câmara por dentro: competências, Mesa, comissões, vereadores, processo legislativo e quóruns da Lei Orgânica e do Regimento — o que distingue quem estudou para a CMPA.',
      'alta': 'O Município na Lei Orgânica (competências, bens, servidores, Executivo, participação popular e orçamento), a LC 611/2009 e o Estatuto (LC 133/1985).',
      'intermediária': 'Princípios éticos, crimes contra a Administração Pública e improbidade: conteúdo geral, cobrado em menos itens.'
    };
    var P = function (id, l) { for (var i = 0; i < l.length; i += 2) l[i].forEach(function (n) { M.prio[id + ':' + n] = l[i + 1]; }); };
    P('esp', [[3, 4, 6], 'muito alta', [1, 2, 5, 7, 8], 'alta', [9, 10, 11], 'intermediária']);
    M.prioNota = 'São 8 questões de Ética e Legislação Municipal, mas a Lei Orgânica reaparece em Constitucional (processo legislativo) e em AFO (orçamento municipal): o tempo investido aqui rende em três matérias.';

    /* quadros reaproveitados do ATRE e do AFRE (origem → Câmara) */
    var MAPA_AT = { 'adm:3': 'adm:3', 'const:1': 'const:1', 'const:4': 'const:3', 'const:7': 'esp:10', 'etica:1': 'esp:9' };
    var MAPA_SZ = { 'adm:14': 'adm:7' };
    Object.keys(MAPA_AT).forEach(function (k) { if (AM.cmp && AM.cmp[k]) M.cmp[MAPA_AT[k]] = cl(AM.cmp[k]); });
    Object.keys(MAPA_SZ).forEach(function (k) { if (SZ.cmp && SZ.cmp[k]) M.cmp[MAPA_SZ[k]] = (M.cmp[MAPA_SZ[k]] || []).concat(cl(SZ.cmp[k])); });

    /* os cartões "A × B" escritos para a Câmara também aparecem nos Quadros */
    F.forEach(function (c) {
      if (!/ × /.test(c.f) || c.cmp) return;
      var k = c.ar + ':' + c.t; M.cmp[k] = M.cmp[k] || [];
      if (!M.cmp[k].some(function (x) { return x[0] === c.f; })) M.cmp[k].push([c.f, c.v]);
    });

    var NOVOS = {
      'esp:4': [
        ['Maioria absoluta × dois terços (LO, art. 82)', '**Maioria absoluta**: leis complementares, Regimento, cargos e remuneração dos servidores, empréstimo de particular, concessão de serviço público e de direito real de uso, alienação de imóveis, doação com encargo. **Dois terços**: rejeitar o parecer prévio do TCE, cassar Prefeito ou Vice, destituir membro da Mesa, alterar limites do Município, alterar denominação oficial de próprios e logradouros, título de cidadão honorário.'],
        ['Emenda à Lei Orgânica × lei complementar', '**Emenda**: proposta de 1/3 dos Vereadores, do Prefeito ou de 5% do eleitorado; 2 turnos, **2/3**; promulgada pela **Mesa**, sem sanção. **LC**: **maioria absoluta**, com sanção ou veto do Prefeito.'],
        ['Veto: prazo do Prefeito × prazo da Câmara', '**Prefeito**: 15 dias úteis para vetar (silêncio = sanção). **Câmara**: 30 dias para apreciar; rejeição por **maioria absoluta**; esgotado o prazo, sobrestam-se as demais proposições.']],
      'esp:3': [
        ['Competência privativa (art. 57) × matérias com sanção (art. 56)', '**Art. 57**: a Câmara decide sozinha, por decreto legislativo ou resolução (Regimento, contas do Prefeito, licença, CPI). **Art. 56**: lei com **sanção** do Prefeito (tributos, orçamento, plano diretor, cargos e remuneração, denominação de logradouros).'],
        ['Sessão ordinária × extraordinária', '**Ordinária**: no período da sessão legislativa. **Extraordinária**: convocada pelo Prefeito, pelo Presidente da Câmara, pela Comissão Representativa ou pela maioria dos Vereadores; só delibera sobre a matéria da convocação.']],
      'esp:5': [
        ['Prazos de envio × prazos de devolução dos orçamentos (LO, art. 121)', '**Envio** pelo Prefeito: PPA até 5/6 (1º ano do mandato), LDO até 20/8, LOA até 15/10. **Devolução** para sanção: PPA até 15/8, LDO até 10/10, LOA até 15/12 (votada até 5/12).']],
      'afo:2': [
        ['Crédito suplementar × especial × extraordinário', '**Suplementar**: reforça dotação; autorização pode vir na LOA. **Especial**: despesa sem dotação; lei específica. Ambos por decreto, com indicação de recursos. **Extraordinário**: urgente e imprevisível (guerra, comoção, calamidade); sem indicação de recursos.']],
      'afo:4': [
        ['Restos a pagar × despesas de exercícios anteriores', '**Restos a pagar**: empenhados e não pagos até 31/12 (processados, se liquidados). **DEA**: despesa de exercício encerrado que **não foi empenhada** na época (ou RP prescrito com prescrição interrompida): paga por dotação específica do orçamento atual.'],
        ['Empenho × liquidação', '**Empenho**: cria a obrigação de pagamento (reserva a dotação). **Liquidação**: verifica o direito do credor, com base nos documentos (o bem foi entregue? quanto? a quem?).']],
      'afo:5': [
        ['Reserva de contingência × limitação de empenho', '**Reserva**: dotação da LOA, definida pela LDO com base na RCL, para riscos e passivos contingentes. **Limitação de empenho**: corte feito por cada Poder, em 30 dias, quando a receita do bimestre não comporta as metas.'],
        ['CF, art. 29-A × LRF (pessoal do Legislativo municipal)', '**CF, 29-A**: despesa total da Câmara em % da receita tributária e transferências (4,5% em POA) e folha até **70% da receita da Câmara**. **LRF**: pessoal do Legislativo até **6% da RCL** do Município.']]
    };
    if (v === 'assess') NOVOS['adp:1'] = [['Burocrático × gerencial', '**Burocrático**: impessoalidade, hierarquia, foco nos **processos**, controle **a priori**. **Gerencial**: foco nos **resultados**, controle **a posteriori**, descentralização e autonomia dos gestores.']];
    else NOVOS['trab:3'] = [['Fatores higiênicos × motivacionais (Herzberg)', '**Higiênicos** (extrínsecos: salário, condições, supervisão): evitam a insatisfação. **Motivacionais** (intrínsecos: realização, reconhecimento, responsabilidade): geram motivação.']];
    Object.keys(NOVOS).forEach(function (k) { M.cmp[k] = (M.cmp[k] || []).concat(NOVOS[k]); });

    /* fichas */
    var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
    M.ficha['esp:4'] = Fi('Lei Orgânica de Porto Alegre — Vereadores e processo legislativo (arts. 65 a 84)',
      'Iniciativa das leis: qualquer Vereador, o Prefeito e os cidadãos (art. 75); lei complementar para códigos, estatuto dos funcionários e planos diretores (art. 76); Presidente da Câmara promulga se o Prefeito não o fizer em 48 h; Mesa promulga a emenda à LO.',
      'Emenda à LO: 2 turnos, **2/3**; veto: **15 dias úteis**, comunicação em **48 h**, apreciação em **30 dias**; projeto parado há **30 dias** vai à ordem do dia a requerimento de Vereador; desconto de **1/30** por falta; **180 dias** antes do fim do mandato do Prefeito, vedados certos projetos.',
      'Veto parcial abrange texto integral de artigo, parágrafo, inciso ou alínea; no recesso, o veto é comunicado à Comissão Representativa.',
      'Perda do mandato do Vereador (art. 67): por condenação criminal ou por corrupção e improbidade, **decidida pela Câmara, por maioria absoluta**; por perda ou suspensão dos direitos políticos, decisão da Justiça Eleitoral ou residência fora do Município, **declarada pela Mesa**. Falta sem justo motivo: desconto de 1/30 por sessão.',
      '"maioria absoluta" × "dois terços" (rejeição de veto é por maioria absoluta); "15 dias úteis" × "15 dias"; "Mesa" × "Presidente" (quem promulga).');
    M.ficha['afo:5'] = Fi('Lei de Responsabilidade Fiscal (LC 101/2000)',
      'RREO: Executivo (bimestral). RGF: cada Poder e órgão (quadrimestral). Limitação de empenho: ato de cada Poder, critérios da LDO. Tribunal de Contas emite o alerta.',
      'Pessoal: Município **60%** da RCL (Legislativo **6%**, Executivo **54%**); alerta **90%**, prudencial **95%**; excesso eliminado em **2 quadrimestres** (1/3 no primeiro); RCL = **12 meses**; **180 dias** antes do fim do mandato; art. 42: **2 últimos quadrimestres**.',
      'Limitação de empenho não atinge obrigações constitucionais e legais nem o serviço da dívida; sanções de transferência voluntária não atingem educação, saúde e assistência social.',
      'Excesso de pessoal não reduzido: sem transferências voluntárias, garantias e operações de crédito. Ato que aumente pessoal nos 180 dias finais: **nulo**.',
      '"bimestral" × "quadrimestral" (RREO × RGF); "receita corrente líquida" × "receita tributária"; "95%" (prudencial) × "90%" (alerta).');

    /* quadros viram cartões */
    var ja = {}; F.forEach(function (c) { ja[c.ar + ':' + c.t + ':' + c.f] = 1; });
    Object.keys(M.cmp).forEach(function (k) {
      var p = k.split(':');
      M.cmp[k].forEach(function (c) { if (!ja[k + ':' + c[0]]) F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
    });

    F.push({ ar: 'esp', t: 1, f: 'Câmara de Porto Alegre: o que cai em Ética e Legislação Municipal?', v: '**Lei Orgânica** do Município, **Regimento** da Câmara, **LC 611/2009** (elaboração e redação das leis), **LC 133/1985** (Estatuto dos servidores) e princípios de **ética** no serviço público. São **8 questões** (edital de 2022).', ex: 0 });
  };

  /* ================= podcasts (buscas no Spotify) e ordem dos tópicos ================= */
  window.CMPA.pod = function (v) {
    var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
    var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };
    var P = {
      esp: {
        1: [B('lei orgânica do município'), B('autonomia municipal competências')], 2: [B('servidor público municipal direitos'), B('princípios da administração pública')],
        3: [B('câmara municipal funções do vereador'), B('comissão parlamentar de inquérito')], 4: [B('processo legislativo municipal'), B('veto e sanção processo legislativo')],
        5: [B('orçamento participativo porto alegre'), B('participação popular democracia')], 6: [B('regimento interno câmara municipal'), B('comissões permanentes legislativo')],
        7: [B('técnica legislativa LC 95'), B('redação de leis')], 8: [B('estatuto do servidor público'), B('estágio probatório estabilidade')]
      },
      afo: {
        1: [B('princípios orçamentários'), B('orçamento público concurso')], 3: [B('receita pública estágios'), B('dívida ativa')],
        4: [B('despesa pública empenho liquidação pagamento'), B('restos a pagar')], 5: [B('lei de responsabilidade fiscal'), B('despesa com pessoal LRF')]
      },
      adm: { 7: [B('nova lei de licitações 14.133'), B('pregão eletrônico')] },
      const: { 5: [B('tribunal de contas controle externo'), B('ordem econômica constituição')] },
      port: { 12: [B('redação oficial manual da presidência'), B('ofício e ata redação oficial')] },
      red: { 1: [B('redação para concursos'), B('como fazer redação dissertativa')], 2: [B('proposta de intervenção redação'), B('argumentação redação')], 3: [B('democracia e participação popular'), B('cidades e mudanças climáticas')] },
      trab: {
        1: [B('arquivologia para concursos'), B('gestão de documentos')], 2: [B('redação oficial pronomes de tratamento'), B('expressões latinas')],
        3: [B('teorias da motivação'), B('inteligência emocional no trabalho')], 4: [B('liderança situacional'), B('gestão de conflitos')]
      },
      admg: {
        1: [B('teorias da administração'), B('Taylor Fayol Weber')], 2: [B('planejamento estratégico'), B('análise SWOT')], 3: [B('estrutura organizacional'), B('eficiência eficácia efetividade')],
        4: [B('gestão por competências'), B('avaliação de desempenho')], 5: [B('gestão de projetos'), B('gestão de processos PDCA')], 6: [B('administração de materiais'), B('gestão patrimonial setor público')],
        7: [B('arquivologia para concursos'), B('gestão de documentos')], 8: [B('gestão do conhecimento'), B('governança corporativa')]
      },
      adp: { 1: [B('reforma do estado Bresser Pereira'), B('administração pública gerencial')], 2: [B('governança pública accountability'), B('governabilidade')], 3: [B('governo digital'), B('transparência pública')] }
    };
    Object.keys(P).forEach(function (id) {
      var a = DB.areas[id]; if (!a) return;
      Object.keys(P[id]).forEach(function (n) {
        var t = a.topicos.find(function (x) { return parseInt(x.t, 10) === +n; });
        if (t) t.links = (t.links || []).concat(P[id][n]);
      });
    });
    /* cartões herdados que falam de outros concursos */
    DB.flash = DB.flash.filter(function (c) { return !/^(ATRE|IMA\/SC):/.test(c.f); });
    DB.flash.forEach(function (c) { c.v = c.v.replace('"O IMA publicou o edital.', '"A Câmara publicou o edital.').replace('Ex.: **IMA**, IBAMA, ICMBio, INSS.', 'Ex.: **DMAE** (Porto Alegre), IBAMA, ICMBio, INSS.'); });
    /* textos herdados de outras bancas e órgãos nos tópicos reaproveitados */
    var TROCA = [['Questões de resumo (muito comuns na FURB)', 'Questões de resumo (muito comuns em provas de concurso)'], ['Na FURB, a pergunta costuma ser', 'Em muitas bancas, a pergunta costuma ser'],
      ['Pegadinha FURB:', 'Pegadinha comum:'], ['Questão típica FURB:', 'Questão típica:'], [' Foi exatamente o que a FURB cobrou em 2024.', ' É um modelo frequente em provas.'],
      ['https://irga.rs.gov.br/concursos', 'https://www.camarapoa.rs.gov.br/concursos'], [' (Cobrado literalmente pela FURB em 2024.)', ' (Já cobrado literalmente em prova.)']];
    var IMA = /\n?\s*<li><b>IMA\/SC<\/b>:[^]*?<\/li>/;
    DB.ordem.forEach(function (id) {
      DB.areas[id].topicos.forEach(function (t) {
        TROCA.forEach(function (r) { t.html = t.html.split(r[0]).join(r[1]); });
        t.html = t.html.replace(IMA, '');
        (t.links || []).forEach(function (l) { if (typeof l[1] === 'string') l[1] = l[1].replace(/ FUNDATEC$/, ' FCC'); });
      });
      DB.areas[id].topicos.sort(function (x, y) { return parseInt(x.t, 10) - parseInt(y.t, 10); });
    });
  };
})();
