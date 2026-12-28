/* Receita Federal (Analista-Tributário) — Fluência em Dados (área "inf"): conceitos e analytics, governança e qualidade,
   bancos de dados e SQL (do BCB), Python e R, Git, Big Data e nuvem, IA e IA generativa (do BCB), governança da IA e PLN,
   segurança da informação aplicada a dados. */
(function () {
  var AT = window.ATRE;

  window.RFB.dados = function () {
    var nova = AT.nova, mais = AT.mais, pega = AT.pega;

    nova('inf', { t: '1. Conceitos de dados e analytics: atributos, métricas, transformação, agrupamentos, tendências, projeções e visualização', html: `
  <div class="box">Fluência em Dados tem <b>10 questões</b> — tantas quanto Português. O foco é <b>conceitual e aplicado</b>: entender o que cada técnica faz, ler um trecho simples de SQL ou Python e escolher a visualização certa.</div>
  <h3>Dados, atributos e métricas</h3>
  <ul><li><b>Dado</b> (fato bruto) → <b>informação</b> (dado com contexto) → <b>conhecimento</b> (informação interpretada e aplicada).</li>
  <li><b>Atributo</b> (variável, coluna, feature): característica de cada registro. Tipos: <b>categórico nominal</b> (UF, CNAE), <b>categórico ordinal</b> (porte: micro < pequena < média), <b>numérico discreto</b> (nº de dependentes) e <b>contínuo</b> (valor do imposto).</li>
  <li><b>Métrica</b>: medida quantitativa calculada a partir dos dados (soma de arrecadação, ticket médio, tempo médio de desembaraço). <b>Dimensão</b>: atributo pelo qual a métrica é analisada (por mês, por UF, por setor). <b>KPI</b>: métrica ligada a um objetivo.</li>
  <li>Dados <b>estruturados</b> (tabelas), <b>semiestruturados</b> (JSON, XML, a NF-e) e <b>não estruturados</b> (textos, imagens, áudio).</li></ul>
  <h3>Transformação de dados (ETL / ELT)</h3>
  <ul><li><b>ETL</b>: extrair → transformar → carregar (no data warehouse). <b>ELT</b>: carrega bruto e transforma no destino (comum em nuvem e data lakes).</li>
  <li>Transformações típicas: <b>limpeza</b> (duplicados, valores ausentes, erros de digitação), <b>padronização</b> (datas, CNPJ com ou sem máscara), <b>conversão de tipos</b>, <b>junção</b> (join) de fontes, <b>agregação</b> (group by), <b>pivotagem</b>, <b>normalização/escala</b> (min-max, z-score), <b>derivação</b> de atributos (idade a partir da data de nascimento), <b>discretização</b> (faixas de renda), <b>anonimização/pseudonimização</b>.</li></ul>
  <h3>Os tipos de analytics</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Pergunta</th><th>Exemplo</th></tr>
  <tr><td><b>Descritiva</b></td><td>O que aconteceu?</td><td>painel com a arrecadação por mês</td></tr>
  <tr><td><b>Diagnóstica</b></td><td>Por que aconteceu?</td><td>drill-down que mostra a queda concentrada em um setor</td></tr>
  <tr><td><b>Preditiva</b></td><td>O que deve acontecer?</td><td>modelo que estima a chance de inadimplência</td></tr>
  <tr><td><b>Prescritiva</b></td><td>O que devemos fazer?</td><td>otimização que indica quais contribuintes fiscalizar primeiro</td></tr></table></div>
  <ul><li><b>Agrupamento (clustering)</b>: aprendizado <b>não supervisionado</b> que reúne registros parecidos sem rótulo prévio (k-means, hierárquico, DBSCAN) — ex.: perfis de contribuintes.</li>
  <li><b>Tendência</b>: direção de longo prazo de uma série temporal (crescente, decrescente). Séries também têm <b>sazonalidade</b> (padrão que se repete: picos de arrecadação no ajuste anual) e componente <b>irregular</b>. Médias móveis suavizam a série.</li>
  <li><b>Projeção (forecasting)</b>: estimar valores futuros a partir da série (regressão sobre o tempo, suavização exponencial, ARIMA, modelos de machine learning).</li>
  <li><b>Detecção de anomalias (outliers)</b>: casos fora do padrão — base de seleção para fiscalização.</li></ul>
  <h3>Visualização de dados</h3>
  <div class="tw"><table><tr><th>Objetivo</th><th>Gráfico indicado</th></tr>
  <tr><td>evolução no tempo</td><td>linhas</td></tr><tr><td>comparar categorias</td><td>barras (colunas)</td></tr>
  <tr><td>composição de um todo (poucas partes)</td><td>pizza/rosca, barras empilhadas, treemap</td></tr>
  <tr><td>distribuição de uma variável</td><td>histograma, boxplot</td></tr><tr><td>relação entre duas variáveis</td><td>dispersão (scatter)</td></tr>
  <tr><td>valores por região</td><td>mapa coroplético</td></tr><tr><td>intensidade em matriz</td><td>mapa de calor (heatmap)</td></tr></table></div>
  <ul><li><b>Microsoft Fabric</b>: plataforma de dados em nuvem da Microsoft que integra engenharia de dados, data warehouse, ciência de dados, análise em tempo real e o <b>Power BI</b> sobre um lago único (<b>OneLake</b>); os itens de dados ficam num formato aberto (Delta/Parquet), no conceito de <b>lakehouse</b>.</li>
  <li>Bibliotecas: <b>Python</b> — Matplotlib (base), Seaborn (estatística), Plotly e Bokeh (interativos); <b>R</b> — ggplot2 (gramática dos gráficos), plotly, Shiny (aplicações); <b>JavaScript</b> — D3.js, Chart.js, ECharts.</li>
  <li>Boas práticas: eixo de barras começando em zero, poucas cores com significado, rótulos claros, evitar 3D e pizza com muitas fatias.</li></ul>`,
      links: [['Videoaulas: tipos de analytics e visualização de dados', YT('analytics descritiva diagnóstica preditiva prescritiva visualização de dados')], ['Microsoft Fabric — documentação (Microsoft Learn)', 'https://learn.microsoft.com/pt-br/fabric/']] }, [
      { q: 'Uma equipe da Receita construiu um modelo que estima, para cada empresa, a probabilidade de deixar de recolher tributos nos próximos seis meses. Esse é um exemplo de análise', o: ['descritiva.', 'diagnóstica.', 'preditiva.', 'prescritiva.', 'exploratória univariada.'], a: 2, e: 'Estimar o que deve acontecer é analytics preditiva. Prescritiva indicaria o que fazer (ex.: priorizar a fiscalização); descritiva e diagnóstica olham o passado.' },
      { q: 'Para mostrar a evolução mensal da arrecadação de um tributo ao longo de cinco anos, destacando tendência e sazonalidade, o gráfico mais adequado é o de', o: ['pizza.', 'linhas.', 'dispersão.', 'mapa coroplético.', 'treemap.'], a: 1, e: 'Séries temporais são mostradas em gráficos de linhas. Pizza mostra composição; dispersão, relação entre duas variáveis; mapa, distribuição geográfica.' },
      { q: 'O atributo "porte da empresa", com os valores micro, pequena, média e grande, é classificado como', o: ['numérico contínuo.', 'numérico discreto.', 'categórico nominal.', 'categórico ordinal.', 'identificador.'], a: 3, e: 'São categorias com ordem natural (micro < pequena < média < grande): categórico ordinal.' },
      { q: 'Sobre ETL e ELT, assinale a afirmativa correta.', o: ['No ETL, os dados são carregados brutos e transformados depois, no destino.', 'No ELT, a transformação ocorre depois da carga, no ambiente de destino, abordagem comum em data lakes e nuvem.', 'ETL e ELT só se aplicam a dados não estruturados.', 'A limpeza de dados duplicados não faz parte da etapa de transformação.', 'ELT dispensa a etapa de extração.'], a: 1, e: 'ETL transforma antes de carregar; ELT carrega bruto e transforma no destino (lakes, nuvem). Limpeza é transformação; ambos extraem dados.' },
      { q: 'A técnica que reúne contribuintes com comportamento parecido em grupos, sem que existam rótulos prévios indicando a que grupo cada um pertence, é', o: ['a regressão logística.', 'a classificação supervisionada.', 'o agrupamento (clustering).', 'a projeção de séries temporais.', 'a normalização min-max.'], a: 2, e: 'Agrupamento é aprendizado não supervisionado (k-means, hierárquico). Classificação e regressão logística exigem rótulos (supervisionado).' },
      { q: 'No Microsoft Fabric, o repositório único de dados da organização, sobre o qual trabalham as cargas de engenharia, ciência de dados e Power BI, é denominado', o: ['OneLake.', 'SharePoint.', 'Azure DevOps.', 'Excel Online.', 'GitHub.'], a: 0, e: 'O OneLake é o lago de dados lógico e único do Fabric; os demais são produtos de colaboração, desenvolvimento ou planilha.' }
    ], [
      ['Analytics: descritiva × diagnóstica × preditiva × prescritiva', 'O que aconteceu? × Por que? × O que vai acontecer? × O que fazer?'],
      ['ETL × ELT', '**ETL**: transforma antes de carregar (DW). **ELT**: carrega bruto e transforma no destino (lake, nuvem).'],
      ['Métrica × dimensão', '**Métrica**: valor numérico calculado (arrecadação). **Dimensão**: eixo de análise (mês, UF, setor).'],
      ['Tendência × sazonalidade', '**Tendência**: direção de longo prazo. **Sazonalidade**: padrão que se repete em períodos fixos.'],
      ['Gráfico para cada objetivo', 'Tempo → **linhas**; categorias → **barras**; distribuição → **histograma/boxplot**; relação → **dispersão**; composição → **pizza/empilhadas**.']
    ]);

    nova('inf', { t: '2. Governança de dados e qualidade de dados: conceitos, papéis, modelos e dimensões', html: `
  <h3>Governança de dados</h3>
  <ul><li>É o exercício de <b>autoridade, controle e tomada de decisão compartilhada</b> (planejamento, monitoramento e aplicação) sobre a gestão dos ativos de dados (definição do DAMA-DMBOK). Define <b>quem decide o quê</b> sobre os dados, com políticas, padrões, papéis e processos.</li>
  <li>Governança ≠ gestão: a <b>governança</b> estabelece regras e responsabilidades; a <b>gestão de dados</b> executa (arquitetura, integração, segurança, qualidade, metadados, dados mestres).</li>
  <li>Artefatos: políticas de dados, <b>glossário de negócios</b> (definição única de termos como "contribuinte ativo"), <b>catálogo de dados</b> e <b>metadados</b> (dados sobre os dados: origem, dono, formato, linhagem), classificação da informação.</li></ul>
  <h3>Papéis</h3>
  <div class="tw"><table><tr><th>Papel</th><th>Responsabilidade</th></tr>
  <tr><td><b>Patrocinador / conselho de dados</b></td><td>alta administração; aprova políticas e prioridades</td></tr>
  <tr><td><b>Proprietário dos dados (data owner)</b></td><td>gestor de negócio responsável pelo domínio de dados; decide acesso e regras</td></tr>
  <tr><td><b>Curador / administrador (data steward)</b></td><td>cuida da definição, da qualidade e do uso correto dos dados no dia a dia</td></tr>
  <tr><td><b>Custodiante (data custodian)</b></td><td>área técnica (TI) que armazena, protege, faz backup e mantém a infraestrutura</td></tr>
  <tr><td><b>Usuário / consumidor</b></td><td>usa os dados conforme as regras</td></tr></table></div>
  <h3>Modelos de governança</h3>
  <div class="tw"><table><tr><th>Modelo</th><th>Como funciona</th><th>Vantagem / risco</th></tr>
  <tr><td><b>Centralizado</b></td><td>uma área central define e controla tudo</td><td>padronização forte / gargalo e distância do negócio</td></tr>
  <tr><td><b>Descentralizado</b></td><td>cada área decide sobre seus dados</td><td>agilidade / silos e inconsistências</td></tr>
  <tr><td><b>Compartilhado (híbrido)</b></td><td>área central define padrões; as áreas executam com autonomia</td><td>equilíbrio entre controle e agilidade</td></tr>
  <tr><td><b>Federado</b></td><td>domínios autônomos coordenados por regras comuns (base do <b>data mesh</b>: dados como produto, domínios donos dos seus dados, plataforma self-service e governança federada)</td><td>escala em organizações grandes / exige maturidade</td></tr></table></div>
  <h3>Qualidade de dados: as dimensões</h3>
  <div class="tw"><table><tr><th>Dimensão</th><th>Pergunta</th><th>Exemplo de falha</th></tr>
  <tr><td><b>Completude</b></td><td>os dados obrigatórios estão preenchidos?</td><td>CNPJ do destinatário em branco</td></tr>
  <tr><td><b>Exatidão (acurácia)</b></td><td>o dado corresponde à realidade?</td><td>endereço desatualizado</td></tr>
  <tr><td><b>Consistência</b></td><td>o mesmo dado é igual em sistemas diferentes?</td><td>razão social diferente no cadastro e na nota</td></tr>
  <tr><td><b>Validade (conformidade)</b></td><td>segue o formato e as regras?</td><td>CPF com dígito verificador inválido; data 31/02</td></tr>
  <tr><td><b>Unicidade</b></td><td>há duplicidade?</td><td>mesmo contribuinte cadastrado duas vezes</td></tr>
  <tr><td><b>Atualidade (tempestividade)</b></td><td>está disponível e atualizado quando preciso?</td><td>base de importações com 3 meses de atraso</td></tr>
  <tr><td><b>Integridade</b></td><td>as relações entre os dados se mantêm?</td><td>nota fiscal que aponta para empresa inexistente</td></tr></table></div>
  <ul><li>Ciclo de qualidade: <b>perfilamento</b> (data profiling) → definição de regras → medição por indicadores → correção na <b>origem</b> → monitoramento contínuo.</li></ul>`,
      links: [['Videoaulas: governança de dados e DAMA-DMBOK', YT('governança de dados DAMA DMBOK data owner data steward')], ['Videoaulas: dimensões da qualidade de dados', YT('qualidade de dados dimensões completude consistência acurácia')]] }, [
      { q: 'Na governança de dados, o papel responsável por zelar, no dia a dia, pela definição, pela qualidade e pelo uso correto dos dados de um domínio, seguindo as políticas estabelecidas, é o de', o: ['custodiante (data custodian).', 'curador (data steward).', 'patrocinador executivo.', 'usuário final.', 'administrador de banco de dados.'], a: 1, e: 'O data steward cuida da qualidade e do significado dos dados. O custodiante é a área técnica que armazena e protege; o owner (proprietário) decide sobre o domínio.' },
      { q: 'Um relatório mostrou que o mesmo contribuinte aparece com razões sociais diferentes no cadastro e no sistema de notas fiscais. A dimensão de qualidade de dados violada é, principalmente, a', o: ['completude.', 'consistência.', 'atualidade.', 'unicidade.', 'validade.'], a: 1, e: 'O mesmo dado com valores diferentes em sistemas distintos é falha de consistência.' },
      { q: 'Um CPF registrado com dígito verificador inválido representa falha na dimensão de', o: ['validade (conformidade com regras e formatos).', 'atualidade.', 'unicidade.', 'completude.', 'disponibilidade.'], a: 0, e: 'Validade: o dado obedece a formatos, domínios e regras (dígito verificador, datas possíveis).' },
      { q: 'O modelo de governança em que domínios de negócio autônomos são donos dos seus dados, tratados como produtos, sob regras comuns definidas de forma coordenada, é o modelo', o: ['centralizado.', 'federado.', 'totalmente descentralizado, sem regras comuns.', 'hierárquico.', 'em cascata.'], a: 1, e: 'Governança federada (base do data mesh): autonomia dos domínios com padrões comuns. No centralizado, uma área controla tudo.' },
      { q: 'Sobre governança e gestão de dados, analise as afirmativas.<br>I. Metadados são dados que descrevem outros dados, como origem, formato e responsável.<br>II. Governança e gestão de dados são sinônimos.<br>III. O glossário de negócios busca dar definição única a termos usados em toda a organização.<br>Está correto o que se afirma em', o: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 2, e: 'I e III corretas. II: errada — a governança define regras, papéis e decisões; a gestão executa as atividades sobre os dados.' }
    ], [
      ['Data owner × data steward × data custodian', '**Owner**: gestor de negócio que decide sobre o domínio. **Steward**: cuida de definição e qualidade no dia a dia. **Custodian**: TI que armazena e protege.'],
      ['Governança × gestão de dados', '**Governança**: autoridade, regras, papéis e decisões. **Gestão**: execução (arquitetura, integração, qualidade, segurança).'],
      ['Modelos: centralizado × compartilhado × federado', '**Centralizado**: uma área controla. **Compartilhado**: padrões centrais, execução nas áreas. **Federado**: domínios autônomos com regras comuns (data mesh).'],
      ['Dimensões da qualidade', '**Completude, exatidão, consistência, validade, unicidade, atualidade, integridade**.']
    ]);

    pega('inf', 3, 'bcb', 'inf', 1, { titulo: 'Bancos de dados relacionais: SGBD, modelagem, chaves, normalização e SQL básico' });
    pega('inf', 4, 'bcb', 'inf', 2, { titulo: 'SQL na prática, integridade dos dados e bancos NoSQL; principais SGBDs' });
    mais('inf', 4, [
      { q: 'Uma tabela NOTA(id, cnpj_emitente, uf, valor) registra notas fiscais. A consulta que retorna, por UF, o valor total das notas, apenas para as UFs com total superior a 1.000.000, é', o: ['SELECT uf, SUM(valor) FROM NOTA WHERE SUM(valor) > 1000000 GROUP BY uf;', 'SELECT uf, SUM(valor) FROM NOTA GROUP BY uf HAVING SUM(valor) > 1000000;', 'SELECT uf, valor FROM NOTA HAVING valor > 1000000;', 'SELECT uf, COUNT(valor) FROM NOTA GROUP BY uf WHERE valor > 1000000;', 'SELECT SUM(uf) FROM NOTA GROUP BY valor HAVING uf > 1000000;'], a: 1, e: 'Filtro sobre agregados vai no HAVING, depois do GROUP BY. WHERE filtra linhas antes da agregação e não aceita SUM.' },
      { q: 'Entre os sistemas a seguir, assinale o que é um SGBD NoSQL orientado a documentos.', o: ['PostgreSQL', 'Oracle Database', 'MongoDB', 'Microsoft SQL Server', 'MySQL'], a: 2, e: 'MongoDB armazena documentos (JSON/BSON). Os demais são SGBDs relacionais. Outros NoSQL: Redis (chave-valor), Cassandra (colunar), Neo4j (grafos).' }
    ], [['Principais SGBDs', '**Relacionais**: Oracle, SQL Server, PostgreSQL, MySQL/MariaDB, DB2. **NoSQL**: MongoDB (documentos), Redis (chave-valor), Cassandra/HBase (colunares), Neo4j (grafos).']]);

    pega('inf', 5, 'sefaz', 'inf', 5, { titulo: 'Linguagens para dados: Python (pandas) e R', html: `
  <h3>R para análise de dados</h3>
  <ul><li>Linguagem estatística de código aberto. Atribuição com <b>&lt;-</b> (x &lt;- 10). Índices começam em <b>1</b> (em Python, em 0).</li>
  <li>Estruturas: <b>vetor</b> (c(1, 2, 3)), <b>fator</b> (categorias), <b>lista</b>, <b>matriz</b> e <b>data.frame</b> (tabela; o "tibble" é a versão do tidyverse).</li>
  <li>Funções básicas: mean(), median(), sd(), summary(), table(), head(), nrow(), str(); leitura com read.csv().</li>
  <li><b>tidyverse</b>: dplyr para manipular — filter() (linhas), select() (colunas), mutate() (novas colunas), arrange() (ordenar), group_by() + summarise() (agregar) —, encadeados pelo pipe <b>%&gt;%</b> (ou |&gt; nativo); <b>ggplot2</b> para gráficos; tidyr para reorganizar.</li>
  <li>Modelos: lm() (regressão linear), glm(..., family = binomial) (regressão logística).</li></ul>
  <div class="tw"><table><tr><th>Tarefa</th><th>Python (pandas)</th><th>R (dplyr)</th></tr>
  <tr><td>filtrar linhas</td><td>df[df.valor &gt; 1000]</td><td>filter(df, valor &gt; 1000)</td></tr>
  <tr><td>selecionar colunas</td><td>df[["uf", "valor"]]</td><td>select(df, uf, valor)</td></tr>
  <tr><td>agrupar e somar</td><td>df.groupby("uf")["valor"].sum()</td><td>df %&gt;% group_by(uf) %&gt;% summarise(total = sum(valor))</td></tr>
  <tr><td>nova coluna</td><td>df["imposto"] = df.valor * 0.1</td><td>mutate(df, imposto = valor * 0.1)</td></tr></table></div>` });
    mais('inf', 5, [
      { q: 'Em R, considere o código:<br><code>v &lt;- c(10, 20, 30, 40)<br>v[2]</code><br>O valor exibido é', o: ['10', '20', '30', '40', 'um erro, pois os índices começam em 0'], a: 1, e: 'Em R os índices começam em 1: v[2] = 20. Em Python, v[1] seria 20.' },
      { q: 'Em R, com o pacote dplyr, a sequência que retorna o total de "valor" por "uf", a partir de um data frame df, é', o: ['df %>% group_by(uf) %>% summarise(total = sum(valor))', 'df %>% filter(uf) %>% select(sum(valor))', 'df %>% mutate(uf) %>% arrange(valor)', 'summarise(df, uf) %>% group_by(valor)', 'df %>% select(uf) %>% filter(total = sum(valor))'], a: 0, e: 'group_by() define os grupos e summarise() calcula o agregado por grupo. filter() seleciona linhas; select(), colunas; mutate(), cria colunas; arrange(), ordena.' }
    ], [['R × Python: índices', '**R** começa em **1**; **Python** começa em **0**.'], ['dplyr: os verbos', '**filter** (linhas), **select** (colunas), **mutate** (nova coluna), **arrange** (ordenar), **group_by + summarise** (agregar).']]);

    nova('inf', { t: '6. Versionamento de código com Git: conceitos, ferramentas e comandos', html: `
  <h3>Conceitos</h3>
  <ul><li><b>Controle de versão</b> registra o histórico de alterações de arquivos, permite voltar a versões anteriores e trabalhar em paralelo. Pode ser <b>centralizado</b> (um servidor único: SVN, CVS) ou <b>distribuído</b> (cada cópia tem o histórico completo: <b>Git</b>, Mercurial).</li>
  <li><b>Repositório</b>: o projeto com todo o histórico. <b>Commit</b>: "fotografia" das alterações, com autor, data, mensagem e um identificador (hash SHA). <b>Branch</b> (ramo): linha de desenvolvimento independente; o ramo principal costuma se chamar <b>main</b> (ou master). <b>HEAD</b>: aponta para o commit atual.</li>
  <li>As três áreas locais: <b>diretório de trabalho</b> (arquivos modificados) → <b>staging area / index</b> (o que vai no próximo commit) → <b>repositório local</b> (.git). O repositório <b>remoto</b> (origin) fica num servidor.</li>
  <li>Plataformas de hospedagem: <b>GitHub, GitLab, Bitbucket, Azure DevOps</b>. Nelas, o <b>pull request / merge request</b> é o pedido de revisão e integração de um ramo.</li></ul>
  <h3>Comandos essenciais</h3>
  <div class="tw"><table><tr><th>Comando</th><th>O que faz</th></tr>
  <tr><td>git init</td><td>cria um repositório novo na pasta</td></tr>
  <tr><td>git clone &lt;url&gt;</td><td>copia um repositório remoto (com todo o histórico)</td></tr>
  <tr><td>git status</td><td>mostra arquivos modificados, preparados e não rastreados</td></tr>
  <tr><td>git add &lt;arquivo&gt;</td><td>coloca a alteração na staging area</td></tr>
  <tr><td>git commit -m "msg"</td><td>grava as alterações preparadas no repositório local</td></tr>
  <tr><td>git log</td><td>lista o histórico de commits</td></tr>
  <tr><td>git diff</td><td>mostra as diferenças ainda não preparadas (ou entre commits)</td></tr>
  <tr><td>git branch / git checkout -b / git switch</td><td>lista ou cria ramos; troca de ramo</td></tr>
  <tr><td>git merge &lt;ramo&gt;</td><td>integra outro ramo ao atual (pode gerar <b>conflito</b>, resolvido à mão)</td></tr>
  <tr><td>git rebase</td><td>reaplica os commits sobre outra base, deixando o histórico linear</td></tr>
  <tr><td>git fetch</td><td>baixa as novidades do remoto <b>sem</b> integrar</td></tr>
  <tr><td>git pull</td><td>fetch + merge (baixa e integra)</td></tr>
  <tr><td>git push</td><td>envia os commits locais ao remoto</td></tr>
  <tr><td>git revert &lt;commit&gt;</td><td>cria um novo commit que desfaz outro (seguro em histórico compartilhado)</td></tr>
  <tr><td>git reset</td><td>move o ramo para um commit anterior (reescreve o histórico local)</td></tr>
  <tr><td>git stash</td><td>guarda temporariamente alterações não commitadas</td></tr>
  <tr><td>git tag</td><td>marca uma versão (v1.0)</td></tr></table></div>
  <ul><li>O arquivo <b>.gitignore</b> lista o que não deve ser versionado (senhas, dados sensíveis, arquivos temporários) — ponto de segurança cobrado em provas.</li></ul>`,
      links: [['Pro Git (livro oficial, em português)', 'https://git-scm.com/book/pt-br/v2'], ['Videoaulas: Git e GitHub para iniciantes', YT('git e github para iniciantes comandos commit branch merge')]] }, [
      { q: 'No Git, o comando que baixa as alterações do repositório remoto e já as integra ao ramo local é', o: ['git fetch.', 'git pull.', 'git push.', 'git clone.', 'git commit.'], a: 1, e: 'git pull = fetch + merge. git fetch só baixa, sem integrar; git push envia; git clone copia o repositório inteiro pela primeira vez.' },
      { q: 'Um analista alterou dois arquivos e quer incluir apenas um deles no próximo commit. Antes de executar git commit, ele deve usar', o: ['git push no arquivo desejado.', 'git add no arquivo desejado.', 'git merge no arquivo desejado.', 'git log no arquivo desejado.', 'git clone no arquivo desejado.'], a: 1, e: 'git add coloca o arquivo na staging area (index); o commit grava apenas o que foi preparado.' },
      { q: 'Sobre o Git, assinale a afirmativa correta.', o: ['É um sistema de controle de versão centralizado, que exige conexão permanente com o servidor.', 'Cada clone contém o histórico completo do repositório, o que o caracteriza como distribuído.', 'O comando git revert apaga definitivamente commits do histórico remoto.', 'Branches só podem ser criados no servidor remoto.', 'O arquivo .gitignore serve para registrar as senhas do projeto.'], a: 1, e: 'Git é distribuído: cada cópia tem o histórico inteiro e permite commits offline. git revert cria um commit que desfaz outro; .gitignore lista o que não deve ser versionado (justamente para não subir senhas).' },
      { q: 'Para desfazer as alterações de um commit que já foi enviado a um repositório compartilhado, sem reescrever o histórico dos colegas, o comando recomendado é', o: ['git reset --hard.', 'git revert.', 'git stash.', 'git rebase.', 'git init.'], a: 1, e: 'git revert cria um novo commit que anula o anterior, preservando o histórico. reset e rebase reescrevem o histórico e causam problemas em ramos compartilhados.' }
    ], [
      ['git fetch × git pull', '**fetch**: só baixa do remoto. **pull**: baixa e integra (fetch + merge).'],
      ['git revert × git reset', '**revert**: novo commit que desfaz outro (seguro em histórico compartilhado). **reset**: move o ramo para trás, reescrevendo o histórico.'],
      ['As três áreas do Git', '**Diretório de trabalho** → (git add) → **staging/index** → (git commit) → **repositório local** → (git push) → remoto.'],
      ['Merge × rebase', '**Merge**: junta ramos com um commit de merge. **Rebase**: reaplica commits sobre outra base, histórico linear.'],
      ['Versionamento centralizado × distribuído', '**Centralizado** (SVN): histórico no servidor. **Distribuído** (Git): cada clone tem o histórico completo.']
    ]);

    nova('inf', { t: '7. Big Data, computação em nuvem e ciência de dados', html: `
  <h3>Big Data</h3>
  <ul><li>Dados em volume, velocidade e variedade que superam as ferramentas tradicionais. Os <b>Vs</b>: <b>Volume</b>, <b>Velocidade</b> (geração e processamento em tempo real), <b>Variedade</b> (estruturados, semi e não estruturados), <b>Veracidade</b> (confiabilidade) e <b>Valor</b>. Alguns autores somam Variabilidade e Visualização.</li>
  <li><b>Soluções</b>: processamento distribuído em clusters de máquinas comuns. <b>Hadoop</b>: HDFS (sistema de arquivos distribuído, com replicação dos blocos), <b>MapReduce</b> (map gera pares chave-valor; reduce agrega) e YARN (gerência de recursos). <b>Apache Spark</b>: processamento <b>em memória</b>, muito mais rápido que o MapReduce em tarefas iterativas, com APIs em Python (PySpark), Scala, SQL e R. <b>Kafka</b>: streaming de eventos em tempo real. Bancos NoSQL (Cassandra, HBase, MongoDB).</li>
  <li><b>Arquiteturas</b>: <b>data warehouse</b> (dados estruturados, modelados e integrados para BI, esquema na escrita — schema-on-write), <b>data lake</b> (dados brutos de qualquer tipo, esquema na leitura — schema-on-read; risco de virar "data swamp" sem governança) e <b>lakehouse</b> (une o lake barato com recursos de warehouse: transações ACID, esquema, desempenho — formatos Delta Lake, Iceberg). <b>Lambda</b> (camadas batch + streaming) e <b>Kappa</b> (só streaming).</li>
  <li>Big Data em relação a outras disciplinas: estatística (inferência), ciência da computação (sistemas distribuídos), aprendizado de máquina (modelos), BI (visualização e indicadores).</li></ul>
  <h3>Computação em nuvem</h3>
  <div class="tw"><table><tr><th>Modelo de serviço</th><th>O provedor entrega</th><th>Exemplo</th></tr>
  <tr><td><b>IaaS</b></td><td>infraestrutura: máquinas virtuais, rede, armazenamento</td><td>Amazon EC2, Azure VMs</td></tr>
  <tr><td><b>PaaS</b></td><td>plataforma para desenvolver e executar aplicações (o cliente cuida do código e dos dados)</td><td>Google App Engine, Azure App Service, bancos gerenciados</td></tr>
  <tr><td><b>SaaS</b></td><td>a aplicação pronta</td><td>Microsoft 365, Gmail, Power BI</td></tr></table></div>
  <ul><li>Modelos de implantação: <b>pública</b>, <b>privada</b>, <b>híbrida</b> e <b>comunitária</b>. Características (NIST): autosserviço sob demanda, amplo acesso pela rede, <b>pooling</b> de recursos, <b>elasticidade</b> rápida e serviço <b>medido</b> (paga pelo uso).</li>
  <li>Plataformas de nuvem para Big Data: AWS (S3, EMR, Redshift, Glue), Microsoft Azure (Data Lake Storage, Synapse, Databricks, <b>Fabric</b>), Google Cloud (BigQuery, Dataproc). <b>Modelo de responsabilidade compartilhada</b>: o provedor protege a nuvem; o cliente protege o que coloca nela (dados, acessos, configurações).</li></ul>
  <h3>Ciência de dados</h3>
  <ul><li>Ciclo de vida (modelo <b>CRISP-DM</b>): <b>entendimento do negócio</b> → <b>entendimento dos dados</b> → <b>preparação dos dados</b> (a etapa que mais consome tempo) → <b>modelagem</b> → <b>avaliação</b> → <b>implantação</b> (deploy), com idas e vindas.</li>
  <li>Papéis: <b>cientista de dados</b> (modelos, estatística, experimentos), <b>engenheiro de dados</b> (pipelines, infraestrutura, qualidade do fluxo), <b>analista de dados / de BI</b> (consultas, painéis, indicadores), <b>engenheiro de machine learning / MLOps</b> (colocar e manter modelos em produção), além do especialista de negócio e do data steward.</li>
  <li>A importância da informação: dados bem governados permitem decisões baseadas em evidência, fiscalização orientada por risco e serviços melhores ao contribuinte.</li></ul>`,
      links: [['Videoaulas: Big Data, Hadoop e Spark', YT('big data hadoop spark data lake data warehouse explicação')], ['Videoaulas: IaaS, PaaS e SaaS', YT('computação em nuvem IaaS PaaS SaaS concursos')]] }, [
      { q: 'Entre as características do Big Data, a que se refere à confiabilidade e à precisão dos dados é a', o: ['velocidade.', 'variedade.', 'veracidade.', 'volume.', 'visualização.'], a: 2, e: 'Veracidade = confiabilidade e qualidade. Velocidade = ritmo de geração/processamento; variedade = tipos e formatos; volume = quantidade.' },
      { q: 'Um repositório que armazena grandes volumes de dados brutos, em seus formatos originais (estruturados, semiestruturados e não estruturados), aplicando o esquema apenas no momento da leitura, é denominado', o: ['data warehouse.', 'data mart.', 'data lake.', 'banco de dados transacional (OLTP).', 'cubo OLAP.'], a: 2, e: 'Data lake: dados brutos, schema-on-read. O data warehouse armazena dados tratados e modelados (schema-on-write).' },
      { q: 'A Receita contratou um serviço em nuvem em que o provedor fornece máquinas virtuais, armazenamento e rede, cabendo ao órgão instalar e manter o sistema operacional e as aplicações. Trata-se do modelo', o: ['SaaS.', 'PaaS.', 'IaaS.', 'nuvem comunitária.', 'on-premises.'], a: 2, e: 'IaaS = infraestrutura como serviço: o cliente gerencia do sistema operacional para cima. PaaS entrega a plataforma; SaaS, a aplicação pronta.' },
      { q: 'No modelo CRISP-DM de projetos de ciência de dados, a etapa que vem logo após o entendimento do negócio é a de', o: ['modelagem.', 'implantação.', 'entendimento dos dados.', 'avaliação.', 'preparação dos dados.'], a: 2, e: 'Ordem do CRISP-DM: entendimento do negócio → entendimento dos dados → preparação → modelagem → avaliação → implantação.' },
      { q: 'Em comparação com o MapReduce tradicional do Hadoop, o Apache Spark se destaca principalmente por', o: ['não permitir processamento distribuído.', 'processar dados em memória, sendo mais rápido em tarefas iterativas.', 'funcionar apenas com dados estruturados.', 'dispensar qualquer sistema de armazenamento.', 'ser um banco de dados relacional.'], a: 1, e: 'O Spark mantém dados em memória entre as etapas, o que o torna muito mais rápido em algoritmos iterativos (machine learning) e consultas interativas.' }
    ], [
      ['Os 5 Vs do Big Data', '**Volume, Velocidade, Variedade, Veracidade e Valor**.'],
      ['Data warehouse × data lake × lakehouse', '**DW**: dados tratados, schema-on-write, BI. **Lake**: dados brutos, schema-on-read. **Lakehouse**: lake + recursos de DW (ACID, esquema).'],
      ['IaaS × PaaS × SaaS', '**IaaS**: infraestrutura (VMs). **PaaS**: plataforma para desenvolver. **SaaS**: aplicação pronta.'],
      ['CRISP-DM', 'Negócio → dados → **preparação** → modelagem → avaliação → implantação.'],
      ['Cientista × engenheiro × analista de dados', '**Cientista**: modelos e estatística. **Engenheiro**: pipelines e infraestrutura. **Analista**: consultas, painéis e indicadores.']
    ]);
    pega('inf', 7, 'sefaz', 'inf', 2, { so: 1 });
    pega('inf', 8, 'bcb', 'inf', 5, { titulo: 'Inteligência artificial e aprendizado de máquina: conceitos, tipos de aprendizado, dados de treinamento e aplicações' });
    pega('inf', 9, 'bcb', 'inf', 6, { titulo: 'IA generativa e modelos de linguagem (LLMs): capacidades, limitações, alucinação, viés e engenharia de prompts' });

    nova('inf', { t: '10. Ética, riscos e governança da IA no setor público; processamento de linguagem natural', html: `
  <h3>Princípios para uma IA confiável</h3>
  <ul><li>Os princípios mais citados (OCDE, Unesco e a regulação europeia) são: <b>respeito aos direitos humanos e à privacidade</b>, <b>não discriminação</b>, <b>transparência e explicabilidade</b>, <b>robustez e segurança</b>, <b>responsabilização (accountability)</b> e <b>supervisão humana</b>.</li>
  <li><b>Transparência</b>: informar que há IA no processo, com que dados e para quê. <b>Explicabilidade</b>: ser capaz de explicar por que o sistema chegou a um resultado (modelos "caixa-preta", como redes neurais profundas, exigem técnicas como SHAP e LIME; modelos simples — árvores, regressão — são mais <b>interpretáveis</b>).</li>
  <li><b>Viés algorítmico</b>: erros sistemáticos que prejudicam grupos, vindos de dados históricos enviesados, amostras não representativas, variáveis "proxy" (CEP fazendo as vezes de renda ou raça) ou escolhas de projeto. <b>Mitigação</b>: dados representativos, retirada de variáveis sensíveis e de seus proxies, testes de desempenho por grupo, métricas de equidade, auditoria algorítmica, monitoramento contínuo e diversidade da equipe.</li>
  <li><b>Supervisão humana</b> (human-in-the-loop): a decisão que afeta direitos continua sendo <b>responsabilidade do agente público</b>; a IA apoia, não substitui o juízo e a motivação do ato. Pela LGPD (art. 20), o titular pode pedir a <b>revisão de decisões tomadas unicamente com base em tratamento automatizado</b> que afetem seus interesses, e tem direito a informações claras sobre os critérios usados, respeitados os segredos comercial e industrial.</li>
  <li><b>Dados pessoais e sigilosos</b>: dados protegidos por <b>sigilo fiscal</b> (CTN, art. 198) e dados pessoais não podem ser inseridos em ferramentas de IA públicas ou não autorizadas — o texto de um prompt pode ser armazenado e usado pelo fornecedor. Use apenas ferramentas homologadas, minimize e anonimize os dados.</li>
  <li>A Receita tem uma <b>Política de Inteligência Artificial</b> própria (<b>Portaria RFB 647/2026</b>), citada no edital: vale ler o texto original no site da Receita, com atenção a princípios, usos permitidos e vedados, governança e responsabilidade.</li>
  <li>Abordagem baseada em <b>risco</b>: quanto maior o impacto da aplicação sobre direitos (seleção para fiscalização, concessão de benefícios), mais exigentes a avaliação de impacto, a documentação, a explicabilidade e a supervisão.</li></ul>
  <h3>Processamento de linguagem natural (PLN)</h3>
  <ul><li>Área da IA que faz computadores entenderem e gerarem linguagem humana.</li>
  <li><b>Pré-processamento</b>: <b>tokenização</b> (dividir o texto em unidades, como palavras ou subpalavras), normalização (minúsculas, acentos), remoção de <b>stopwords</b> (palavras muito frequentes e pouco informativas: "de", "o", "que"), <b>stemming</b> (cortar a palavra até o radical: "tributação", "tributário" → "tribut") e <b>lematização</b> (reduzir à forma de dicionário: "fiscalizaram" → "fiscalizar").</li>
  <li><b>Representação</b>: <b>bag of words</b> (contagem de palavras, sem ordem), <b>TF-IDF</b> (peso maior para palavras frequentes no documento e raras no conjunto) e <b>embeddings</b> (vetores densos em que palavras de sentido parecido ficam próximas: word2vec, e os embeddings contextuais dos <b>transformers</b>, como BERT e os LLMs).</li>
  <li><b>Tarefas</b>: classificação de textos (triagem de processos e petições), <b>reconhecimento de entidades nomeadas (NER)</b> (achar CPF, CNPJ, valores, datas, nomes), análise de sentimento, sumarização, tradução, perguntas e respostas, chatbots. <b>RAG</b> (geração aumentada por recuperação): o LLM consulta uma base de documentos confiáveis antes de responder, o que reduz alucinações.</li></ul>`,
      links: [['Videoaulas: processamento de linguagem natural (PLN)', YT('processamento de linguagem natural tokenização stemming lematização TF-IDF embeddings')], ['Videoaulas: viés algorítmico e explicabilidade', YT('viés algorítmico explicabilidade IA ética setor público')]] }, [
      { q: 'No pré-processamento de textos, a técnica que reduz as palavras à sua forma de dicionário, como transformar "fiscalizaram" em "fiscalizar", é a', o: ['tokenização.', 'remoção de stopwords.', 'lematização.', 'stemming.', 'vetorização TF-IDF.'], a: 2, e: 'Lematização reduz ao lema (forma de dicionário). Stemming apenas corta até o radical, que pode não ser uma palavra ("fiscaliz").' },
      { q: 'Um modelo de seleção de contribuintes para fiscalização passou a apontar desproporcionalmente pessoas de determinados bairros, porque o CEP funcionava como substituto de renda. Esse problema é um exemplo de', o: ['alucinação de modelo de linguagem.', 'viés algorítmico decorrente de variável proxy.', 'overfitting por excesso de regularização.', 'falha de tokenização.', 'ataque de phishing.'], a: 1, e: 'Variáveis proxy (CEP no lugar de renda ou raça) introduzem viés algorítmico. A mitigação inclui revisar variáveis, testar o desempenho por grupo e auditar o modelo.' },
      { q: 'De acordo com a LGPD, o titular de dados afetado por decisão tomada unicamente com base em tratamento automatizado tem direito a', o: ['indenização automática, independentemente de dano.', 'solicitar a revisão da decisão.', 'exigir a exclusão de todos os seus dados de qualquer base pública.', 'acessar o código-fonte completo do sistema.', 'impedir qualquer uso de IA pela administração.'], a: 1, e: 'Art. 20 da LGPD: direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado e de obter informações sobre os critérios, ressalvados os segredos comercial e industrial.' },
      { q: 'Um servidor quer usar um assistente de IA generativa público, na internet, para resumir dados de declarações de contribuintes. A conduta adequada é', o: ['colar os dados, pois a ferramenta não guarda nada.', 'não inserir dados protegidos por sigilo fiscal ou pessoais em ferramenta não autorizada, usando apenas soluções homologadas pelo órgão.', 'inserir os dados desde que o prompt seja curto.', 'inserir os dados e apagar o histórico depois.', 'enviar os dados por e-mail pessoal para usar a ferramenta em casa.'], a: 1, e: 'Dados sob sigilo fiscal (CTN, art. 198) e dados pessoais não podem ir para ferramentas externas não autorizadas: o conteúdo dos prompts pode ser armazenado e usado pelo fornecedor.' },
      { q: 'A técnica de PLN que atribui peso maior às palavras frequentes em um documento, mas raras no conjunto de documentos, é', o: ['bag of words simples.', 'TF-IDF.', 'tokenização.', 'NER.', 'análise de sentimento.'], a: 1, e: 'TF-IDF = frequência do termo × inverso da frequência nos documentos: destaca termos característicos de cada documento.' }
    ], [
      ['Stemming × lematização', '**Stemming**: corta até o radical ("tribut"). **Lematização**: forma de dicionário ("fiscalizar").'],
      ['Transparência × explicabilidade', '**Transparência**: informar que há IA, com que dados e para quê. **Explicabilidade**: explicar por que o sistema chegou ao resultado.'],
      ['Bag of words × TF-IDF × embeddings', '**BoW**: contagem sem ordem. **TF-IDF**: pesa termos característicos. **Embeddings**: vetores densos que capturam sentido.'],
      ['LGPD, art. 20', 'Direito de pedir **revisão** de decisão **unicamente automatizada** e de saber os critérios usados.'],
      ['RAG', '**Geração aumentada por recuperação**: o LLM busca documentos confiáveis antes de responder; reduz alucinação.']
    ]);

    pega('inf', 11, 'bcb', 'inf', 3, { titulo: 'Segurança da informação aplicada a dados: CID e autenticidade, classificação, controle de acesso, criptografia, engenharia social e IA', html: `
  <h3>Pontos que o programa da Receita destaca</h3>
  <ul><li><b>Classificação da informação</b>: no Executivo federal, a LAI prevê graus de sigilo <b>ultrassecreto (25 anos)</b>, <b>secreto (15)</b> e <b>reservado (5)</b>; informações pessoais e as protegidas por sigilos legais (fiscal, bancário) têm regime próprio. Na organização, a classificação define rótulos e controles (público, interno, restrito, confidencial).</li>
  <li><b>Criptografia em repouso</b> (disco, banco de dados, backup criptografados) × <b>em trânsito</b> (HTTPS/TLS na web, VPN entre redes, SFTP). <b>VPN</b> cria um túnel criptografado sobre a internet; <b>HTTPS</b> protege a comunicação navegador-servidor com certificado digital.</li>
  <li><b>Compartilhamento seguro</b> de arquivos, pastas, dashboards e relatórios: menor privilégio, links com prazo e senha, permissões por grupo, revisão periódica de acessos, cuidado com "qualquer pessoa com o link", mascaramento de dados sensíveis em painéis.</li>
  <li><b>Riscos em projetos de dados</b>: vazamento, alteração indevida, acesso não autorizado, perda de dados e uso inadequado (finalidade diferente da coletada).</li>
  <li><b>Engenharia social</b>: <b>phishing</b> (e-mail falso), <b>smishing</b> (SMS), <b>vishing</b> (ligação), spear phishing (dirigido a uma pessoa). Golpes que usam o nome da Receita (falsa "regularização do CPF", falsa restituição) são comuns.</li>
  <li><b>IA e automação</b>: não inserir dados sensíveis em prompts de ferramentas externas; proteger bases de treinamento, teste e validação contra vazamento e <b>envenenamento de dados</b> (data poisoning); cuidado com <b>injeção de prompt</b>.</li></ul>` });
  };
})();
