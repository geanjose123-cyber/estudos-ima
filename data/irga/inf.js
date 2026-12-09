/* IRGA/RS — Informática (5 questões em 2013). O edital de 2013 pedia Windows 7, Word/Excel 2007,
   Internet Explorer 9, Firefox, Chrome e Outlook 2007; aqui o conteúdo está nas versões atuais
   (Windows 10/11, Microsoft 365, LibreOffice, Edge/Chrome/Firefox), com as diferenças que a banca cobra. */
(function () {
  var fixa = function (q) { if (/^(Apenas|I, II)/.test(q.o[0])) q.fix = 1; return q; };
  DB.add({
    id: 'inf', nome: 'Informática', mod: 'Conhecimentos Gerais', qtd: 5, icon: '💻',
    intro: '5 questões em 2013, último critério de desempate — mas é preciso <b>não zerar</b>. A FUNDATEC costuma mostrar a imagem de uma janela (Windows, Word, Excel ou navegador) e perguntar o que faz um botão ou atalho. O edital de 2013 pedia Windows 7 e Office 2007; o novo deve trazer versões atuais. Foque nos <b>atalhos</b>, nas <b>fórmulas do Excel</b>, no <b>gerenciamento de arquivos</b> e em <b>segurança</b>.',
    extras: [['Questões de Informática da FUNDATEC (busca)', G('questões informática FUNDATEC Windows Word Excel')], ['Atalhos do Word em português (Microsoft)', G('atalhos de teclado Word português suporte Microsoft')], ['Videoaulas de Informática para concursos', YT('informática para concursos Windows Word Excel aula')]],
    topicos: [
      { t: '1. Windows 10/11: arquivos, pastas, atalhos e configurações', html: `
  <h3>Explorador de Arquivos</h3>
  <ul><li><b>Copiar × mover ao arrastar</b>: na <b>mesma unidade</b>, arrastar <b>move</b>; para <b>outra unidade</b>, arrastar <b>copia</b>. Com <b>Ctrl</b> pressionado, sempre copia; com <b>Shift</b>, sempre move; com <b>Alt</b> (ou Ctrl+Shift), cria atalho.</li>
  <li><b>Excluir</b>: Delete envia para a <b>Lixeira</b>; <b>Shift+Delete</b> exclui permanentemente. Arquivos apagados de pen drive ou de pasta de rede não vão para a Lixeira.</li>
  <li><b>Atalho</b> (.lnk) só aponta para o arquivo: apagar o atalho não apaga o original.</li>
  <li><b>Nomes</b>: não podem conter <b>\\ / : * ? " &lt; &gt; |</b>. A extensão (.docx, .xlsx, .pdf, .odt, .exe, .zip) indica o tipo e o programa padrão.</li>
  <li><b>Propriedades</b> do arquivo: tamanho, local, datas, atributos (Somente leitura, Oculto). Arquivos ocultos aparecem se marcada a opção "Itens ocultos" (guia Exibir).</li></ul>
  <h3>Atalhos de teclado do Windows</h3>
  <div class="tw"><table><tr><th>Atalho</th><th>Ação</th><th>Atalho</th><th>Ação</th></tr>
  <tr><td>Win+E</td><td>Explorador de Arquivos</td><td>Win+D</td><td>Mostrar a área de trabalho</td></tr>
  <tr><td>Win+L</td><td>Bloquear o computador</td><td>Win+R</td><td>Executar</td></tr>
  <tr><td>Win+I</td><td>Configurações</td><td>Win+V</td><td>Histórico da área de transferência</td></tr>
  <tr><td>Win+Shift+S</td><td>Capturar parte da tela</td><td>Ctrl+Shift+Esc</td><td>Gerenciador de Tarefas</td></tr>
  <tr><td>Alt+Tab</td><td>Alternar janelas</td><td>Alt+F4</td><td>Fechar a janela/programa</td></tr>
  <tr><td>F2</td><td>Renomear</td><td>Ctrl+A</td><td>Selecionar tudo (no Windows)</td></tr>
  <tr><td>Ctrl+C / Ctrl+X / Ctrl+V</td><td>Copiar / recortar / colar</td><td>Ctrl+Z / Ctrl+Y</td><td>Desfazer / refazer</td></tr></table></div>
  <h3>Outros pontos</h3>
  <ul><li><b>Gerenciador de Tarefas</b>: finalizar programas travados, ver uso de CPU e memória, gerenciar programas de inicialização.</li>
  <li><b>Painel de Controle × Configurações</b>: o Windows 10/11 migrou a maioria das opções para Configurações (Win+I); o Painel de Controle ainda existe.</li>
  <li><b>Barra de tarefas</b>: fixar programas, área de notificação (relógio, rede, volume), Visão de Tarefas (Win+Tab) e áreas de trabalho virtuais.</li></ul>`,
        links: [['Atalhos de teclado do Windows (Microsoft)', 'https://support.microsoft.com/pt-br/windows/atalhos-de-teclado-no-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec']] },
      { t: '2. Editor de textos: Word e LibreOffice Writer', html: `
  <h3>Atalhos — a pegadinha clássica</h3>
  <p>No <b>Word em português</b>, os atalhos seguem as palavras em português; no <b>LibreOffice Writer</b>, seguem o inglês. A banca adora trocar um pelo outro.</p>
  <div class="tw"><table><tr><th>Ação</th><th>Word (PT-BR)</th><th>Writer</th></tr>
  <tr><td>Negrito</td><td>Ctrl+N</td><td>Ctrl+B</td></tr>
  <tr><td>Itálico</td><td>Ctrl+I</td><td>Ctrl+I</td></tr>
  <tr><td>Sublinhado</td><td>Ctrl+S</td><td>Ctrl+U</td></tr>
  <tr><td>Salvar</td><td>Ctrl+B</td><td>Ctrl+S</td></tr>
  <tr><td>Novo documento</td><td>Ctrl+O</td><td>Ctrl+N</td></tr>
  <tr><td>Abrir</td><td>Ctrl+A</td><td>Ctrl+O</td></tr>
  <tr><td>Selecionar tudo</td><td>Ctrl+T</td><td>Ctrl+A</td></tr>
  <tr><td>Localizar / substituir</td><td>Ctrl+L / Ctrl+U</td><td>Ctrl+H (Localizar e substituir)</td></tr>
  <tr><td>Centralizar / justificar</td><td>Ctrl+E / Ctrl+J</td><td>Ctrl+E / Ctrl+J</td></tr>
  <tr><td>Alinhar à esquerda / direita</td><td>Ctrl+Q / Ctrl+G</td><td>Ctrl+L / Ctrl+R</td></tr>
  <tr><td>Quebra de página</td><td>Ctrl+Enter</td><td>Ctrl+Enter</td></tr>
  <tr><td>Ortografia e gramática</td><td>F7</td><td>F7</td></tr>
  <tr><td>Salvar como</td><td>F12</td><td>Ctrl+Shift+S</td></tr></table></div>
  <h3>Guias do Word e para que servem</h3>
  <ul><li><b>Página Inicial</b>: fonte, parágrafo, estilos, <b>Pincel de Formatação</b> (copia só a formatação), localizar.</li>
  <li><b>Inserir</b>: tabela, imagem, formas, cabeçalho e rodapé, número de página, quebra de página, símbolo.</li>
  <li><b>Layout</b>: margens, orientação, tamanho, colunas, <b>quebras de seção</b> (permitem orientação ou cabeçalho diferentes em partes do documento).</li>
  <li><b>Referências</b>: <b>sumário</b> automático (exige os estilos de Título), notas de rodapé, citações e bibliografia, legendas.</li>
  <li><b>Correspondências</b>: <b>mala direta</b> (documento principal + fonte de dados), envelopes e etiquetas.</li>
  <li><b>Revisão</b>: ortografia, <b>contar palavras</b>, comentários, <b>Controlar Alterações</b>, comparar documentos, idioma.</li>
  <li><b>Exibir</b>: modos Modo de Leitura, Layout de Impressão, Layout da Web, Estrutura de Tópicos e Rascunho; zoom; régua.</li></ul>
  <div class="box">Formatos: Word salva em .docx (padrão), .doc (antigo), .pdf, .odt, .rtf, .txt. O Writer usa .odt (ODF) e abre e salva .docx.</div>`,
        links: [['Atalhos do Word (Microsoft)', 'https://support.microsoft.com/pt-br/office/atalhos-de-teclado-no-word-95ef89dd-7142-4b50-afb2-f762f663ceb2'], ['Ajuda do LibreOffice Writer', 'https://help.libreoffice.org/latest/pt-BR/text/swriter/main0000.html']] },
      { t: '3. Planilhas: Excel e LibreOffice Calc', html: `
  <h3>Conceitos</h3>
  <ul><li><b>Pasta de trabalho</b> (arquivo .xlsx / .ods) contém <b>planilhas</b>; cada planilha tem células identificadas por coluna + linha (A1). Intervalo <b>A1:B3</b> = 6 células; <b>A1;B3</b> = só as duas.</li>
  <li>Toda fórmula começa com <b>=</b>. Separador de argumentos no Brasil: <b>;</b>.</li>
  <li><b>Precedência</b>: parênteses → <b>^</b> (potência) → <b>* e /</b> → <b>+ e −</b>. O <b>&amp;</b> concatena textos. Ex.: =2+3*2^2 = 2 + 3×4 = <b>14</b>.</li></ul>
  <h3>Referências relativas, absolutas e mistas</h3>
  <ul><li><b>A1</b> (relativa) muda ao copiar; <b>$A$1</b> (absoluta) não muda; <b>$A1</b> trava a coluna; <b>A$1</b> trava a linha. F4 alterna os tipos.</li>
  <li>Ex.: em C1 está =A1*$B$1. Copiada para C3, fica =A3*$B$1. Copiada para D1, fica =B1*$B$1.</li>
  <li>Outra planilha: Excel <b>=Plan2!A1</b> (ou =Planilha2!A1); Calc <b>=Planilha2.A1</b> (ou $Planilha2.A1).</li></ul>
  <h3>Funções mais cobradas</h3>
  <div class="tw"><table><tr><th>Função</th><th>O que faz</th></tr>
  <tr><td>SOMA, MÉDIA, MÁXIMO, MÍNIMO</td><td>Soma, média aritmética, maior e menor valor (ignoram textos e células vazias)</td></tr>
  <tr><td>CONT.NÚM / CONT.VALORES / CONTAR.VAZIO</td><td>Conta células com números / não vazias / vazias</td></tr>
  <tr><td>CONT.SE(intervalo; critério)</td><td>Conta as células que atendem ao critério (ex.: ">=7")</td></tr>
  <tr><td>SOMASE(intervalo; critério; [soma])</td><td>Soma condicional</td></tr>
  <tr><td>SE(teste; se_verdadeiro; se_falso)</td><td>Condicional: =SE(B2>=7;"Aprovado";"Reprovado")</td></tr>
  <tr><td>PROCV(valor; tabela; nº coluna; [FALSO])</td><td>Procura o valor na 1ª coluna da tabela e devolve o da coluna indicada (FALSO = correspondência exata)</td></tr>
  <tr><td>ARRED(núm; casas), HOJE(), AGORA()</td><td>Arredonda; data atual; data e hora atuais</td></tr></table></div>
  <h3>Erros e recursos</h3>
  <ul><li><b>#DIV/0!</b> divisão por zero; <b>#NOME?</b> nome de função errado; <b>#REF!</b> referência inválida (célula excluída); <b>#VALOR!</b> tipo errado (texto em conta); <b>#N/D</b> valor não encontrado (PROCV); <b>#####</b> coluna estreita demais.</li>
  <li><b>Alça de preenchimento</b>: arrastar "Jan" gera Fev, Mar...; arrastar 1 e 2 selecionados gera 3, 4, 5...</li>
  <li>Guia <b>Dados</b>: classificar, <b>filtro</b> (oculta linhas sem apagá-las), remover duplicatas, validação de dados. Guia <b>Exibir</b>: <b>congelar painéis</b>. <b>Formatação condicional</b> (Página Inicial) muda a aparência conforme o valor.</li></ul>`,
        links: [['Funções do Excel por categoria (Microsoft)', 'https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%B5es-do-excel-por-categoria-5f91f4e9-7b42-46d2-9bd1-63f26a86c0eb']] },
      { t: '4. Internet, navegadores e correio eletrônico', html: `
  <h3>Conceitos</h3>
  <ul><li><b>URL</b>: protocolo://domínio/caminho (ex.: https://irga.rs.gov.br/concursos). <b>HTTPS</b> = HTTP com criptografia (TLS) — o cadeado indica conexão cifrada, não que o site seja confiável.</li>
  <li><b>DNS</b> traduz nomes de domínio em endereços IP. <b>Cookies</b> são pequenos arquivos que o site grava no navegador (sessão, preferências, rastreamento); o <b>cache</b> guarda cópias de páginas e imagens para carregar mais rápido.</li>
  <li>O <b>Internet Explorer</b> (do edital de 2013) foi descontinuado em 2022 e substituído pelo <b>Microsoft Edge</b>.</li></ul>
  <h3>Atalhos comuns aos navegadores (Chrome, Edge, Firefox)</h3>
  <div class="tw"><table><tr><th>Atalho</th><th>Ação</th><th>Atalho</th><th>Ação</th></tr>
  <tr><td>Ctrl+T</td><td>Nova aba</td><td>Ctrl+W</td><td>Fechar a aba</td></tr>
  <tr><td>Ctrl+Shift+T</td><td>Reabrir a aba fechada</td><td>Ctrl+D</td><td>Adicionar aos favoritos</td></tr>
  <tr><td>Ctrl+H</td><td>Histórico</td><td>Ctrl+J</td><td>Downloads</td></tr>
  <tr><td>Ctrl+F</td><td>Localizar na página</td><td>F5</td><td>Atualizar</td></tr>
  <tr><td>F11</td><td>Tela cheia</td><td>Ctrl+L</td><td>Selecionar a barra de endereços</td></tr></table></div>
  <h3>Navegação privada</h3>
  <ul><li><b>Chrome</b>: janela anônima, <b>Ctrl+Shift+N</b>; <b>Edge</b>: InPrivate, <b>Ctrl+Shift+N</b>; <b>Firefox</b>: janela privativa, <b>Ctrl+Shift+P</b>.</li>
  <li>Ao fechar a janela, <b>não ficam</b> histórico, cookies e dados de formulários. <b>Ficam</b> os arquivos baixados e os favoritos criados. Não esconde a navegação do provedor, do empregador nem dos sites visitados.</li></ul>
  <h3>Correio eletrônico (Outlook, Gmail, Thunderbird)</h3>
  <ul><li><b>Para</b>: destinatários principais; <b>Cc</b> (com cópia): todos veem; <b>Cco</b> (com cópia oculta): os demais destinatários <b>não veem</b> quem está em Cco.</li>
  <li><b>Responder</b>: só ao remetente; <b>Responder a todos</b>: remetente e todos em Para e Cc (não os de Cco); <b>Encaminhar</b>: envia a mensagem a outra pessoa, <b>com os anexos</b> (responder não reenvia anexos).</li>
  <li><b>Protocolos</b>: <b>SMTP</b> envia; <b>POP3</b> baixa as mensagens para o computador (em geral, tirando do servidor); <b>IMAP</b> mantém e sincroniza no servidor (ideal para vários aparelhos).</li></ul>`,
        links: [['Atalhos do Google Chrome', 'https://support.google.com/chrome/answer/157179?hl=pt-BR']] },
      { t: '5. Segurança da informação, backup e nuvem', html: `
  <h3>Pragas virtuais (malware)</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Característica</th></tr>
  <tr><td><b>Vírus</b></td><td>Infecta arquivos/programas e depende de execução para se propagar</td></tr>
  <tr><td><b>Worm</b></td><td>Propaga-se <b>sozinho</b> pela rede, explorando vulnerabilidades, sem precisar de hospedeiro</td></tr>
  <tr><td><b>Cavalo de Troia</b></td><td>Programa aparentemente útil que executa funções maliciosas escondidas</td></tr>
  <tr><td><b>Ransomware</b></td><td><b>Criptografa</b> os dados e exige resgate para liberá-los</td></tr>
  <tr><td><b>Spyware / keylogger</b></td><td>Espiona e envia dados; o keylogger captura o que é digitado</td></tr>
  <tr><td><b>Botnet</b></td><td>Rede de computadores infectados controlados a distância (bots/zumbis)</td></tr>
  <tr><td><b>Rootkit</b></td><td>Esconde a presença do invasor e de outros malwares no sistema</td></tr></table></div>
  <h3>Golpes e proteções</h3>
  <ul><li><b>Phishing</b>: mensagem ou página falsa que imita banco, órgão público ou empresa para roubar senhas e dados (engenharia social). <b>Pharming</b>: redireciona para site falso mesmo com o endereço digitado corretamente (ataque ao DNS).</li>
  <li><b>Firewall</b>: filtra o tráfego de rede (o que entra e sai) segundo regras; <b>não</b> substitui o antivírus. <b>Antivírus/antimalware</b>: detecta e remove pragas.</li>
  <li><b>Autenticação em dois fatores</b>: combina algo que você <b>sabe</b> (senha), algo que você <b>tem</b> (celular, token) e algo que você <b>é</b> (biometria).</li>
  <li>Atualizações do sistema corrigem vulnerabilidades; senhas longas e diferentes em cada serviço; desconfie de anexos e links inesperados.</li></ul>
  <h3>Backup</h3>
  <ul><li><b>Completo</b>: copia tudo. <b>Incremental</b>: copia o que mudou desde o <b>último backup de qualquer tipo</b> (rápido; para restaurar, o completo + <b>todos</b> os incrementais). <b>Diferencial</b>: copia o que mudou desde o <b>último completo</b> (cresce a cada dia; para restaurar, o completo + o <b>último</b> diferencial).</li>
  <li>Regra <b>3-2-1</b>: 3 cópias, em 2 mídias diferentes, 1 fora do local. Sincronização em nuvem não é backup: uma exclusão ou um ransomware também são sincronizados.</li></ul>
  <h3>Computação em nuvem</h3>
  <ul><li><b>SaaS</b> (software como serviço: Gmail, Microsoft 365), <b>PaaS</b> (plataforma para desenvolver) e <b>IaaS</b> (infraestrutura: servidores e armazenamento virtuais).</li>
  <li>Armazenamento: OneDrive, Google Drive, Dropbox — acesso de qualquer lugar, compartilhamento por link e histórico de versões.</li></ul>`,
        links: [['Cartilha de Segurança para Internet (CERT.br)', 'https://cartilha.cert.br/']] }
    ],
    questoes: [
      { top: 1, q: 'No Windows 10, ao arrastar com o mouse um arquivo de uma pasta da unidade C: para outra pasta da mesma unidade, sem pressionar nenhuma tecla, o arquivo será:', o: ['copiado.', 'movido.', 'excluído da origem e enviado para a Lixeira.', 'transformado em atalho.', 'compactado.'], a: 1, e: 'Na mesma unidade, arrastar move; para outra unidade (ex.: pen drive), arrastar copia. Com Ctrl, sempre copia; com Shift, sempre move; com Alt, cria atalho.' },
      { top: 1, q: 'No Windows, a combinação de teclas que exclui um arquivo selecionado definitivamente, sem enviá-lo para a Lixeira, é:', o: ['Ctrl+Delete', 'Alt+Delete', 'Shift+Delete', 'Ctrl+X', 'Win+Delete'], a: 2, e: 'Shift+Delete exclui permanentemente (o Windows pede confirmação). Delete sozinho envia à Lixeira; Ctrl+X recorta.' },
      { top: 1, q: 'Assinale a alternativa que apresenta um nome de arquivo INVÁLIDO no Windows.', o: ['relatorio_safra_2026.docx', 'custos-lavoura (versão 2).xlsx', 'plano:irrigação.pdf', 'Arroz irrigado — dados.txt', 'IRGA 2027.odt'], a: 2, e: 'Os caracteres \\ / : * ? " < > | não podem ser usados em nomes de arquivo. Espaços, hífens, travessões, parênteses e sublinhados são permitidos.' },
      { top: 1, q: 'No Windows 10/11, o atalho Win+L serve para:', o: ['abrir o Explorador de Arquivos.', 'bloquear o computador.', 'abrir as Configurações.', 'mostrar a área de trabalho.', 'abrir o Gerenciador de Tarefas.'], a: 1, e: 'Win+L bloqueia a sessão (lock). Win+E abre o Explorador; Win+I, as Configurações; Win+D, a área de trabalho; Ctrl+Shift+Esc, o Gerenciador de Tarefas.' },
      { top: 1, q: 'Analise as afirmações sobre o Windows: I. Excluir o atalho de um programa da área de trabalho também desinstala o programa. II. O Gerenciador de Tarefas permite finalizar um programa que parou de responder. III. Arquivos excluídos de um pen drive não são enviados para a Lixeira. Quais estão corretas?', o: ['Apenas I.', 'Apenas II.', 'Apenas I e III.', 'Apenas II e III.', 'I, II e III.'], a: 3, e: 'I está errada: o atalho só aponta para o programa; apagá-lo não afeta o original. II e III estão corretas.' },
      { top: 2, q: 'No Microsoft Word em português, os atalhos Ctrl+N, Ctrl+S e Ctrl+B correspondem, respectivamente, a:', o: ['novo documento, salvar e negrito.', 'negrito, sublinhado e salvar.', 'negrito, salvar e abrir.', 'novo documento, sublinhado e negrito.', 'negrito, sair e buscar.'], a: 1, e: 'No Word PT-BR: Ctrl+N = negrito, Ctrl+S = sublinhado, Ctrl+B = salvar (Ctrl+I = itálico, Ctrl+O = novo, Ctrl+A = abrir). No LibreOffice Writer: Ctrl+B = negrito, Ctrl+U = sublinhado, Ctrl+S = salvar.' },
      { top: 2, q: 'No LibreOffice Writer, o atalho para aplicar negrito ao texto selecionado é:', o: ['Ctrl+N', 'Ctrl+B', 'Ctrl+G', 'Ctrl+E', 'Ctrl+S'], a: 1, e: 'No Writer, os atalhos seguem o inglês: Ctrl+B (bold) para negrito, Ctrl+I itálico, Ctrl+U sublinhado. Ctrl+N no Writer cria um novo documento; Ctrl+E centraliza; Ctrl+S salva.' },
      { top: 2, q: 'No Word, o recurso que permite copiar apenas a formatação de um trecho de texto e aplicá-la a outro trecho é:', o: ['Controlar Alterações.', 'Pincel de Formatação.', 'Estilos de Título.', 'Mala Direta.', 'Quebra de Seção.'], a: 1, e: 'O Pincel de Formatação (guia Página Inicial) copia a formatação. Controlar Alterações registra edições (Revisão); Mala Direta gera documentos personalizados a partir de uma fonte de dados (Correspondências).' },
      { top: 2, q: 'Para inserir um sumário automático no Word, que se atualiza conforme o documento muda, é necessário que os títulos estejam formatados com:', o: ['negrito e fonte maior.', 'os estilos de Título (Título 1, Título 2...).', 'marcadores numerados.', 'caixa de texto.', 'cabeçalho e rodapé.'], a: 1, e: 'O sumário (guia Referências) é montado a partir dos estilos de Título. Apenas aumentar a fonte ou usar negrito não marca o texto como título.' },
      { top: 2, q: 'No Word, para que uma única página de um documento fique em orientação paisagem e as demais em retrato, deve-se usar:', o: ['quebra de página simples.', 'quebras de seção antes e depois dessa página.', 'o modo de exibição Layout da Web.', 'o recurso Colunas.', 'a opção Controlar Alterações.'], a: 1, e: 'A orientação é configurada por seção. Com quebras de seção (guia Layout > Quebras) isolando a página, é possível mudar só a orientação dela. A quebra de página simples não cria nova seção.' },
      { top: 3, q: 'Em uma planilha do Excel, a fórmula =2+3*2^2 retorna:', o: ['14', '20', '50', '36', '22'], a: 0, e: 'Precedência: primeiro a potência (2^2 = 4), depois a multiplicação (3×4 = 12) e por fim a soma (2 + 12 = 14).' },
      { top: 3, q: 'A célula C1 contém a fórmula =A1*$B$1. Se essa fórmula for copiada para a célula C4, ela ficará:', o: ['=A1*$B$1', '=A4*$B$4', '=A4*$B$1', '=D4*$B$1', '=A4*B4'], a: 2, e: 'A referência relativa A1 acompanha o deslocamento (3 linhas para baixo → A4); a absoluta $B$1 não muda.' },
      { top: 3, q: 'Na planilha, as células B2 a B6 contêm as produtividades 8,2; 9,0; 7,5; 8,8 e 9,5 (t/ha). A fórmula que conta quantas lavouras produziram 8,5 t/ha ou mais é:', o: ['=CONT.NÚM(B2:B6;">=8,5")', '=CONT.SE(B2:B6;">=8,5")', '=SOMASE(B2:B6;">=8,5")', '=SE(B2:B6>=8,5)', '=CONT.VALORES(B2:B6)'], a: 1, e: '=CONT.SE(intervalo;critério) conta as células que atendem ao critério: 9,0, 8,8 e 9,5 → 3. SOMASE somaria os valores; CONT.NÚM e CONT.VALORES não aceitam critério.' },
      { top: 3, q: 'O erro #DIV/0! em uma célula do Excel indica que:', o: ['a coluna é estreita demais para exibir o valor.', 'a fórmula tenta dividir um número por zero ou por célula vazia.', 'o nome da função foi digitado errado.', 'a fórmula faz referência a uma célula excluída.', 'o PROCV não encontrou o valor procurado.'], a: 1, e: '#DIV/0! = divisão por zero (ou por célula vazia). ##### = coluna estreita; #NOME? = função inexistente; #REF! = referência inválida; #N/D = valor não encontrado.' },
      { top: 3, q: 'No Excel, a fórmula =SE(B2>=7;"Aprovado";"Reprovado"), sendo B2 = 6,5, retorna:', o: ['Aprovado', 'Reprovado', 'VERDADEIRO', 'FALSO', '#VALOR!'], a: 1, e: 'O teste B2>=7 é falso (6,5 < 7); a função SE retorna o 3º argumento: "Reprovado".' },
      { top: 3, q: 'Assinale a alternativa que indica corretamente como referenciar a célula A1 da planilha "Planilha2" no Excel e no LibreOffice Calc, respectivamente.', o: ['=Planilha2.A1 e =Planilha2!A1', '=Planilha2!A1 e =Planilha2.A1', '=Planilha2:A1 e =Planilha2;A1', '=A1!Planilha2 e =A1.Planilha2', '=Planilha2&A1 e =Planilha2$A1'], a: 1, e: 'No Excel, usa-se o ponto de exclamação (=Planilha2!A1); no Calc, o ponto (=Planilha2.A1 ou $Planilha2.A1).' },
      { top: 4, q: 'Ao enviar uma mensagem de correio eletrônico com destinatários nos campos Para, Cc e Cco, é correto afirmar que:', o: ['todos os destinatários veem quem recebeu a mensagem em Cco.', 'os destinatários em Cco não são vistos pelos demais destinatários.', 'os destinatários em Cc não recebem os anexos.', 'só é possível usar Cco quando não há destinatário em Para.', 'Cco é usado apenas para mensagens criptografadas.'], a: 1, e: 'Cco = com cópia oculta: os endereços em Cco ficam invisíveis para os demais destinatários. Cc é cópia visível; todos recebem os anexos.' },
      { top: 4, q: 'O protocolo que mantém as mensagens de e-mail no servidor e as sincroniza entre vários dispositivos é o:', o: ['SMTP', 'POP3', 'IMAP', 'FTP', 'HTTP'], a: 2, e: 'IMAP sincroniza e mantém as mensagens no servidor. POP3 baixa para o dispositivo (em geral, removendo do servidor). SMTP é usado para enviar. FTP transfere arquivos.' },
      { top: 4, q: 'Sobre a navegação privativa (janela anônima ou InPrivate) nos navegadores, analise as assertivas: I. Ao fechar a janela, o histórico de navegação daquela sessão não fica gravado. II. Os arquivos baixados durante a sessão são excluídos automaticamente ao fechar a janela. III. A navegação privativa impede que o provedor de internet saiba quais sites foram acessados. Quais estão corretas?', o: ['Apenas I.', 'Apenas II.', 'Apenas I e II.', 'Apenas II e III.', 'I, II e III.'], a: 0, e: 'Só I. Os downloads (e os favoritos criados) permanecem no computador. A navegação privativa não oculta a atividade do provedor, da rede da empresa ou dos sites visitados.' },
      { top: 4, q: 'No Google Chrome, o atalho que abre uma nova janela anônima e o atalho que reabre a última aba fechada são, respectivamente:', o: ['Ctrl+Shift+N e Ctrl+Shift+T', 'Ctrl+Shift+P e Ctrl+T', 'Ctrl+N e Ctrl+Z', 'Ctrl+Shift+N e Ctrl+H', 'Ctrl+Shift+A e Ctrl+Shift+T'], a: 0, e: 'Chrome e Edge: Ctrl+Shift+N (janela anônima/InPrivate). Firefox: Ctrl+Shift+P (janela privativa). Ctrl+Shift+T reabre a aba fechada em todos; Ctrl+H abre o histórico.' },
      { top: 4, q: 'O cadeado exibido na barra de endereços ao acessar um site por HTTPS indica que:', o: ['o site é oficial do governo.', 'a comunicação entre o navegador e o site é criptografada.', 'o site não contém vírus.', 'o site foi verificado pelo antivírus do computador.', 'a página está salva no cache.'], a: 1, e: 'HTTPS (HTTP + TLS) cifra a conexão. Sites falsos de phishing também podem ter cadeado: ele não garante que o site seja legítimo.' },
      { top: 5, q: 'O tipo de código malicioso que torna inacessíveis os dados armazenados em um equipamento, geralmente usando criptografia, e exige pagamento de resgate para restabelecer o acesso é o:', o: ['worm.', 'spyware.', 'ransomware.', 'adware.', 'rootkit.'], a: 2, e: 'Definição de ransomware (Cartilha CERT.br). Worm se propaga sozinho pela rede; spyware espiona; adware exibe propaganda; rootkit esconde a presença do invasor.' },
      { top: 5, q: 'Diferentemente do vírus, o programa malicioso capaz de se propagar automaticamente pelas redes, enviando cópias de si mesmo de computador para computador e explorando vulnerabilidades, é o:', o: ['cavalo de troia.', 'worm.', 'keylogger.', 'ransomware.', 'cookie.'], a: 1, e: 'O worm não precisa de hospedeiro nem de execução pelo usuário para se propagar. O vírus infecta arquivos e depende da execução do arquivo infectado.' },
      { top: 5, q: 'Uma empresa faz backup completo aos domingos e backup diário de segunda a sábado. Para restaurar os dados de quinta-feira usando backups diferenciais, serão necessários:', o: ['apenas o backup diferencial de quinta-feira.', 'o backup completo de domingo e o diferencial de quinta-feira.', 'o backup completo de domingo e todos os diferenciais de segunda a quinta-feira.', 'todos os diferenciais da semana, sem o completo.', 'o backup completo de domingo, apenas.'], a: 1, e: 'O diferencial guarda tudo o que mudou desde o último completo; basta o completo + o último diferencial. Com backups incrementais, seriam necessários o completo e todos os incrementais de segunda a quinta.' },
      { top: 5, q: 'Sobre segurança da informação, assinale V, se verdadeiro, ou F, se falso. ( ) O firewall filtra o tráfego de rede segundo regras definidas, mas não substitui o antivírus. ( ) Phishing é a tentativa de obter dados pessoais por meio de mensagens e páginas falsas que imitam instituições conhecidas. ( ) A autenticação em dois fatores pode combinar uma senha com um código enviado ao celular. ( ) Manter arquivos sincronizados em nuvem dispensa qualquer outro backup, pois a exclusão acidental não é sincronizada. A ordem correta de preenchimento dos parênteses, de cima para baixo, é:', o: ['V – V – V – F.', 'V – F – V – F.', 'F – V – V – V.', 'V – V – F – F.', 'F – F – V – V.'], a: 0, e: 'As três primeiras são verdadeiras. A última é falsa: a sincronização replica também exclusões e arquivos criptografados por ransomware; por isso se recomenda backup com versões e cópia fora do local (regra 3-2-1).' }
    ].map(fixa)
  });
})();
