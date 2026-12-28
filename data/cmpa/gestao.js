/* Câmara de Porto Alegre — matérias de gestão escritas para a Câmara:
   Assistente: Conhecimentos Próprios ao Trabalho (arquivologia, Redação Oficial aplicada, relações humanas).
   Assessor: Administração Geral e Administração Pública. A gestão de documentos é a mesma nos dois (função arq). */
(function () {
  var AT = window.ATRE;

  /* ---------- gestão de documentos e arquivologia (trab 1 e admg 7) ---------- */
  function arq(id, n) {
    AT.nova(id, { t: n + '. Arquivologia e gestão de documentos: protocolo, classificação, arquivamento, tabela de temporalidade e preservação', html: `
  <h3>Conceitos (Lei 8.159/1991)</h3>
  <ul><li><b>Arquivo</b>: conjunto de documentos produzidos e recebidos por órgãos públicos, instituições de caráter público e entidades privadas, em decorrência de suas atividades, <b>qualquer que seja o suporte</b> (art. 2º).</li>
  <li><b>Gestão de documentos</b>: procedimentos e operações técnicas de <b>produção, tramitação, uso, avaliação e arquivamento</b> nas fases corrente e intermediária, visando à <b>eliminação ou ao recolhimento</b> para guarda permanente (art. 3º).</li>
  <li>A <b>eliminação</b> de documentos públicos depende de <b>autorização da instituição arquivística pública</b> da esfera de competência (art. 9º). Os documentos de valor permanente são <b>inalienáveis e imprescritíveis</b> (art. 10).</li></ul>
  <h3>Teoria das três idades</h3>
  <div class="tw"><table><tr><th>Idade</th><th>Uso</th><th>Onde fica</th></tr>
  <tr><td><b>Corrente</b> (1ª)</td><td>frequente; documentos em curso ou consultados para a atividade que os gerou</td><td>junto ao setor produtor</td></tr>
  <tr><td><b>Intermediária</b> (2ª)</td><td>esporádico; aguardam o fim dos prazos (de precaução, prescrição) para eliminação ou recolhimento</td><td>arquivo intermediário (depósito central)</td></tr>
  <tr><td><b>Permanente</b> (3ª)</td><td>valor <b>histórico, probatório e informativo</b> — guarda definitiva</td><td>arquivo permanente (histórico)</td></tr></table></div>
  <ul><li><b>Transferência</b>: passagem do corrente para o intermediário. <b>Recolhimento</b>: passagem para o permanente.</li>
  <li><b>Valor primário</b> (administrativo, legal, fiscal — interessa ao produtor) × <b>valor secundário</b> (histórico, probatório, informativo — interessa a outros usuários e à pesquisa).</li>
  <li>Princípios: <b>proveniência</b> (respeito aos fundos: não misturar documentos de produtores diferentes), organicidade, unicidade, indivisibilidade e cumulatividade.</li></ul>
  <h3>Protocolo</h3>
  <p>Setor que faz o <b>recebimento</b>, o <b>registro</b> (número, data, origem, assunto), a <b>classificação</b>, a <b>distribuição</b>, o <b>controle da tramitação</b> e a <b>expedição</b> dos documentos. A <b>autuação</b> transforma o documento em processo (capa, numeração de folhas).</p>
  <h3>Classificação e avaliação</h3>
  <ul><li><b>Plano (código) de classificação</b>: organiza os documentos pelas <b>funções e atividades</b> do órgão (no modelo do CONARQ, classes numéricas decimais — por exemplo, 000 para administração geral).</li>
  <li><b>Tabela de temporalidade</b>: instrumento resultante da <b>avaliação</b>, aprovado pela autoridade competente, que define os <b>prazos de guarda</b> nas fases corrente e intermediária e a <b>destinação final</b> — <b>eliminação</b> ou <b>guarda permanente</b>.</li></ul>
  <h3>Métodos de arquivamento</h3>
  <div class="tw"><table><tr><th>Método</th><th>Como ordena</th><th>Direto ou indireto</th></tr>
  <tr><td>Alfabético</td><td>pelo nome (sobrenome primeiro: "Silva, João")</td><td>direto</td></tr>
  <tr><td>Geográfico</td><td>por estado, cidade, país</td><td>direto</td></tr>
  <tr><td>Numérico simples / cronológico</td><td>por número atribuído / número e data</td><td><b>indireto</b> (precisa de índice)</td></tr>
  <tr><td>Dígito-terminal</td><td>pelos dois últimos dígitos (grupos), depois os seguintes — reduz erros em grandes volumes</td><td>indireto</td></tr>
  <tr><td>Ideográfico (por assunto)</td><td>alfabético (enciclopédico ou dicionário) ou numérico (decimal, duplex, unitermo)</td><td>conforme a variante</td></tr>
  <tr><td>Variadex</td><td>alfabético com <b>cores</b> por letra</td><td>direto</td></tr></table></div>
  <ul><li>Etapas do arquivamento: inspeção → estudo → classificação → codificação → ordenação → guarda.</li>
  <li><b>Preservação</b>: controlar temperatura e umidade, evitar luz solar direta, poeira, clipes e grampos metálicos e fitas adesivas; acondicionar em caixas e pastas adequadas.</li></ul>`,
      links: [['Lei 8.159/1991 (Planalto)', PL('leis/l8159.htm')], ['Conselho Nacional de Arquivos — resoluções e instrumentos', G('CONARQ código de classificação e tabela de temporalidade atividades-meio')], ['Videoaulas: arquivologia para concursos', YT('arquivologia para concursos teoria das três idades tabela de temporalidade')]] }, [
      { q: 'Segundo a Lei nº 8.159/1991, considera-se gestão de documentos o conjunto de procedimentos e operações técnicas referentes à', o: ['digitalização obrigatória de todos os documentos públicos.', 'produção, tramitação, uso, avaliação e arquivamento de documentos em fase corrente e intermediária, visando a sua eliminação ou recolhimento para guarda permanente.', 'guarda definitiva de todos os documentos produzidos pelo órgão.', 'restauração de documentos históricos.', 'eliminação sumária de documentos sem valor.'], a: 1, e: 'Art. 3º da Lei 8.159/1991. A eliminação de documentos públicos depende de autorização da instituição arquivística pública competente (art. 9º).' },
      { q: 'Documentos que aguardam, em depósito, o cumprimento de prazos de precaução ou de prescrição para serem eliminados ou recolhidos, embora tenham uso esporádico pelo órgão produtor, estão na fase', o: ['corrente.', 'intermediária.', 'permanente.', 'de recolhimento.', 'de protocolo.'], a: 1, e: 'Fase intermediária (2ª idade). Na corrente o uso é frequente; na permanente, os documentos têm valor histórico, probatório ou informativo e são guardados definitivamente.' },
      { q: 'O instrumento de gestão arquivística, resultante da avaliação, que determina os prazos de guarda dos documentos nas fases corrente e intermediária e a sua destinação final, é', o: ['o plano de classificação.', 'a tabela de temporalidade.', 'o inventário analítico.', 'o livro de protocolo.', 'a guia de recolhimento.'], a: 1, e: 'A tabela de temporalidade define prazos e destinação (eliminação ou guarda permanente). O plano de classificação organiza os documentos por funções e atividades.' },
      { q: 'O princípio arquivístico segundo o qual os documentos de um produtor não devem ser misturados aos de outros produtores é o princípio da', o: ['cumulatividade.', 'proveniência (respeito aos fundos).', 'unicidade.', 'territorialidade.', 'temporalidade.'], a: 1, e: 'Proveniência: os arquivos de uma entidade formam um fundo que não se mistura ao de outras. Unicidade diz que cada documento conserva caráter único no contexto em que foi produzido.' },
      { q: 'São métodos de arquivamento considerados <b>indiretos</b>, por exigirem a consulta prévia a um índice para localizar o documento,', o: ['o alfabético e o geográfico.', 'o numérico simples e o dígito-terminal.', 'o alfabético e o variadex.', 'o geográfico e o variadex.', 'o alfabético e o ideográfico enciclopédico.'], a: 1, e: 'Os métodos numéricos (simples, cronológico, dígito-terminal) são indiretos: o documento é localizado pelo número, obtido num índice. O alfabético, o geográfico e o variadex são diretos.' },
      { q: 'No arquivamento pelo método alfabético, o nome "João Carlos da Silva Pereira" deve ser ordenado, pela regra geral, como', o: ['João Carlos da Silva Pereira.', 'Silva, João Carlos da.', 'Pereira, João Carlos da Silva.', 'Carlos, João da Silva Pereira.', 'Da Silva Pereira, João Carlos.'], a: 2, e: 'Regra geral: arquiva-se pelo último sobrenome, seguido do prenome e dos demais sobrenomes ("Pereira, João Carlos da Silva"). As partículas (da, de, do) não são consideradas na ordenação.' },
      { q: 'Na rotina de protocolo, a passagem de documentos do arquivo corrente para o arquivo intermediário denomina-se', o: ['recolhimento.', 'transferência.', 'autuação.', 'eliminação.', 'desarquivamento.'], a: 1, e: 'Transferência: corrente → intermediário. Recolhimento: entrada no arquivo permanente. Autuação: transformar documentos em processo.' }
    ], [
      ['Três idades', 'Corrente (uso frequente, no setor) → intermediária (uso esporádico, aguarda prazos) → permanente (valor histórico, guarda definitiva).'],
      ['Transferência × recolhimento', 'Transferência: corrente → intermediário. Recolhimento: → permanente.'],
      ['Tabela de temporalidade', 'Prazos de guarda (corrente e intermediária) e destinação final (eliminação ou permanente).'],
      ['Métodos diretos × indiretos', 'Diretos: alfabético, geográfico, variadex. Indiretos: numéricos (simples, cronológico, dígito-terminal).']
    ]);
  }

  window.CMPA.gestao = function (v) {
    var nova = AT.nova;
    if (v === 'assess') return gestaoAssess();

    /* ================= Assistente: Conhecimentos Próprios ao Trabalho ================= */
    arq('trab', 1);
    nova('trab', { t: '2. Redação Oficial aplicada: despacho, e-mail corporativo, formas de tratamento, abreviações e expressões latinas', html: `
  <div class="box">A estrutura do ofício, da ata e dos atos administrativos está no <b>Tópico 12 de Português</b>. Aqui, o que o programa de Conhecimentos Próprios ao Trabalho acrescenta.</div>
  <h3>Pronomes de tratamento (Manual de Redação da Presidência, 3ª ed., 2018)</h3>
  <div class="tw"><table><tr><th>Pronome</th><th>Para quem (exemplos)</th><th>Vocativo</th></tr>
  <tr><td><b>Vossa Excelência</b> (V. Exa.)</td><td>Presidente, Vice, Ministros, Governadores, <b>Prefeitos</b>, parlamentares federais e estaduais, <b>Presidentes das Câmaras Municipais</b>, magistrados, membros do MP e dos Tribunais de Contas</td><td>"<b>Excelentíssimo Senhor</b>" só para os <b>chefes de Poder</b>; para as demais autoridades, "<b>Senhor</b> + cargo" ("Senhor Prefeito,")</td></tr>
  <tr><td><b>Vossa Senhoria</b> (V. Sa.)</td><td>demais autoridades e particulares</td><td>"Senhor Fulano," — o "Ilustríssimo" está <b>dispensado</b></td></tr>
  <tr><td>Vossa Magnificência</td><td>reitores de universidade</td><td>"Magnífico Reitor,"</td></tr></table></div>
  <ul><li><b>Concordância</b>: pronomes de tratamento levam o verbo e os possessivos à <b>3ª pessoa</b> ("Vossa Excelência <b>nomeará seu</b> substituto"); o adjetivo concorda com o <b>sexo da pessoa</b> ("Vossa Excelência está atarefado", para um homem).</li>
  <li><b>Vossa</b> × <b>Sua</b>: "Vossa" para falar <b>com</b> a autoridade; "Sua" para falar <b>dela</b> ("Sua Excelência, o Prefeito, compareceu").</li>
  <li>"Doutor" não é forma de tratamento; "Digníssimo" (DD) foi abolido.</li></ul>
  <h3>Despacho e e-mail</h3>
  <ul><li><b>Despacho</b>: decisão ou encaminhamento da autoridade em processo ou papel submetido à sua apreciação ("Encaminhe-se à Diretoria Legislativa para manifestação", "Defiro", "Arquive-se"). Pode ser interlocutório (andamento) ou decisório.</li>
  <li><b>E-mail corporativo</b>: forma de comunicação oficial, que exige linguagem formal, <b>campo de assunto</b> que permita identificar o conteúdo, e — para ter <b>valor documental</b> — certificação digital ou outro meio que comprove a autoria. Fecho: "Atenciosamente". Arquivos anexos com identificação clara.</li></ul>
  <h3>Abreviações e datas</h3>
  <ul><li>V. Exa., V. Sa., Sr., Sra., Prof., Dr. (de doutorado), nº, art., p. (página), et al., s.d. (sem data).</li>
  <li>Datas: "Porto Alegre, 2 de fevereiro de 2027" (o dia sem zero; o primeiro dia como "1º"). Horas: <b>14h30</b>, <b>9h</b> (sem ponto, sem "hs").</li></ul>
  <h3>Expressões latinas mais cobradas</h3>
  <div class="tw"><table><tr><th>Expressão</th><th>Sentido</th></tr>
  <tr><td><b>ad hoc</b></td><td>para o caso; designado para aquele ato ("secretário <i>ad hoc</i>")</td></tr>
  <tr><td><b>ad referendum</b></td><td>dependendo de aprovação posterior ("decisão tomada <i>ad referendum</i> do Plenário")</td></tr>
  <tr><td><b>sine die</b></td><td>sem data marcada ("reunião adiada <i>sine die</i>")</td></tr>
  <tr><td><b>ex officio</b></td><td>de ofício, por dever do cargo, sem provocação</td></tr>
  <tr><td><b>quorum</b></td><td>número mínimo de presentes para deliberar</td></tr>
  <tr><td><b>ipsis litteris</b> / ipsis verbis</td><td>textualmente, com as mesmas letras / palavras</td></tr>
  <tr><td><b>in fine</b></td><td>no final (do artigo, do parágrafo)</td></tr>
  <tr><td><b>data venia</b></td><td>com a devida licença (para discordar)</td></tr>
  <tr><td><b>pro rata</b></td><td>proporcionalmente</td></tr>
  <tr><td><b>in loco</b></td><td>no próprio lugar</td></tr>
  <tr><td><b>erga omnes</b></td><td>para todos; <b>ex nunc</b>: a partir de agora (não retroage); <b>ex tunc</b>: desde então (retroage)</td></tr>
  <tr><td><b>mutatis mutandis</b></td><td>mudando-se o que deve ser mudado</td></tr>
  <tr><td><b>status quo</b> / <b>sui generis</b> / <b>grosso modo</b></td><td>situação atual / único no gênero / de modo geral (nunca "a grosso modo")</td></tr></table></div>`,
      links: [['Manual de Redação da Presidência da República (3ª ed.)', 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica/manual-de-redacao.pdf']] }, [
      { q: 'De acordo com o Manual de Redação da Presidência da República, ao dirigir um ofício ao Prefeito Municipal, o vocativo adequado é', o: ['"Excelentíssimo Senhor Prefeito,"', '"Senhor Prefeito,"', '"Ilustríssimo Senhor Prefeito,"', '"Digníssimo Prefeito,"', '"Prezado Doutor Prefeito,"'], a: 1, e: 'O vocativo "Excelentíssimo Senhor" é reservado aos chefes de Poder (Presidente da República, Presidente do Congresso, Presidente do STF). Para as demais autoridades tratadas por Vossa Excelência, usa-se "Senhor" + cargo. "Ilustríssimo" e "Digníssimo" estão em desuso.' },
      { q: 'Assinale a frase em que a concordância com o pronome de tratamento está de acordo com a norma-padrão.', o: ['Vossa Excelência deveis comparecer à sessão com vossos assessores.', 'Vossa Excelência deve comparecer à sessão com seus assessores.', 'Vossa Excelência devem comparecer à sessão com seus assessores.', 'Vossa Excelência deve comparecer à sessão com vossos assessores.', 'Vossa Excelência deveis comparecer à sessão com seus assessores.'], a: 1, e: 'Os pronomes de tratamento levam o verbo e os possessivos à 3ª pessoa: "Vossa Excelência deve... com seus assessores".' },
      { q: 'Em uma ata, registrou-se que a decisão do Presidente foi tomada "ad referendum do Plenário". A expressão significa que a decisão', o: ['é definitiva e irrecorrível.', 'depende de aprovação posterior do Plenário.', 'foi tomada por unanimidade.', 'foi adiada sem data marcada.', 'vale para todos os casos semelhantes.'], a: 1, e: '"Ad referendum": sujeito a aprovação posterior. "Sine die" é sem data; "erga omnes", para todos.' },
      { q: 'A reunião da comissão foi suspensa e adiada sem data definida para retomada. A expressão latina que descreve essa situação é', o: ['ex officio.', 'sine die.', 'in loco.', 'ad hoc.', 'pro rata.'], a: 1, e: '"Sine die": sem data marcada. "Ad hoc" é para o caso específico (ex.: secretário ad hoc); "ex officio", por dever do cargo.' },
      { q: 'Quanto ao e-mail como forma de comunicação oficial, segundo o Manual de Redação da Presidência da República,', o: ['não tem valor documental em nenhuma hipótese.', 'deve ter o campo de assunto preenchido de modo a facilitar a organização documental, e, para ser aceito como documento original, é necessário existir certificação digital que ateste a identidade do remetente.', 'dispensa linguagem formal, por ser comunicação rápida.', 'deve ser encerrado com o fecho "Respeitosamente", em qualquer caso.', 'substitui obrigatoriamente o ofício.'], a: 1, e: 'O Manual admite o e-mail como comunicação oficial, com assunto informativo, linguagem formal e, para valer como documento, certificação digital. O fecho recomendado é "Atenciosamente".' },
      { q: 'Assinale a alternativa em que o horário está grafado conforme o padrão da redação oficial.', o: ['14:30hs', '14h30', '14.30 h', '14 hs 30 min', '14h:30'], a: 1, e: 'Padrão: 14h30, 9h, 10h15min — sem ponto, sem dois-pontos e sem "hs".' }
    ], [
      ['Vocativo', '"Excelentíssimo Senhor" só para chefes de Poder; demais autoridades: "Senhor + cargo,"; "Ilustríssimo" dispensado.'],
      ['Vossa × Sua', 'Vossa: falando com a autoridade. Sua: falando dela. Verbo e possessivo na 3ª pessoa.'],
      ['Latinismos', 'ad hoc (para o caso), ad referendum (aprovação posterior), sine die (sem data), ex officio (de ofício), in fine (no final), ipsis litteris (textualmente).']
    ]);
    nova('trab', { t: '3. Relações humanas no trabalho: relacionamento interpessoal, comunicação, feedback e motivação', html: `
  <h3>Relacionamento interpessoal</h3>
  <ul><li><b>Empatia</b>: colocar-se no lugar do outro; <b>assertividade</b>: expressar opiniões e limites com clareza e respeito (entre a passividade e a agressividade).</li>
  <li><b>Inteligência emocional</b> (Goleman): <b>autoconsciência</b>, <b>autocontrole</b> (autogestão), <b>automotivação</b>, <b>empatia</b> e <b>habilidades sociais</b>.</li>
  <li><b>Janela de Johari</b>: área <b>aberta</b> (eu sei e os outros sabem), <b>cega</b> (os outros sabem, eu não), <b>oculta</b> (eu sei e escondo) e <b>desconhecida</b>. Pedir feedback reduz a área cega; revelar-se reduz a oculta.</li>
  <li><b>Feedback eficaz</b>: <b>descritivo</b> (não avaliativo), <b>específico</b>, <b>oportuno</b> (próximo do fato), sobre <b>comportamentos modificáveis</b>, solicitado ou bem-vindo e verificado com o receptor.</li>
  <li><b>Comunicação</b>: emissor, mensagem, canal, receptor, ruído e <b>retroação</b>. Barreiras: ruído, filtragem, percepção seletiva, sobrecarga de informação, linguagem, emoções.</li>
  <li><b>Atendimento ao público</b>: cortesia, presteza, clareza, discrição e impessoalidade (tratar a todos com igualdade).</li></ul>
  <h3>Teorias de motivação</h3>
  <div class="tw"><table><tr><th>Teoria</th><th>Ideia central</th></tr>
  <tr><td><b>Maslow</b> (hierarquia das necessidades)</td><td>fisiológicas → segurança → sociais (afiliação) → estima → <b>autorrealização</b>; necessidade satisfeita deixa de motivar</td></tr>
  <tr><td><b>Herzberg</b> (dois fatores)</td><td><b>higiênicos</b> (extrínsecos: salário, condições, supervisão, políticas) evitam a insatisfação, mas <b>não motivam</b>; <b>motivadores</b> (intrínsecos: realização, reconhecimento, o trabalho em si, responsabilidade, crescimento) geram satisfação</td></tr>
  <tr><td><b>McGregor</b> (X e Y)</td><td>X: as pessoas evitam o trabalho e precisam de controle; Y: o trabalho é natural, as pessoas buscam responsabilidade e se autocontrolam</td></tr>
  <tr><td><b>McClelland</b></td><td>necessidades adquiridas de <b>realização, poder e afiliação</b></td></tr>
  <tr><td><b>Vroom</b> (expectativa)</td><td>motivação = <b>expectância</b> (esforço → desempenho) × <b>instrumentalidade</b> (desempenho → recompensa) × <b>valência</b> (valor da recompensa)</td></tr>
  <tr><td><b>Adams</b> (equidade)</td><td>a pessoa compara a relação entre o que dá e o que recebe com a dos colegas</td></tr>
  <tr><td><b>Locke</b> (metas)</td><td>metas <b>específicas e desafiadoras</b>, aceitas e com feedback, elevam o desempenho</td></tr></table></div>`,
      links: [['Videoaulas: teorias de motivação para concursos', YT('teorias da motivação Maslow Herzberg Vroom concurso')]] }, [
      { q: 'Segundo a teoria dos dois fatores de Herzberg, o salário, as condições físicas de trabalho e o estilo de supervisão são fatores', o: ['motivacionais, que produzem satisfação duradoura.', 'higiênicos, que evitam a insatisfação, mas não geram motivação por si sós.', 'de autorrealização, no topo da pirâmide.', 'de valência, na teoria da expectativa.', 'irrelevantes para o comportamento no trabalho.'], a: 1, e: 'Para Herzberg, os fatores higiênicos (extrínsecos) evitam a insatisfação; os motivacionais (intrínsecos: realização, reconhecimento, responsabilidade, o trabalho em si) produzem satisfação e motivação.' },
      { q: 'Na hierarquia das necessidades de Maslow, a necessidade situada no topo da pirâmide é a de', o: ['segurança.', 'estima.', 'autorrealização.', 'afiliação.', 'fisiológica.'], a: 2, e: 'Da base para o topo: fisiológicas, segurança, sociais, estima e autorrealização.' },
      { q: 'Na teoria da expectativa de Vroom, o valor que o indivíduo atribui à recompensa que pode obter denomina-se', o: ['instrumentalidade.', 'expectância.', 'valência.', 'equidade.', 'higiene.'], a: 2, e: 'Valência é o valor atribuído à recompensa; expectância, a crença de que o esforço levará ao desempenho; instrumentalidade, a crença de que o desempenho levará à recompensa.' },
      { q: 'Um servidor recebe de sua chefia o seguinte retorno: "Na reunião de ontem, você interrompeu o colega três vezes antes que ele concluísse a apresentação." Esse feedback é adequado principalmente por ser', o: ['genérico e avaliativo.', 'descritivo, específico e oportuno.', 'tardio e impessoal.', 'focado em traços de personalidade.', 'anônimo.'], a: 1, e: 'Feedback eficaz descreve o comportamento observado (sem rotular a pessoa), é específico e dado perto do fato, tratando de algo que a pessoa pode mudar.' },
      { q: 'Na Janela de Johari, a área que contém aspectos do comportamento percebidos pelos outros, mas desconhecidos pela própria pessoa, é a área', o: ['aberta.', 'cega.', 'oculta.', 'desconhecida.', 'pública.'], a: 1, e: 'Área cega: os outros sabem, eu não. Diminui quando a pessoa solicita e acolhe feedback. A área oculta é o que eu sei e não revelo.' },
      { q: 'Na abordagem de Goleman, a capacidade de reconhecer as próprias emoções e seus efeitos corresponde à', o: ['empatia.', 'autoconsciência.', 'habilidade social.', 'automotivação.', 'assertividade.'], a: 1, e: 'Autoconsciência é reconhecer as próprias emoções; autocontrole, gerenciá-las; empatia, reconhecer as dos outros; habilidades sociais, lidar com relacionamentos.' }
    ], [
      ['Herzberg', 'Higiênicos (salário, condições, supervisão) evitam insatisfação. Motivadores (realização, reconhecimento, responsabilidade) motivam.'],
      ['Vroom', 'Motivação = expectância × instrumentalidade × valência.'],
      ['Feedback eficaz', 'Descritivo, específico, oportuno, sobre comportamento modificável.']
    ]);
    nova('trab', { t: '4. Liderança e poder, conflitos, grupos e equipes de trabalho', html: `
  <h3>Liderança</h3>
  <div class="tw"><table><tr><th>Abordagem</th><th>Ideia</th></tr>
  <tr><td>Estilos (White e Lippitt)</td><td><b>autocrático</b> (líder decide sozinho), <b>democrático</b> (decisão com o grupo), <b>liberal</b> (<i>laissez-faire</i>: o grupo decide, o líder quase não participa)</td></tr>
  <tr><td><b>Situacional</b> (Hersey e Blanchard)</td><td>o estilo depende da <b>maturidade</b> do liderado: baixa → <b>determinar</b> (dirigir); → <b>persuadir</b> (treinar); → <b>compartilhar</b> (apoiar); alta → <b>delegar</b></td></tr>
  <tr><td>Grid gerencial (Blake e Mouton)</td><td>preocupação com <b>produção</b> × com <b>pessoas</b>: 1.1 empobrecido, 9.1 tarefa, 1.9 clube de campo, 5.5 meio-termo, <b>9.9 equipe</b> (o ideal)</td></tr>
  <tr><td>Transacional × transformacional</td><td>transacional: troca recompensa por desempenho; transformacional: inspira, dá visão e desenvolve as pessoas</td></tr></table></div>
  <h3>Bases do poder (French e Raven)</h3>
  <ul><li><b>Legítimo</b> (do cargo), <b>de recompensa</b>, <b>coercitivo</b> (punição), <b>de competência</b> (perito, pelo conhecimento) e <b>referente</b> (admiração, carisma). Liderança não depende do cargo: o poder pessoal (competência e referência) é o que sustenta o líder informal.</li></ul>
  <h3>Conflitos (Thomas e Kilmann)</h3>
  <div class="tw"><table><tr><th>Estilo</th><th>Assertividade × cooperação</th><th>Resultado</th></tr>
  <tr><td><b>Competir</b></td><td>alta × baixa</td><td>ganha-perde</td></tr>
  <tr><td><b>Acomodar</b> (ceder)</td><td>baixa × alta</td><td>perde-ganha</td></tr>
  <tr><td><b>Evitar</b></td><td>baixa × baixa</td><td>adia o conflito</td></tr>
  <tr><td><b>Transigir</b> (compromisso)</td><td>média × média</td><td>cada lado cede parte</td></tr>
  <tr><td><b>Colaborar</b></td><td>alta × alta</td><td><b>ganha-ganha</b> (solução integrativa)</td></tr></table></div>
  <p class="muted">A visão interacionista admite conflitos <b>funcionais</b> (geram ideias e mudança) e <b>disfuncionais</b> (prejudicam o desempenho).</p>
  <h3>Grupos e equipes</h3>
  <ul><li><b>Grupo</b>: pessoas que interagem e compartilham informações, com responsabilidade <b>individual</b>. <b>Equipe</b>: objetivo comum, <b>responsabilidade mútua</b>, habilidades <b>complementares</b> e <b>sinergia positiva</b>.</li>
  <li>Estágios de Tuckman: <b>formação</b> (incerteza) → <b>tormenta</b> (conflitos de papéis e liderança) → <b>normatização</b> (coesão, regras) → <b>desempenho</b> → <b>desintegração</b> (equipes temporárias).</li>
  <li>Riscos: <b>pensamento de grupo</b> (<i>groupthink</i>: a busca de consenso suprime a crítica) e <b>folga social</b> (esforço menor no grupo).</li></ul>`,
      links: [['Videoaulas: liderança situacional e conflitos', YT('liderança situacional Hersey Blanchard Thomas Kilmann conflitos concurso')]] }, [
      { q: 'Segundo o modelo de liderança situacional de Hersey e Blanchard, diante de liderados com alta maturidade (capazes e dispostos), o estilo mais adequado é', o: ['determinar.', 'persuadir.', 'compartilhar.', 'delegar.', 'coagir.'], a: 3, e: 'Maturidade alta → delegar. Baixa maturidade pede determinar; maturidades intermediárias pedem persuadir e compartilhar.' },
      { q: 'No modelo de Thomas e Kilmann, o estilo de administração de conflitos que combina alta assertividade e alta cooperação, buscando soluções que atendam integralmente aos interesses das partes, é', o: ['competir.', 'acomodar.', 'evitar.', 'transigir.', 'colaborar.'], a: 4, e: 'Colaborar é o ganha-ganha (alta assertividade e alta cooperação). Transigir (compromisso) fica no meio-termo, com concessões de ambos os lados.' },
      { q: 'Um servidor sem cargo de chefia é procurado pelos colegas para orientar trabalhos difíceis, por seu conhecimento técnico reconhecido. Ele exerce poder do tipo', o: ['legítimo.', 'coercitivo.', 'de recompensa.', 'de competência (perito).', 'de posição.'], a: 3, e: 'Poder de competência (perito) decorre do conhecimento. O legítimo vem do cargo; o coercitivo, da capacidade de punir; o de recompensa, de conceder benefícios.' },
      { q: 'Diferencia uma equipe de trabalho de um simples grupo de trabalho', o: ['a existência de um chefe formal.', 'a responsabilidade mútua pelos resultados, as habilidades complementares e a sinergia positiva.', 'o número maior de integrantes.', 'a responsabilidade exclusivamente individual de cada membro.', 'a ausência de conflitos.'], a: 1, e: 'Na equipe, os membros compartilham um objetivo comum e a responsabilidade pelo resultado, com habilidades complementares e sinergia positiva. No grupo, cada um responde pela sua parte.' },
      { q: 'No modelo de Tuckman, o estágio em que surgem disputas por papéis e liderança e os conflitos entre os membros se intensificam é o de', o: ['formação.', 'tormenta.', 'normatização.', 'desempenho.', 'desintegração.'], a: 1, e: 'Formação → tormenta (conflitos) → normatização (coesão) → desempenho → desintegração.' },
      { q: 'No grid gerencial de Blake e Mouton, o estilo considerado ideal, com alta preocupação tanto com a produção quanto com as pessoas, é o', o: ['1.1', '9.1', '1.9', '5.5', '9.9'], a: 4, e: '9.9 (gerência de equipe). 1.1 é o empobrecido; 9.1, o voltado à tarefa; 1.9, o "clube de campo"; 5.5, o meio-termo.' }
    ], [
      ['Liderança situacional', 'Maturidade baixa → determinar → persuadir → compartilhar → delegar (alta).'],
      ['Thomas-Kilmann', 'Competir, acomodar, evitar, transigir, colaborar (ganha-ganha).'],
      ['Bases do poder', 'Legítimo, recompensa, coercitivo, competência (perito), referente.'],
      ['Tuckman', 'Formação, tormenta, normatização, desempenho, desintegração.']
    ]);
  };

  /* ================= Assessor: Administração Geral e Administração Pública ================= */
  function gestaoAssess() {
    var nova = AT.nova;
    nova('admg', { t: '1. Abordagens da administração e funções administrativas (PODC)', html: `
  <div class="tw"><table><tr><th>Abordagem</th><th>Ênfase</th><th>Ideias-chave</th></tr>
  <tr><td><b>Administração Científica</b> (Taylor)</td><td><b>tarefas</b></td><td>estudo de tempos e movimentos, padronização, seleção científica, incentivos salariais; <i>homo economicus</i></td></tr>
  <tr><td><b>Teoria Clássica</b> (Fayol)</td><td><b>estrutura</b></td><td>funções administrativas (prever, organizar, comandar, coordenar, controlar) e 14 princípios: divisão do trabalho, autoridade e responsabilidade, <b>unidade de comando</b>, unidade de direção, cadeia escalar...</td></tr>
  <tr><td><b>Burocrática</b> (Weber)</td><td>estrutura</td><td>formalidade, <b>impessoalidade</b>, profissionalismo, hierarquia; autoridade racional-legal. Disfunções (Merton): apego às regras, excesso de papelório, resistência a mudanças, despersonalização</td></tr>
  <tr><td><b>Relações Humanas</b> (Mayo, Hawthorne)</td><td><b>pessoas</b></td><td>organização informal, grupos, motivação social; <i>homo social</i></td></tr>
  <tr><td><b>Estruturalista</b></td><td>estrutura e ambiente</td><td>organização formal e informal juntas; conflitos são inevitáveis; <i>homem organizacional</i></td></tr>
  <tr><td><b>Comportamental</b></td><td>pessoas</td><td>motivação (Maslow, Herzberg, McGregor); <b>Simon</b>: processo decisório e <b>racionalidade limitada</b> (<i>homem administrativo</i>, que busca a decisão satisfatória)</td></tr>
  <tr><td><b>Neoclássica</b> (Drucker)</td><td>resultados</td><td>funções <b>PODC</b>, eclética, <b>APO</b></td></tr>
  <tr><td><b>Sistêmica</b></td><td>ambiente</td><td>organização como <b>sistema aberto</b>: entradas, processamento, saídas, retroação; sinergia, homeostase, <b>equifinalidade</b>, entropia negativa</td></tr>
  <tr><td><b>Contingencial</b></td><td>ambiente e tecnologia</td><td><b>não há uma única melhor maneira</b>: tudo depende; Burns e Stalker (mecanicista × <b>orgânica</b>), Lawrence e Lorsch (diferenciação e integração), Woodward (tecnologia)</td></tr></table></div>
  <h3>Funções administrativas (PODC)</h3>
  <ul><li><b>Planejar</b>: definir objetivos e os meios para alcançá-los. <b>Organizar</b>: dividir o trabalho, alocar recursos, definir autoridade. <b>Dirigir</b>: liderar, motivar, comunicar. <b>Controlar</b>: medir o desempenho, comparar com o padrão e corrigir.</li>
  <li>Habilidades do administrador (Katz): <b>técnicas</b> (mais importantes na base), <b>humanas</b> (em todos os níveis) e <b>conceituais</b> (mais importantes no topo).</li></ul>`,
      links: [['Videoaulas: teorias da administração', YT('teorias da administração Taylor Fayol Weber contingencial concurso')]] }, [
      { q: 'A abordagem da administração que enfatiza a estrutura organizacional e propõe as funções de prever, organizar, comandar, coordenar e controlar, além de princípios como unidade de comando e cadeia escalar, é a', o: ['Administração Científica de Taylor.', 'Teoria Clássica de Fayol.', 'Teoria das Relações Humanas.', 'Teoria da Contingência.', 'Teoria dos Sistemas.'], a: 1, e: 'Fayol (Teoria Clássica) enfatiza a estrutura e as funções administrativas. Taylor enfatiza as tarefas; Relações Humanas, as pessoas; Contingência e Sistemas, o ambiente.' },
      { q: 'A Teoria da Contingência sustenta que', o: ['existe uma única melhor maneira de organizar, válida para qualquer organização.', 'não há uma forma única e melhor de administrar: a estrutura e as práticas eficazes dependem das condições do ambiente e da tecnologia.', 'a organização informal deve ser eliminada.', 'o trabalhador é motivado exclusivamente por recompensas salariais.', 'a burocracia é sempre a forma mais eficiente.'], a: 1, e: 'Para a Contingência, tudo é relativo: ambientes estáveis favorecem estruturas mecanicistas; ambientes dinâmicos, estruturas orgânicas (Burns e Stalker).' },
      { q: 'Herbert Simon, na abordagem comportamental, introduziu o conceito de racionalidade limitada, segundo o qual o tomador de decisão', o: ['sempre escolhe a alternativa ótima, por conhecer todas as opções.', 'busca soluções satisfatórias, porque não dispõe de todas as informações nem de capacidade para processar todas as alternativas.', 'decide apenas por intuição.', 'transfere as decisões aos subordinados.', 'ignora as consequências de suas escolhas.'], a: 1, e: 'Racionalidade limitada: o "homem administrativo" decide com informações e capacidade limitadas e escolhe a alternativa satisfatória, não a ótima.' },
      { q: 'Na visão da organização como sistema aberto, a propriedade pela qual um mesmo resultado final pode ser alcançado a partir de condições iniciais diferentes e por caminhos distintos é a', o: ['entropia.', 'homeostase.', 'equifinalidade.', 'sinergia.', 'diferenciação.'], a: 2, e: 'Equifinalidade. Homeostase é o equilíbrio dinâmico; sinergia, o todo maior que a soma das partes; entropia, a tendência à desorganização.' },
      { q: 'Entre as disfunções da burocracia apontadas por Merton está', o: ['a ausência de normas escritas.', 'a internalização e o apego excessivo às regras, que passam de meios a fins.', 'a falta de hierarquia.', 'a pessoalidade nas relações.', 'a ausência de especialização.'], a: 1, e: 'Disfunções: apego às regras, excesso de formalismo e papelório, resistência a mudanças, despersonalização do relacionamento, exibição de sinais de autoridade, dificuldade no atendimento ao público.' },
      { q: 'Segundo Katz, as habilidades conceituais (visão do conjunto, capacidade de abstração) são mais importantes', o: ['no nível operacional.', 'no nível institucional (alta administração).', 'igualmente em todos os níveis.', 'apenas para os técnicos.', 'apenas para os supervisores de primeira linha.'], a: 1, e: 'Habilidades técnicas pesam mais na base; humanas são importantes em todos os níveis; conceituais, no topo.' }
    ], [
      ['Ênfases das teorias', 'Tarefas (Taylor); estrutura (Fayol, Weber); pessoas (Relações Humanas, Comportamental); ambiente (Sistemas, Contingência).'],
      ['PODC', 'Planejar, organizar, dirigir, controlar (neoclássica). Fayol: prever, organizar, comandar, coordenar, controlar.'],
      ['Simon', 'Racionalidade limitada: decisão satisfatória, não ótima.']
    ]);
    nova('admg', { t: '2. Planejamento estratégico, tático e operacional; ferramentas (SWOT, GUT, 5W2H); APO e processo decisório', html: `
  <h3>Níveis de planejamento</h3>
  <div class="tw"><table><tr><th>Nível</th><th>Quem</th><th>Prazo</th><th>Abrangência</th></tr>
  <tr><td><b>Estratégico</b></td><td>alta administração</td><td>longo</td><td>a organização inteira e sua relação com o ambiente</td></tr>
  <tr><td><b>Tático</b></td><td>gerência intermediária</td><td>médio</td><td>departamentos ou áreas</td></tr>
  <tr><td><b>Operacional</b></td><td>supervisão</td><td>curto</td><td>tarefas e rotinas</td></tr></table></div>
  <ul><li><b>Missão</b>: a razão de ser da organização (presente). <b>Visão</b>: onde quer chegar (futuro desejado). <b>Valores</b>: princípios que orientam as condutas.</li>
  <li>Etapas: diagnóstico (missão, visão, análise interna e externa) → formulação de objetivos e estratégias → implementação → controle e avaliação.</li></ul>
  <h3>Análise SWOT (FOFA)</h3>
  <div class="tw"><table><tr><th></th><th>Oportunidades (externo)</th><th>Ameaças (externo)</th></tr>
  <tr><td><b>Forças</b> (interno)</td><td>estratégia de <b>desenvolvimento / ofensiva</b></td><td>estratégia de <b>manutenção / confronto</b></td></tr>
  <tr><td><b>Fraquezas</b> (interno)</td><td>estratégia de <b>crescimento / reforço</b></td><td>estratégia de <b>sobrevivência / defensiva</b></td></tr></table></div>
  <h3>Outras ferramentas</h3>
  <ul><li><b>Matriz GUT</b>: prioriza problemas pela nota (1 a 5) de <b>Gravidade × Urgência × Tendência</b>; o maior produto é o mais prioritário.</li>
  <li><b>5W2H</b>: plano de ação — <i>What</i> (o quê), <i>Why</i> (por quê), <i>Where</i> (onde), <i>When</i> (quando), <i>Who</i> (quem), <i>How</i> (como), <i>How much</i> (quanto custa).</li>
  <li><b>Estratégias genéricas de Porter</b>: <b>liderança em custo</b>, <b>diferenciação</b> e <b>enfoque</b> (em custo ou em diferenciação num segmento). As cinco forças: rivalidade, novos entrantes, substitutos, poder dos fornecedores e dos clientes.</li>
  <li><b>BSC</b> (Kaplan e Norton): perspectivas financeira, dos clientes (no setor público, da sociedade), dos processos internos e de aprendizado e crescimento, ligadas pelo mapa estratégico.</li>
  <li><b>APO</b> (Drucker): objetivos fixados <b>em conjunto</b> por chefe e subordinado, com avaliação periódica dos resultados.</li></ul>
  <h3>Processo decisório</h3>
  <ul><li>Etapas: identificar o problema → levantar alternativas → avaliar → escolher → implementar → avaliar o resultado.</li>
  <li>Decisões <b>programadas</b> (rotineiras, com regras) × <b>não programadas</b> (novas, não estruturadas, típicas da alta direção).</li>
  <li>Modelos: <b>racional</b> (análise completa), <b>racionalidade limitada</b> (Simon), <b>incremental</b> (Lindblom: pequenos ajustes a partir do que existe), <b>lata de lixo</b> (decisões em organizações anárquicas).</li></ul>`,
      links: [['Videoaulas: planejamento estratégico e SWOT', YT('planejamento estratégico SWOT matriz GUT 5W2H concurso')]] }, [
      { q: 'Na análise SWOT, as oportunidades e as ameaças referem-se', o: ['ao ambiente interno da organização.', 'ao ambiente externo da organização.', 'apenas aos concorrentes diretos.', 'aos recursos financeiros disponíveis.', 'à cultura organizacional.'], a: 1, e: 'Forças e fraquezas são do ambiente interno (controláveis); oportunidades e ameaças, do externo (não controláveis).' },
      { q: 'A ferramenta que prioriza problemas pela multiplicação de notas atribuídas à gravidade, à urgência e à tendência de agravamento de cada um é a', o: ['matriz SWOT.', 'matriz GUT.', 'ferramenta 5W2H.', 'curva ABC.', 'análise de Pareto.'], a: 1, e: 'Matriz GUT: Gravidade × Urgência × Tendência, com notas de 1 a 5. O 5W2H organiza planos de ação; o Pareto também prioriza, mas pela frequência das causas.' },
      { q: 'O planejamento tático', o: ['é elaborado pela alta administração e abrange a organização como um todo, a longo prazo.', 'é elaborado no nível intermediário, abrange departamentos ou áreas e tem horizonte de médio prazo.', 'detalha tarefas e rotinas diárias, a curto prazo.', 'dispensa objetivos mensuráveis.', 'substitui o planejamento estratégico.'], a: 1, e: 'Estratégico: alta administração, longo prazo, organização inteira. Tático: gerência média, médio prazo, áreas. Operacional: supervisão, curto prazo, tarefas.' },
      { q: 'Uma organização com pontos fortes relevantes que enfrenta ameaças no ambiente externo tende, segundo a análise SWOT, a adotar estratégia de', o: ['sobrevivência.', 'crescimento.', 'manutenção (confronto).', 'desenvolvimento (ofensiva).', 'liquidação.'], a: 2, e: 'Forças + ameaças: manutenção (confronto). Forças + oportunidades: desenvolvimento; fraquezas + oportunidades: crescimento; fraquezas + ameaças: sobrevivência.' },
      { q: 'A Administração por Objetivos (APO), proposta por Drucker, caracteriza-se por', o: ['objetivos impostos pela cúpula, sem participação dos subordinados.', 'objetivos fixados em conjunto entre chefe e subordinado, com avaliação periódica dos resultados alcançados.', 'ênfase nos métodos de trabalho, e não nos resultados.', 'ausência de controle.', 'planejamento exclusivamente operacional.'], a: 1, e: 'Na APO, gerente e subordinado definem juntos os objetivos, os resultados esperados e acompanham o desempenho periodicamente.' },
      { q: 'Na ferramenta 5W2H, a pergunta "How much" corresponde a', o: ['quem fará a atividade.', 'quanto custará a atividade.', 'quando a atividade será feita.', 'por que a atividade será feita.', 'onde a atividade será feita.'], a: 1, e: '"How much" é o custo. Who = quem; When = quando; Why = por quê; Where = onde; What = o quê; How = como.' },
      { q: 'A missão de uma organização', o: ['descreve a situação futura que ela deseja alcançar.', 'expressa sua razão de ser, o propósito pelo qual existe.', 'é o conjunto de metas operacionais do ano.', 'corresponde à análise de forças e fraquezas.', 'é sinônimo de visão.'], a: 1, e: 'Missão: razão de ser (presente). Visão: o futuro desejado. Valores: princípios que orientam o comportamento.' }
    ], [
      ['Níveis de planejamento', 'Estratégico (topo, longo prazo, toda a organização); tático (meio, médio prazo, áreas); operacional (base, curto prazo, tarefas).'],
      ['SWOT: estratégias', 'F+O desenvolvimento; F+A manutenção; Fr+O crescimento; Fr+A sobrevivência.'],
      ['GUT e 5W2H', 'GUT: gravidade × urgência × tendência. 5W2H: o quê, por quê, onde, quando, quem, como, quanto.'],
      ['Missão × visão', 'Missão: razão de ser. Visão: aonde quer chegar.']
    ]);
    nova('admg', { t: '3. Estrutura organizacional, departamentalização, OSM e medição de desempenho', html: `
  <h3>Elementos da estrutura</h3>
  <ul><li><b>Especialização</b>, <b>cadeia de comando</b>, <b>amplitude de controle</b> (quantos subordinados por chefe — ampla gera estrutura <b>achatada</b>; estreita, estrutura <b>alta</b>), <b>centralização × descentralização</b>, <b>formalização</b>.</li></ul>
  <div class="tw"><table><tr><th>Tipo de estrutura</th><th>Característica</th></tr>
  <tr><td><b>Linear</b></td><td>autoridade linear e <b>unidade de comando</b>; simples, rígida</td></tr>
  <tr><td><b>Funcional</b></td><td>autoridade funcional (Taylor): o subordinado responde a vários especialistas</td></tr>
  <tr><td><b>Linha-staff</b></td><td>linha decide; o <b>staff</b> (assessoria) aconselha e presta serviços especializados</td></tr>
  <tr><td><b>Matricial</b></td><td><b>dupla subordinação</b> (área funcional e projeto); flexível, mas gera conflitos de autoridade</td></tr>
  <tr><td>Divisional / em rede</td><td>unidades por produto ou região; parcerias externas coordenadas por um núcleo</td></tr></table></div>
  <div class="tw"><table><tr><th>Departamentalização</th><th>Critério</th></tr>
  <tr><td>Funcional</td><td>por função (finanças, pessoal, jurídico) — a mais comum</td></tr>
  <tr><td>Por produto ou serviço</td><td>por aquilo que se entrega</td></tr>
  <tr><td>Geográfica</td><td>por território (regionais)</td></tr>
  <tr><td>Por clientela</td><td>por tipo de público</td></tr>
  <tr><td>Por processo</td><td>pelas etapas do processo produtivo</td></tr>
  <tr><td>Por projeto</td><td>por empreendimento temporário</td></tr></table></div>
  <h3>OSM — Organização, Sistemas e Métodos</h3>
  <ul><li>Análise administrativa para racionalizar estruturas e rotinas: <b>organogramas</b>, <b>fluxogramas</b>, <b>manuais</b>, formulários e <b>layout</b>.</li>
  <li>Símbolos do fluxograma: elipse (<b>início/fim</b>), retângulo (<b>atividade</b>), losango (<b>decisão</b>), documento, seta (fluxo).</li></ul>
  <h3>Medição de desempenho</h3>
  <div class="tw"><table><tr><th>Dimensão</th><th>Pergunta</th></tr>
  <tr><td><b>Eficiência</b></td><td>fez com o <b>menor uso de recursos</b>? (relação insumo/produto; "fazer certo as coisas")</td></tr>
  <tr><td><b>Eficácia</b></td><td><b>alcançou os objetivos e metas</b>? ("fazer as coisas certas")</td></tr>
  <tr><td><b>Efetividade</b></td><td>gerou o <b>impacto</b> esperado na sociedade?</td></tr>
  <tr><td><b>Economicidade</b></td><td>obteve os insumos ao menor custo, mantida a qualidade?</td></tr></table></div>
  <ul><li>Bons indicadores são mensuráveis, comparáveis, confiáveis e de baixo custo de obtenção; as metas devem ser <b>SMART</b> (específicas, mensuráveis, alcançáveis, relevantes e temporais).</li></ul>`,
      links: [['Videoaulas: estrutura organizacional', YT('estrutura organizacional departamentalização matricial linha staff concurso')]] }, [
      { q: 'A estrutura organizacional caracterizada pela dupla subordinação, em que o funcionário responde ao gerente funcional e ao gerente de projeto, é a estrutura', o: ['linear.', 'funcional.', 'linha-staff.', 'matricial.', 'divisional.'], a: 3, e: 'Matricial: combina departamentalização funcional e por projetos, com dupla subordinação. A linear preserva a unidade de comando.' },
      { q: 'Uma amplitude de controle ampla, com muitos subordinados por chefe, tende a produzir uma estrutura', o: ['alta, com muitos níveis hierárquicos.', 'achatada, com poucos níveis hierárquicos.', 'matricial.', 'mais centralizada, necessariamente.', 'sem cadeia de comando.'], a: 1, e: 'Mais subordinados por chefe = menos níveis = estrutura achatada. Amplitude estreita gera estrutura alta (verticalizada).' },
      { q: 'Na medição do desempenho, o conceito que se refere ao alcance dos objetivos e metas estabelecidos, independentemente dos recursos empregados, é', o: ['eficiência.', 'eficácia.', 'efetividade.', 'economicidade.', 'produtividade.'], a: 1, e: 'Eficácia = alcance das metas. Eficiência = relação entre recursos e resultados; efetividade = impacto na sociedade; economicidade = menor custo dos insumos.' },
      { q: 'Em um fluxograma, o símbolo em forma de losango representa', o: ['o início ou o fim do processo.', 'uma decisão, com caminhos alternativos.', 'uma atividade ou operação.', 'um documento.', 'um arquivo.'], a: 1, e: 'Losango: decisão (sim/não). Elipse: início/fim; retângulo: atividade; símbolo de documento para documentos.' },
      { q: 'Na estrutura linha-staff,', o: ['os órgãos de staff têm autoridade de comando sobre os órgãos de linha.', 'os órgãos de linha têm autoridade de decisão e execução, e os de staff prestam assessoria e serviços especializados.', 'não há hierarquia.', 'cada empregado responde a vários especialistas, como na funcional.', 'há dupla subordinação permanente.'], a: 1, e: 'Linha decide e executa a atividade-fim; staff assessora, aconselha e presta serviços especializados, sem comando sobre a linha.' },
      { q: 'Uma secretaria municipal que organiza suas unidades em regionais Norte, Sul, Leste e Centro adota departamentalização', o: ['funcional.', 'por produto.', 'geográfica (territorial).', 'por processo.', 'por projeto.'], a: 2, e: 'Departamentalização geográfica: divisão por território, útil quando o serviço precisa estar próximo do público em áreas dispersas.' }
    ], [
      ['Eficiência × eficácia × efetividade', 'Eficiência: recursos (fazer certo). Eficácia: metas (fazer a coisa certa). Efetividade: impacto social.'],
      ['Amplitude de controle', 'Ampla → estrutura achatada. Estreita → estrutura alta.'],
      ['Tipos de estrutura', 'Linear (unidade de comando); funcional (vários especialistas); linha-staff (assessoria); matricial (dupla subordinação).']
    ]);
    nova('admg', { t: '4. Gestão de pessoas: avaliação de desempenho, gestão por competências e qualidade de vida no trabalho', html: `
  <h3>Avaliação de desempenho</h3>
  <div class="tw"><table><tr><th>Método</th><th>Como funciona</th></tr>
  <tr><td>Escalas gráficas</td><td>fatores (qualidade, produtividade...) com graus; simples, mas sujeita a efeito halo</td></tr>
  <tr><td>Escolha forçada</td><td>o avaliador escolhe, em blocos de frases, a que mais e a que menos descreve o avaliado</td></tr>
  <tr><td>Incidentes críticos</td><td>registro de comportamentos extremamente positivos ou negativos</td></tr>
  <tr><td>Pesquisa de campo</td><td>entrevista do chefe com um especialista de RH</td></tr>
  <tr><td>Comparação aos pares / distribuição forçada</td><td>ranking entre colegas / cotas por faixa</td></tr>
  <tr><td><b>360 graus</b></td><td>avaliação por chefes, pares, subordinados, clientes e autoavaliação</td></tr>
  <tr><td>APO / por resultados</td><td>comparação entre metas acordadas e resultados</td></tr></table></div>
  <p><b>Erros de avaliação</b>: <b>efeito halo</b> (uma característica contamina a avaliação das demais), <b>tendência central</b> (notas médias para todos), <b>leniência</b> ou <b>severidade</b>, <b>recência</b> (só os fatos recentes), <b>primeira impressão</b>, <b>semelhança</b> ("parecido comigo") e estereótipos.</p>
  <h3>Gestão por competências</h3>
  <ul><li>Competência = <b>CHA</b>: <b>conhecimentos</b> (saber), <b>habilidades</b> (saber fazer) e <b>atitudes</b> (querer fazer), que agregam valor à organização e à pessoa.</li>
  <li>Competências <b>organizacionais</b> (essenciais — <i>core competences</i>) e <b>individuais</b> (humanas ou profissionais).</li>
  <li>Etapas: definir a estratégia → <b>mapear</b> as competências necessárias e as existentes → identificar a <b>lacuna (gap)</b> → captar e desenvolver (treinamento) → acompanhar e avaliar → retribuir.</li></ul>
  <h3>Treinamento e desenvolvimento</h3>
  <ul><li>Ciclo: <b>diagnóstico (levantamento de necessidades)</b> → planejamento → execução → avaliação. Níveis de avaliação de Kirkpatrick: <b>reação</b>, <b>aprendizagem</b>, <b>comportamento</b> (aplicação no trabalho) e <b>resultados</b>.</li></ul>
  <h3>Qualidade de vida no trabalho (QVT)</h3>
  <ul><li><b>Walton</b> (8 dimensões): compensação justa e adequada; condições de trabalho; uso e desenvolvimento de capacidades; oportunidade de crescimento; integração social; <b>constitucionalismo</b> (direitos, privacidade, liberdade de expressão); trabalho e espaço total de vida; relevância social do trabalho.</li>
  <li><b>Hackman e Oldham</b>: dimensões do cargo — variedade de habilidades, identidade da tarefa, significado da tarefa, <b>autonomia</b> e <b>feedback</b>.</li></ul>`,
      links: [['Videoaulas: avaliação de desempenho e competências', YT('avaliação de desempenho métodos erros gestão por competências concurso')]] }, [
      { q: 'O erro de avaliação de desempenho em que o avaliador deixa que uma única característica marcante do avaliado influencie sua avaliação em todos os demais fatores é o', o: ['efeito de recência.', 'efeito halo.', 'erro de tendência central.', 'erro de leniência.', 'erro de contraste.'], a: 1, e: 'Efeito halo (ou auréola). Tendência central é dar notas médias a todos; recência, considerar só fatos recentes; leniência, avaliar todos de forma benevolente.' },
      { q: 'O método de avaliação de desempenho em que o servidor é avaliado por superiores, pares, subordinados, clientes e por ele próprio é a avaliação', o: ['por escalas gráficas.', '360 graus.', 'por incidentes críticos.', 'por escolha forçada.', 'por pesquisa de campo.'], a: 1, e: 'Avaliação 360 graus: múltiplas fontes, inclusive autoavaliação, reduzindo o viés de um único avaliador.' },
      { q: 'Na gestão por competências, a sigla CHA corresponde a', o: ['capacidade, hierarquia e autoridade.', 'conhecimentos, habilidades e atitudes.', 'cargo, horário e atribuições.', 'controle, harmonia e avaliação.', 'competência, hábito e aptidão.'], a: 1, e: 'Conhecimentos (saber), habilidades (saber fazer) e atitudes (querer fazer).' },
      { q: 'No modelo de gestão por competências, a diferença entre as competências necessárias à estratégia da organização e as competências de que ela já dispõe é denominada', o: ['competência essencial.', 'lacuna (gap) de competências.', 'avaliação 360 graus.', 'plano de cargos.', 'efeito halo.'], a: 1, e: 'O mapeamento identifica o gap (lacuna), que orienta captação e desenvolvimento de pessoas.' },
      { q: 'No modelo de avaliação de treinamento de Kirkpatrick, o nível que verifica se o participante passou a aplicar no trabalho o que aprendeu é o de', o: ['reação.', 'aprendizagem.', 'comportamento.', 'resultados.', 'satisfação.'], a: 2, e: 'Reação (satisfação com o curso) → aprendizagem (o que foi assimilado) → comportamento (aplicação no trabalho) → resultados (impacto na organização).' },
      { q: 'No modelo de qualidade de vida no trabalho de Walton, a dimensão "constitucionalismo" refere-se', o: ['ao salário compatível com o mercado.', 'aos direitos dos trabalhadores, à privacidade, à liberdade de expressão e ao tratamento imparcial na organização.', 'à relevância social do trabalho.', 'às condições físicas do ambiente.', 'às oportunidades de carreira.'], a: 1, e: 'Constitucionalismo: respeito a direitos trabalhistas, privacidade, liberdade de expressão e normas claras e imparciais.' }
    ], [
      ['Erros de avaliação', 'Halo (um traço contamina tudo), tendência central, leniência/severidade, recência, semelhança.'],
      ['CHA', 'Conhecimentos (saber), habilidades (saber fazer), atitudes (querer fazer).'],
      ['Kirkpatrick', 'Reação → aprendizagem → comportamento → resultados.']
    ]);
    nova('admg', { t: '5. Gestão de projetos e gestão de processos; qualidade e melhoria contínua', html: `
  <h3>Projetos</h3>
  <ul><li><b>Projeto</b>: esforço <b>temporário</b> para criar um produto, serviço ou resultado <b>único</b> (PMBOK). Diferente da operação, que é contínua e repetitiva.</li>
  <li>Grupos de processos: <b>iniciação</b> (termo de abertura), <b>planejamento</b>, <b>execução</b>, <b>monitoramento e controle</b>, <b>encerramento</b>.</li>
  <li><b>Restrição tripla</b>: escopo, prazo e custo (com a qualidade no centro). Mudar um afeta os outros.</li>
  <li><b>EAP</b> (estrutura analítica do projeto): decomposição hierárquica do escopo em entregas e pacotes de trabalho.</li>
  <li><b>Caminho crítico</b>: a sequência mais longa de atividades dependentes — define a duração mínima do projeto; suas atividades têm <b>folga zero</b>. <b>Gráfico de Gantt</b>: barras no tempo.</li>
  <li><b>Partes interessadas</b> (stakeholders): quem afeta ou é afetado pelo projeto. <b>Escritório de projetos (PMO)</b>: padroniza e apoia a gestão dos projetos.</li></ul>
  <h3>Processos</h3>
  <ul><li><b>Processo</b>: conjunto de atividades inter-relacionadas que transformam <b>entradas em saídas</b> com valor para um cliente. Tipos: <b>finalísticos</b> (primários), <b>de apoio</b> e <b>gerenciais</b>.</li>
  <li><b>BPM</b>: gestão por processos — mapear o <b>AS IS</b> (situação atual), desenhar o <b>TO BE</b> (situação desejada), implantar, monitorar e melhorar.</li>
  <li><b>Melhoria contínua</b> (<i>kaizen</i>, incremental) × <b>reengenharia</b> (Hammer e Champy: repensar radicalmente os processos).</li>
  <li><b>Ciclo PDCA</b> (Shewhart/Deming): <b>Plan</b> (planejar), <b>Do</b> (executar), <b>Check</b> (verificar), <b>Act</b> (agir corretivamente e padronizar).</li></ul>
  <h3>Ferramentas da qualidade</h3>
  <div class="tw"><table><tr><th>Ferramenta</th><th>Para quê</th></tr>
  <tr><td><b>Ishikawa</b> (espinha de peixe, causa e efeito)</td><td>organizar as causas de um problema (6M: método, máquina, mão de obra, material, meio ambiente, medida)</td></tr>
  <tr><td><b>Pareto</b></td><td>priorizar: poucas causas respondem pela maior parte dos efeitos (80/20)</td></tr>
  <tr><td>Folha de verificação, histograma, dispersão, carta de controle, fluxograma</td><td>coletar dados, ver distribuição, correlação, estabilidade e o fluxo</td></tr>
  <tr><td><b>5S</b></td><td>utilização (seiri), ordenação (seiton), limpeza (seiso), saúde/padronização (seiketsu), autodisciplina (shitsuke)</td></tr>
  <tr><td><b>Benchmarking</b></td><td>comparar-se com as melhores práticas de outras organizações</td></tr></table></div>`,
      links: [['Videoaulas: gestão de projetos e processos', YT('gestão de projetos PMBOK caminho crítico gestão de processos PDCA concurso')]] }, [
      { q: 'Segundo o PMBOK, projeto é', o: ['uma atividade contínua e repetitiva da organização.', 'um esforço temporário empreendido para criar um produto, serviço ou resultado único.', 'o conjunto de rotinas permanentes de um setor.', 'o mesmo que processo.', 'qualquer atividade com orçamento próprio.'], a: 1, e: 'Projetos são temporários (início e fim definidos) e produzem resultado único; operações são contínuas e repetitivas.' },
      { q: 'No gerenciamento de projetos, o caminho crítico corresponde', o: ['à sequência de atividades com maior custo.', 'à sequência mais longa de atividades dependentes, que determina a duração mínima do projeto, cujas atividades não têm folga.', 'às atividades de menor risco.', 'ao conjunto de entregas do escopo.', 'às atividades que podem ser adiadas sem impacto.'], a: 1, e: 'Atraso em atividade do caminho crítico atrasa o projeto inteiro (folga zero).' },
      { q: 'A ferramenta que decompõe hierarquicamente o escopo do projeto em entregas e pacotes de trabalho menores e mais gerenciáveis é a', o: ['matriz de responsabilidades.', 'estrutura analítica do projeto (EAP).', 'curva S.', 'matriz GUT.', 'carta de controle.'], a: 1, e: 'A EAP (WBS, em inglês) organiza o escopo em níveis, até os pacotes de trabalho.' },
      { q: 'No ciclo PDCA, a etapa em que se comparam os resultados obtidos com as metas planejadas é a', o: ['Plan.', 'Do.', 'Check.', 'Act.', 'Control.'], a: 2, e: 'Check = verificar. Plan = planejar; Do = executar; Act = agir corretivamente e padronizar.' },
      { q: 'A ferramenta da qualidade que organiza as possíveis causas de um problema em categorias como método, máquina, mão de obra, material, meio ambiente e medida é o', o: ['diagrama de Pareto.', 'diagrama de Ishikawa (causa e efeito).', 'histograma.', 'gráfico de Gantt.', 'fluxograma.'], a: 1, e: 'Ishikawa (espinha de peixe), com os 6M. O Pareto ordena as causas pela frequência para priorizar.' },
      { q: 'A abordagem que propõe repensar e redesenhar radicalmente os processos da organização, em vez de melhorá-los de forma incremental, é a', o: ['melhoria contínua (kaizen).', 'reengenharia.', 'gestão da qualidade total.', 'benchmarking.', 'metodologia 5S.'], a: 1, e: 'Reengenharia (Hammer e Champy): mudanças radicais e descontínuas. Kaizen é melhoria contínua e incremental.' }
    ], [
      ['Projeto × operação', 'Projeto: temporário e único. Operação: contínua e repetitiva.'],
      ['Caminho crítico', 'Sequência mais longa; folga zero; define a duração mínima.'],
      ['PDCA', 'Plan, Do, Check (verificar), Act (corrigir e padronizar).'],
      ['Kaizen × reengenharia', 'Kaizen: incremental. Reengenharia: radical.']
    ]);
    nova('admg', { t: '6. Administração de materiais e patrimônio: classificação ABC, estoques, recebimento, armazenagem, tombamento, inventário, alienação e baixa', html: `
  <h3>Materiais e estoques</h3>
  <ul><li><b>Curva ABC</b> (classificação por valor de consumo): <b>A</b> = poucos itens (cerca de 10 a 20%) que concentram a maior parte do valor (cerca de 70 a 80%) — controle rigoroso; <b>C</b> = muitos itens de pouco valor. Classificação <b>XYZ</b>: por <b>criticidade</b> (Z = imprescindível, sem substituto).</li>
  <li><b>Estoque de segurança</b> (mínimo): protege contra atrasos e picos de consumo. <b>Ponto de pedido</b> = consumo médio × tempo de reposição + estoque de segurança. <b>Estoque máximo</b> = estoque de segurança + lote de compra.</li>
  <li><b>Recebimento</b>: entrada provisória → conferência <b>quantitativa</b> e <b>qualitativa</b> → aceite (regularização) ou recusa/devolução.</li>
  <li><b>Armazenagem</b>: <b>PEPS</b> (primeiro que entra, primeiro que sai — evita vencimentos), materiais de maior giro perto da expedição, pesados embaixo, endereçamento e proteção contra umidade.</li></ul>
  <h3>Patrimônio</h3>
  <ul><li><b>Material de consumo</b> × <b>permanente</b>: é de consumo o que perde a identidade ou tem uso limitado a cerca de <b>dois anos</b> — pelos critérios de <b>durabilidade</b>, <b>fragilidade</b>, <b>perecibilidade</b>, <b>incorporabilidade</b> (incorpora-se a outro bem) e <b>transformabilidade</b> (adquirido para transformação).</li>
  <li><b>Tombamento</b>: registro do bem permanente no patrimônio, com <b>número de identificação</b> (plaqueta, etiqueta). <b>Carga patrimonial</b>: responsabilidade do servidor pela guarda, formalizada em <b>termo de responsabilidade</b>.</li>
  <li><b>Inventário</b>: verificação física dos bens e confronto com os registros — <b>anual</b>, inicial, de transferência (troca de responsável), de extinção e eventual.</li>
  <li><b>Alienação</b> (venda, permuta, doação): exige interesse público justificado e avaliação; para imóveis da administração direta, <b>autorização legislativa</b> e licitação (Lei 14.133, art. 76 — em Porto Alegre, também LO, art. 12). Modalidade de licitação para alienar: <b>leilão</b>.</li>
  <li><b>Baixa patrimonial</b>: saída do bem do registro — por alienação, <b>inservibilidade</b> (bem <b>ocioso</b>, <b>recuperável</b>, <b>antieconômico</b> ou <b>irrecuperável</b>), extravio, furto ou sinistro (com apuração de responsabilidade).</li>
  <li><b>Depreciação</b>: redução do valor do bem pelo uso, desgaste ou obsolescência, registrada contabilmente.</li></ul>`,
      links: [['Videoaulas: administração de materiais e patrimônio', YT('administração de materiais curva ABC ponto de pedido patrimônio tombamento concurso')]] }, [
      { q: 'Na classificação ABC de materiais, os itens da classe A são', o: ['numerosos e de baixo valor de consumo.', 'poucos itens que concentram a maior parte do valor de consumo e exigem controle mais rigoroso.', 'os itens de maior criticidade operacional.', 'os itens obsoletos.', 'os itens de consumo imediato.'], a: 1, e: 'A curva ABC usa o valor de consumo: A = poucos itens com grande valor; C = muitos itens de pouco valor. A criticidade é a classificação XYZ.' },
      { q: 'Um almoxarifado consome, em média, 40 unidades de um item por dia; o tempo de reposição é de 5 dias e o estoque de segurança é de 60 unidades. O ponto de pedido é', o: ['200 unidades.', '260 unidades.', '300 unidades.', '100 unidades.', '240 unidades.'], a: 1, e: 'PP = consumo médio × tempo de reposição + estoque de segurança = 40 × 5 + 60 = 260.' },
      { q: 'O registro de um bem permanente no patrimônio do órgão, com a atribuição de um número de identificação, denomina-se', o: ['inventário.', 'tombamento.', 'baixa.', 'alienação.', 'depreciação.'], a: 1, e: 'Tombamento: incorporação do bem ao patrimônio com número de registro. Inventário é a conferência física; baixa, a saída do registro.' },
      { q: 'Na armazenagem, o critério PEPS determina que', o: ['os materiais mais caros saiam primeiro.', 'os primeiros materiais a entrar no estoque sejam os primeiros a sair.', 'os últimos materiais a entrar sejam os primeiros a sair.', 'os materiais pesados fiquem nas prateleiras superiores.', 'os materiais de menor giro fiquem próximos da expedição.'], a: 1, e: 'PEPS (FIFO): primeiro que entra, primeiro que sai — reduz perdas por vencimento ou obsolescência.' },
      { q: 'Um bem móvel que está em condições de uso, mas não está sendo aproveitado pelo órgão, é classificado, quanto à inservibilidade, como', o: ['irrecuperável.', 'antieconômico.', 'ocioso.', 'recuperável.', 'obsoleto.'], a: 2, e: 'Ocioso: em condições de uso, mas sem aproveitamento. Recuperável: recuperação viável (até certo percentual do valor de mercado); antieconômico: manutenção onerosa ou rendimento precário; irrecuperável: sem condições de uso.' },
      { q: 'Por ocasião da troca do servidor responsável por um setor, deve-se realizar o inventário', o: ['anual.', 'inicial.', 'de transferência.', 'de extinção.', 'eventual, apenas a pedido do Tribunal de Contas.'], a: 2, e: 'O inventário de transferência é feito na mudança do detentor da carga patrimonial. O anual é periódico; o de extinção, quando a unidade é extinta.' }
    ], [
      ['Curva ABC × XYZ', 'ABC: valor de consumo (A = poucos itens, muito valor). XYZ: criticidade (Z = imprescindível).'],
      ['Ponto de pedido', 'Consumo médio × tempo de reposição + estoque de segurança.'],
      ['Patrimônio', 'Tombamento (registro), carga patrimonial (termo), inventário (conferência), baixa (saída).'],
      ['Inservível', 'Ocioso, recuperável, antieconômico, irrecuperável.']
    ]);
    arq('admg', 7);
    nova('admg', { t: '8. Comunicação organizacional, sistemas de informação, gestão do conhecimento, responsabilidade social e governança corporativa', html: `
  <h3>Comunicação organizacional</h3>
  <ul><li>Formal (canais oficiais) × informal (rede de boatos, "rádio-peão").</li>
  <li>Direções: <b>descendente</b> (chefe → subordinado: ordens, instruções), <b>ascendente</b> (subordinado → chefe: relatórios, sugestões), <b>horizontal</b> (entre pares), diagonal.</li>
  <li><b>Riqueza do canal</b>: a conversa face a face é o canal mais rico (feedback imediato, linguagem corporal); documentos impessoais, os mais pobres. Mensagens complexas ou ambíguas pedem canais ricos.</li>
  <li>Transparência e comunicação pública: divulgação de atos, dados abertos, linguagem simples.</li></ul>
  <h3>Sistemas de informação</h3>
  <ul><li><b>Dado</b> (registro bruto) → <b>informação</b> (dado com significado, contexto) → <b>conhecimento</b> (informação aplicada pela experiência).</li></ul>
  <div class="tw"><table><tr><th>Sistema</th><th>Nível e uso</th></tr>
  <tr><td><b>SPT</b> (processamento de transações)</td><td>operacional: registra as transações do dia a dia (folha, protocolo, empenhos)</td></tr>
  <tr><td><b>SIG</b> (informação gerencial)</td><td>tático: relatórios periódicos e resumidos para controle</td></tr>
  <tr><td><b>SAD</b> (apoio à decisão)</td><td>análises e simulações para decisões semiestruturadas</td></tr>
  <tr><td><b>SIE/SAE</b> (executivo)</td><td>estratégico: painéis com indicadores para a alta direção</td></tr>
  <tr><td><b>ERP</b></td><td>integra os processos e dados das diversas áreas num sistema único</td></tr></table></div>
  <h3>Gestão do conhecimento</h3>
  <ul><li>Conhecimento <b>tácito</b> (na cabeça das pessoas, difícil de formalizar) × <b>explícito</b> (documentado, codificado).</li>
  <li>Espiral <b>SECI</b> (Nonaka e Takeuchi): <b>Socialização</b> (tácito → tácito, pela convivência), <b>Externalização</b> (tácito → explícito, ao documentar), <b>Combinação</b> (explícito → explícito, ao reunir documentos), <b>Internalização</b> (explícito → tácito, ao aprender fazendo).</li>
  <li><b>Organização que aprende</b> (Senge): domínio pessoal, modelos mentais, visão compartilhada, aprendizagem em equipe e <b>pensamento sistêmico</b> (a quinta disciplina).</li></ul>
  <h3>Responsabilidade social e governança</h3>
  <ul><li><b>Pirâmide de Carroll</b>: responsabilidades <b>econômicas</b> (base), <b>legais</b>, <b>éticas</b> e <b>filantrópicas</b> (topo). <b>Triple bottom line</b>: econômico, social e ambiental; hoje, critérios <b>ESG</b>.</li>
  <li><b>Governança corporativa</b> (IBGC): princípios de <b>transparência</b>, <b>equidade</b>, <b>prestação de contas</b> (<i>accountability</i>) e <b>responsabilidade corporativa</b>. Trata do <b>conflito de agência</b> entre principal (dono, sociedade) e agente (gestor). Instrumentos: conselho de administração, conselho fiscal, auditoria independente, comitês.</li></ul>`,
      links: [['Videoaulas: gestão do conhecimento e sistemas de informação', YT('gestão do conhecimento SECI Nonaka sistemas de informação SIG SAD concurso')]] }, [
      { q: 'Na espiral do conhecimento de Nonaka e Takeuchi, a conversão do conhecimento tácito em explícito, por exemplo ao registrar em manual a experiência de um servidor antigo, denomina-se', o: ['socialização.', 'externalização.', 'combinação.', 'internalização.', 'codificação reversa.'], a: 1, e: 'Externalização: tácito → explícito. Socialização: tácito → tácito; combinação: explícito → explícito; internalização: explícito → tácito.' },
      { q: 'O sistema de informação voltado ao nível operacional, que registra as transações rotineiras da organização, como a folha de pagamento e o protocolo, é o', o: ['sistema de apoio à decisão.', 'sistema de processamento de transações.', 'sistema de informação executiva.', 'sistema especialista.', 'sistema de inteligência competitiva.'], a: 1, e: 'SPT: operacional, rotineiro. O SIG gera relatórios gerenciais; o SAD apoia decisões semiestruturadas; o SIE serve à alta direção.' },
      { q: 'A comunicação que flui dos níveis hierárquicos inferiores para os superiores, como relatórios e sugestões, é denominada comunicação', o: ['descendente.', 'ascendente.', 'horizontal.', 'diagonal.', 'informal.'], a: 1, e: 'Ascendente: de baixo para cima. Descendente: de cima para baixo (ordens). Horizontal: entre pares.' },
      { q: 'São princípios da governança corporativa, segundo o Instituto Brasileiro de Governança Corporativa,', o: ['hierarquia, disciplina, lucro e sigilo.', 'transparência, equidade, prestação de contas (accountability) e responsabilidade corporativa.', 'centralização, formalismo, impessoalidade e controle prévio.', 'eficiência, eficácia, efetividade e economicidade.', 'legalidade, moralidade, publicidade e impessoalidade.'], a: 1, e: 'Os quatro princípios do IBGC. A governança busca reduzir o conflito de agência entre proprietários (principal) e gestores (agente).' },
      { q: 'Na pirâmide de responsabilidade social de Carroll, a responsabilidade situada na base, que sustenta as demais, é a', o: ['filantrópica.', 'ética.', 'legal.', 'econômica.', 'ambiental.'], a: 3, e: 'Da base ao topo: econômica, legal, ética e filantrópica.' },
      { q: 'A distinção entre dado, informação e conhecimento indica que a informação é', o: ['o registro bruto, sem contexto.', 'o dado organizado e dotado de significado em um contexto.', 'a experiência pessoal impossível de transmitir.', 'sinônimo de conhecimento tácito.', 'o produto final da internalização.'], a: 1, e: 'Dado: registro bruto. Informação: dado com significado e contexto. Conhecimento: informação interpretada e aplicada pela experiência.' }
    ], [
      ['SECI', 'Socialização (tácito→tácito), Externalização (tácito→explícito), Combinação (explícito→explícito), Internalização (explícito→tácito).'],
      ['Sistemas de informação', 'SPT (operacional), SIG (gerencial), SAD (decisão), SIE (executivo), ERP (integra).'],
      ['Governança corporativa (IBGC)', 'Transparência, equidade, prestação de contas, responsabilidade corporativa.']
    ]);

    /* ---------- Administração Pública ---------- */
    nova('adp', { t: '1. Estado, governo e administração pública; reformas e modelos (patrimonialista, burocrático, gerencial e novo serviço público)', html: `
  <h3>Conceitos</h3>
  <ul><li><b>Estado</b>: povo, território e governo soberano; pessoa jurídica de direito público.</li>
  <li><b>Governo</b>: núcleo que define as diretrizes e as políticas (função política). <b>Administração pública</b>: aparelho que as executa — em sentido <b>subjetivo (orgânico)</b>, os órgãos e entidades; em sentido <b>objetivo (material)</b>, a atividade administrativa.</li></ul>
  <h3>Modelos de administração pública</h3>
  <div class="tw"><table><tr><th>Modelo</th><th>Traços</th></tr>
  <tr><td><b>Patrimonialista</b></td><td>o Estado como extensão do poder do soberano: <b>confusão entre público e privado</b>, nepotismo, clientelismo, corrupção</td></tr>
  <tr><td><b>Burocrático</b> (Weber)</td><td>combate ao patrimonialismo: <b>impessoalidade</b>, formalismo, hierarquia, profissionalização, concurso, <b>controle a priori</b> dos processos; foco nos meios. Problemas: rigidez, autorreferência, lentidão</td></tr>
  <tr><td><b>Gerencial</b> (Nova Gestão Pública)</td><td>foco em <b>resultados</b>, <b>controle a posteriori</b>, cidadão como cliente, <b>descentralização</b>, autonomia gerencial com contratos de gestão, flexibilidade, competição administrada</td></tr>
  <tr><td><b>Novo serviço público</b> (Denhardt)</td><td>o cidadão, e não o cliente, no centro; servir em vez de dirigir; interesse público construído pelo diálogo; participação e cidadania</td></tr></table></div>
  <p class="muted">Os modelos não se sucederam de forma pura: o gerencial convive com a burocracia, e práticas patrimonialistas resistem.</p>
  <h3>Reformas no Brasil</h3>
  <div class="tw"><table><tr><th>Marco</th><th>O que trouxe</th></tr>
  <tr><td><b>1936-1938 — DASP</b> (Vargas)</td><td>reforma <b>burocrática</b>: concurso, carreiras, padronização de compras e orçamento</td></tr>
  <tr><td><b>DL 200/1967</b></td><td><b>descentralização</b> para a administração indireta; princípios: <b>planejamento, coordenação, descentralização, delegação de competência e controle</b> — considerado uma primeira tentativa gerencial</td></tr>
  <tr><td><b>CF de 1988</b></td><td>regime jurídico único, concurso para toda a administração, controles — visto por Bresser como "retrocesso burocrático"</td></tr>
  <tr><td><b>PDRAE (1995)</b> — Bresser Pereira, MARE</td><td>reforma <b>gerencial</b>; quatro setores: <b>núcleo estratégico</b>; <b>atividades exclusivas</b> (agências executivas e reguladoras); <b>serviços não exclusivos</b> (publicização para <b>organizações sociais</b>); <b>produção para o mercado</b> (privatização)</td></tr>
  <tr><td><b>EC 19/1998</b></td><td>princípio da <b>eficiência</b>, contrato de gestão (art. 37, § 8º), avaliação periódica de desempenho, fim da obrigatoriedade do regime jurídico único (depois suspenso pelo STF)</td></tr></table></div>`,
      links: [['Plano Diretor da Reforma do Aparelho do Estado (1995)', G('Plano Diretor da Reforma do Aparelho do Estado 1995 PDF')], ['Videoaulas: modelos de administração pública', YT('modelos de administração pública patrimonialista burocrático gerencial concurso')]] }, [
      { q: 'O modelo de administração pública caracterizado pela confusão entre o patrimônio público e o privado, pelo nepotismo e pelo clientelismo é o', o: ['burocrático.', 'gerencial.', 'patrimonialista.', 'societal.', 'novo serviço público.'], a: 2, e: 'Patrimonialismo: o Estado como extensão do soberano. A burocracia surgiu para combatê-lo, com impessoalidade e profissionalização.' },
      { q: 'Em comparação com o modelo burocrático, a administração pública gerencial enfatiza', o: ['o controle a priori dos processos e o formalismo.', 'o controle a posteriori dos resultados, a descentralização e a autonomia dos gestores.', 'a centralização das decisões e a rigidez hierárquica.', 'a confusão entre público e privado.', 'a eliminação de metas e indicadores.'], a: 1, e: 'O gerencialismo desloca o foco dos meios (processos) para os fins (resultados), com controle posterior, contratos de gestão e flexibilidade.' },
      { q: 'O Decreto-Lei nº 200/1967 estabeleceu como princípios fundamentais da administração federal', o: ['legalidade, moralidade, impessoalidade, publicidade e eficiência.', 'planejamento, coordenação, descentralização, delegação de competência e controle.', 'centralização, hierarquia, disciplina, formalismo e sigilo.', 'transparência, equidade, accountability e responsabilidade.', 'privatização, publicização e terceirização.'], a: 1, e: 'Art. 6º do DL 200/1967. Os princípios do art. 37 da CF são outra lista; transparência, equidade e accountability são princípios de governança.' },
      { q: 'No Plano Diretor da Reforma do Aparelho do Estado de 1995, os serviços não exclusivos do Estado, como hospitais, universidades e centros de pesquisa, deveriam ser', o: ['privatizados integralmente.', 'transferidos para o setor público não estatal, por meio da publicização para organizações sociais.', 'concentrados no núcleo estratégico.', 'executados apenas por autarquias.', 'extintos.'], a: 1, e: 'Publicização: transferência para organizações sociais, com contrato de gestão. A privatização era reservada à produção para o mercado; as atividades exclusivas iriam para agências.' },
      { q: 'A reforma administrativa associada à criação do DASP, nos anos 1930, teve caráter', o: ['gerencial.', 'patrimonialista.', 'burocrático, buscando profissionalizar o serviço público.', 'societal.', 'privatizante.'], a: 2, e: 'O DASP (1938) institucionalizou o modelo burocrático: concurso, carreiras, padronização. A reforma gerencial veio com o PDRAE de 1995.' },
      { q: 'A abordagem do Novo Serviço Público, de Denhardt e Denhardt, propõe que a administração', o: ['trate o cidadão como cliente a ser satisfeito.', 'sirva aos cidadãos, construindo o interesse público pelo diálogo e pela participação, em vez de apenas dirigi-los.', 'adote o controle a priori de todos os processos.', 'substitua a política pela gestão técnica.', 'reduza a participação social para ganhar eficiência.'], a: 1, e: 'O Novo Serviço Público critica a visão do cidadão-cliente da Nova Gestão Pública e valoriza cidadania, participação e interesse público compartilhado.' }
    ], [
      ['Modelos', 'Patrimonialista (público = privado); burocrático (impessoalidade, controle a priori); gerencial (resultados, controle a posteriori); novo serviço público (cidadão, participação).'],
      ['DL 200/1967', 'Planejamento, coordenação, descentralização, delegação de competência e controle.'],
      ['PDRAE 1995', 'Núcleo estratégico; atividades exclusivas (agências); não exclusivos (OS — publicização); mercado (privatização).']
    ]);
    nova('adp', { t: '2. Governança, governabilidade e accountability; eficiência, eficácia e efetividade; qualidade e estratégia no setor público', html: `
  <h3>Governabilidade × governança</h3>
  <div class="tw"><table><tr><th>Governabilidade</th><th>Governança</th></tr>
  <tr><td>condições <b>políticas e institucionais</b> para exercer o poder: legitimidade, apoio da sociedade e do Legislativo, sistema de partidos</td><td><b>capacidade</b> financeira, gerencial e técnica de <b>formular e implementar</b> políticas (Bresser: "a capacidade de governo")</td></tr></table></div>
  <ul><li><b>Governança pública</b> (Decreto federal 9.203/2017): liderança, estratégia e controle para avaliar, direcionar e monitorar a gestão. Princípios: capacidade de resposta, <b>integridade</b>, confiabilidade, melhoria regulatória, <b>prestação de contas e responsabilidade</b> e <b>transparência</b>.</li></ul>
  <h3>Accountability</h3>
  <ul><li>Dever de <b>prestar contas</b> e possibilidade de <b>responsabilização</b> dos agentes públicos.</li>
  <li><b>Vertical</b>: da sociedade sobre os governantes (eleições, voto). <b>Horizontal</b>: entre órgãos e Poderes do Estado (Legislativo, Tribunais de Contas, Ministério Público, Judiciário, controle interno). <b>Societal</b>: pela sociedade civil organizada e pela imprensa.</li></ul>
  <h3>Desempenho e qualidade</h3>
  <ul><li><b>Eficiência</b> (recursos), <b>eficácia</b> (metas), <b>efetividade</b> (impacto social), <b>economicidade</b> (custo). A EC 19/1998 incluiu a <b>eficiência</b> entre os princípios do art. 37.</li>
  <li><b>Lei 13.460/2017</b> (usuário do serviço público): direito a serviços adequados; <b>Carta de Serviços ao Usuário</b> (o que, como e em quanto tempo); <b>ouvidorias</b> (manifestações respondidas em até 30 dias, prorrogáveis por mais 30); conselhos de usuários; avaliação periódica dos serviços.</li>
  <li>Qualidade no setor público: foco no cidadão, gestão por processos e resultados, desburocratização e simplificação (Lei 13.726/2018: dispensa de reconhecimento de firma e de autenticação de cópias, entre outras).</li>
  <li><b>Gestão estratégica</b>: planejamento com missão, visão, objetivos e indicadores; o <b>PPA</b> é o plano de médio prazo do governo, e o BSC é usado em muitos órgãos públicos.</li></ul>`,
      links: [['Lei 13.460/2017 (Planalto)', PL('_ato2015-2018/2017/lei/l13460.htm')], ['Decreto 9.203/2017 — governança pública (Planalto)', PL('_ato2015-2018/2017/decreto/d9203.htm')], ['Videoaulas: governança e accountability', YT('governança governabilidade accountability administração pública concurso')]] }, [
      { q: 'A capacidade financeira, gerencial e técnica do governo para formular e implementar políticas públicas corresponde ao conceito de', o: ['governabilidade.', 'governança.', 'legitimidade.', 'soberania.', 'accountability vertical.'], a: 1, e: 'Governança é a capacidade de ação do governo; governabilidade, as condições políticas para governar (apoio, legitimidade).' },
      { q: 'O controle exercido pelos Tribunais de Contas e pelo Poder Legislativo sobre os atos do Executivo é exemplo de accountability', o: ['vertical.', 'horizontal.', 'societal.', 'eleitoral.', 'privada.'], a: 1, e: 'Horizontal: entre órgãos e Poderes do Estado. Vertical: dos cidadãos sobre os governantes (eleições). Societal: sociedade civil e imprensa.' },
      { q: 'Um programa municipal de vacinação aplicou todas as doses previstas, gastando menos do que o orçado, e reduziu de forma comprovada a incidência da doença na cidade. A redução da doença na população expressa a', o: ['eficiência.', 'eficácia.', 'efetividade.', 'economicidade.', 'legalidade.'], a: 2, e: 'Efetividade é o impacto na realidade social. Aplicar as doses previstas é eficácia; gastar menos que o previsto para o mesmo resultado é eficiência.' },
      { q: 'Segundo a Lei nº 13.460/2017, os órgãos e entidades devem divulgar documento com informações claras e precisas sobre cada serviço prestado, as formas de acesso e os compromissos e padrões de qualidade do atendimento. Esse documento é a', o: ['Carta de Serviços ao Usuário.', 'Lei de Diretrizes Orçamentárias.', 'Relatório de Gestão Fiscal.', 'Tabela de Temporalidade.', 'Ata de Registro de Preços.'], a: 0, e: 'A Carta de Serviços ao Usuário (art. 7º da Lei 13.460) informa os serviços, requisitos, etapas, prazos e formas de comunicação. As ouvidorias recebem as manifestações dos usuários.' },
      { q: 'São princípios da governança pública previstos no Decreto federal nº 9.203/2017:', o: ['hierarquia, disciplina e sigilo.', 'capacidade de resposta, integridade, confiabilidade, melhoria regulatória, prestação de contas e responsabilidade, e transparência.', 'centralização, formalismo e controle prévio.', 'lucratividade, competitividade e eficiência.', 'legalidade, anterioridade e anualidade.'], a: 1, e: 'Art. 3º do Decreto 9.203/2017. Os mecanismos de governança são liderança, estratégia e controle (art. 5º).' },
      { q: 'Considere as afirmações:<br>I. Governabilidade relaciona-se às condições políticas e institucionais de exercício do poder.<br>II. Accountability envolve a prestação de contas e a possibilidade de responsabilização dos agentes públicos.<br>III. Eficácia mede o impacto das ações governamentais na sociedade.<br>Está correto o que se afirma em', o: ['I, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'III, apenas.', 'I, II e III.'], a: 1, e: 'I e II estão corretos. O impacto na sociedade é a efetividade; eficácia é o alcance das metas.' }
    ], [
      ['Governabilidade × governança', 'Governabilidade: condições políticas. Governança: capacidade técnica, gerencial e financeira.'],
      ['Accountability', 'Vertical (eleitor → governante), horizontal (entre Poderes e órgãos), societal (sociedade civil e imprensa).'],
      ['Lei 13.460/2017', 'Carta de Serviços ao Usuário; ouvidorias (30 + 30 dias); conselhos de usuários.']
    ]);
    nova('adp', { t: '3. Governo eletrônico e governo digital, transparência, dados abertos e ética no setor público', html: `
  <h3>Do governo eletrônico ao governo digital</h3>
  <ul><li>Estágios do <b>governo eletrônico</b>: <b>presença</b> (informação na internet) → <b>interação</b> (formulários, contato) → <b>transação</b> (serviços completos on-line, pagamentos) → <b>integração</b> (serviços integrados entre órgãos, centrados no cidadão).</li>
  <li>Relações: <b>G2C</b> (governo–cidadão), <b>G2B</b> (governo–empresas), <b>G2G</b> (entre governos e órgãos).</li>
  <li><b>Lei 14.129/2021 (Governo Digital)</b>: desburocratização e modernização da relação com a sociedade por <b>serviços digitais acessíveis, inclusive em dispositivos móveis</b>; plataforma única de acesso; possibilidade de demandar e acessar serviços <b>sem precisar ir presencialmente</b>; <b>linguagem clara</b>; <b>governo como plataforma</b>; <b>interoperabilidade</b> de dados; autosserviço; <b>laboratórios de inovação</b>; proteção de dados pessoais (LGPD). Aplica-se aos Municípios que a adotarem por ato próprio.</li></ul>
  <h3>Transparência e dados abertos</h3>
  <ul><li><b>Transparência ativa</b> (o órgão divulga por iniciativa própria, como no portal da transparência) × <b>passiva</b> (responde a pedidos de acesso — LAI).</li>
  <li><b>Dados abertos</b>: dados acessíveis ao público, em <b>formato aberto, legível por máquina</b>, que qualquer pessoa pode usar e redistribuir livremente, citando a fonte.</li>
  <li>Em Porto Alegre, a Lei Orgânica já garante o direito de informação (arts. 22 e 104 — resposta em 30 dias), a publicação mensal da execução orçamentária (art. 119) e a das despesas com publicidade (art. 125).</li></ul>
  <h3>Ética e integridade</h3>
  <ul><li><b>Programa de integridade</b>: comprometimento da alta direção, gestão de riscos, códigos de conduta, canais de denúncia, treinamento e monitoramento.</li>
  <li><b>Conflito de interesses</b> (Lei 12.813/2013, no âmbito federal): situação gerada pelo confronto entre interesses públicos e privados que possa comprometer o interesse coletivo ou influenciar o desempenho da função pública.</li>
  <li>Ética pública: o agente deve agir com honestidade, imparcialidade e transparência; a moralidade administrativa é princípio jurídico (CF, art. 37).</li></ul>`,
      links: [['Lei 14.129/2021 — Governo Digital (Planalto)', PL('_ato2019-2022/2021/lei/l14129.htm')], ['Videoaulas: governo eletrônico e governo digital', YT('governo eletrônico governo digital lei 14.129 concurso')]] }, [
      { q: 'No estágio de governo eletrônico em que o cidadão consegue realizar integralmente um serviço pela internet, inclusive pagamentos, sem precisar ir ao órgão, tem-se a fase de', o: ['presença.', 'interação.', 'transação.', 'integração.', 'informação.'], a: 2, e: 'Presença (informação) → interação (contato, formulários) → transação (serviço completo on-line) → integração (serviços integrados entre órgãos).' },
      { q: 'Segundo a Lei nº 14.129/2021, entre os princípios e diretrizes do Governo Digital está', o: ['a exigência de atendimento presencial para todos os serviços.', 'a possibilidade de aos cidadãos, às pessoas jurídicas e aos outros entes públicos demandar e acessar serviços públicos por meio digital, sem necessidade de solicitação presencial.', 'a vedação ao uso de dispositivos móveis.', 'a dispensa de proteção de dados pessoais.', 'o uso de linguagem técnica e rebuscada.'], a: 1, e: 'Art. 3º da Lei 14.129/2021: serviços digitais acessíveis, inclusive em dispositivos móveis; acesso sem necessidade de presença; linguagem clara; interoperabilidade; proteção de dados.' },
      { q: 'A divulgação, por iniciativa do próprio órgão, de informações de interesse coletivo em seu sítio na internet, independentemente de requerimento, caracteriza a transparência', o: ['passiva.', 'ativa.', 'reativa.', 'sigilosa.', 'condicionada.'], a: 1, e: 'Transparência ativa: divulgação espontânea (portal da transparência). Passiva: resposta a pedidos de acesso à informação.' },
      { q: 'Dados abertos são dados públicos', o: ['disponibilizados apenas mediante pagamento de taxa.', 'disponibilizados em formato aberto e legível por máquina, que podem ser livremente utilizados, consumidos ou cruzados, limitando-se a exigir a citação da fonte.', 'que só podem ser consultados presencialmente.', 'protegidos por sigilo.', 'publicados apenas em PDF digitalizado.'], a: 1, e: 'Formato aberto e legível por máquina, com uso livre. Um PDF escaneado não é legível por máquina.' },
      { q: 'A relação de governo eletrônico estabelecida entre a administração e as empresas, como em compras públicas eletrônicas, é designada pela sigla', o: ['G2C.', 'G2B.', 'G2G.', 'C2C.', 'B2C.'], a: 1, e: 'G2B: governo–empresas. G2C: governo–cidadão; G2G: entre órgãos e governos.' },
      { q: 'Segundo a Lei nº 12.813/2013, a situação gerada pelo confronto entre interesses públicos e privados que possa comprometer o interesse coletivo ou influenciar, de maneira imprópria, o desempenho da função pública denomina-se', o: ['nepotismo.', 'conflito de interesses.', 'advocacia administrativa.', 'improbidade culposa.', 'prevaricação.'], a: 1, e: 'Art. 3º, I, da Lei 12.813/2013. Advocacia administrativa e prevaricação são crimes do Código Penal; nepotismo é a nomeação de parentes.' }
    ], [
      ['Estágios do e-gov', 'Presença → interação → transação → integração.'],
      ['Transparência', 'Ativa: por iniciativa do órgão. Passiva: resposta a pedidos (LAI).'],
      ['Governo Digital (Lei 14.129)', 'Serviços digitais, inclusive móveis; sem necessidade de presença; linguagem clara; interoperabilidade; LGPD.']
    ]);
  }
})();
