/* Banco Central (Técnico) — Redação (prova discursiva), método (prioridades, quadros e fichas) e as buscas de podcasts.
   No fim, os textos herdados de outras bancas e órgãos são trocados e os tópicos ficam em ordem numérica. */
(function () {
  var AT = window.ATRE, cl = AT.cl;
  var EDITAL = 'https://conhecimento.fgv.br/concursos/bcb26';

  /* ================= Redação ================= */
  window.BCB.red = function () {
    var nova = AT.nova;

    nova('red', { t: '1. As regras da redação e o espelho de correção da FGV', html: `
  <div class="box">A redação vale <b>60 pontos</b>, contra <b>90</b> da objetiva inteira. Quem chega à correção já está entre os melhores da objetiva: é a redação que separa os aprovados. Treine <b>uma por semana</b> desde a 3ª etapa do plano.</div>
  <h3>O que o edital exige (item 11)</h3>
  <ul><li><b>1 redação</b> em gênero <b>dissertativo-argumentativo</b>, de <b>20 a 30 linhas</b>, valendo até <b>60 pontos</b>. Abaixo de <b>30 pontos</b>, o candidato é eliminado.</li>
  <li>O tema <b>versará sobre o conteúdo programático do Anexo I, adequado às atribuições do cargo</b> (item 11.7). Ou seja: espere um tema de <b>gestão pública, segurança, tecnologia, ética, atendimento, orçamento ou contratações</b>, e não um tema genérico de atualidades. Serão considerados o <b>grau de conhecimento do tema</b> e a <b>fluência e a coerência</b> da exposição.</li>
  <li>A nota é <b>prejudicada proporcionalmente</b> se a abordagem for <b>tangencial</b>, <b>parcial</b> ou <b>diluída em divagações</b>, ou se houver <b>colagem dos textos</b> da prova (item 11.7.2). Use os textos de apoio como ponto de partida, nunca como frase pronta.</li>
  <li>Manuscrita, <b>legível</b>, com caneta esferográfica <b>azul ou preta de corpo transparente</b>. Só vale o que estiver na <b>folha de textos definitivos</b>: o rascunho não é corrigido, e a folha não é substituída por erro do candidato.</li></ul>
  <h3>Nota zero e eliminação</h3>
  <div class="tw"><table><tr><th>Situação</th><th>Consequência</th></tr>
  <tr><td>Texto a lápis ou com outra caneta (no todo ou em parte), em branco ou com letra ilegível</td><td>nota zero (item 11.3)</td></tr>
  <tr><td><b>Fuga ao tema</b>, ausência de texto, erro de preenchimento ou identificação em local indevido</td><td>nota zero (item 11.5.3)</td></tr>
  <tr><td>Assinatura, rubrica ou qualquer marca que identifique o candidato na folha definitiva</td><td><b>anulação e eliminação</b> do concurso (item 11.4)</td></tr>
  <tr><td>Não devolver a folha de texto definitivo</td><td>eliminação (item 11.5.4)</td></tr>
  <tr><td>Nota inferior a 30</td><td>eliminação (item 11.9)</td></tr></table></div>
  <h3>O espelho de correção (item 11.6)</h3>
  <div class="tw"><table><tr><th>Critério</th><th>O que se avalia</th><th>Pontos</th></tr>
  <tr><td colspan="3"><b>Parte 1 — Estrutura textual global (42 pontos)</b></td></tr>
  <tr><td><b>Abordagem do tema</b></td><td>selecionar <b>argumentos convenientes</b> e os <b>aspectos mais importantes</b> do tema, dentro do perfil esperado</td><td>21</td></tr>
  <tr><td><b>Progressão textual</b></td><td><b>coesão e coerência entre os parágrafos</b>, distribuição do tema e <b>evolução adequada</b> das partes</td><td>21</td></tr>
  <tr><td colspan="3"><b>Parte 2 — Correção gramatical (18 pontos)</b>, sob o aspecto comunicativo</td></tr>
  <tr><td><b>Seleção vocabular</b></td><td>inadequação vocabular, <b>troca entre parônimos</b>, <b>palavras gerais no lugar de específicas</b>, variação linguística inadequada, <b>marcas de oralidade</b></td><td>6 (−0,6 por erro)</td></tr>
  <tr><td><b>Norma culta</b></td><td>problemas gerais de <b>construção frasal</b>, do ponto de vista comunicativo</td><td>12 (−1,2 por erro)</td></tr></table></div>
  <ul><li><b>Conta rápida:</b> 10 erros de vocabulário zeram os 6 pontos (10 × 0,6); 10 erros de norma culta zeram os 12 (10 × 1,2). Cinco erros de construção frasal custam 6 pontos — o mesmo que errar 6 questões de Conhecimentos Gerais.</li>
  <li><b>70% da nota é conteúdo e organização</b> (42 de 60): um texto correto, mas raso ou desorganizado, não passa de 30 a 35 pontos. Já um texto com bom repertório e boa progressão chega a 50 ou mais, mesmo com alguns erros.</li>
  <li>O edital <b>não exige título</b> nem proposta de intervenção. Se escrever título, não conte com ele para o número de linhas. A conclusão pode trazer uma recomendação, mas o essencial é <b>defender uma tese com argumentos</b>.</li>
  <li>A redação só é corrigida para os <b>155 primeiros da objetiva em cada modalidade</b> (ampla concorrência; PcD, pretos e pardos, indígenas e quilombolas têm quantitativos próprios). Quem fica fora desse corte é eliminado sem correção.</li></ul>
  <h3>Tempo de prova</h3>
  <ul><li>São <b>5h30</b> para as 80 questões e a redação, sem tempo separado. Reserve <b>1h20</b> para a redação: 10 min para ler o tema e planejar, 45 min para o rascunho, 20 min para passar a limpo e 5 min para revisar.</li>
  <li>Estratégia comum: fazer a redação depois dos Específicos, quando a cabeça ainda está fresca e o repertório técnico está "aquecido".</li></ul>`,
      links: [['Edital 02/2026 (FGV Conhecimento)', EDITAL], ['Videoaulas: redação FGV para concursos', YT('redação FGV concurso critérios abordagem do tema progressão textual')]] }, [
      { q: 'Segundo o edital do concurso, a prova discursiva de Técnico do Banco Central', o: ['é classificatória apenas.', 'consiste em uma redação dissertativo-argumentativa de 20 a 30 linhas, valendo até 60 pontos, sendo eliminado quem obtiver menos de 30 pontos.', 'consiste em duas questões discursivas de 15 linhas cada.', 'tem tema livre, escolhido pelo candidato.', 'é corrigida para todos os candidatos presentes.'], a: 1, e: 'Itens 11.1 e 11.9: 1 redação, 20 a 30 linhas, até 60 pontos; nota abaixo de 30 elimina. O tema vem do conteúdo programático, e a correção alcança só os 155 primeiros de cada modalidade.' },
      { q: 'Na Parte 2 do espelho de correção, cada erro de norma culta e cada erro de seleção vocabular descontam, respectivamente,', o: ['1,2 ponto e 0,6 ponto.', '0,6 ponto e 1,2 ponto.', '1 ponto e 0,5 ponto.', '2 pontos e 1 ponto.', '0,5 ponto e 0,5 ponto.'], a: 0, e: 'Norma culta: 12 pontos, −1,2 por erro. Seleção vocabular: 6 pontos, −0,6 por erro.' },
      { q: 'Um candidato copiou, em sua redação, três frases inteiras de um dos textos motivadores. De acordo com o edital, essa conduta', o: ['não tem consequência, pois os textos fazem parte da prova.', 'prejudica proporcionalmente a nota, pois a colagem de textos apresentados na prova é penalizada.', 'gera eliminação imediata do concurso.', 'só é penalizada se as frases estiverem entre aspas.', 'aumenta a nota em abordagem do tema.'], a: 1, e: 'Item 11.7.2: abordagem tangencial, parcial ou diluída em divagações e colagem de textos ou de questões da prova prejudicam proporcionalmente a nota.' },
      { q: 'Avalie se as afirmativas sobre a prova discursiva são verdadeiras (V) ou falsas (F).<br>( ) A rubrica do candidato na folha de textos definitivos leva à anulação da prova e à eliminação do concurso.<br>( ) O texto escrito no espaço de rascunho é considerado na correção quando a folha definitiva estiver incompleta.<br>( ) A fuga ao tema leva à nota zero.<br>As afirmativas são, respectivamente,', o: ['V, F e V.', 'V, V e V.', 'F, F e V.', 'V, F e F.', 'F, V e F.'], a: 0, e: 'A identificação anula e elimina (11.4); o rascunho nunca é corrigido (11.5); a fuga ao tema zera a redação (11.5.3).' }
    ], [
      ['Redação do BCB: formato', 'Dissertativo-argumentativa, **20 a 30 linhas**, **60 pontos**, mínimo **30**. Tema do **conteúdo programático**, adequado às atribuições do cargo.'],
      ['Espelho FGV: Parte 1 (42 pontos)', '**Abordagem do tema** (21): argumentos e aspectos mais importantes. **Progressão textual** (21): coesão e coerência entre parágrafos, evolução das partes.'],
      ['Espelho FGV: Parte 2 (18 pontos)', '**Seleção vocabular** 6 pontos (−0,6 por erro). **Norma culta** 12 pontos (−1,2 por erro).'],
      ['Redação: nota zero', 'Lápis ou outra caneta, em branco, letra ilegível, fuga ao tema, erro de preenchimento, identificação em local indevido (a identificação na folha definitiva elimina).']
    ]);

    nova('red', { t: '2. Estrutura e progressão: o texto dissertativo-argumentativo em 25 a 30 linhas', html: `
  <h3>Um modelo de 4 parágrafos que cabe em 30 linhas</h3>
  <div class="tw"><table><tr><th>Parágrafo</th><th>Linhas</th><th>Conteúdo</th></tr>
  <tr><td><b>Introdução</b></td><td>5 a 6</td><td>contextualização do tema (um dado, uma lei, um fato) → <b>tese</b> (sua posição, em uma frase) → anúncio dos dois argumentos</td></tr>
  <tr><td><b>Desenvolvimento 1</b></td><td>7 a 8</td><td><b>tópico frasal</b> (o argumento 1) → fundamentação (causa, consequência, conceito técnico) → <b>repertório</b> (lei, norma, exemplo do serviço público) → fechamento ligado à tese</td></tr>
  <tr><td><b>Desenvolvimento 2</b></td><td>7 a 8</td><td>mesma estrutura, com o argumento 2 — de preferência, um <b>aspecto diferente</b> do tema (se o 1 foi sobre riscos, o 2 é sobre soluções; se o 1 foi sobre o Estado, o 2 é sobre o cidadão)</td></tr>
  <tr><td><b>Conclusão</b></td><td>5 a 6</td><td>retomada da tese com outras palavras → síntese dos argumentos → encaminhamento (o que a Administração deve fazer, quem, como)</td></tr></table></div>
  <h3>Abordagem do tema (21 pontos): o que a FGV quer ver</h3>
  <ul><li>Responder <b>exatamente</b> ao que o tema pede. Se o enunciado pede "a importância da gestão de riscos para a continuidade dos serviços públicos", não basta falar de riscos em geral: é preciso ligar riscos <b>e</b> continuidade <b>e</b> serviços públicos. Abordar só um aspecto é <b>abordagem parcial</b>.</li>
  <li>Mostrar <b>conhecimento técnico</b> do conteúdo do edital: conceitos (RTO, menor privilégio, governança, eficiência), leis (Lei 13.460, LGPD, Lei 14.133, LRF) e exemplos concretos. Isso diferencia o texto de "senso comum".</li>
  <li>Antes de escrever, liste os <b>aspectos mais importantes</b> do tema e escolha dois que se completem.</li></ul>
  <h3>Progressão textual (21 pontos)</h3>
  <ul><li>Cada parágrafo traz <b>informação nova</b>; nada de repetir a tese com outras palavras em todos eles (texto <b>circular</b>).</li>
  <li>Ligue os parágrafos com <b>conectivos de articulação</b>: "Em primeiro lugar", "Além disso", "Por outro lado", "Nesse contexto", "Diante disso", "Portanto". Varie: repetir "além disso" em todo parágrafo empobrece.</li>
  <li>Use <b>coesão referencial</b> (pronomes, sinônimos, hiperônimos: "o Banco Central... a autarquia... a instituição") para não repetir palavras.</li>
  <li>Mantenha a <b>coerência</b>: a conclusão deve decorrer dos argumentos, sem trazer ideia nova que não foi discutida.</li></ul>
  <h3>Seleção vocabular (6 pontos): os erros que a FGV desconta</h3>
  <div class="tw"><table><tr><th>Tipo de erro</th><th>Exemplos</th></tr>
  <tr><td><b>Parônimos</b></td><td>ratificar (confirmar) × <b>retificar</b> (corrigir); <b>descriminar</b> (descriminalizar) × <b>discriminar</b> (distinguir, segregar); <b>eminente</b> (ilustre) × <b>iminente</b> (prestes a ocorrer); <b>mandato</b> (período de representação) × <b>mandado</b> (ordem judicial); <b>infligir</b> (aplicar pena) × <b>infringir</b> (violar); <b>deferir</b> (atender) × <b>diferir</b> (adiar); <b>tráfego</b> (trânsito) × <b>tráfico</b> (comércio ilegal); <b>cumprimento</b> × <b>comprimento</b>; <b>emergir</b> × <b>imergir</b>; <b>vultoso</b> (volumoso) × <b>vultuoso</b> (inchado)</td></tr>
  <tr><td><b>Palavras gerais no lugar de específicas</b></td><td>"coisa", "negócio", "questão", "aspecto", "fazer", "ter", "colocar" → prefira "medida", "procedimento", "risco", "adotar", "possuir", "propor"</td></tr>
  <tr><td><b>Marcas de oralidade</b></td><td>"a gente", "tipo", "aí", "né", "daí que", "com certeza", "hoje em dia" usado como muleta, perguntas ao leitor em sequência</td></tr>
  <tr><td><b>Variação inadequada</b></td><td>gírias, termos informais ("galera", "rolar"), estrangeirismos desnecessários quando há termo em português</td></tr></table></div>
  <h3>Norma culta (12 pontos): construção frasal</h3>
  <ul><li><b>Fragmentos</b> (frase sem verbo principal: "Pois a segurança é essencial."), <b>períodos longos demais</b> (mais de 3 linhas sem ponto), orações soltas sem conexão.</li>
  <li><b>Vírgula entre sujeito e verbo</b> ("A proteção dos dados dos cidadãos, é dever do Estado") e entre verbo e complemento.</li>
  <li>Concordância (sujeito posposto: "Faltam recursos"; "haver" no sentido de existir é impessoal: "Há riscos"), regência ("visar ao objetivo", "assistir ao cidadão" no sentido de ver é transitivo indireto; no sentido de prestar assistência, admite objeto direto), crase ("devido à falta"; nunca antes de verbo: "a partir de"), colocação pronominal (não iniciar período com pronome oblíquo átono).</li>
  <li>"Onde" só para lugar ("a lei em que" e não "a lei onde"); "mesmo" não substitui pronome ("o servidor e ele", não "o servidor e o mesmo").</li></ul>
  <h3>Checklist antes de passar a limpo</h3>
  <ol><li>A tese aparece clara na introdução e é retomada na conclusão?</li><li>Os dois desenvolvimentos tratam de aspectos diferentes e têm repertório técnico?</li><li>Há conectivo ligando cada parágrafo ao anterior?</li><li>Releia procurando: vírgula entre sujeito e verbo, "onde" fora de lugar, "a gente", palavras repetidas, frases sem verbo.</li><li>O texto tem entre 25 e 30 linhas na folha definitiva?</li></ol>`,
      links: [['Videoaulas: redação dissertativo-argumentativa para concursos', YT('redação dissertativo-argumentativa concurso público estrutura tese argumentos')], ['Videoaulas: parônimos e homônimos', YT('parônimos mais cobrados ratificar retificar iminente eminente')]] }, [
      { q: 'Em uma redação, o candidato escreveu: "A administração deve <u>ratificar</u> os erros encontrados no cadastro antes de liberar o pagamento." Sob o aspecto da seleção vocabular, a palavra sublinhada', o: ['está correta, pois significa corrigir.', 'deve ser trocada por "retificar", já que "ratificar" significa confirmar — trata-se de troca entre parônimos.', 'deve ser trocada por "deferir".', 'é marca de oralidade.', 'deve ser trocada por "infligir".'], a: 1, e: 'Ratificar = confirmar; retificar = corrigir. Troca entre parônimos é um dos erros listados no critério Seleção vocabular (−0,6).' },
      { q: 'Assinale a opção que apresenta marca de oralidade, inadequada em uma redação de concurso.', o: ['"Nesse contexto, a adoção de autenticação multifator reduz o risco de acesso indevido."', '"A gente sabe que os golpes digitais estão aumentando, né?"', '"Diante disso, cabe à Administração investir na capacitação dos servidores."', '"Por outro lado, a tecnologia também amplia o acesso aos serviços públicos."', '"Portanto, a segurança da informação é responsabilidade de todos."'], a: 1, e: '"A gente" e "né" são marcas de oralidade, descontadas em Seleção vocabular.' },
      { q: 'No critério Progressão textual do espelho da FGV, é avaliada principalmente a capacidade de', o: ['escrever sem erros de ortografia.', 'usar palavras difíceis e pouco conhecidas.', 'manter coesão e coerência entre os parágrafos, distribuindo o tema e fazendo as partes do texto evoluírem.', 'citar o maior número possível de leis.', 'escrever exatamente 30 linhas.'], a: 2, e: 'Progressão textual (21 pontos): coesão e coerência entre os parágrafos, distribuição do tema e evolução adequada das partes. Texto circular perde pontos aqui.' },
      { q: 'Assinale a frase que está de acordo com a norma culta.', o: ['"A proteção dos dados pessoais dos cidadãos, é um dever do Estado."', '"Existe muitos riscos na adoção de sistemas sem testes."', '"Haviam vulnerabilidades no sistema antigo."', '"Há riscos que a instituição precisa tratar antes da implantação do sistema."', '"A lei onde estão os direitos do usuário é a 13.460."'], a: 3, e: '"Haver" no sentido de existir é impessoal (há riscos). Erros nas outras: vírgula entre sujeito e verbo; "existem muitos riscos"; "havia vulnerabilidades"; "a lei em que".' }
    ], [
      ['Estrutura em 4 parágrafos', 'Introdução (contexto + **tese** + anúncio) → D1 (tópico frasal + fundamentação + repertório) → D2 (outro aspecto) → Conclusão (retomada + síntese + encaminhamento).'],
      ['Ratificar × retificar', '**Ratificar**: confirmar. **Retificar**: corrigir.'],
      ['Eminente × iminente', '**Eminente**: ilustre, elevado. **Iminente**: prestes a acontecer.'],
      ['Infligir × infringir', '**Infligir**: aplicar (pena, castigo). **Infringir**: violar (lei, regra).'],
      ['Abordagem parcial', 'Tratar só um dos aspectos pedidos no tema: a nota de Abordagem cai proporcionalmente.']
    ]);

    nova('red', { t: '3. Temas prováveis, repertório e um modelo comentado', html: `
  <div class="box">O tema sai do <b>conteúdo programático</b> e deve ser <b>adequado às atribuições do Técnico</b> (apoio técnico-administrativo, tecnologia e segurança da informação, orçamento e finanças, licitações e contratos, gestão de pessoas, logística, atendimento e segurança institucional). Abaixo, os eixos mais prováveis e o repertório que serve a cada um.</div>
  <h3>Eixos prováveis e repertório</h3>
  <div class="tw"><table><tr><th>Eixo</th><th>Repertório técnico</th></tr>
  <tr><td><b>Segurança da informação e golpes digitais</b></td><td>tríade confidencialidade, integridade e disponibilidade; engenharia social e phishing; autenticação multifator; menor privilégio; cultura de segurança; LGPD (arts. 46 e 48: medidas de segurança e comunicação de incidentes à ANPD e aos titulares); o próprio BC alerta que não envia links nem pede senhas</td></tr>
  <tr><td><b>Inteligência artificial no setor público</b></td><td>ganhos (automação, triagem, atendimento 24 h, análise de dados) × riscos (vieses, alucinação, opacidade, proteção de dados); <b>supervisão humana</b>, transparência e responsabilidade; LGPD (art. 20: revisão de decisões automatizadas)</td></tr>
  <tr><td><b>Gestão de riscos e continuidade dos serviços</b></td><td>ISO 31000 (identificar, analisar, avaliar, tratar); ISO 22301, BIA, RTO e RPO; serviços críticos como o Pix e os sistemas de pagamentos; planos testados; Decreto 9.203/2017 (gestão de riscos como dever da alta administração)</td></tr>
  <tr><td><b>Atendimento ao cidadão e qualidade do serviço público</b></td><td>Lei 13.460/2017 (Carta de Serviços, ouvidorias, prazo de 30 dias para resposta, avaliação dos serviços); governo digital e inclusão (quem não tem acesso à internet não pode ficar para trás); linguagem simples</td></tr>
  <tr><td><b>Ética, integridade e prevenção de fraudes</b></td><td>Decreto 1.171/1994; Lei 8.112 (deveres e proibições); Lei 8.429/1992 (improbidade); triângulo da fraude; segregação de funções; canais de denúncia com proteção ao denunciante; "tom do topo"</td></tr>
  <tr><td><b>Transparência, responsabilidade fiscal e controle</b></td><td>LRF (planejamento, transparência, equilíbrio); LAI (transparência ativa e passiva; publicidade como regra); controle interno, externo e social; eficiência do gasto público</td></tr>
  <tr><td><b>Planejamento das contratações e sustentabilidade</b></td><td>Lei 14.133/2021: planejamento (PCA, ETP, TR), desenvolvimento nacional sustentável, gestão de riscos nos contratos, fiscalização, combate ao sobrepreço</td></tr>
  <tr><td><b>Gestão de pessoas no serviço público</b></td><td>gestão por competências e capacitação (Decreto 9.991/2019); avaliação de desempenho e feedback; qualidade de vida e saúde mental; trabalho remoto e gestão por resultados</td></tr>
  <tr><td><b>Governança e o papel do Banco Central</b></td><td>Decreto 9.203/2017 (liderança, estratégia e controle; princípios como integridade, confiabilidade, transparência e prestação de contas); LC 179/2021: objetivo fundamental de <b>assegurar a estabilidade de preços</b>, e também zelar pela estabilidade e eficiência do sistema financeiro, suavizar as flutuações da atividade econômica e fomentar o pleno emprego; inclusão e educação financeira</td></tr></table></div>
  <h3>Modelo comentado (tema simulado)</h3>
  <p><i>Tema: "A responsabilidade dos servidores na proteção da informação em instituições públicas". 28 linhas na folha.</i></p>
  <div class="box"><p><b>[Introdução — contexto, tese e anúncio]</b> A digitalização dos serviços públicos ampliou o acesso do cidadão ao Estado, mas também multiplicou as tentativas de fraude e de invasão de sistemas. Nesse cenário, a proteção da informação não pode ser tratada como tarefa exclusiva das equipes de tecnologia: ela depende, sobretudo, do comportamento de cada servidor. Isso ocorre porque as principais ameaças exploram falhas humanas e porque a responsabilidade pelo sigilo é um dever funcional.</p>
  <p><b>[Desenvolvimento 1 — argumento: o fator humano]</b> Em primeiro lugar, grande parte dos incidentes começa por engenharia social. Mensagens que imitam a chefia ou um fornecedor, links falsos e pedidos urgentes de pagamento contornam firewalls e antivírus, pois induzem o próprio usuário a entregar sua senha ou a autorizar uma operação. Assim, de pouco adianta investir em equipamentos se o servidor não reconhece os sinais de um golpe e não confirma pedidos atípicos por outro canal.</p>
  <p><b>[Desenvolvimento 2 — outro aspecto: dever legal e ético]</b> Além disso, proteger a informação é obrigação jurídica de quem exerce função pública. A Lei 8.112/1990 impõe ao servidor o dever de guardar sigilo sobre assuntos da repartição, e a Lei Geral de Proteção de Dados exige medidas de segurança contra acessos não autorizados aos dados dos cidadãos. Desse modo, o descuido com senhas, documentos e sistemas não é mero erro técnico, mas pode configurar falta disciplinar e expor a instituição a sanções e à perda de credibilidade.</p>
  <p><b>[Conclusão — retomada, síntese e encaminhamento]</b> Portanto, a segurança da informação no setor público é, antes de tudo, uma questão de cultura organizacional. Para consolidá-la, as instituições devem oferecer capacitação contínua, adotar autenticação multifator e o princípio do menor privilégio e estimular a comunicação imediata de incidentes. Somente com servidores conscientes de seu papel o Estado poderá oferecer serviços digitais ao mesmo tempo acessíveis e confiáveis.</p></div>
  <ul><li><b>Por que funciona:</b> a tese aparece na introdução e é retomada na conclusão; cada desenvolvimento traz um <b>aspecto diferente</b> (comportamento × dever legal); há repertório técnico (engenharia social, LGPD, Lei 8.112, menor privilégio, MFA); os conectivos ("Em primeiro lugar", "Além disso", "Portanto") marcam a progressão.</li>
  <li><b>Para treinar:</b> reescreva o modelo com outro tema da tabela, mantendo a estrutura. Depois, corrija com o espelho: conte os erros de vocabulário e de construção frasal e calcule a nota.</li></ul>`,
      links: [['LC 179/2021 — autonomia do Banco Central (Planalto)', PL('leis/lcp/lcp179.htm')], ['Lei 13.460/2017 (Planalto)', PL('_ato2015-2018/2017/lei/l13460.htm')], ['Decreto 9.203/2017 — governança (Planalto)', PL('_ato2015-2018/2017/decreto/d9203.htm')]] }, [
      { q: 'Segundo a Lei Complementar 179/2021, o objetivo fundamental do Banco Central do Brasil é', o: ['fomentar o pleno emprego.', 'assegurar a estabilidade de preços.', 'financiar o Tesouro Nacional.', 'fixar a taxa de câmbio.', 'arrecadar tributos federais.'], a: 1, e: 'LC 179/2021, art. 1º: objetivo fundamental de assegurar a estabilidade de preços. Sem prejuízo dele, também zelar pela estabilidade e eficiência do sistema financeiro, suavizar as flutuações da atividade econômica e fomentar o pleno emprego.' },
      { q: 'Em uma redação sobre a qualidade do atendimento ao cidadão, é repertório legal pertinente a Lei 13.460/2017, que', o: ['regula as licitações e os contratos administrativos.', 'dispõe sobre participação, proteção e defesa dos direitos do usuário dos serviços públicos, prevendo a Carta de Serviços ao Usuário e as ouvidorias.', 'trata da responsabilidade fiscal dos entes.', 'institui o regime jurídico dos servidores federais.', 'define os crimes contra a administração pública.'], a: 1, e: 'Lei 13.460/2017: Código de defesa do usuário do serviço público — Carta de Serviços, manifestações, ouvidorias, conselhos de usuários e avaliação continuada.' },
      { q: 'Um candidato recebeu o tema "Os desafios do uso de inteligência artificial na prestação de serviços públicos" e escreveu todo o texto sobre os benefícios da internet para a educação. Pelo edital, esse texto', o: ['recebe nota máxima em Abordagem, por ser bem escrito.', 'pode receber nota zero por fuga ao tema.', 'só perde pontos em Seleção vocabular.', 'é corrigido normalmente, pois tecnologia é o mesmo assunto.', 'perde apenas 0,6 ponto.'], a: 1, e: 'Fugir ao tema zera a redação (item 11.5.3). Tangenciar o tema (falar de IA em geral, sem o serviço público) reduz proporcionalmente a nota.' }
    ], [
      ['Redação BCB: eixos prováveis', 'Segurança da informação e golpes, IA no setor público, riscos e continuidade, atendimento (Lei 13.460), ética e fraudes, transparência e LRF, contratações (Lei 14.133), gestão de pessoas, governança.'],
      ['LC 179/2021: objetivos do BC', '**Fundamental**: assegurar a estabilidade de preços. **Também**: estabilidade e eficiência do sistema financeiro, suavizar flutuações da atividade econômica, fomentar o pleno emprego.']
    ]);
  };

  /* ================= método: prioridades, quadros e fichas ================= */
  window.BCB.metodo = function () {
    var F = DB.flash = DB.flash || [];
    var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
    M.prioTxt = {
      'muito alta': 'Os conceitos-base de riscos (ativo, ameaça, vulnerabilidade, probabilidade, impacto, tratamento) e de segurança da informação (comportamento seguro, ISO 27005, ameaças digitais): aparecem em quase toda questão do bloco e também em Letramento em Tecnologia.',
      'alta': 'Continuidade de negócios (BIA, RTO, RPO, planos), gerenciamento de crises (fases, comitê, comunicação) e prevenção de fraudes (triângulo da fraude, controles, crimes funcionais): itens próprios do edital, cobrados em 1 ou 2 questões cada.',
      'intermediária': 'Inteligência competitiva e contrainteligência: conceitos e ciclo de inteligência, com menos itens.'
    };
    var P = function (id, l) { for (var i = 0; i < l.length; i += 2) l[i].forEach(function (n) { M.prio[id + ':' + n] = l[i + 1]; }); };
    P('esp', [[1, 6], 'muito alta', [2, 3, 4], 'alta', [5], 'intermediária']);
    M.prioNota = 'São 8 questões de Segurança Institucional para 5 itens do programa: conte com 1 ou 2 questões por item. Segurança da informação reaparece em Letramento em Tecnologia (Tópicos 3 e 4), e fraudes e crimes funcionais conversam com Cidadania (regime disciplinar e improbidade).';

    /* quadros reaproveitados (origem → BCB), sem os que tratam de Município, Câmara ou RS */
    var LOCAL = /Munic|Vereador|Porto Alegre|Lei Orgânica|Câmara|\bRS\b|gaúch|10\.098|45\.746|29-A|Prefeit|Governador/;
    var copia = function (conc, de, para, so) {
      var m = DBS[conc] && DBS[conc].metodo, src = m && m.cmp && m.cmp[de];
      if (!src) return;
      M.cmp[para] = M.cmp[para] || [];
      src.forEach(function (c) {
        if (LOCAL.test(c[0] + ' ' + c[1])) return;
        if (so && so.indexOf(c[0]) < 0) return;
        if (!M.cmp[para].some(function (x) { return x[0] === c[0]; })) M.cmp[para].push(cl(c));
      });
    };
    copia('assess', 'const:2', 'adm:1');
    copia('assess', 'adm:5', 'adm:2');
    copia('assess', 'const:4', 'adm:3');
    copia('assess', 'adm:4', 'adm:4'); copia('assess', 'adm:3', 'adm:4');
    copia('assess', 'adp:1', 'adp:1'); copia('assess', 'admg:2', 'adp:2'); copia('assess', 'admg:3', 'adp:3'); copia('assess', 'adm:2', 'adp:3', ['Descentralização × desconcentração']);
    copia('assess', 'adp:2', 'adp:8');
    copia('assess', 'adm:7', 'log:3'); copia('assess', 'admg:6', 'log:4'); copia('assess', 'admg:7', 'log:6'); copia('assess', 'adm:8', 'log:6');
    copia('assess', 'afo:1', 'afo:1'); copia('assess', 'afo:2', 'afo:3'); copia('assess', 'afo:4', 'afo:4'); copia('assess', 'afo:5', 'afo:7');
    copia('sefaz', 'cont:10', 'afo:8', ['Custo × despesa × perda', 'Custeio por absorção × variável']);
    copia('assess', 'inf:4', 'inf:3', ['Phishing × pharming', 'Backup completo × incremental × diferencial']);
    copia('atre', 'etica:1', 'etica:1'); copia('assess', 'esp:9', 'etica:1', ['Assédio moral × assédio sexual']);
    copia('assess', 'esp:10', 'esp:4');
    copia('sefaz', 'aud:5', 'esp:4', ['Erro × fraude']);

    /* os cartões "A × B" do BCB também aparecem nos Quadros */
    F.forEach(function (c) {
      if (!/ × /.test(c.f) || c.cmp) return;
      var k = c.ar + ':' + c.t; M.cmp[k] = M.cmp[k] || [];
      if (!M.cmp[k].some(function (x) { return x[0] === c.f; })) M.cmp[k].push([c.f, c.v]);
    });

    var NOVOS = {
      'esp:1': [
        ['Evitar × mitigar × transferir × aceitar', '**Evitar**: abandonar a atividade que gera o risco. **Mitigar**: controles que reduzem probabilidade ou impacto. **Transferir**: seguro, contrato com terceiro. **Aceitar**: reter o risco de forma consciente, com monitoramento.'],
        ['Apetite × tolerância a risco', '**Apetite**: quanto risco a organização aceita buscar para atingir seus objetivos. **Tolerância**: variação aceitável em torno do apetite, para um objetivo específico.'],
        ['Controle preventivo × detectivo × corretivo', '**Preventivo**: evita o evento (controle de acesso, segregação). **Detectivo**: identifica o evento (CFTV, alarme, conciliação, auditoria). **Corretivo**: reduz o dano e corrige a causa (backup, plano de resposta, apuração).']],
      'esp:2': [
        ['RTO × MTPD', '**MTPD** (período máximo tolerável de interrupção): a partir dele o impacto é inaceitável. **RTO**: tempo-alvo para retomar a atividade — tem de ser **menor** que o MTPD.'],
        ['Teste de mesa × simulação × teste completo', '**Mesa (tabletop)**: discussão de um cenário, sem parar nada. **Simulação**: encenação com as equipes. **Completo**: interrupção real e controlada, com failover.']],
      'esp:3': [
        ['Pré-crise × crise × pós-crise', '**Pré-crise**: cenários, plano, comitê, treinamento, monitoramento. **Crise**: acionar o comitê, proteger pessoas, conter, decidir, comunicar. **Pós-crise**: recuperar, apoiar afetados, lições aprendidas, atualizar planos.'],
        ['Unidade de comando × comando unificado (SCI)', '**Unidade de comando**: cada pessoa responde a um só chefe. **Comando unificado**: várias instituições com competência no evento definem juntas os objetivos e o plano.']],
      'esp:4': [
        ['Fraude × erro', '**Fraude**: ato **intencional** para obter vantagem ou causar prejuízo. **Erro**: falha **não intencional**.'],
        ['Peculato × furto comum', '**Peculato**: funcionário público, bem de que tem a posse **em razão do cargo** (ou subtrai valendo-se da facilidade do cargo). **Furto**: qualquer pessoa subtrai coisa alheia móvel, sem relação com cargo.']],
      'esp:5': [
        ['Coleta × busca', '**Coleta**: obtenção de dados disponíveis (fontes abertas, bancos de dados). **Busca**: obtenção de dados protegidos ou negados, por ações especializadas.'],
        ['Segurança orgânica × segurança ativa', '**Orgânica**: medidas preventivas de proteção (pessoal, documentação e material, áreas e instalações, comunicações, TI). **Ativa**: detectar e neutralizar ações adversas (contraespionagem, contrassabotagem, contrapropaganda).']],
      'esp:6': [
        ['Credential stuffing × força bruta', '**Força bruta**: testa muitas senhas para uma conta. **Credential stuffing**: testa pares usuário/senha **vazados** de outros serviços — por isso não se reutiliza senha.'],
        ['Ransomware × spyware', '**Ransomware**: cifra os dados e exige resgate (ataca a disponibilidade; na dupla extorsão, também a confidencialidade). **Spyware**: espiona e coleta dados em silêncio (ataca a confidencialidade).']],
      'adp:5': [['Ouvidoria × Carta de Serviços', '**Ouvidoria**: recebe e trata manifestações (reclamações, denúncias, sugestões, elogios), com resposta em até 30 dias, prorrogáveis por mais 30. **Carta de Serviços**: informa os serviços, requisitos, prazos e formas de acesso.']]
    };
    Object.keys(NOVOS).forEach(function (k) {
      M.cmp[k] = M.cmp[k] || [];
      NOVOS[k].forEach(function (c) { if (!M.cmp[k].some(function (x) { return x[0] === c[0]; })) M.cmp[k].push(c); });
    });

    /* fichas de legislação */
    var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
    M.ficha['adm:5'] = Fi('Lei 8.112/1990 — provimento e vacância (arts. 5º a 35)',
      'Provimento por ato da autoridade competente de cada Poder; a investidura ocorre com a **posse**. Formas de provimento (art. 8º): nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução. Concurso de provas ou de provas e títulos, válido por até **2 anos**, prorrogável uma vez por igual período.',
      'Posse em até **30 dias** da publicação do ato de provimento; exercício em até **15 dias** da posse; estágio probatório de **24 meses** no texto da lei (a estabilidade constitucional exige **3 anos**); até **20%** das vagas para pessoas com deficiência; idade mínima de **18 anos**.',
      'Só há posse nos casos de provimento por **nomeação**. A posse pode ser por procuração específica. Reversão a pedido exige servidor estável, aposentadoria voluntária nos 5 anos anteriores e cargo vago.',
      'Posse fora do prazo: o ato de provimento é **tornado sem efeito**. Exercício fora do prazo: **exoneração**. Não entrar em exercício após aproveitamento: tornar sem efeito o aproveitamento e cassar a disponibilidade (salvo doença comprovada por junta médica oficial).',
      '"30 dias da publicação" (posse) × "15 dias da posse" (exercício); reintegração (volta do estável após anulação da demissão) × reversão (volta do aposentado) × recondução (volta ao cargo anterior); vacância por exoneração × demissão (pena).');
    M.ficha['etica:3'] = Fi('Lei 8.112/1990 — regime disciplinar (arts. 116 a 142)',
      'Advertência e suspensão de até 30 dias: chefe da repartição. Suspensão acima de 30 dias: autoridade imediatamente inferior às do inciso I. Demissão e cassação de aposentadoria: Presidente da República, Presidentes das Casas do Legislativo e dos Tribunais Federais e Procurador-Geral da República (art. 141). Destituição de cargo em comissão: autoridade que nomeou.',
      'Suspensão de até **90 dias** (até **15 dias** por recusa a inspeção médica), conversível em multa de **50%** por dia; registros cancelados após **3 anos** (advertência) e **5 anos** (suspensão) sem nova infração; abandono: mais de **30 dias consecutivos**; inassiduidade: **60 dias** interpolados em **12 meses**; prescrição: **5 anos** (demissão, cassação, destituição), **2 anos** (suspensão), **180 dias** (advertência).',
      'O cancelamento dos registros não produz efeitos retroativos. A abertura de sindicância ou de PAD **interrompe** a prescrição. Acumulação ilegal: o servidor é notificado para optar em **10 dias**; a opção até o último dia de prazo para defesa configura boa-fé (exoneração do outro cargo).',
      'Advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade, destituição de cargo em comissão e de função comissionada (art. 127). Demissão ou destituição por valer-se do cargo ou por atuar como procurador junto a repartições (art. 117, IX e XI): nova investidura federal só após **5 anos** (art. 137).',
      '"advertência" × "suspensão" (art. 117, I a VIII e XIX: advertência); "30 dias consecutivos" (abandono) × "60 dias interpolados" (inassiduidade); prazo prescricional conta da data em que o fato se tornou **conhecido**.');
    M.ficha['esp:4'] = Fi('Código Penal — crimes praticados por funcionário público contra a Administração (arts. 312 a 327)',
      'Funcionário público, para fins penais (art. 327): quem exerce cargo, emprego ou função pública, ainda que transitoriamente ou sem remuneração; equipara-se quem trabalha em entidade paraestatal ou em empresa contratada ou conveniada para atividade típica da Administração.',
      'Peculato, concussão, corrupção passiva e inserção de dados falsos (313-A): reclusão de **2 a 12 anos** e multa. Prevaricação: detenção de 3 meses a 1 ano. Violação de sigilo funcional: detenção de 6 meses a 2 anos (reclusão de 2 a 6 anos se houver dano). Pena aumentada de **1/3** para ocupantes de cargo em comissão ou função de direção ou assessoramento (art. 327, § 2º).',
      'Peculato **culposo**: a reparação do dano antes da sentença irrecorrível **extingue a punibilidade**; depois dela, reduz a pena pela metade. Corrupção passiva privilegiada (§ 2º): ceder a pedido ou influência de outrem — pena menor.',
      'Na esfera administrativa, crime contra a administração pública, improbidade e corrupção levam à **demissão** (Lei 8.112, art. 132). As instâncias penal, civil e administrativa são independentes; a absolvição criminal que negue o fato ou a autoria afasta a responsabilidade administrativa (art. 126).',
      '"exigir" (concussão) × "solicitar ou receber" (corrupção passiva); "posse em razão do cargo" (peculato) × "valendo-se da facilidade do cargo" (peculato-furto); funcionário **autorizado** (313-A) × qualquer funcionário (313-B).');
    M.ficha['afo:7'] = Fi('Lei de Responsabilidade Fiscal (LC 101/2000) — com os números da União',
      'RREO: Poder Executivo (bimestral). RGF: cada Poder e órgão (quadrimestral). Limitação de empenho: ato de cada Poder e do Ministério Público, pelos critérios da LDO. Tribunal de Contas fiscaliza e emite os alertas.',
      'Pessoal da União: **50%** da RCL (Legislativo, com o TCU, **2,5%**; Judiciário **6%**; Executivo **40,9%**; MPU **0,6%**); alerta em **90%** do limite, prudencial em **95%**; excesso eliminado em **2 quadrimestres** (1/3 no primeiro); RCL apurada em **12 meses**; limitação de empenho em **30 dias**; art. 42: últimos **2 quadrimestres** do mandato.',
      'A limitação de empenho não atinge obrigações constitucionais e legais nem o serviço da dívida. O Banco Central não emite títulos da dívida pública (art. 34) e não compra títulos do Tesouro, salvo para refinanciar os que vencem em sua carteira (art. 39).',
      'Excesso de pessoal não reduzido: o ente fica sem transferências voluntárias, garantias e operações de crédito. Ato que aumente despesa com pessoal nos **180 dias** finais do mandato: **nulo**.',
      '"bimestral" × "quadrimestral" (RREO × RGF); "90%" (alerta) × "95%" (prudencial); "receita corrente líquida" × "receita corrente".');
    M.ficha['adp:5'] = Fi('Lei 13.460/2017 — usuários de serviços públicos',
      'Órgãos e entidades divulgam a **Carta de Serviços ao Usuário** (serviços, requisitos, etapas, prazos, formas de acesso). As **ouvidorias** recebem, analisam e respondem às manifestações. **Conselhos de usuários** acompanham e avaliam os serviços.',
      'Resposta conclusiva à manifestação em até **30 dias**, prorrogáveis uma vez por igual período, mediante justificativa. Avaliação continuada dos serviços com pesquisa de satisfação feita, no mínimo, a cada **1 ano**.',
      'É vedada qualquer exigência relativa aos **motivos** da manifestação. A identificação do requerente é informação pessoal protegida. Presume-se a boa-fé do usuário e dispensam-se reconhecimento de firma e autenticação de cópias, salvo dúvida de autenticidade.',
      'O descumprimento sujeita o agente às sanções da Lei 8.112 (no Executivo federal) e às demais normas aplicáveis.',
      '"reclamação" × "denúncia" × "sugestão" × "elogio" × "solicitação de providências"; "30 dias" × "20 dias" (este é o prazo da LAI para pedidos de acesso).');

    /* quadros viram cartões */
    var ja = {}; F.forEach(function (c) { ja[c.ar + ':' + c.t + ':' + c.f] = 1; });
    Object.keys(M.cmp).forEach(function (k) {
      if (!M.cmp[k].length) { delete M.cmp[k]; return; }
      var p = k.split(':');
      M.cmp[k].forEach(function (c) { if (!ja[k + ':' + c[0]] && !ja[k + ':' + c[0] + ': qual é a diferença?']) F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
    });

    F.push({ ar: 'esp', t: 1, f: 'Banco Central: o que cai em Segurança Institucional?', v: '**8 questões** (peso 1,2): gestão de riscos operacionais aplicada à segurança, continuidade de negócios e gerenciamento de crises, prevenção de fraudes e delitos internos, inteligência competitiva e segurança da informação e das comunicações (comportamento seguro, ISO/IEC 27005, ameaças digitais).', ex: 0 });
  };

  /* ================= podcasts (buscas no Spotify), textos herdados e ordem dos tópicos ================= */
  window.BCB.pod = function () {
    var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
    var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };
    var P = {
      esp: {
        1: [B('gestão de riscos ISO 31000'), B('segurança corporativa análise de riscos')], 2: [B('continuidade de negócios'), B('plano de recuperação de desastres')],
        3: [B('gerenciamento de crises'), B('comunicação de crise')], 4: [B('prevenção de fraudes corporativas'), B('compliance e canal de denúncia')],
        5: [B('inteligência competitiva'), B('contrainteligência')], 6: [B('segurança da informação'), B('engenharia social golpes digitais')]
      },
      afo: {
        1: [B('orçamento público'), B('princípios orçamentários')], 2: [B('autonomia do banco central'), B('banco central do brasil como funciona')], 3: [B('PPA LDO LOA ciclo orçamentário'), B('créditos adicionais')],
        4: [B('despesa pública empenho liquidação pagamento'), B('restos a pagar')], 5: [B('nova lei de licitações planejamento das contratações'), B('fiscalização de contratos administrativos')],
        6: [B('contabilidade pública'), B('PCASP contabilidade aplicada ao setor público')], 7: [B('lei de responsabilidade fiscal'), B('controle interno e externo')], 8: [B('custos no setor público'), B('indicadores de desempenho gestão pública')]
      },
      log: {
        1: [B('administração de materiais'), B('logística no setor público')], 2: [B('gestão de estoques'), B('previsão de demanda')], 3: [B('nova lei de licitações 14.133'), B('pregão eletrônico')],
        4: [B('curva ABC estoques'), B('armazenagem e inventário')], 5: [B('gestão patrimonial setor público'), B('manutenção preventiva e preditiva')], 6: [B('arquivologia para concursos'), B('lei de acesso à informação')]
      },
      gp: {
        1: [B('gestão de pessoas no setor público'), B('administração pública gerencial')], 2: [B('recrutamento e seleção'), B('entrevista por competências')], 3: [B('qualidade de vida no trabalho'), B('saúde mental no trabalho')],
        4: [B('avaliação de desempenho'), B('feedback no trabalho')], 5: [B('gestão por competências'), B('gestão por resultados')], 6: [B('treinamento e desenvolvimento'), B('educação corporativa')], 7: [B('people analytics'), B('transformação digital RH')]
      },
      adp: {
        1: [B('formação do estado brasileiro'), B('formas e sistemas de governo')], 2: [B('planejamento estratégico'), B('balanced scorecard')], 3: [B('estrutura organizacional'), B('descentralização administrativa')],
        4: [B('agentes públicos'), B('servidor público carreira')], 5: [B('atendimento ao cidadão'), B('governo digital serviços públicos')], 6: [B('comunicação no trabalho'), B('trabalho em equipe')],
        7: [B('gestão de conflitos'), B('negociação')], 8: [B('governança pública'), B('gestão de riscos setor público')]
      },
      adm: {
        1: [B('direitos fundamentais constituição'), B('direitos sociais')], 2: [B('administração pública constituição artigo 37'), B('servidores públicos constituição')], 3: [B('separação dos poderes'), B('processo legislativo')],
        4: [B('atos administrativos'), B('anulação e revogação')], 5: [B('lei 8112 provimento'), B('estágio probatório estabilidade')], 6: [B('lei 8112 direitos e vantagens'), B('licenças do servidor público')], 7: [B('seguridade social do servidor público'), B('previdência do servidor')]
      },
      etica: {
        1: [B('ética no serviço público'), B('ética e moral')], 2: [B('código de ética do servidor público federal'), B('conflito de interesses')], 3: [B('lei 8112 regime disciplinar'), B('processo administrativo disciplinar')], 4: [B('improbidade administrativa'), B('nova lei de improbidade')]
      },
      inf: {
        1: [B('banco de dados'), B('modelagem de dados')], 2: [B('SQL para iniciantes'), B('NoSQL')], 3: [B('segurança da informação'), B('autenticação multifator')],
        4: [B('LGPD'), B('incidente de segurança vazamento de dados')], 5: [B('inteligência artificial'), B('machine learning')], 6: [B('IA generativa'), B('engenharia de prompt')]
      },
      rlm: { 12: [B('sistema de amortização SAC Price'), B('matemática financeira')], 13: [B('VPL TIR payback'), B('inflação e juros reais')] },
      red: { 1: [B('redação para concursos'), B('redação FGV')], 2: [B('redação dissertativo-argumentativa'), B('coesão e coerência')], 3: [B('inteligência artificial no setor público'), B('segurança cibernética no Brasil')] }
    };
    Object.keys(P).forEach(function (ar) {
      var A = DB.areas[ar]; if (!A) return;
      A.topicos.forEach(function (t) {
        var l = P[ar][parseInt(t.t, 10)]; if (!l) return;
        t.links = (t.links || []).filter(function (x) { return !/open\.spotify\.com/.test(x[1]); }).concat(l);
      });
    });

    /* cartões e textos herdados de outros concursos */
    DB.flash = DB.flash.filter(function (c) { return !/^(ATRE|IMA\/SC|IRGA|AFRE|Sefaz|Câmara|CMPA)\b/.test(c.f) && !/Porto Alegre|Lei Orgânica|Vereador|10\.098|45\.746/.test(c.f + ' ' + c.v); });
    DB.flash = DB.flash.filter(function (c) { return !/^FCC: (como é a prova|o que cai)/.test(c.f); });
    DB.flash.forEach(function (c) {
      c.f = c.f.replace(/^FCC: /, '');
      c.v = c.v.replace(' No Município: Legislativo 6%, Executivo 54%.', ' Na União: Executivo 40,9%, Judiciário 6%, Legislativo (com o TCU) 2,5% e MPU 0,6%.');
    });
    /* Português herdado do AFRE: fora as frases que citam o IMA, o CAR ou agrotóxicos */
    var AGRO = /\bIMA\b|Santa Catarina|\bCAR\b|agrotóx|agrônom/;
    DB.areas.port.questoes = DB.areas.port.questoes.filter(function (q) { return q.outra || !AGRO.test(q.q + ' ' + q.o.join(' ')); });
    DB.flash.forEach(function (c) { c.v = c.v.replace('"O IMA publicou o edital.', '"O Banco Central publicou o edital.').replace('Ex.: **IMA**, IBAMA, ICMBio, INSS.', 'Ex.: **Banco Central**, IBAMA, ICMBio, INSS.'); });
    var TROCA = [['Questões de resumo (muito comuns na FURB)', 'Questões de resumo (muito comuns em provas de concurso)'], ['Na FURB, a pergunta costuma ser', 'Em muitas bancas, a pergunta costuma ser'],
      ['Pegadinha FURB:', 'Pegadinha comum:'], ['Questão típica FURB:', 'Questão típica:'], [' Foi exatamente o que a FURB cobrou em 2024.', ' É um modelo frequente em provas.'],
      [' (Cobrado literalmente pela FURB em 2024.)', ' (Já cobrado literalmente em prova.)'], ['https://irga.rs.gov.br/concursos', EDITAL],
      ['Pegadinha FCC:', 'Pegadinha comum:'], ['Questão típica FCC:', 'Questão típica:'], ['Pegadinha da FCC:', 'Pegadinha comum:'], ['a FCC costuma', 'as bancas costumam'], ['A FCC costuma', 'As bancas costumam'], ['A FCC adora', 'As bancas adoram'], ['a FCC adora', 'as bancas adoram'], ['pela FCC', 'em provas'], ['da FCC', 'de provas'], ['na FCC', 'em provas'], ['Propriedades que a FCC cobra', 'Propriedades que as bancas cobram'],
      ['O IMA publicou o edital.', 'O Banco Central publicou o edital.'], ['sigla (IMA, CAR)', 'sigla (BCB, LGPD)']];
    var IMA = /\n?\s*<li><b>IMA\/SC<\/b>:[^]*?<\/li>/;
    DB.ordem.forEach(function (id) {
      DB.areas[id].topicos.forEach(function (t) {
        TROCA.forEach(function (r) { t.html = t.html.split(r[0]).join(r[1]); });
        t.html = t.html.replace(IMA, '');
        (t.links || []).forEach(function (l) { if (typeof l[1] === 'string') l[1] = l[1].replace(/ (FUNDATEC|FCC|FURB)$/, ' FGV'); });
      });
      DB.areas[id].topicos.sort(function (x, y) { return parseInt(x.t, 10) - parseInt(y.t, 10); });
    });
  };
})();
