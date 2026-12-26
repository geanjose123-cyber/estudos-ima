/* ATRE — prova 1: Ética na Administração Pública, Tecnologia da Informação e os três tópicos novos de Matemática.
   Reaproveita: Decreto 45.746/2008 e Internet (IRGA), LAI e conceitos de ética (IMA), segurança, redes e
   banco de dados (Sefaz/AFRE). Os tópicos novos e as questões novas são autorais, no estilo da FCC. */
(function () {
  var H = window.ATRE, pega = H.pega, nova = H.nova;

  /* ================= Ética na Administração Pública ================= */
  nova('etica', { t: '1. Ética e moral, valores, cidadania e função pública', html: `
  <h3>Ética × moral</h3>
  <div class="tw"><table><tr><th></th><th>Moral</th><th>Ética</th></tr>
  <tr><td>O que é</td><td>conjunto de normas, costumes e valores de um grupo, que orientam o comportamento</td><td>reflexão (filosófica) sobre a moral: investiga os fundamentos das regras e os critérios do certo e do errado</td></tr>
  <tr><td>Caráter</td><td>prático, concreto, varia no tempo e entre grupos</td><td>teórico, busca princípios mais gerais e justificados</td></tr>
  <tr><td>Origem da palavra</td><td><i>mos, mores</i> (latim): costume</td><td><i>ethos</i> (grego): costume, morada, caráter</td></tr></table></div>
  <ul><li>Por causa da origem comum (costume), algumas bancas aceitam que ética e moral "na origem" têm o mesmo significado; a FCC costuma cobrar a <b>distinção</b> acima.</li>
  <li><b>Moral × direito:</b> a norma moral é cumprida por convicção (autonomia) e a sanção é social ou interna; a norma jurídica é imposta pelo Estado (heteronomia, coercibilidade). Nem tudo o que é legal é moral — e o direito administrativo incorporou a moral como princípio jurídico (moralidade administrativa).</li></ul>
  <h3>Princípios e valores</h3>
  <ul><li><b>Valores</b> são qualidades que uma pessoa ou sociedade considera desejáveis (honestidade, justiça, respeito, responsabilidade, solidariedade) e que orientam as escolhas. <b>Princípios</b> são enunciados gerais que traduzem esses valores em critérios de conduta ("agir com imparcialidade", "prestar contas").</li>
  <li>No serviço público, os valores centrais são o <b>interesse público</b> acima do interesse pessoal, a <b>probidade</b>, a <b>impessoalidade</b>, a <b>transparência</b>, a <b>eficiência</b> e o <b>respeito ao cidadão</b>.</li></ul>
  <h3>Ética, democracia e cidadania</h3>
  <ul><li>A <b>cidadania</b> é fundamento da República (CF, art. 1º, II) e envolve direitos civis, políticos e sociais — e deveres (votar, pagar tributos, respeitar a lei). Exerce-se também por <b>plebiscito, referendo e iniciativa popular</b> (CF, art. 14) e pelo <b>controle social</b> (audiências públicas, conselhos, ouvidorias, pedidos de acesso à informação).</li>
  <li>A democracia pressupõe <b>igualdade, liberdade, pluralismo e transparência</b>: sem informação sobre o uso do dinheiro público não há controle social. Daí a ligação entre ética pública, <b>accountability</b> (dever de prestar contas e responder pelos atos) e acesso à informação.</li></ul>
  <h3>Ética e função pública</h3>
  <ul><li>O agente público exerce um poder que <b>não é seu</b>: age em nome da coletividade, dentro da lei e para o bem comum. Por isso a ética do servidor é mais exigente que a do particular — o que é lícito na vida privada pode ser incompatível com o cargo (ex.: aceitar presentes de quem tem interesse em decisão sua).</li>
  <li>A <b>moralidade administrativa</b> é princípio <b>jurídico</b> (CF, art. 37, caput): o ato imoral pode ser <b>anulado</b> (inclusive por ação popular — CF, art. 5º, LXXIII) e a conduta pode configurar <b>improbidade</b>.</li>
  <li><b>Conflito de interesses</b>: situação em que um interesse privado do agente pode influenciar, de forma imprópria, o desempenho da função (ex.: servidor que presta consultoria a empresa que ele próprio analisa; uso de informação privilegiada).</li>
  <li>No RS, os deveres e vedações do servidor estão no <b>Código de Ética do Executivo</b> (Decreto 45.746/2008, Tópico 2) e no <b>Estatuto</b> (LC 10.098/1994, em Direito Administrativo). A referência nacional é o Código de Ética do servidor federal (Decreto 1.171/1994).</li></ul>`,
    links: [['Videoaulas: ética no serviço público', YT('ética e moral no serviço público concurso')], ['Decreto 1.171/1994 (Planalto)', PL('decreto/d1171.htm')]] }, [
    { q: 'Acerca da distinção entre ética e moral, é correto afirmar que', o: ['a moral é a reflexão filosófica sobre os fundamentos das regras de conduta, enquanto a ética é o conjunto de costumes de um grupo.', 'a ética investiga os fundamentos e os critérios de valor das normas morais, que são o conjunto de regras e costumes de um grupo.', 'a moral é imutável e universal, ao passo que a ética varia conforme o grupo social.', 'ética e moral são normas jurídicas dotadas de coercibilidade estatal.', 'a ética só se aplica ao exercício de funções públicas, e a moral, à vida privada.'], a: 1, e: 'Moral é o conjunto de normas e costumes que orientam a conduta de um grupo (prática, variável no tempo e no espaço); ética é a reflexão sobre a moral, que busca os fundamentos e os critérios do certo e do errado. Nenhuma das duas é, por si, norma jurídica coercitiva, e ambas se aplicam à vida pública e à privada.' },
    { q: 'Considere as afirmações sobre a moralidade administrativa:<br>I. É princípio expresso da administração pública na Constituição Federal.<br>II. O ato administrativo que a viole pode ser anulado, inclusive por meio de ação popular.<br>III. Por ser valor apenas moral, sua violação não gera consequências jurídicas, salvo se também houver ilegalidade.<br>Está correto o que se afirma em', o: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 1, e: 'A moralidade está no caput do art. 37 da CF e é princípio jurídico: o ato imoral é inválido e pode ser anulado, inclusive por ação popular (CF, art. 5º, LXXIII), além de poder configurar improbidade. O item III erra ao tratar a moralidade como valor sem efeitos jurídicos.' },
    { q: 'Um servidor da área fiscal presta, nas horas vagas, consultoria remunerada a uma empresa cujos processos ele analisa na repartição. Do ponto de vista da ética no serviço público, a situação caracteriza', o: ['exercício regular de direito, pois a atividade ocorre fora do horário de expediente.', 'conflito de interesses, porque o interesse privado do servidor pode influenciar indevidamente o desempenho da função.', 'conduta irrelevante para a administração, desde que a consultoria seja declarada à Receita Federal.', 'mera infração de natureza trabalhista, a ser resolvida entre o servidor e a empresa.', 'hipótese de acumulação lícita de cargos públicos.'], a: 1, e: 'Há conflito de interesses quando um interesse particular do agente pode comprometer a imparcialidade com que ele exerce a função — aqui, o servidor analisa processos da empresa que o remunera. O fato de ocorrer fora do expediente não afasta o problema, e não se trata de acumulação de cargos públicos.' },
    { q: 'Sobre a relação entre ética, democracia e cidadania, assinale a alternativa correta.', o: ['O controle social da administração pública depende do acesso do cidadão às informações sobre a gestão.', 'A cidadania se limita ao direito de votar e ser votado.', 'A transparência é dispensável quando o gestor atua com boa-fé.', 'O plebiscito e o referendo são instrumentos de controle interno da administração.', 'A participação popular na gestão pública é vedada pela Constituição Federal, que adota a democracia apenas representativa.'], a: 0, e: 'Sem informação não há controle social: por isso a transparência e o acesso à informação são condições da democracia. A cidadania abrange direitos civis, políticos e sociais (e deveres); plebiscito, referendo e iniciativa popular são formas de democracia direta (CF, art. 14), e a Constituição adota a democracia representativa combinada com mecanismos de participação.' },
    { q: 'No serviço público, o padrão de conduta exigido do agente é mais rigoroso que o do particular porque', o: ['o agente público não tem vida privada.', 'o agente exerce poderes em nome da coletividade e deve orientar sua atuação ao interesse público.', 'a moral do servidor é definida exclusivamente por seu superior hierárquico.', 'o servidor responde apenas perante a lei, e não perante a sociedade.', 'as normas éticas do serviço público substituem as normas jurídicas.'], a: 1, e: 'O poder exercido pelo agente não é dele: pertence à coletividade e deve ser usado para o bem comum, dentro da lei. Por isso condutas aceitáveis para um particular podem ser incompatíveis com o cargo. O servidor mantém a vida privada, responde perante a lei e a sociedade, e as normas éticas complementam, mas não substituem, as jurídicas.' }
  ], [
    ['Ética × moral', '**Moral**: normas e costumes de um grupo (prática, variável). **Ética**: reflexão sobre a moral — os fundamentos e critérios do certo e do errado.'],
    ['Moralidade administrativa: valor só moral?', 'Não: é **princípio jurídico** (CF, art. 37). O ato imoral pode ser **anulado** (até por ação popular) e a conduta pode ser **improbidade**.'],
    ['Conflito de interesses', 'Interesse **privado** do agente que pode influenciar **indevidamente** a função (ex.: consultoria a empresa que ele próprio fiscaliza; uso de informação privilegiada).']
  ]);
  pega('etica', 1, 'ima', 'adm', 12, { so: 1, filtro: function (q) { var s = q.q + ' ' + q.o.join(' ') + ' ' + q.e; return /ética|moral|valor|conduta|integridade|conflito de interesses|1\.171|decoro|probidade/i.test(s) && !/CONFEA|CREA|engenh|agrônom|agronom|clima organizacional|Thomas|Kilmann|Goleman|não violenta|feedback|IMA\b|FURB/i.test(s); },
    filtroC: function (c) { return /ética|moral|conflito de interesses|1\.171|integridade/i.test(c.f + c.v) && !/CONFEA|CREA|engenh|agronom/i.test(c.f + c.v); } });

  pega('etica', 2, 'irga', 'leg', 5);
  pega('etica', 3, 'ima', 'adm', 8, { troca: [['IMA/SC', 'Estado'], [' do IMA', ' do órgão']] });

  nova('etica', { t: '4. Transparência e controle no RS: Constituição do RS e as Leis 13.888/2011 e 13.596/2010', html: `
  <div class="box">✔ Os artigos da <b>Constituição do RS</b> abaixo foram conferidos no texto compilado até a EC 81/2022. <b>⚠️ O texto integral das Leis 13.888/2011 e 13.596/2010 não foi conferido</b>: o que está aqui sobre elas é o que o edital de 2018 e outras leis dizem a respeito. Leia as duas leis no site da Assembleia Legislativa antes da prova.</div>
  <h3>Princípios da administração no RS (Constituição do RS, art. 19)</h3>
  <ul><li>A administração direta e indireta de qualquer dos Poderes do Estado e dos Municípios observa os princípios da <b>legalidade, moralidade, impessoalidade, publicidade, legitimidade, participação, razoabilidade, economicidade, motivação e transparência</b> (a transparência entrou com a EC 79). A lista é mais longa que a do art. 37 da CF, que continua valendo para o Estado.</li>
  <li><b>§ 1º:</b> a publicidade de atos, programas, obras, serviços e campanhas deve ter caráter <b>educativo, informativo ou de orientação social</b>, sem símbolos, nomes, slogans ou imagens que caracterizem <b>promoção pessoal</b> de autoridade ou servidor (regra que repete a do art. 37, § 1º, da CF).</li>
  <li><b>§ 3º:</b> cabe à administração gerenciar a documentação governamental, <b>desenvolver plataformas digitais</b> e franquear a consulta a quem dela necessite, com <b>ampla transparência</b> nos procedimentos.</li></ul>
  <h3>Controle da administração na Constituição do RS</h3>
  <div class="tw"><table><tr><th>Regra</th><th>Artigo</th></tr>
  <tr><td>Controle externo pela <b>Assembleia Legislativa</b>, com auxílio do <b>Tribunal de Contas do Estado</b></td><td>art. 71</td></tr>
  <tr><td>Presta contas <b>qualquer pessoa</b>, física ou jurídica, que utilize, arrecade, guarde ou administre dinheiros, bens e valores públicos</td><td>art. 70, parágrafo único</td></tr>
  <tr><td>Não pode ser negada ao TCE <b>qualquer informação, a pretexto de sigilo</b></td><td>art. 71, § 3º</td></tr>
  <tr><td>O <b>controle interno</b> tem organização <b>una e integrada</b> (órgão de contabilidade e auditoria-geral do Estado, com delegações nos três Poderes)</td><td>art. 76</td></tr>
  <tr><td>Quem é responsável pelo controle interno e souber de irregularidade deve dar ciência ao <b>TCE</b>, sob pena de responsabilidade</td><td>art. 76, parágrafo único</td></tr>
  <tr><td>CPI: criada a requerimento de <b>um terço</b> dos Deputados, para fato determinado e prazo certo</td><td>art. 56, § 4º</td></tr>
  <tr><td>Assembleia pode <b>convocar Secretário de Estado</b>; a ausência sem justificação é crime de responsabilidade</td><td>art. 53, XXI</td></tr></table></div>
  <h3>As leis estaduais do programa</h3>
  <ul><li><b>Lei 13.888, de 30/12/2011</b> — segundo o edital de 2018, trata do <b>Sistema de Gestão da Ética, do Controle Público e da Transparência</b> do Poder Executivo Estadual (o edital a chamou, por engano, de "Lei Federal"). Os seus <b>arts. 8º e 9º foram revogados</b> pela Lei 14.485/2014, que criou o <b>Sistema Estadual de Ouvidoria</b>.</li>
  <li><b>Lei 13.596, de 30/12/2010</b> — lei estadual de <b>transparência</b>: o seu art. 1º, I, é citado por leis posteriores (como a Lei 15.552/2020, que mandou divulgar os dados da pandemia) como fundamento do dever de <b>divulgar informações</b> da gestão estadual.</li>
  <li>Elas se somam à <b>LAI</b> (Tópico 3), que vale para todos os entes, e ao <b>Código de Ética</b> do Executivo (Tópico 2), cuja Comissão de Ética Pública funciona junto ao Gabinete do Governador.</li></ul>`,
    links: [['Lei 13.888/2011 RS (busca)', G('Lei estadual 13.888 de 30 de dezembro de 2011 Rio Grande do Sul')], ['Lei 13.596/2010 RS (busca)', G('Lei estadual 13.596 de 30 de dezembro de 2010 Rio Grande do Sul transparência')], ['Constituição do RS (texto compilado)', 'https://www.direitohd.com/ce-rs']] }, [
    { q: 'De acordo com o art. 19 da Constituição do Estado do Rio Grande do Sul, a administração pública direta e indireta observará, entre outros, os princípios da', o: ['legalidade, moralidade, publicidade, participação, economicidade e transparência.', 'legalidade, pessoalidade, sigilo, participação e economicidade.', 'moralidade, discricionariedade plena, publicidade e motivação facultativa.', 'legalidade, supremacia do interesse privado, razoabilidade e transparência.', 'impessoalidade, sigilo dos atos, legitimidade e economicidade.'], a: 0, e: 'O art. 19 lista legalidade, moralidade, impessoalidade, publicidade, legitimidade, participação, razoabilidade, economicidade, motivação e transparência. As outras alternativas trazem "pessoalidade", "sigilo", "discricionariedade plena", "motivação facultativa" ou "supremacia do interesse privado", que contrariam o regime jurídico-administrativo.' },
    { q: 'Segundo a Constituição do Estado do Rio Grande do Sul, a publicidade dos atos, programas, obras e serviços dos órgãos públicos', o: ['pode conter o nome e a imagem da autoridade responsável, desde que custeada com recursos próprios do órgão.', 'deverá ter caráter educativo, informativo ou de orientação social, sem nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridade ou servidor.', 'é facultativa nas campanhas que não sejam custeadas diretamente pela administração.', 'pode exibir slogans político-partidários, se aprovada pela Assembleia Legislativa.', 'dispensa caráter informativo quando se tratar de obras concluídas.'], a: 1, e: 'O art. 19, § 1º, exige caráter educativo, informativo ou de orientação social e proíbe símbolos, expressões, nomes, slogans ideológicos político-partidários ou imagens que caracterizem promoção pessoal — ainda que a campanha não seja custeada diretamente pela administração.' },
    { q: 'Nos termos da Constituição do Estado do Rio Grande do Sul, os responsáveis pelo controle interno que tomarem conhecimento de irregularidade ou ilegalidade', o: ['deverão comunicá-la apenas ao superior hierárquico, sob sigilo.', 'dela darão ciência ao Tribunal de Contas do Estado, sob pena de responsabilidade.', 'poderão arquivá-la, se o valor envolvido for inferior ao limite fixado em lei.', 'deverão representar diretamente ao Supremo Tribunal Federal.', 'só poderão agir após autorização do Governador.'], a: 1, e: 'Art. 76, parágrafo único: os responsáveis pelo controle interno, ao tomarem conhecimento de irregularidade ou ilegalidade, darão ciência ao Tribunal de Contas do Estado, sob pena de responsabilidade; o TCE comunica a ocorrência, em caráter reservado, à Mesa da Assembleia.' },
    { q: 'Considere as afirmações sobre o controle da administração na Constituição do Estado do Rio Grande do Sul:<br>I. Nenhuma informação poderá ser negada ao Tribunal de Contas a pretexto de sigilo.<br>II. As comissões parlamentares de inquérito são criadas mediante requerimento de um terço dos Deputados.<br>III. Somente os órgãos da administração direta estão obrigados a prestar contas.<br>Está correto o que se afirma em', o: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'], a: 1, e: 'I: art. 71, § 3º. II: art. 56, § 4º. III está errado: presta contas qualquer pessoa física, jurídica ou entidade que utilize, arrecade, guarde, gerencie ou administre dinheiros, bens e valores públicos (art. 70, parágrafo único).' }
  ], [
    ['Constituição do RS, art. 19: princípios', '**Legalidade, moralidade, impessoalidade, publicidade, legitimidade, participação, razoabilidade, economicidade, motivação e transparência.**'],
    ['Controle interno no RS: irregularidade descoberta', 'Os responsáveis dão ciência ao **Tribunal de Contas do Estado**, **sob pena de responsabilidade** (CE-RS, art. 76, parágrafo único).'],
    ['Lei 13.888/2011 (RS)', 'Sistema de Gestão da **Ética, Controle Público e Transparência** do Executivo (pelo edital de 2018). Arts. 8º e 9º revogados pela Lei 14.485/2014 (**Sistema Estadual de Ouvidoria**).']
  ]);

  /* ================= Tecnologia da Informação ================= */
  nova('inf', { t: '1. Hardware e software: componentes, memórias, periféricos e licenças', html: `
  <h3>Hardware</h3>
  <div class="tw"><table><tr><th>Componente</th><th>O que faz</th></tr>
  <tr><td><b>CPU</b> (processador)</td><td>executa as instruções: <b>unidade de controle</b> (busca e decodifica), <b>ULA</b> (cálculos e comparações) e <b>registradores</b> (memória ultrarrápida interna). Núcleos (cores) permitem processar em paralelo.</td></tr>
  <tr><td><b>Memória cache</b></td><td>pequena e muito rápida, entre a CPU e a RAM; guarda os dados mais usados</td></tr>
  <tr><td><b>RAM</b> (memória principal)</td><td>guarda programas e dados <b>em uso</b>; leitura e escrita; <b>volátil</b> (perde o conteúdo sem energia)</td></tr>
  <tr><td><b>ROM / firmware</b></td><td><b>não volátil</b>; guarda o programa de inicialização (BIOS ou UEFI), que testa o hardware (POST) e carrega o sistema operacional</td></tr>
  <tr><td><b>Memória secundária</b></td><td>armazenamento permanente: HD (disco magnético, com partes móveis), <b>SSD</b> (memória flash, sem partes móveis, mais rápido), pendrive, cartão de memória</td></tr>
  <tr><td>Placa-mãe e barramentos</td><td>interligam os componentes; portas USB, HDMI, rede (RJ-45)</td></tr></table></div>
  <ul><li><b>Periféricos:</b> de <b>entrada</b> (teclado, mouse, scanner, microfone, webcam), de <b>saída</b> (monitor, impressora, caixa de som) e de <b>entrada e saída</b> (tela sensível ao toque, impressora multifuncional, pendrive, placa de rede).</li>
  <li><b>Unidades:</b> 1 byte = 8 bits; 1 KB = 1.024 bytes; 1 MB = 1.024 KB; 1 GB = 1.024 MB; 1 TB = 1.024 GB.</li>
  <li><b>Hierarquia de memória</b> (da mais rápida e cara para a mais lenta e barata): registradores → cache → RAM → SSD/HD.</li></ul>
  <h3>Software</h3>
  <ul><li><b>Sistema operacional</b> (Windows, Linux, macOS, Android): gerencia hardware, memória, processos, arquivos e usuários. <b>Aplicativos</b>: editores, planilhas, navegadores. <b>Utilitários</b>: antivírus, compactadores, desfragmentador. <b>Drivers</b>: permitem ao sistema usar um dispositivo.</li>
  <li><b>Software livre</b> (licença GPL, por exemplo): garante as <b>4 liberdades</b> — executar para qualquer fim, <b>estudar e adaptar</b> (acesso ao código-fonte), <b>redistribuir cópias</b> e <b>distribuir versões modificadas</b>. Livre não significa gratuito. <b>Freeware</b>: gratuito, mas sem acesso ao código. <b>Shareware/trial</b>: uso por tempo ou recursos limitados. <b>Proprietário</b>: uso sob licença do fabricante.</li>
  <li><b>Sistemas de arquivos:</b> NTFS (Windows, permissões e arquivos grandes), FAT32 (compatível, limite de 4 GB por arquivo), exFAT (pendrives), ext4 (Linux).</li>
  <li>Arquitetura de <b>32 bits</b> endereça até 4 GB de RAM; <b>64 bits</b>, muito mais — por isso sistemas atuais são de 64 bits.</li></ul>`,
    links: [['Videoaulas: hardware e software para concursos', YT('hardware e software informática para concursos')]] }, [
    { q: 'Sobre os tipos de memória de um computador, é correto afirmar que a memória', o: ['RAM é não volátil e armazena o programa de inicialização do computador.', 'ROM é volátil e armazena os programas em execução.', 'RAM é volátil e armazena os programas e dados em uso pelo processador.', 'cache é a memória de maior capacidade do computador.', 'secundária é a mais rápida da hierarquia de memória.'], a: 2, e: 'A RAM é a memória principal, de leitura e escrita, que guarda o que está em uso, e é volátil. A ROM (firmware) é não volátil e guarda o programa de inicialização. A cache é pequena e muito rápida, e a memória secundária (HD, SSD) é a mais lenta da hierarquia, embora a de maior capacidade.' },
    { q: 'Em relação às unidades de armazenamento SSD e HD, assinale a alternativa correta.', o: ['O SSD usa discos magnéticos giratórios e é mais lento que o HD.', 'O SSD usa memória flash, não tem partes móveis e, em geral, oferece acesso mais rápido que o HD.', 'O HD é uma memória volátil, ao contrário do SSD.', 'O SSD é um tipo de memória cache instalada no processador.', 'HD e SSD são periféricos exclusivamente de saída.'], a: 1, e: 'O SSD (unidade de estado sólido) usa memória flash, sem partes móveis, e é mais rápido; o HD usa discos magnéticos giratórios. Ambos são memória secundária não volátil e são dispositivos de armazenamento (entrada e saída de dados), não cache.' },
    { q: 'Um software distribuído sob licença de software livre garante ao usuário, entre outras, a liberdade de', o: ['usá-lo gratuitamente, mas sem acesso ao código-fonte.', 'estudar como o programa funciona e adaptá-lo às suas necessidades, o que pressupõe acesso ao código-fonte.', 'usá-lo apenas para fins não comerciais.', 'usá-lo por tempo limitado, após o qual a licença deve ser comprada.', 'instalá-lo em um único computador.'], a: 1, e: 'As quatro liberdades do software livre são: executar para qualquer propósito, estudar e adaptar (exige o código-fonte), redistribuir cópias e distribuir versões modificadas. Gratuito sem código é freeware; uso por tempo limitado é shareware ou trial. Software livre não precisa ser gratuito e não se limita a uso não comercial.' },
    { q: 'É exemplo de periférico de entrada e saída:', o: ['teclado.', 'monitor sem recurso de toque.', 'tela sensível ao toque (touch screen).', 'microfone.', 'scanner.'], a: 2, e: 'A tela sensível ao toque exibe informações (saída) e recebe comandos do usuário (entrada). Teclado, microfone e scanner são de entrada; o monitor comum é de saída.' },
    { q: 'Ao ligar o computador, o programa gravado em memória não volátil da placa-mãe que testa o hardware e inicia a carga do sistema operacional é o', o: ['driver de vídeo.', 'firmware BIOS/UEFI.', 'gerenciador de arquivos.', 'navegador.', 'antivírus.'], a: 1, e: 'A BIOS (ou a UEFI, que a substituiu nos computadores atuais) é o firmware gravado em memória não volátil que executa o autoteste (POST) e chama o carregador do sistema operacional.' }
  ], [
    ['RAM × ROM', '**RAM**: memória principal, leitura e escrita, **volátil** (programas em uso). **ROM/firmware**: **não volátil**, guarda a inicialização (BIOS/UEFI).'],
    ['As 4 liberdades do software livre', 'Executar para qualquer fim; **estudar e adaptar** (código-fonte); redistribuir cópias; distribuir versões modificadas. Livre ≠ gratuito.'],
    ['Hierarquia de memória (mais rápida → mais lenta)', 'Registradores → cache → RAM → SSD/HD.']
  ]);
  pega('inf', 2, 'sefaz', 'inf', 3);
  pega('inf', 2, 'irga', 'inf', 5, { so: 1 });
  pega('inf', 3, 'irga', 'inf', 4);
  pega('inf', 4, 'sefaz', 'inf', 4);
  pega('inf', 5, 'sefaz', 'inf', 1, { titulo: 'Banco de dados: conceitos, modelagem, modelo relacional e SQL', html: `
  <h3>Conceitos e modelagem (programa do técnico)</h3>
  <ul><li><b>Banco de dados</b>: coleção organizada de dados relacionados. <b>SGBD</b> (sistema gerenciador): o software que define, armazena, controla o acesso e garante a integridade (Oracle, PostgreSQL, MySQL, SQL Server). Vantagens: menos redundância, integridade, segurança, acesso concorrente e <b>independência de dados</b> (mudar o armazenamento sem mudar os programas).</li>
  <li><b>Níveis de modelagem:</b> <b>conceitual</b> (o negócio, independente de tecnologia — modelo entidade-relacionamento), <b>lógico</b> (tabelas, colunas e chaves de um tipo de banco, como o relacional) e <b>físico</b> (como o SGBD escolhido armazena: tipos, índices, partições).</li>
  <li><b>Modelo entidade-relacionamento:</b> <b>entidade</b> (algo com existência própria: Contribuinte, Nota Fiscal), <b>atributo</b> (característica: CNPJ, data; pode ser simples, composto, multivalorado ou derivado), <b>relacionamento</b> (Contribuinte <i>emite</i> Nota) e <b>cardinalidade</b> (1:1, 1:N, N:M). <b>Entidade fraca</b> depende de outra para existir (Item da Nota).</li>
  <li><b>Metadados</b> (dicionário de dados): dados sobre os dados — nome, tipo e significado de cada campo.</li></ul>` });

  /* ================= Matemática: três tópicos novos ================= */
  nova('rlm', { t: '11. Equações e inequações do 1º e do 2º grau; progressões aritméticas e geométricas', html: `
  <h3>Equações e inequações</h3>
  <ul><li><b>1º grau:</b> ax + b = 0 → x = −b/a. Na <b>inequação</b>, multiplicar ou dividir os dois lados por número <b>negativo inverte o sinal</b> (−2x &lt; 6 → x &gt; −3).</li>
  <li><b>2º grau:</b> ax² + bx + c = 0, Δ = b² − 4ac, x = (−b ± √Δ) ÷ 2a. Δ &gt; 0: duas raízes reais distintas; Δ = 0: uma raiz dupla; Δ &lt; 0: nenhuma raiz real.</li>
  <li><b>Soma e produto</b> das raízes: S = −b/a e P = c/a. Útil: x₁² + x₂² = S² − 2P.</li>
  <li><b>Parábola</b> y = ax² + bx + c: concavidade para cima se a &gt; 0 (tem <b>mínimo</b>) e para baixo se a &lt; 0 (tem <b>máximo</b>). Vértice: x<sub>v</sub> = −b/2a e y<sub>v</sub> = −Δ/4a — é o que se usa em "lucro máximo" e "área máxima".</li>
  <li><b>Inequação do 2º grau</b> (a &gt; 0): o trinômio é <b>negativo entre as raízes</b> e positivo fora delas.</li>
  <li><b>Sistemas 2 × 2:</b> por substituição ou por adição. Problemas típicos: "a soma de dois números é 30 e a diferença é 8"; "carros e motos, veículos e rodas".</li></ul>
  <h3>Progressões</h3>
  <div class="tw"><table><tr><th></th><th>PA (razão r)</th><th>PG (razão q)</th></tr>
  <tr><td>Termo geral</td><td>a<sub>n</sub> = a₁ + (n − 1)·r</td><td>a<sub>n</sub> = a₁ · q<sup>n − 1</sup></td></tr>
  <tr><td>Soma dos n primeiros</td><td>S<sub>n</sub> = (a₁ + a<sub>n</sub>)·n ÷ 2</td><td>S<sub>n</sub> = a₁ (q<sup>n</sup> − 1) ÷ (q − 1)</td></tr>
  <tr><td>Propriedade</td><td>termo do meio = média aritmética dos vizinhos</td><td>termo do meio² = produto dos vizinhos</td></tr>
  <tr><td>Soma infinita</td><td>—</td><td>se |q| &lt; 1: S = a₁ ÷ (1 − q)</td></tr></table></div>
  <ul><li>Juros simples crescem em PA; juros compostos, em PG (Tópico 10).</li></ul>`,
    links: [['Videoaulas: equação do 2º grau e progressões para concursos', YT('equação do segundo grau PA PG concurso FCC')]] }, [
    { q: 'A soma dos quadrados das raízes da equação x² − 5x + 6 = 0 é', o: ['5', '6', '11', '13', '25'], a: 3, e: 'S = 5 e P = 6. x₁² + x₂² = S² − 2P = 25 − 12 = 13 (as raízes são 2 e 3: 4 + 9 = 13). O valor 25 é S², sem descontar 2P.' },
    { q: 'Em uma progressão aritmética, o primeiro termo é 5 e a razão é 3. A soma dos 20 primeiros termos é', o: ['620', '650', '670', '700', '1.340'], a: 2, e: 'a₂₀ = 5 + 19 × 3 = 62. S₂₀ = (5 + 62) × 20 ÷ 2 = 67 × 10 = 670. O valor 1.340 esquece a divisão por 2.' },
    { q: 'A soma dos seis primeiros termos da progressão geométrica (3, 6, 12, ...) é', o: ['93', '96', '186', '189', '192'], a: 3, e: 'a₁ = 3 e q = 2. S₆ = 3 × (2⁶ − 1) ÷ (2 − 1) = 3 × 63 = 189. O valor 96 é o sexto termo (3 × 2⁵), e não a soma.' },
    { q: 'No conjunto dos números reais, o conjunto solução da inequação 2x − 7 &lt; 3x + 1 é formado pelos números', o: ['menores que −8.', 'maiores que −8.', 'menores que 8.', 'maiores que 8.', 'maiores que −6.'], a: 1, e: '2x − 3x &lt; 1 + 7 → −x &lt; 8. Multiplicando por −1, o sinal se inverte: x &gt; −8. Quem esquece de inverter o sinal marca "menores que −8".' },
    { q: 'A soma de dois números é 30 e a diferença entre eles é 8. O produto desses números é', o: ['189', '200', '209', '221', '224'], a: 2, e: 'x + y = 30 e x − y = 8. Somando: 2x = 38 → x = 19 e y = 11. Produto = 19 × 11 = 209.' },
    { q: 'O lucro mensal de uma empresa, em milhares de reais, é dado por L(x) = −x² + 40x − 300, em que x é a quantidade vendida, em milhares de unidades. O lucro máximo, em milhares de reais, é', o: ['20', '80', '100', '120', '400'], a: 2, e: 'a &lt; 0: a parábola tem máximo no vértice. x<sub>v</sub> = −40 ÷ (−2) = 20. L(20) = −400 + 800 − 300 = 100. O valor 20 é a quantidade que maximiza o lucro, não o lucro.' }
  ], [
    ['Equação do 2º grau: soma e produto das raízes', '**S = −b/a** e **P = c/a**. Soma dos quadrados: S² − 2P.'],
    ['Vértice da parábola', 'xv = **−b/2a**; yv = **−Δ/4a**. a < 0 → máximo; a > 0 → mínimo.'],
    ['PA × PG: termo geral e soma', '**PA**: aₙ = a₁ + (n−1)r; Sₙ = (a₁ + aₙ)n/2. **PG**: aₙ = a₁·qⁿ⁻¹; Sₙ = a₁(qⁿ − 1)/(q − 1).']
  ]);

  nova('rlm', { t: '12. Matrizes, determinantes e sistemas lineares', html: `
  <h3>Matrizes</h3>
  <ul><li>Matriz m × n: m linhas e n colunas; a<sub>ij</sub> é o elemento da linha i e coluna j. Tipos: <b>quadrada</b> (m = n), <b>identidade</b> (1 na diagonal principal e 0 fora), <b>transposta</b> Aᵗ (troca linhas por colunas), <b>simétrica</b> (A = Aᵗ).</li>
  <li><b>Soma</b>: só entre matrizes de mesma ordem. <b>Produto</b> A(m × n) · B(n × p) = C(m × p): o número de <b>colunas de A</b> deve ser igual ao de <b>linhas de B</b>. Em geral, <b>AB ≠ BA</b>.</li>
  <li><b>Inversa</b>: A · A⁻¹ = I; existe somente se <b>det A ≠ 0</b>.</li></ul>
  <h3>Determinantes</h3>
  <ul><li>2 × 2: det = a<sub>11</sub>·a<sub>22</sub> − a<sub>12</sub>·a<sub>21</sub>. 3 × 3: <b>regra de Sarrus</b> (repita as duas primeiras colunas; some os produtos das diagonais descendentes e subtraia os das ascendentes).</li></ul>
  <div class="tw"><table><tr><th>Propriedade</th><th>Efeito no determinante</th></tr>
  <tr><td>Fila (linha ou coluna) de zeros, ou duas filas iguais ou proporcionais</td><td>det = 0</td></tr>
  <tr><td>Trocar duas filas de lugar</td><td>troca o sinal</td></tr>
  <tr><td>Multiplicar uma fila por k</td><td>det × k</td></tr>
  <tr><td>Multiplicar a matriz inteira (ordem n) por k</td><td>det × k<sup>n</sup></td></tr>
  <tr><td>Transposta; produto; inversa</td><td>det Aᵗ = det A; det(AB) = det A · det B; det A⁻¹ = 1/det A</td></tr></table></div>
  <h3>Sistemas lineares</h3>
  <ul><li><b>SPD</b> (possível e determinado): uma única solução — num sistema quadrado, quando o <b>determinante dos coeficientes ≠ 0</b> (regra de Cramer: x = D<sub>x</sub>/D). <b>SPI</b>: infinitas soluções (equações proporcionais). <b>SI</b>: nenhuma solução (equações contraditórias).</li>
  <li>Sistema <b>homogêneo</b> (termos independentes nulos) sempre tem ao menos a solução trivial (0, 0, ...).</li></ul>`,
    links: [['Videoaulas: matrizes e determinantes para concursos', YT('matrizes determinantes sistemas lineares concurso')]] }, [
    { q: 'Se A é uma matriz quadrada de ordem 3 com determinante igual a 2, o determinante da matriz 3A é', o: ['6', '18', '27', '54', '162'], a: 3, e: 'Multiplicar a matriz inteira de ordem n por k multiplica o determinante por kⁿ: det(3A) = 3³ × 2 = 27 × 2 = 54. O valor 6 é o erro de multiplicar só por 3.' },
    { q: 'Sejam A uma matriz 2 × 3 e B uma matriz 3 × 4. É correto afirmar que', o: ['o produto AB é uma matriz 2 × 4, e o produto BA não está definido.', 'os produtos AB e BA estão definidos e são iguais.', 'o produto AB é uma matriz 3 × 3.', 'o produto AB não está definido, mas BA é uma matriz 4 × 2.', 'A + B é uma matriz 2 × 4.'], a: 0, e: 'AB existe porque A tem 3 colunas e B tem 3 linhas; o resultado tem as linhas de A e as colunas de B: 2 × 4. BA exigiria que B tivesse tantas colunas (4) quanto A tem linhas (2) — não está definido. A soma só existe entre matrizes de mesma ordem.' },
    { q: 'Em um estacionamento há 40 veículos, entre carros e motos, totalizando 130 rodas. O número de motos é', o: ['10', '15', '20', '25', '30'], a: 1, e: 'c + m = 40 e 4c + 2m = 130. Da primeira, m = 40 − c; substituindo: 4c + 80 − 2c = 130 → 2c = 50 → c = 25 carros e m = 15 motos. Conferindo: 100 + 30 = 130 rodas.' },
    { q: 'O sistema linear formado pelas equações x + 2y = 3 e 2x + ky = 6 é possível e indeterminado se, e somente se, k for igual a', o: ['2', '3', '4', '6', '8'], a: 2, e: 'O determinante dos coeficientes é 1·k − 2·2 = k − 4. Se k ≠ 4, o sistema é possível e determinado. Se k = 4, a segunda equação (2x + 4y = 6) é o dobro da primeira: as equações são proporcionais e há infinitas soluções.' },
    { q: 'Seja A = (a<sub>ij</sub>) a matriz quadrada de ordem 2 definida por a<sub>ij</sub> = 2i − j. O determinante de A é', o: ['0', '1', '2', '3', '4'], a: 2, e: 'a₁₁ = 2 − 1 = 1; a₁₂ = 2 − 2 = 0; a₂₁ = 4 − 1 = 3; a₂₂ = 4 − 2 = 2. det = 1 × 2 − 0 × 3 = 2.' }
  ], [
    ['Produto de matrizes: quando existe?', 'A(m×**n**) · B(**n**×p) = C(m×p): colunas de A = linhas de B. Em geral **AB ≠ BA**.'],
    ['det(kA) para A de ordem n', '**kⁿ · det A** (a matriz inteira); multiplicar só uma fila: k · det A.'],
    ['SPD × SPI × SI', '**SPD**: det ≠ 0, solução única. **SPI**: infinitas (equações proporcionais). **SI**: nenhuma (contraditórias).']
  ]);

  nova('rlm', { t: '13. Trigonometria no triângulo retângulo e geometria plana', html: `
  <h3>Triângulo retângulo</h3>
  <ul><li><b>Pitágoras:</b> a² = b² + c² (a = hipotenusa). Ternos que a FCC adora: 3-4-5, 5-12-13, 6-8-10, 8-15-17.</li>
  <li><b>Razões:</b> seno = cateto oposto ÷ hipotenusa; cosseno = cateto adjacente ÷ hipotenusa; tangente = oposto ÷ adjacente = sen ÷ cos. Relação fundamental: <b>sen² x + cos² x = 1</b>.</li></ul>
  <div class="tw"><table><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr>
  <tr><td>seno</td><td>1/2</td><td>√2/2</td><td>√3/2</td></tr>
  <tr><td>cosseno</td><td>√3/2</td><td>√2/2</td><td>1/2</td></tr>
  <tr><td>tangente</td><td>√3/3</td><td>1</td><td>√3</td></tr></table></div>
  <ul><li>π rad = 180°. Em triângulos quaisquer: <b>lei dos senos</b> (a/sen A = b/sen B = c/sen C) e <b>lei dos cossenos</b> (a² = b² + c² − 2bc·cos A).</li></ul>
  <h3>Áreas e perímetros</h3>
  <div class="tw"><table><tr><th>Figura</th><th>Área</th></tr>
  <tr><td>Retângulo / paralelogramo</td><td>base × altura</td></tr>
  <tr><td>Triângulo</td><td>base × altura ÷ 2 (equilátero de lado l: l²√3 ÷ 4)</td></tr>
  <tr><td>Trapézio</td><td>(B + b) × h ÷ 2</td></tr>
  <tr><td>Losango</td><td>D × d ÷ 2</td></tr>
  <tr><td>Círculo</td><td>π r² (comprimento da circunferência: 2πr)</td></tr></table></div>
  <ul><li><b>Polígono convexo de n lados:</b> soma dos ângulos internos = (n − 2) × 180°; número de diagonais = n(n − 3) ÷ 2.</li>
  <li><b>Semelhança</b> com razão k: lados e perímetros multiplicam por k; <b>áreas por k²</b>.</li>
  <li>Unidades de área: 1 m² = 10.000 cm²; 1 hectare = 10.000 m²; 1 km² = 100 ha.</li></ul>`,
    links: [['Videoaulas: geometria plana e trigonometria para concursos', YT('geometria plana trigonometria concurso FCC')]] }, [
    { q: 'Uma rampa retilínea de 10 m de comprimento forma um ângulo de 30° com o solo horizontal. A altura máxima atingida pela rampa é de', o: ['2,5 m', '5 m', '5√2 m', '5√3 m', '10 m'], a: 1, e: 'A rampa é a hipotenusa e a altura é o cateto oposto ao ângulo de 30°: h = 10 × sen 30° = 10 × 1/2 = 5 m. O valor 5√3 m é a projeção horizontal (10 × cos 30°).' },
    { q: 'Um terreno retangular mede 30 m por 40 m. Uma cerca será construída ao longo de uma das diagonais. O comprimento da cerca é de', o: ['35 m', '45 m', '50 m', '60 m', '70 m'], a: 2, e: 'A diagonal é a hipotenusa de um triângulo de catetos 30 e 40: d² = 900 + 1.600 = 2.500 → d = 50 m (terno 3-4-5 multiplicado por 10).' },
    { q: 'Dois triângulos são semelhantes, e a razão entre os lados correspondentes do maior e do menor é 3. Se a área do triângulo menor é 12 cm², a área do maior é', o: ['36 cm²', '48 cm²', '72 cm²', '108 cm²', '144 cm²'], a: 3, e: 'Em figuras semelhantes, as áreas estão na razão do quadrado da razão de semelhança: 3² = 9. Área = 12 × 9 = 108 cm². O valor 36 cm² aplica a razão 3 diretamente à área.' },
    { q: 'O número de diagonais de um octógono convexo é', o: ['16', '20', '24', '28', '40'], a: 1, e: 'd = n(n − 3) ÷ 2 = 8 × 5 ÷ 2 = 20. O valor 40 esquece a divisão por 2 (cada diagonal seria contada duas vezes).' },
    { q: 'Uma praça circular de 10 m de raio será coberta com grama, ao custo de R$ 5,00 por metro quadrado. Usando π = 3,14, o custo total será de', o: ['R$ 314,00', 'R$ 628,00', 'R$ 1.570,00', 'R$ 3.140,00', 'R$ 6.280,00'], a: 2, e: 'Área = π r² = 3,14 × 100 = 314 m². Custo = 314 × 5 = R$ 1.570,00. O valor R$ 314,00 resulta de usar o comprimento da circunferência (2πr = 62,8 m) no lugar da área.' },
    { q: 'Se x é um ângulo agudo e sen x = 3/5, então tg x é igual a', o: ['3/5', '3/4', '4/5', '4/3', '5/3'], a: 1, e: 'sen² x + cos² x = 1 → cos² x = 1 − 9/25 = 16/25 → cos x = 4/5 (positivo, pois x é agudo). tg x = sen ÷ cos = (3/5) ÷ (4/5) = 3/4.' }
  ], [
    ['Seno, cosseno e tangente de 30°, 45° e 60°', '**sen**: 1/2, √2/2, √3/2. **cos**: √3/2, √2/2, 1/2. **tg**: √3/3, 1, √3.'],
    ['Polígono convexo de n lados', 'Soma dos ângulos internos: **(n − 2)·180°**. Diagonais: **n(n − 3)/2**.'],
    ['Semelhança de razão k', 'Lados e perímetros × **k**; áreas × **k²**.']
  ]);
})();
