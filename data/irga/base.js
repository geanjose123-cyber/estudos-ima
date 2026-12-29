/* IRGA/RS — Técnico Superior Orizícola (Engenheiro Agrônomo).
   Configuração do concurso (CF), plano de estudos com datas ajustáveis, Raio-X da FUNDATEC e
   as áreas de Português e Raciocínio Lógico (copiadas da base do IMA, com o Raio-X da FUNDATEC
   no tópico 0, um texto de treino com linhas numeradas e o tópico 9 de lógica informal).
   O progresso do IRGA fica separado (prefixo irga1_ no aparelho). */
(function () {
  var IMA = DBS.ima, cl = function (o) { return JSON.parse(JSON.stringify(o)); };

  /* ================= plano: 8 etapas; sem data de prova, 14 dias cada ================= */
  var ETAPAS = [
    { foco: 'Arroz: planta, ambiente e solos de várzea + Estatuto (provimento)', rot: 'Começo pela base: como a planta cresce (escala de Counce) e o que acontece no solo alagado. É isso que explica quase todas as recomendações de manejo.', tarefas: [
      'Ler o Raio-X da banca: formatos da FUNDATEC, pesos e regras de 2013',
      'Esp. 1 e 2: IRGA e orizicultura gaúcha; morfologia, fenologia (Counce) e ecofisiologia',
      'Esp. 3: Solos de terras baixas e química do solo alagado',
      'Leg. 1: LC 10.098 — provimento, posse, estágio probatório, vacância e regime de trabalho',
      'Port. 0 e 1: formatos da FUNDATEC + compreensão e interpretação',
      'RLM 0 e 1: lógica formal da FUNDATEC + proposições e tabela-verdade'] },
    { foco: 'Adubação e sistemas de cultivo + direitos e vantagens', rot: 'Adubação nitrogenada no momento certo e os sistemas de cultivo (convencional, mínimo, direto e pré-germinado) são clássicos de prova.', tarefas: [
      'Esp. 4: Calagem e adubação do arroz irrigado (N em V3–V4 sobre solo seco)',
      'Esp. 5: Sistemas de cultivo, preparo, semeadura e cultivares',
      'Leg. 2: LC 10.098 — direitos, vantagens, férias e licenças',
      'Port. 2 e 3: gêneros, figuras e funções da linguagem',
      'RLM 2: equivalências e negações',
      'Inf. 1: Windows — arquivos, pastas, atalhos e configurações'] },
    { foco: 'Água e plantas daninhas + regime disciplinar', rot: 'Irrigação e plantas daninhas (arroz-vermelho, capim-arroz e resistência) são prioridade muito alta.', tarefas: [
      'Esp. 6: Irrigação e drenagem; outorga e Política Estadual de Irrigação',
      'Esp. 7: Plantas daninhas — arroz-vermelho, Clearfield, capim-arroz e resistência',
      'Leg. 3: LC 10.098 — deveres, proibições, penalidades, prescrição e PAD',
      'Port. 4: coesão, referenciação e conectivos',
      'RLM 3: argumentos, quantificadores e diagramas',
      'Revisão de erros: refazer as questões erradas das etapas 1 e 2'] },
    { foco: 'Doenças e pragas + lei do IRGA', rot: 'Brusone, bicheira-da-raiz e percevejos: reconheça sintoma, época e controle.', tarefas: [
      'Esp. 8: Doenças do arroz — brusone, mancha-parda, queima-das-bainhas e outras',
      'Esp. 9: Pragas e MIP — bicheira-da-raiz, percevejos, lagartas',
      'Leg. 4: Lei 13.697/2011 (estatutos do IRGA) e quadro de pessoal',
      'Port. 5 e 6: ortografia, acentuação, letras × fonemas e classes de palavras',
      'RLM 9: verdades e mentiras, associação e sucessões',
      'Inf. 2: Word / Writer — formatação, revisão e atalhos',
      'Fazer um simulado curto (25 questões)'] },
    { foco: 'Pós-colheita e sementes + ética', rot: 'Umidade de colheita, secagem, renda e inteiros, classificação (IN 6/2009) e o sistema de sementes.', tarefas: [
      'Esp. 10: Colheita, secagem, armazenagem, beneficiamento e classificação',
      'Esp. 11: Sementes e cultivares — Lei 10.711, Decreto 10.586/2020 e Lei 9.456',
      'Leg. 5: Código de Ética e Código de Conduta (Decreto 45.746/2008)',
      'Port. 7: sintaxe, vozes verbais e período composto',
      'RLM 4 e 5: proporção, porcentagem e custos',
      'Inf. 3: Excel / Calc — fórmulas, referências e funções'] },
    { foco: 'Rotação e extensão rural + direitos humanos', rot: 'Soja e milho em terras baixas, pastagens e o bloco de extensão rural (PNATER, agricultura familiar, métodos participativos).', tarefas: [
      'Esp. 12: Rotação e sucessão em terras baixas — soja, milho, sorgo, pastagens e ILP',
      'Esp. 13: Extensão rural, agricultura familiar, cooperativismo e métodos participativos',
      'Leg. 6 e 7: Lei Maria da Penha e Estatutos da Igualdade Racial (federal e estadual)',
      'Port. 8 e 9: concordância, regência e crase',
      'RLM 6 e 7: médias, conjuntos, contagem e probabilidade',
      'Inf. 4: internet, navegadores e e-mail'] },
    { foco: 'Pesquisa, estatística e engenharia rural', rot: 'Delineamentos, análise de variância, melhoramento, topografia, geoprocessamento e tecnologia de aplicação.', tarefas: [
      'Esp. 14: Experimentação, estatística e melhoramento do arroz',
      'Esp. 15: Engenharia rural — topografia, geoprocessamento, máquinas e tecnologia de aplicação',
      'Port. 10 e 11: pontuação, semântica e reescrita',
      'RLM 8: sequências e raciocínio espacial/temporal',
      'Inf. 5: segurança da informação, backup e nuvem',
      'Fazer um simulado médio (35 questões)',
      'Montar os quadros comparativos e revisar as fichas de legislação'] },
    { foco: 'Agrotóxicos, ambiente e arroz orgânico + reta final', rot: 'Feche o conteúdo e passe a treinar prova inteira, com tempo.', tarefas: [
      'Esp. 16 e 17: agrotóxicos (Lei 14.785/2023), legislação ambiental, arroz orgânico e agroecologia',
      'Esp. 2, 4, 5, 6, 7, 8 e 9: revisão geral dos tópicos de prioridade muito alta',
      'Fazer dois simulados completos (70 questões)',
      'Revisão de erros: refazer todas as erradas e transformar as armadilhas em cartões de erro'] }
  ];
  var addD = function (iso, d) { var x = new Date(iso + 'T12:00:00'); x.setDate(x.getDate() + d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  var dif = function (a, b) { return Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5); };
  var okISO = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(new Date(s + 'T12:00:00')); };
  function montaPlano(ini, prova) {
    var N = ETAPAS.length, total = 14 * N;
    if (prova && dif(ini, prova) >= 5 * N) total = dif(ini, prova);
    var per = Math.floor(total / N), d = 0;
    return ETAPAS.map(function (e, i) {
      var len = i === N - 1 ? total - per * (N - 1) : per, w = cl(e);
      w.ini = addD(ini, d); w.fim = addD(ini, d + len - 1); d += len; return w;
    });
  }
  var fmtBR = function (iso) { return iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4); };

  DB.cfg = {
    ls: 'irga1_',
    monta: function (LS) {
      var c = LS.get('cfgp', {}) || {};
      var ini = okISO(c.ini) ? c.ini : '2027-02-15', pv = okISO(c.prova) ? c.prova : '';
      var plano = montaPlano(ini, pv);
      return {
        id: 'irga', app: 'estudos-irga', arq: 'estudos-irga-progresso.json', idb: 'estudos-irga', sigla: 'IRGA/RS', ano: '2027',
        nomeApp: 'Estudos IRGA/RS', cargo: 'Eng. Agrônomo · IRGA/RS', banca: 'FUNDATEC', pdf: 'plano-irga.pdf',
        prova: pv ? new Date(pv + 'T08:00:00-03:00') : null,
        provaTxt: pv ? 'Prova em ' + fmtBR(pv) : 'Prova: data a definir',
        sub: 'Técnico Superior Orizícola (Engenheiro Agrônomo) · IRGA/RS — concurso previsto; última prova: FUNDATEC, 2013.',
        hero: pv ? 'Prova objetiva em ' + fmtBR(pv) : 'Concurso previsto — edital ainda não publicado',
        aprov: 'Em 2013: 50% em Conhecimentos Gerais (sem zerar nenhuma matéria) e 50% em Específicos.',
        estiloQ: 'Estilo FUNDATEC: 5 alternativas (A a E), muitas no formato "Quais estão corretas?" e V/F "de cima para baixo".',
        curto: { leg: 'Legislação', esp: 'Agronomia (arroz)', inf: 'Informática' },
        sim: { prop: { port: 10, leg: 10, rlm: 10, inf: 5, esp: 35 }, tot: 70, seg: 257, gerais: ['port', 'leg', 'rlm', 'inf'], esp: ['esp'],
          txt: 'Sorteia questões de todas as áreas na <b>mesma proporção da prova de 2013</b> (Português 10, Legislação 10, RLM 10, Informática 5 e Específicos 35), com tempo de referência de <b>4,3 min por questão</b> (70 questões em 5 h, como em 2013).',
          bts: [[25, 'Curto — 25 questões (1h47)'], [35, 'Médio — 35 questões (2h30)'], [70, 'Completo — 70 questões (5 h)']],
          real: [{ p: 'FUNDATEC – IRGA/RS – Técnico Superior Orizícola (2013)', t: '📄 Prova real de 2013 — 54 questões, na ordem da prova', txt: 'A prova do IRGA de 2013 (FUNDATEC) com as 54 questões aproveitáveis, na ordem original: ficaram de fora as 9 anuladas, as 4 que dependiam de figuras e as 3 que vieram ilegíveis.' }] },
        nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
        notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com conceitos, números, exceções e armadilhas. Acrescente o que aprender com os erros nas questões.',
        cicloEst: {
          ordem: ['esp', 'leg', 'port', 'rlm', 'inf'], alvo: 4, simMin: 70,
          peso: { esp: 5, leg: 3, port: 3, rlm: 3, inf: 2 },
          porque: 'Ordem sugerida: Agronomia (arroz e terras baixas) começa com 5 sessões por rodada porque vale metade da prova (35 de 70 questões em 2013); Legislação (Estatuto LC 10.098, lei do IRGA e direitos humanos), Português e RLM vêm junto, com 10 questões cada; Informática (5 questões) entra quando a primeira matéria terminar. Em 2013 era preciso pontuar em todas as matérias de Conhecimentos Gerais.'
        },
        plano: plano,
        rotinaHTML: '<div class="rotina"><div><b>1h40</b><span>Agronomia (arroz e terras baixas): um ciclo de 90 min + revisões</span></div><div><b>30 min</b><span>Legislação: Estatuto (LC 10.098), lei do IRGA e as leis de direitos humanos</span></div><div><b>40 min</b><span>Português, RLM e Informática (alterne)</span></div><div><b>10 min</b><span>Revisão dos erros</span></div></div>' +
          '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">Em 2013, metade da prova era de Conhecimentos Gerais (35 questões) e era preciso acertar ao menos uma questão de cada matéria. Por isso Português e Legislação (10 questões cada) merecem quase o mesmo cuidado que Agronomia. Prioridade em Agronomia: fenologia, adubação, sistemas de cultivo, irrigação, plantas daninhas, doenças e pragas.</p>',
        planoCfg: {
          html: function (P) {
            return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
              '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">O edital do IRGA ainda não saiu. O plano tem 8 etapas; sem data de prova, cada etapa dura 14 dias. Quando a data for divulgada, informe-a aqui: as etapas são redistribuídas para terminar na véspera da prova (se houver pelo menos 40 dias).</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<button class="btn" id="pcOk">Salvar datas</button>' + (pv ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Tirar a data da prova</button>' : '') + '</div>' +
              (pv && dif(ini, pv) < 40 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 40 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize os tópicos de prioridade muito alta.</p>' : '') + '</div>';
          },
          liga: function (app) {
            var b = app.querySelector('#pcOk'), s = app.querySelector('#pcSem');
            var grava = function (np) {
              var ni = app.querySelector('#pcIni').value;
              if (!okISO(ni)) { alert('Informe uma data de início válida.'); return; }
              if (np && !okISO(np)) { alert('Data da prova inválida.'); return; }
              if (np && np <= ni) { alert('A prova precisa ser depois do início do plano.'); return; }
              LS.set('cfgp', { ini: ni, prova: np || '' });
              try { sessionStorage.setItem('abrir_aba', 'plano'); } catch (e) {}
              location.reload();
            };
            if (b) b.onclick = function () { grava(app.querySelector('#pcProva').value); };
            if (s) s.onclick = function () { grava(''); };
          }
        },
        bancaHTML: bancaHTML,
        info2: info2
      };
    }
  };

  /* ================= Raio-X da banca (aba 🎯) ================= */
  function bancaHTML() {
    return '<div class="card"><h2>🔎 Raio-X: o concurso do IRGA e a FUNDATEC</h2>' +
      '<p><b>Situação (dezembro de 2026):</b> o IRGA formou em 28/08/2026 a comissão do novo concurso; a banca e o edital ainda não foram definidos. O último concurso com vagas para engenheiro agrônomo foi o de <b>2013, organizado pela FUNDATEC</b>, para o cargo de <b>Técnico Superior Orizícola (TSO)</b>: exigia graduação em Engenharia Agronômica, registro no CREA-RS e CNH categoria B. Em 2016 houve concurso da La Salle para cargos de nível técnico, e em 2025 um processo seletivo simplificado (temporário) da AOCP, só com análise de títulos.</p>' +
      '<p>Este material segue o <b>programa de 2013 atualizado</b> e o <b>estilo FUNDATEC</b>, a banca gaúcha mais provável. Se outra banca for escolhida, o conteúdo continua valendo; só mudam os formatos de questão.</p>' +
      '<div class="warn"><b>Leis do programa de 2013 que mudaram:</b> agrotóxicos — Lei 7.802/1989 → <b>Lei 14.785/2023</b>; Código Estadual do Meio Ambiente — Lei 11.520/2000 → <b>Lei 15.434/2020</b>; regulamento de sementes — Decreto 5.153/2004 → <b>Decreto 10.586/2020</b>; padrões de sementes de arroz — IN 25/2005 → <b>IN 45/2013</b>; Informática — Windows 7 e Office 2007 → versões atuais (Windows 10/11, Microsoft 365, LibreOffice). O material já usa as normas novas.</div></div>' +
      '<div class="card"><h2>Formatos de questão da FUNDATEC</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Itens I, II, III</b></td><td>"Analise as assertivas... Quais estão corretas?" — alternativas "Apenas I.", "Apenas I e III."... Às vezes pede as <b>INCORRETAS</b>.</td><td>Sublinhe se pede corretas ou incorretas. Julgue primeiro o item de que tem certeza e elimine.</td></tr>' +
      '<tr><td><b>V/F em sequência</b></td><td>"Assinale V, se verdadeiras, ou F, se falsas... A ordem correta de preenchimento dos parênteses, de cima para baixo, é:"</td><td>Dois ou três itens certos costumam bastar para achar a sequência.</td></tr>' +
      '<tr><td><b>Relacione as colunas</b></td><td>"Relacione a Coluna 1 à Coluna 2" — números se repetem (ex.: 3 – 4 – 2 – 1 – 4).</td><td>Comece pelo par mais óbvio; números podem se repetir ou sobrar.</td></tr>' +
      '<tr><td><b>Lacunas</b></td><td>"Assinale a alternativa que preenche, correta e respectivamente, as lacunas do trecho acima."</td><td>Use a lacuna mais fácil para cortar alternativas.</td></tr>' +
      '<tr><td><b>Lei seca</b></td><td>Trecho literal com prazo, número, órgão ou verbo trocado.</td><td>Fichas de legislação + os prazos do Estatuto (LC 10.098).</td></tr>' +
      '<tr><td><b>Português com linhas</b></td><td>"linha 12", "lacunas das linhas 05, 09 e 19", "quantas outras alterações seriam necessárias".</td><td>Veja o Tópico 0 de Português e o texto de treino com linhas numeradas.</td></tr></table></div></div>' +
      '<div class="card"><h2>Português, RLM e Informática na FUNDATEC</h2><ul>' +
      '<li><b>Português</b> (10 questões): gramática aplicada a um texto com linhas numeradas — lacunas (há/a/à, porquês, crase), substituição de palavras e conectivos, contagem de alterações de concordância, acentuação pela mesma regra, letras × fonemas, classe e função do "que" e do "se", pontuação e vozes verbais. Detalhes no <b>Tópico 0 de Português</b>.</li>' +
      '<li><b>Raciocínio Lógico</b> (10): ao contrário da FURB (do IMA), a FUNDATEC cobra muita <b>lógica formal</b> — tabela-verdade, conectivos (inclusive a disjunção exclusiva), tautologia, equivalências, De Morgan, negação de quantificadores e validade de argumentos — e lógica informal: verdades e mentiras, associação, sequências e sucessões de palavras (Tópicos 0 a 3 e 9).</li>' +
      '<li><b>Informática</b> (5): no edital de 2013, Windows 7, Word e Excel 2007, Internet Explorer, Firefox, Chrome e Outlook, com questões sobre ícones, menus e atalhos (muitas com imagem da tela). Estude pelas versões atuais.</li></ul></div>' +
      '<div class="card"><h2>Conhecimentos Específicos (35 questões em 2013)</h2>' +
      '<p>O programa de 2013 juntou três blocos — <b>Desenvolvimento Sustentável</b> (diagnóstico e métodos participativos, agricultura familiar, sistemas agrários, agroecologia, sociologia rural, cooperativismo, gestão ambiental), <b>Pesquisa Científica</b> (melhoramento, fitopatologia, plantas daninhas, entomologia, solos e nutrição, mecanização, irrigação e drenagem, fisiologia, pós-colheita, sementes) e <b>Extensão Rural</b> (sistemas de produção em terras baixas com ênfase no arroz irrigado, agroclimatologia, infraestrutura de lavouras, cultivares, experimentação, MIP, sementes, arroz orgânico, rotação com soja, milho e pastagens, colheita e pós-colheita, comercialização, topografia e geoprocessamento, estatística, custos de produção, política setorial, legislação e ética profissional).</p>' +
      '<p>A bibliografia tinha 61 itens; os principais são <i>Arroz irrigado no sul do Brasil</i> (Embrapa, 2004), o Manual de Calagem e Adubação RS/SC, <i>Solos do Rio Grande do Sul</i> (Streck et al.), as obras de pós-colheita de Elias et al. (UFPel), <i>Herbicidologia</i> (Vidal e Merotto) e os boletins técnicos do IRGA. Hoje, a referência técnica central é a publicação <b>Arroz irrigado: recomendações técnicas da pesquisa para o Sul do Brasil</b> (SOSBAI), atualizada a cada reunião técnica.</p>' +
      '<div class="box"><b>Questões reais incluídas</b> (filtro <b>Reais FUNDATEC</b> em cada matéria): <b>54 questões da prova do IRGA de 2013</b> (Técnico Superior Orizícola), com o gabarito definitivo — 10 de Português, 6 de Legislação, 1 de Informática, 9 de RLM e 28 de Agronomia; ficaram de fora as 9 anuladas (17, 34, 37, 39, 48, 51, 56, 59 e 68), as 4 de Informática que dependiam de figuras e 3 de Legislação que vieram ilegíveis. Mais <b>10 questões de Engenheiro Agrônomo da FUNDATEC</b> (Panambi/RS 2020 e Soledade/RS 2025), com o gabarito oficial conferido com a literatura técnica; outras questões dessas provas ficaram de fora porque o gabarito publicado contradiz a literatura (provável erro de transcrição). A prova de 2013 pode ser refeita, na ordem original, no <b>Simulado</b>.</div>' +
      '<div class="links"><a href="https://www.pciconcursos.com.br/provas/irga" target="_blank" rel="noopener">🔗 Provas do IRGA no PCI (inclui a de 2013)</a><a href="https://www.pciconcursos.com.br/provas/fundatec" target="_blank" rel="noopener">🔗 Provas da FUNDATEC no PCI</a><a href="https://irga.rs.gov.br/concursos-publicos-processos-seletivos" target="_blank" rel="noopener">🔗 Concursos no site do IRGA</a><a href="https://www.fundatec.org.br" target="_blank" rel="noopener">🔗 FUNDATEC</a></div></div>';
  }

  /* ================= painel Hoje: como foi a prova de 2013 ================= */
  function info2() {
    return '<div class="info2"><div class="card"><h2>Como foi a prova de 2013 (Técnico Superior Orizícola)</h2>' +
      '<div class="tw"><table><tr><th>Módulo</th><th>Disciplina</th><th>Questões</th><th>Tempo diário sugerido (~3 h)</th></tr>' +
      '<tr><td rowspan="4">Conhecimentos Gerais</td><td>Língua Portuguesa</td><td>10</td><td rowspan="4">30 min de Legislação + 40 min alternando Português, RLM e Informática</td></tr>' +
      '<tr><td>Legislação</td><td>10</td></tr><tr><td>Raciocínio Lógico</td><td>10</td></tr><tr><td>Informática</td><td>5</td></tr>' +
      '<tr><td>Conhecimentos Específicos</td><td>Agronomia (arroz irrigado e terras baixas)</td><td>35</td><td><b>1h40</b> (um ciclo de 90 min + revisões)</td></tr>' +
      '<tr><th colspan="2">Total</th><th>70</th><th>+ 10 min de revisão dos erros</th></tr></table></div>' +
      '<div class="box"><b>Aprovação (2013):</b> 50% das questões de Conhecimentos Gerais, <b>sem zerar nenhuma das quatro matérias</b>, e 50% de Específicos (peso ≈ 1,43 por questão).<br><b>Nota final:</b> objetiva × 87,5% + títulos × 12,5%. Títulos = experiência profissional de nível superior: 5 pontos por ano com arroz (pesquisa, extensão ou assistência técnica) ou 3 por ano em outras áreas ligadas ao cargo, até 10 anos (máximo de 50 pontos).<br><b>Desempate (nível superior):</b> idade (60 anos ou mais) → Específicos → Títulos → Português → Legislação → RLM → Informática → sorteio.</div>' +
      '<div class="box"><b>A prova de 2013 está no app:</b> 54 questões reais com o gabarito definitivo, no filtro <b>Reais FUNDATEC</b> de cada matéria, e a prova inteira, na ordem original, no <b>Simulado</b> (5 h, como em 2013).</div>' +
      '<p class="muted">Vagas em 2013: 53 para TSO — 17 em pesquisa (Estação Experimental, Cachoeirinha) e 36 em extensão rural nas seis regionais (Fronteira Oeste, Campanha, Depressão Central, Planície Costeira Interna, Planície Costeira Externa e Zona Sul); 40 h semanais; vencimento básico de R$ 4.300,00 (valor de 2013).</p></div>' +
      '<div class="card"><h2>Novo concurso</h2><div class="tw"><table>' +
      '<tr><td>Comissão do concurso</td><td>formada em 28/08/2026</td></tr><tr><td>Banca</td><td>a definir</td></tr><tr><td>Edital</td><td>não publicado</td></tr><tr><td>Data da prova</td><td>a definir — informe-a no Plano para ajustar as etapas</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="https://irga.rs.gov.br/concursos-publicos-processos-seletivos" target="_blank" rel="noopener">irga.rs.gov.br</a>. Quando o edital sair, confira o programa: ele pode trazer leis e conteúdos novos.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 8 etapas).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>revisões do dia</b> aqui no painel (mesmo dia, 1, 3, 7, 14 e 30 dias), respondendo sem consultar.</li><li>Use os <b>Quadros e fichas</b> para os prazos do Estatuto e os pares de conceitos do arroz.</li><li>Na reta final, faça <b>simulados de 70 questões</b>.</li></ol>' +
      '<p class="muted">O progresso do IRGA é separado do IMA/SC: troque de concurso no menu lateral.</p></div></div>';
  }

  /* ================= Português ================= */
  var port = cl(IMA.areas.port);
  port.qtd = 10;
  port.extras = (port.extras || []).map(function (x) { return /FURB/.test(x[0]) ? ['Provas da FUNDATEC (PCI)', 'https://www.pciconcursos.com.br/provas/fundatec'] : x; });
  port.intro = '10 questões em 2013 (peso ≈ 1,43 cada), 3º critério de desempate. A FUNDATEC cobra <b>gramática aplicada a um texto com linhas numeradas</b>: lacunas no próprio texto, propostas de substituição de palavras, "quantas outras alterações seriam necessárias", acentuação pela mesma regra, letras × fonemas, o "que" e o "se", pontuação e vozes verbais. Comece pelo <b>Tópico 0</b> e pelo texto de treino com linhas numeradas. Os tópicos 1 a 11 são os mesmos do material do IMA; onde aparece "FURB", é a banca do IMA: os conceitos valem igual.';
  port.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
  port.topicos[0] = { t: '0. Raio-X: como a FUNDATEC cobra Português', html: `
  <h3>Como é a prova</h3>
  <ul><li>Um texto longo (às vezes dois), com <b>linhas numeradas</b>. Quase todas as questões citam a linha: "na linha 12", "as lacunas das linhas 05, 09 e 19".</li>
  <li>Peso maior em <b>gramática aplicada ao texto</b> do que em interpretação pura. Em geral, 2 ou 3 questões de compreensão e 7 ou 8 de língua.</li>
  <li>O programa de 2013 excluiu o Acordo Ortográfico de 1990, que ainda estava em transição. Hoje ele é obrigatório: estude hífen e acentuação pelas regras novas.</li></ul>
  <h3>Formatos recorrentes (e onde estudar)</h3>
  <div class="tw"><table><tr><th>Formato</th><th>Exemplo de enunciado</th><th>Tópico</th></tr>
  <tr><td>Lacunas no texto</td><td>"Assinale a alternativa que preenche, correta e respectivamente, as lacunas das linhas 05, 09 e 19." (há/a/à, porquês, mas/mais, mal/mau, s/z, x/ch, acentos)</td><td>5 e 9</td></tr>
  <tr><td>Propostas de substituição</td><td>"Considere as seguintes propostas de substituição de palavras do texto: I... II... III... Quais manteriam o sentido e a correção?"</td><td>4 e 11</td></tr>
  <tr><td>Contagem de alterações</td><td>"Caso 'a lavoura' fosse substituída por 'as lavouras', quantas outras alterações seriam necessárias para manter a correção?"</td><td>8</td></tr>
  <tr><td>Acentuação e fonologia</td><td>"Acentuadas pela mesma regra de..."; "tem mais letras do que fonemas"; dígrafos e encontros</td><td>5</td></tr>
  <tr><td>Classe e função de palavras</td><td>"O vocábulo 'que' da linha 13 tem função diferente da dos demais"; "se" apassivador × índice de indeterminação</td><td>6 e 7</td></tr>
  <tr><td>Pontuação</td><td>"Analise as afirmações sobre a pontuação do texto" / "a vírgula poderia ser retirada sem prejuízo?"</td><td>10</td></tr>
  <tr><td>Vozes verbais</td><td>"Ao transpor o trecho para a voz passiva, a forma verbal correta é..."</td><td>7</td></tr>
  <tr><td>Interpretação</td><td>"Segundo o texto... Quais estão corretas?" (Apenas I / Apenas II e III...)</td><td>1</td></tr></table></div>
  <h3>Técnicas que funcionam</h3>
  <ul><li>Em cada questão, volte à linha citada e leia o <b>período inteiro</b>: concordância e pontuação dependem do que vem antes e depois.</li>
  <li><b>Substituição:</b> passe cada proposta por três filtros — sentido (o conectivo tem o mesmo valor?), regência e concordância (a palavra nova exige preposição ou outra flexão?) e correção (crase, colocação pronominal).</li>
  <li><b>Contagem de alterações:</b> reescreva o trecho com a troca e conte só o que muda por obrigação (artigos, adjetivos, particípios e verbos que concordam). Não conte a própria palavra trocada.</li>
  <li><b>"Que" e "se":</b> pronome relativo (dá para trocar por "o qual"), conjunção integrante (oração substituível por "isso"), comparativa ("mais... que"), consecutiva ("tão... que"); "se" apassivador (verbo transitivo direto, concorda com o sujeito) × índice de indeterminação (VTI ou VI, verbo no singular).</li>
  <li>Em V/F e "Quais estão corretas?", decida primeiro o item mais fácil e corte alternativas.</li></ul>
  <div class="box">Nas questões desta área há dois textos com linhas numeradas: um <b>texto de treino</b> (sobre a lavoura de arroz), com 10 questões autorais no formato da FUNDATEC, e o <b>texto da prova de 2013</b> ("Arroz integral reduz a gordura abdominal"), com as <b>10 questões reais</b> e o gabarito oficial — filtro <b>Reais FUNDATEC</b>. A prova inteira também pode ser refeita no <b>Simulado</b>.</div>`,
    links: [['Provas da FUNDATEC no PCI', 'https://www.pciconcursos.com.br/provas/fundatec'], ['Prova do IRGA 2013 no PCI', 'https://www.pciconcursos.com.br/provas/irga']] };

  DB.textos = cl(IMA.textos);
  var LN = function (n) { return '<span style="display:inline-block;min-width:2.1em;color:var(--mut,#888);font-size:.78em;font-variant-numeric:tabular-nums">' + String(n).padStart(2, '0') + '</span>'; };
  DB.textos.irga1 = '<p><b>Texto — Água, arroz e futuro nas terras baixas</b> (texto de treino, autoral)</p><p style="line-height:1.75">' + [
    'O Rio Grande do Sul responde, há décadas, por cerca de dois terços do arroz colhido',
    'no Brasil. Esse protagonismo não se explica apenas pela extensão das várzeas gaúchas:',
    'ele resulta de uma combinação entre pesquisa, assistência técnica e organização dos',
    'produtores, que permitiu elevar a produtividade média a patamares comparáveis aos dos',
    'países mais tecnificados. Ainda assim, a lavoura convive, ______ muito tempo, com',
    'desafios que nenhuma tecnologia isolada resolve.',
    'O primeiro deles é a água. Uma lavoura irrigada por inundação consome volumes',
    'expressivos, e a disponibilidade hídrica varia de ano para ano conforme o regime de',
    'chuvas. Em safras de estiagem, ______ barragens não chegam a encher, e o produtor precisa',
    'decidir quanto plantar antes mesmo de saber se terá água até o fim do ciclo. Por isso,',
    'técnicas que reduzem o desperdício — como o nivelamento do terreno, a manutenção das',
    'taipas e a entrada da água no momento certo — deixaram de ser opcionais.',
    'O segundo desafio é econômico. Os custos de produção subiram mais rápido que o preço',
    'pago pela saca, sobretudo nos anos em que fertilizantes e combustíveis dispararam.',
    'Muitos orizicultores passaram, então, a cultivar soja em rotação, estratégia que',
    'diversifica a renda e ajuda a controlar o arroz-vermelho, planta daninha da mesma',
    'espécie do arroz cultivado e, portanto, difícil de eliminar sem afetar a lavoura.',
    'Há, por fim, um desafio de conhecimento. Transformar resultados de pesquisa em prática',
    'exige diálogo: o técnico que chega ______ propriedade com respostas prontas tende',
    'a ser ouvido com desconfiança, ao passo que aquele que parte da realidade do produtor',
    'constrói soluções que permanecem. É nesse ponto que a extensão rural mostra seu valor.'
  ].map(function (l, i) { return LN(i + 1) + l; }).join('<br>') + '</p>';

  var B = 'irga1';
  [
    { top: 1, q: 'De acordo com o texto, analise as assertivas a seguir: I. O protagonismo gaúcho na produção de arroz se deve, sobretudo, à grande extensão das várzeas do Estado. II. A rotação com soja traz benefícios econômicos e também agronômicos à lavoura de arroz. III. O autor considera que a extensão rural é mais eficaz quando parte da realidade do produtor. Quais estão corretas?', o: ['Apenas I.', 'Apenas II.', 'Apenas I e III.', 'Apenas II e III.', 'I, II e III.'], a: 3, e: 'I está errada: o texto diz que o protagonismo "não se explica apenas pela extensão das várzeas" (l. 02) e o atribui à combinação de pesquisa, assistência técnica e organização. II está certa: a soja "diversifica a renda" (econômico) e "ajuda a controlar o arroz-vermelho" (agronômico) (l. 15–17). III está certa: o técnico que "parte da realidade do produtor constrói soluções que permanecem" (l. 20–21).' },
    { top: 9, q: 'Assinale a alternativa que preenche, correta e respectivamente, as lacunas das linhas 05, 09 e 19.', o: ['a – às – a', 'há – às – a', 'há – as – à', 'a – as – à', 'há – as – a'], a: 2, e: 'Linha 05: "há muito tempo" indica tempo decorrido (verbo haver = faz). Linha 09: "as barragens" é sujeito de "não chegam" — sujeito não leva preposição, logo não há crase. Linha 19: "chegar a" + "a propriedade" = "à propriedade" (crase: preposição exigida pelo verbo + artigo feminino).' },
    { top: 4, q: 'Considere as seguintes propostas de substituição de expressões do texto: I. "Ainda assim" (l. 05) por "Mesmo assim". II. "Por isso" (l. 10) por "Por conseguinte". III. "ao passo que" (l. 20) por "visto que". Quais propostas mantêm o sentido original do texto?', o: ['Apenas I.', 'Apenas III.', 'Apenas I e II.', 'Apenas II e III.', 'I, II e III.'], a: 2, e: 'I: "ainda assim" e "mesmo assim" são concessivas (apesar do que foi dito). II: "por isso" e "por conseguinte" são conclusivas. III: "ao passo que" marca contraste (oposição) entre o técnico que chega com respostas prontas e o que parte da realidade do produtor; "visto que" é causal e mudaria o sentido.' },
    { top: 8, q: 'Caso o segmento "Uma lavoura" (l. 07) fosse substituído por "Lavouras", quantas outras alterações seriam necessárias no período "Uma lavoura irrigada por inundação consome volumes expressivos" para manter a correção gramatical?', o: ['Nenhuma.', 'Uma.', 'Duas.', 'Três.', 'Quatro.'], a: 2, e: 'Ficaria: "Lavouras irrigadas por inundação consomem volumes expressivos". Mudam obrigatoriamente o particípio "irrigada" → "irrigadas" (concorda com o substantivo) e o verbo "consome" → "consomem" (concorda com o sujeito). "Volumes expressivos" não se altera. Total: duas.' },
    { top: 5, q: 'Assinale a alternativa em que todas as palavras são acentuadas pela mesma regra que justifica o acento em "hídrica" (l. 08).', o: ['água – várzeas – técnico', 'técnico – econômico – décadas', 'países – saúde – técnico', 'possível – hídrica – três', 'também – prática – água'], a: 1, e: '"Hídrica" é proparoxítona, e todas as proparoxítonas são acentuadas. Técnico, econômico e décadas também são proparoxítonas. "Água" e "várzeas" são paroxítonas terminadas em ditongo crescente; "países" e "saúde" levam acento pela regra do hiato (i e u tônicos); "possível", paroxítona terminada em -l; "três", monossílabo tônico terminado em -e(s); "também", oxítona terminada em -em.' },
    { top: 7, q: 'O vocábulo "que" exerce função diferente da dos demais na alternativa:', o: ['"que permitiu elevar a produtividade" (l. 04)', '"que nenhuma tecnologia isolada resolve" (l. 06)', '"que reduzem o desperdício" (l. 11)', '"mais rápido que o preço" (l. 13)', '"que chega" (l. 19)'], a: 3, e: 'Em "mais rápido que o preço" (l. 13), "que" é conjunção comparativa (mais... que). Nos demais casos, é pronome relativo: retoma um termo anterior e pode ser trocado por "o qual / a qual / os quais" (a combinação que..., desafios que..., técnicas que..., o técnico que...).' },
    { top: 10, q: 'Sobre a pontuação do texto, analise as afirmações, assinalando V, se verdadeiras, ou F, se falsas. ( ) Os travessões das linhas 11 e 12 isolam uma enumeração de exemplos e poderiam ser substituídos por parênteses sem prejuízo da correção. ( ) A vírgula depois de "produtores" (l. 04) poderia ser retirada sem alterar o sentido do período. ( ) A vírgula depois de "estiagem" (l. 09) separa um adjunto adverbial anteposto à oração. ( ) Os dois-pontos da linha 19 introduzem um desenvolvimento, uma explicação, do que se afirmou antes. A ordem correta de preenchimento dos parênteses, de cima para baixo, é:', o: ['V – F – V – V.', 'F – V – F – F.', 'V – V – V – F.', 'F – F – V – V.', 'V – F – F – V.'], a: 0, e: '1ª V: travessões duplos isolam termos intercalados e podem ser trocados por parênteses ou vírgulas. 2ª F: com a vírgula, a oração "que permitiu..." é explicativa e se refere à combinação inteira; sem ela, passaria a restringir "produtores", mudando o sentido. 3ª V: "Em safras de estiagem" é adjunto adverbial deslocado para o início. 4ª V: depois dos dois-pontos o autor explica por que transformar pesquisa em prática "exige diálogo".' },
    { top: 7, q: 'Ao se transpor para a voz passiva analítica a oração "Uma lavoura irrigada por inundação consome volumes expressivos" (l. 07–08), mantendo o tempo verbal, obtém-se:', o: ['Volumes expressivos foram consumidos por uma lavoura irrigada por inundação.', 'Volumes expressivos são consumidos por uma lavoura irrigada por inundação.', 'Consomem-se volumes expressivos por uma lavoura irrigada por inundação.', 'Volumes expressivos estão sendo consumidos por uma lavoura irrigada por inundação.', 'Volumes expressivos seriam consumidos por uma lavoura irrigada por inundação.'], a: 1, e: 'Na passiva analítica, o objeto direto ("volumes expressivos") vira sujeito, e o verbo fica ser + particípio, no mesmo tempo do original: "consome" (presente do indicativo) → "são consumidos". "Foram" é pretérito; "estão sendo" muda o aspecto; "seriam" é futuro do pretérito; "consomem-se" é passiva sintética, que a norma-padrão não costuma usar com agente expresso.' },
    { top: 11, q: 'As palavras "patamares" (l. 04) e "expressivos" (l. 08) poderiam ser substituídas, sem alteração de sentido, respectivamente, por:', o: ['degraus – expressos', 'níveis – significativos', 'limites – exagerados', 'recordes – evidentes', 'objetivos – visíveis'], a: 1, e: 'No contexto, "patamares" são níveis (de produtividade) e "volumes expressivos" são volumes grandes, significativos. "Expressos" (rápidos ou explícitos), "exagerados", "recordes" e "objetivos" mudam o sentido.' },
    { top: 5, q: 'Assinale a alternativa que apresenta palavra do texto com número de letras MAIOR que o de fonemas.', o: ['água', 'taipas', 'chuvas', 'várzeas', 'solo'], a: 2, e: '"Chuvas" tem 6 letras e 5 fonemas, porque "ch" é dígrafo (duas letras, um som: /x/). Água (a-g-u-a), taipas (t-a-i-p-a-s), várzeas (v-a-r-z-e-a-s) e solo têm o mesmo número de letras e fonemas: em "água" e "taipas", o u e o i são semivogais, que também são fonemas.' }
  ].forEach(function (q) { q.base = B; if (/^(Apenas|I, II|[VF] –|\d –)/.test(q.o[0])) q.fix = 1; port.questoes.push(q); });
  DB.add(port);

  /* ================= Raciocínio Lógico ================= */
  var rlm = cl(IMA.areas.rlm);
  rlm.qtd = 10;
  rlm.nome = 'Raciocínio Lógico';
  rlm.intro = '10 questões em 2013, 6º critério de desempate. O programa da FUNDATEC é dividido em <b>lógica formal</b> (proposições, conectivos — inclusive a disjunção exclusiva —, tabelas-verdade, tautologia, contradição e contingência, implicação e equivalência, leis de De Morgan, argumentos e diagramas) e <b>lógica informal</b> (verdades e mentiras, relacionamento de objetos, sequências numéricas e sucessões de palavras, aritmética básica). Comece pelo <b>Tópico 0</b>; o Tópico 9 é exclusivo do IRGA. Os tópicos 1 a 8 vêm do material do IMA.';
  rlm.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
  rlm.topicos[0] = { t: '0. Raio-X: como a FUNDATEC cobra Raciocínio Lógico', html: `
  <h3>O que o programa pede</h3>
  <div class="tw"><table><tr><th>Bloco</th><th>Itens do edital de 2013</th><th>Tópico</th></tr>
  <tr><td>Lógica formal</td><td>Proposição; proposições abertas (de 1ª e 2ª ordem) e categóricas (quantificadores); conectivos e operações (negação, conjunção, disjunção inclusiva e exclusiva, condicional, bicondicional); tabelas-verdade; linguagem corrente × simbólica</td><td>1</td></tr>
  <tr><td>Álgebra das proposições</td><td>Tautologia, contradição e contingência; implicação e equivalência lógica; propriedades comutativa e distributiva; leis de De Morgan</td><td>1 e 2</td></tr>
  <tr><td>Argumentos</td><td>Argumentos dedutivos e categóricos; validade por tabela-verdade ou diagramas</td><td>3</td></tr>
  <tr><td>Lógica informal</td><td>Verdades e mentiras; relacionamento de objetos; sequências numéricas; sucessões de palavras; raciocínio simples e aritmética básica</td><td>9, 8 e 4 a 7</td></tr></table></div>
  <h3>Resumo que resolve a maioria das questões</h3>
  <div class="tw"><table><tr><th>Conectivo</th><th>Símbolo</th><th>Só é falso quando...</th><th>Negação</th></tr>
  <tr><td>e (conjunção)</td><td>p ∧ q</td><td>qualquer um for F (só é V com os dois V)</td><td>~p ∨ ~q</td></tr>
  <tr><td>ou (disjunção inclusiva)</td><td>p ∨ q</td><td>os dois forem F</td><td>~p ∧ ~q</td></tr>
  <tr><td>ou... ou... (exclusiva)</td><td>p ⊻ q</td><td>os dois tiverem o mesmo valor</td><td>p ↔ q</td></tr>
  <tr><td>se... então (condicional)</td><td>p → q</td><td>p for V e q for F ("Vera Fischer")</td><td>p ∧ ~q</td></tr>
  <tr><td>se e somente se</td><td>p ↔ q</td><td>os valores forem diferentes</td><td>p ⊻ q</td></tr></table></div>
  <ul><li>Número de linhas da tabela-verdade: <b>2<sup>n</sup></b>, com n proposições simples distintas.</li>
  <li>Equivalências da condicional: <b>p → q ≡ ~q → ~p</b> (contrapositiva) <b>≡ ~p ∨ q</b>. A recíproca (q → p) e a inversa (~p → ~q) <b>não</b> são equivalentes.</li>
  <li><b>De Morgan:</b> ~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q.</li>
  <li><b>Quantificadores:</b> a negação de "Todo A é B" é "Algum A não é B"; a de "Nenhum A é B" é "Algum A é B"; a de "Algum A é B" é "Nenhum A é B".</li>
  <li><b>Tautologia:</b> sempre V (ex.: p ∨ ~p; (p ∧ q) → p). <b>Contradição:</b> sempre F (p ∧ ~p). <b>Contingência:</b> depende dos valores.</li>
  <li><b>Proposição aberta</b> (sentença aberta) tem variável ("x + 2 > 5") e só vira proposição quando a variável recebe valor ou é quantificada. Na lógica de 1ª ordem, os quantificadores atuam sobre indivíduos; na de 2ª ordem, também sobre propriedades.</li>
  <li><b>Argumento válido:</b> se as premissas forem verdadeiras, a conclusão é obrigatoriamente verdadeira. Validade não depende de a conclusão ser verdadeira no mundo real.</li></ul>
  <div class="box">A FUNDATEC gosta de frases do cotidiano ("Se chove, então a barragem enche") e de pedir negação ou equivalência. Traduza para símbolos antes de olhar as alternativas.</div>`,
    links: [['Provas da FUNDATEC no PCI', 'https://www.pciconcursos.com.br/provas/fundatec']] };
  rlm.topicos.push({ t: '9. Lógica informal: verdades e mentiras, associação e sucessões', html: `
  <h3>Verdades e mentiras</h3>
  <ul><li><b>Método das hipóteses:</b> suponha que cada pessoa seja o culpado (ou o mentiroso) e conte quantas afirmações ficam verdadeiras. Fica a hipótese que bate com a condição do enunciado ("apenas um mente", "só um diz a verdade").</li>
  <li><b>Afirmações contraditórias</b> (uma nega a outra, como "Fui eu" × "Não foi ele"): exatamente uma delas é verdadeira. Comece por elas.</li>
  <li><b>Cavaleiros e valetes</b> (um sempre diz a verdade, o outro sempre mente): ninguém pode dizer "eu sou mentiroso"; se A diz "B é mentiroso", A e B são de tipos diferentes.</li></ul>
  <h3>Relacionamento de objetos (associação)</h3>
  <ul><li>Monte uma <b>tabela de dupla entrada</b> (pessoas × atributos). Marque ✗ nas impossibilidades e ✓ nas certezas; cada ✓ elimina a linha e a coluna.</li>
  <li>Comece pelas dicas afirmativas diretas ("Luís usa cultivo mínimo") e depois pelas que ligam dois atributos ("quem planta na Zona Sul usa pré-germinado").</li></ul>
  <h3>Ordenação (filas, posições)</h3>
  <ul><li>Desenhe uma linha com posições e encaixe primeiro as informações fixas ("o 1º", "o último"); depois, as relativas ("à frente de", "entre").</li></ul>
  <h3>Sequências e sucessões</h3>
  <ul><li><b>Números:</b> teste diferenças (2, 6, 12, 20, 30 → +4, +6, +8, +10), razões (×2, ×3), sequências intercaladas (posições ímpares e pares separadas), quadrados e cubos, n(n+1).</li>
  <li><b>Letras:</b> numere o alfabeto (A = 1 ... Z = 26). Desde o Acordo de 1990, K, W e Y fazem parte do alfabeto; o enunciado costuma dizer se devem ser consideradas.</li>
  <li><b>Palavras:</b> meses, dias da semana, notas musicais, letras iniciais (Um, Dois, Três → U, D, T...), número de letras.</li></ul>`,
    links: [['Videoaulas: verdades e mentiras', YT('raciocínio lógico verdades e mentiras FUNDATEC')], ['Videoaulas: associação lógica', YT('associação lógica tabela raciocínio lógico concurso')]] });
  [
    { top: 1, q: 'O número de linhas da tabela-verdade da proposição composta (P ∧ Q) → (R ∨ ~S) é:', o: ['4', '8', '16', '32', '64'], a: 2, e: 'Há 4 proposições simples distintas (P, Q, R e S); a negação ~S não cria proposição nova. Linhas = 2⁴ = 16.' },
    { top: 2, q: 'A negação da proposição "Se o produtor antecipar a irrigação, então a lavoura produzirá mais" é:', o: ['Se o produtor não antecipar a irrigação, então a lavoura não produzirá mais.', 'O produtor antecipa a irrigação e a lavoura não produz mais.', 'O produtor não antecipa a irrigação ou a lavoura produz mais.', 'Se a lavoura não produzir mais, então o produtor não antecipou a irrigação.', 'O produtor não antecipa a irrigação e a lavoura não produz mais.'], a: 1, e: 'A negação de p → q é p ∧ ~q: mantém-se a primeira parte e nega-se a segunda, ligando com "e". A alternativa com "Se a lavoura não produzir mais..." é a contrapositiva (equivalente, não negação); a com "ou" é a equivalência ~p ∨ q.' },
    { top: 2, q: 'Uma proposição logicamente equivalente a "Se chove, então a barragem enche" é:', o: ['Se a barragem enche, então chove.', 'Se não chove, então a barragem não enche.', 'Chove e a barragem não enche.', 'Se a barragem não enche, então não chove.', 'Chove ou a barragem enche.'], a: 3, e: 'p → q ≡ ~q → ~p (contrapositiva): "Se a barragem não enche, então não chove". Também seria equivalente "Não chove ou a barragem enche" (~p ∨ q), mas essa forma não está nas alternativas. A recíproca (q → p) e a inversa (~p → ~q) não são equivalentes; "chove e não enche" é a negação.' },
    { top: 3, q: 'A negação da proposição "Todos os técnicos da regional são agrônomos" é:', o: ['Nenhum técnico da regional é agrônomo.', 'Todos os técnicos da regional não são agrônomos.', 'Pelo menos um técnico da regional não é agrônomo.', 'Algum agrônomo não é técnico da regional.', 'Há técnicos da regional que são agrônomos.'], a: 2, e: 'Negação de "Todo A é B" = "Algum A não é B" (pelo menos um A não é B). "Nenhum" é o contrário (contrária), não a negação: as duas podem ser falsas ao mesmo tempo.' },
    { top: 1, q: 'Assinale a alternativa que apresenta uma tautologia.', o: ['p ∧ ~p', 'p → q', '(p ∧ q) → p', 'p ∨ q', 'p ↔ ~p'], a: 2, e: '(p ∧ q) → p só seria falsa se (p ∧ q) fosse V e p fosse F, o que é impossível: é sempre verdadeira (tautologia). p ∧ ~p e p ↔ ~p são contradições; p → q e p ∨ q são contingências.' },
    { top: 1, q: 'Considere as proposições p: "2 + 2 = 4"; q: "Porto Alegre é a capital do Rio Grande do Sul"; r: "5 é um número par". O valor lógico de (p ∧ r) ∨ (q → r) é:', o: ['verdadeiro, porque p é verdadeira.', 'verdadeiro, porque q → r é verdadeira.', 'falso, porque as duas partes da disjunção são falsas.', 'falso, porque p é falsa.', 'indeterminado, porque r é uma sentença aberta.'], a: 2, e: 'p = V, q = V, r = F. p ∧ r = V ∧ F = F. q → r = V → F = F. A disjunção F ∨ F = F.' },
    { top: 9, q: 'Três técnicos — Ana, Bruno e Carla — vistoriaram uma lavoura, e apenas um deles esqueceu a régua de nível no campo. Ana disse: "Fui eu". Bruno disse: "Não fui eu". Carla disse: "Foi a Ana". Sabendo que apenas um deles diz a verdade, quem esqueceu a régua?', o: ['Ana.', 'Bruno.', 'Carla.', 'Ana ou Bruno.', 'Não é possível determinar.'], a: 2, e: 'Teste as hipóteses. Se foi Ana: as três falam a verdade (3 verdades). Se foi Bruno: Ana mente, Bruno mente, Carla mente (0 verdades). Se foi Carla: Ana mente, Bruno diz a verdade, Carla mente (1 verdade) — é a única que bate com o enunciado. Quem disse a verdade foi Bruno.' },
    { top: 9, q: 'Luís, Marta e Pedro cultivam arroz em regiões diferentes (Fronteira Oeste, Campanha e Zona Sul) e usam sistemas diferentes (convencional, cultivo mínimo e pré-germinado). Sabe-se que: Marta não planta na Campanha e não usa o pré-germinado; quem planta na Zona Sul usa o pré-germinado; Luís usa o cultivo mínimo. É correto afirmar que:', o: ['Luís planta na Zona Sul.', 'Pedro usa o sistema convencional.', 'Marta planta na Fronteira Oeste e usa o sistema convencional.', 'Pedro planta na Campanha.', 'Marta usa o cultivo mínimo.'], a: 2, e: 'Luís usa cultivo mínimo, então não planta na Zona Sul (lá se usa pré-germinado). Marta não usa pré-germinado, então também não está na Zona Sul; e não está na Campanha: Marta → Fronteira Oeste. Sobra a Campanha para Luís e a Zona Sul para Pedro, que usa o pré-germinado. Marta fica com o convencional.' },
    { top: 9, q: 'Na sucessão JANEIRO, MARÇO, MAIO, JULHO, ..., o próximo termo é:', o: ['AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'JUNHO'], a: 1, e: 'Os meses saltam de dois em dois (1, 3, 5, 7, ...): o próximo é o 9º mês, setembro.' },
    { top: 9, q: 'O próximo termo da sequência 2, 6, 12, 20, 30, ... é:', o: ['36', '40', '42', '44', '48'], a: 2, e: 'As diferenças crescem de 2 em 2 (+4, +6, +8, +10); a próxima é +12: 30 + 12 = 42. Também se vê o padrão n(n + 1): 1·2, 2·3, 3·4, 4·5, 5·6, 6·7 = 42.' },
    { top: 9, q: 'Em uma fila, Ana está à frente de Bia; Eva está entre Ana e Bia; Caio está atrás de Bia e à frente de Davi. Considerando que essas são as cinco únicas pessoas da fila, quem ocupa a posição do meio?', o: ['Ana', 'Eva', 'Bia', 'Caio', 'Davi'], a: 2, e: 'Ordem: Ana, Eva, Bia, Caio, Davi. A posição do meio (3ª de 5) é de Bia.' },
    { top: 3, q: 'Considere as premissas: "Toda lavoura de arroz irrigado precisa de lâmina de água" e "Algumas lavouras do município não têm lâmina de água". Uma conclusão que torna o argumento válido é:', o: ['Nenhuma lavoura do município é de arroz irrigado.', 'Algumas lavouras do município não são de arroz irrigado.', 'Todas as lavouras do município são de sequeiro.', 'Algumas lavouras de arroz irrigado não têm lâmina de água.', 'Toda lavoura com lâmina de água é de arroz irrigado.'], a: 1, e: 'Se todo arroz irrigado tem lâmina, uma lavoura sem lâmina não pode ser de arroz irrigado. Como só "algumas" lavouras do município não têm lâmina, só se conclui que algumas não são de arroz irrigado. "Nenhuma" e "todas" extrapolam; a última inverte a premissa.' },
    { top: 1, q: 'A proposição "Ou o técnico vai à lavoura, ou o técnico fica no escritório" (disjunção exclusiva) é falsa quando:', o: ['o técnico vai à lavoura e não fica no escritório.', 'o técnico não vai à lavoura e fica no escritório.', 'as duas proposições simples são verdadeiras ou as duas são falsas.', 'apenas a primeira proposição simples é falsa.', 'apenas a segunda proposição simples é falsa.'], a: 2, e: 'A disjunção exclusiva (ou... ou...) é verdadeira quando exatamente uma das partes é verdadeira; é falsa quando as duas têm o mesmo valor (ambas V ou ambas F).' }
  ].forEach(function (q) { rlm.questoes.push(q); });
  DB.add(rlm);
})();
