/* Sefaz/RS — Auditor Fiscal da Receita Estadual (AFRE).
   Configuração do concurso (CF), plano de estudos com datas ajustáveis, Raio-X da FCC e as áreas de
   Português e Raciocínio Lógico (copiadas da base do IMA, com o Raio-X da FCC no tópico 0, a lógica
   informal do IRGA e dois tópicos novos: matemática financeira e estatística).
   O edital ainda não saiu: o material segue o programa de 2018 (Cebraspe) e a estrutura que a FCC
   propôs para a prova. O progresso da Sefaz fica separado (prefixo sefaz1_ no aparelho). */
(function () {
  var IMA = DBS.ima, IRGA = DBS.irga, cl = function (o) { return JSON.parse(JSON.stringify(o)); };

  /* ================= plano: 10 etapas; sem data de prova, 14 dias cada ================= */
  var ETAPAS = [
    { foco: 'Base do Direito Tributário e da Contabilidade', rot: 'Comece pelo que sustenta o resto: competência, princípios e imunidades (Tributário) e a lógica dos débitos e créditos (Contabilidade). Sem isso, ICMS e auditoria viram decoreba.', tarefas: [
      'Ler o Raio-X da banca: a FCC, a prova prevista e o que caiu em 2018',
      'Leg. 1 e 2: competência tributária, princípios e imunidades',
      'Cont. 1 e 2: estrutura conceitual, escrituração e operações com mercadorias',
      'Port. 0 e 1: como a FCC cobra Português + compreensão de texto',
      'RLM 0 e 1: como a FCC cobra RLM + proposições e tabela-verdade'] },
    { foco: 'Espécies tributárias, ICMS e demonstrações contábeis', rot: 'A regra-matriz do ICMS (CF e LC 87/96) é o centro da Legislação Estadual. Em Contabilidade, monte BP e DRE de cabeça.', tarefas: [
      'Leg. 3 e 4: tributo, espécies tributárias e legislação tributária (vigência, aplicação, interpretação)',
      'Esp. 1: ICMS — regra-matriz na Constituição e na LC 87/1996',
      'Cont. 3: Balanço Patrimonial e DRE (Lei 6.404/1976)',
      'Adm. 1 e 2: CF/88 — princípios, direitos e garantias; Administração Pública (arts. 37 a 41)',
      'Port. 2 e 4: tipos textuais, coesão e conectivos'] },
    { foco: 'Sujeição passiva, alíquotas do ICMS no RS e estoques', rot: 'Responsabilidade tributária (arts. 128 a 138 do CTN) é campeã de questões. No ICMS gaúcho, domine a base de cálculo "por dentro" e as alíquotas da Lei 8.820.', tarefas: [
      'Leg. 5 e 6: obrigação tributária, sujeição passiva e responsabilidade',
      'Esp. 2: ICMS — base de cálculo e alíquotas (Lei 8.820/1989)',
      'Cont. 4 e 5: DFC, DVA, DMPL e estoques (CPC 16)',
      'Inf. 1: bancos de dados relacionais e SQL',
      'RLM 2 e 3: equivalências, negações e argumentos',
      'Revisão de erros: refazer as questões erradas das etapas 1 e 2'] },
    { foco: 'Crédito tributário, créditos de ICMS e normas de auditoria', rot: 'Lançamento e as causas de suspensão, extinção e exclusão (CTN, arts. 142 a 182) são cobrados em quase toda prova fiscal.', tarefas: [
      'Leg. 7 e 8: lançamento; suspensão, extinção e exclusão do crédito tributário',
      'Esp. 3: ICMS — não cumulatividade, créditos e estornos',
      'Aud. 1 e 2: normas de auditoria, planejamento, materialidade e risco',
      'Priv. 1 e 2: Direito Civil — LINDB, pessoas, negócio jurídico, prescrição e decadência',
      'Port. 5 e 6: ortografia, acentuação e classes de palavras',
      'Fazer um simulado curto (40 questões)'] },
    { foco: 'Prescrição, substituição tributária e controle interno', rot: 'Decadência × prescrição (arts. 150, 173 e 174) e a substituição tributária do ICMS são as maiores fontes de erro: faça os quadros comparativos.', tarefas: [
      'Leg. 9 e 10: decadência, prescrição, garantias, privilégios e administração tributária',
      'Esp. 4: substituição tributária, DIFAL, CONFAZ e benefícios fiscais',
      'Cont. 6 e 7: imobilizado, intangível, impairment e provisões',
      'Aud. 3: controle interno (COSO) e segregação de funções',
      'Adm. 3, 4 e 5: regime jurídico-administrativo, organização administrativa e atos administrativos',
      'Inf. 2: BI, data warehouse, OLAP e mineração de dados'] },
    { foco: 'Obrigações acessórias, processo tributário estadual e evidência de auditoria', rot: 'O processo administrativo tributário do RS (Lei 6.537/1973) é a lei estadual mais cobrada depois do ICMS. Comece a treinar a discursiva.', tarefas: [
      'Esp. 5 e 8: obrigações acessórias, documentos fiscais e processo administrativo tributário (Lei 6.537/1973)',
      'Aud. 4 e 5: evidência, asserções, amostragem, fraude e continuidade',
      'Cont. 8: investimentos e equivalência patrimonial',
      'Priv. 4 e 5: Direito Empresarial — empresário, estabelecimento e sociedades',
      'Port. 7 e 8: sintaxe e concordância',
      'RLM 4 e 5: proporção, porcentagem e custos',
      'Discursiva: escrever uma resposta sobre responsabilidade tributária (roteiro no Raio-X da banca)'] },
    { foco: 'ITCD, IPVA, relatório de auditoria e licitações', rot: 'Feche os tributos estaduais (ITCD e IPVA) e o relatório do auditor. Primeiro simulado médio.', tarefas: [
      'Esp. 6 e 7: ITCD (Lei 8.821/1989) e IPVA (Lei 8.115/1985)',
      'Aud. 6: relatório do auditor — opinião modificada, ênfase e outros assuntos',
      'Cont. 9: análise das demonstrações contábeis',
      'Adm. 13 e 14: poderes administrativos, responsabilidade do Estado e licitações (Lei 14.133/2021)',
      'Inf. 3 e 4: segurança da informação, criptografia, redes e nuvem',
      'Priv. 3 e 6: contratos, responsabilidade civil, títulos de crédito e falência',
      'Fazer um simulado médio (80 questões)'] },
    { foco: 'Reforma tributária, auditoria fiscal e crimes tributários', rot: 'A transição do ICMS para o IBS (2026 a 2033) é tema novo e quase certo numa prova de 2027. Na auditoria fiscal, domine as presunções de omissão de receita.', tarefas: [
      'Leg. 11: reforma tributária — EC 132/2023 e LC 214/2025 (IBS, CBS e Imposto Seletivo)',
      'Esp. 9: transição do ICMS para o IBS e o que muda para o RS',
      'Aud. 7 e 8: auditoria fiscal (roteiros e presunções) e SPED',
      'Cont. 10: contabilidade de custos',
      'Priv. 7 e 8: Direito Penal — crimes contra a administração pública e contra a ordem tributária',
      'Port. 9 e 10: regência, crase, colocação pronominal e pontuação',
      'RLM 10 e 11: matemática financeira e estatística'] },
    { foco: 'Fechar o programa e treinar a discursiva', rot: 'Termine os tópicos que faltam e monte os quadros comparativos. Escreva duas respostas discursivas por semana, com tempo.', tarefas: [
      'Adm. 6, 7, 8 e 9: processo administrativo, orçamento, LAI e improbidade',
      'Adm. 15 e 16: Poderes, processo legislativo, controle de constitucionalidade e Estatuto do servidor do RS',
      'Inf. 5 e 6: programação, análise de dados, governança e LGPD',
      'Port. 3 e 11: funções da linguagem, figuras, semântica e reescrita',
      'RLM 6, 7, 8 e 9: estatística básica, contagem, sequências e lógica informal',
      'Montar os quadros comparativos e revisar as fichas de legislação',
      'Discursiva: duas respostas por semana (ICMS, CTN, contabilidade ou auditoria)'] },
    { foco: 'Reta final: revisão do núcleo e provas inteiras', rot: 'O núcleo do AFRE é ICMS, CTN, contabilidade e auditoria. Revise por ele e passe a fazer prova inteira, com tempo.', tarefas: [
      'Esp. 1, 2, 3, 4 e 8: revisão do ICMS e do processo tributário estadual',
      'Leg. 5, 6, 7, 8 e 9: revisão do CTN — sujeição passiva, crédito, decadência e prescrição',
      'Adm. 10, 11 e 12: LGPD, governo digital e ética',
      'Fazer dois simulados completos (160 questões, em dois dias)',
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
    ls: 'sefaz1_',
    monta: function (LS) {
      var c = LS.get('cfgp', {}) || {};
      var ini = okISO(c.ini) ? c.ini : '2027-01-04', pv = okISO(c.prova) ? c.prova : '';
      var plano = montaPlano(ini, pv);
      return {
        id: 'sefaz', app: 'estudos-sefaz', arq: 'estudos-sefaz-progresso.json', idb: 'estudos-sefaz', sigla: 'Sefaz/RS', ano: '2027',
        nomeApp: 'Estudos Sefaz/RS', cargo: 'Auditor Fiscal · Receita Estadual/RS', banca: 'FCC', pdf: 'plano-afre.pdf',
        prova: pv ? new Date(pv + 'T08:00:00-03:00') : null,
        provaTxt: pv ? 'Prova em ' + fmtBR(pv) : 'Prova: data a definir',
        sub: 'Auditor Fiscal da Receita Estadual (AFRE) · Sefaz/RS — concurso previsto com a FCC; último concurso: Cebraspe, 2018.',
        hero: pv ? 'Prova objetiva em ' + fmtBR(pv) : 'Concurso previsto — edital ainda não publicado',
        aprov: 'A nota mínima só sai no edital da FCC. Use 50% em cada bloco como referência e mire acima de 60% no total.',
        estiloQ: 'Estilo FCC: 5 alternativas (A a E), enunciado direto ("De acordo com o CTN, ..."), itens I, II e III com "Está correto o que se afirma em" e casos práticos com cálculo.',
        curto: { port: 'Português', rlm: 'Raciocínio Lógico', inf: 'Tecnologia da Informação', priv: 'Dir. Civil, Empresarial e Penal', adm: 'Dir. Constitucional e Administrativo', leg: 'Direito Tributário', cont: 'Contabilidade', esp: 'Legislação Tributária RS', aud: 'Auditoria' },
        sign: { Esp: 'Legislação Tributária RS', Leg: 'Direito Tributário', Cont: 'Contabilidade', Aud: 'Auditoria', Adm: 'Dir. Constitucional e Administrativo', Priv: 'Dir. Civil, Empresarial e Penal', Inf: 'Tecnologia da Informação' },
        icone: { esp: 'trib', leg: 'leg' },
        qtopKeep: ['port', 'rlm', 'adm'],
        prioTit: 'Prioridades de Legislação Tributária do RS',
        quadros: ['esp', 'leg', 'cont', 'aud', 'adm', 'priv'],
        sim: { prop: { port: 26, rlm: 20, inf: 26, priv: 28, adm: 20, leg: 30, cont: 30, esp: 40, aud: 40 }, tot: 260, seg: 180,
          gerais: ['port', 'rlm', 'inf', 'priv', 'adm'], esp: ['leg', 'cont', 'esp', 'aud'],
          minTxt: 'referência de 50% em cada bloco (a regra da FCC sai no edital)',
          txt: 'Sorteia questões de todas as áreas na <b>mesma proporção da prova de 2018</b> (Português 26, RLM 20, TI 26, Direito Civil/Empresarial/Penal 28, Constitucional e Administrativo 20, Tributário 30, Contabilidade 30, Legislação Tributária RS 40 e Auditoria 40), com tempo de referência de <b>3 min por questão</b>. A FCC deve fazer 80 questões de Conhecimentos Gerais e 80 de Específicos, em dois dias.',
          bts: [[40, 'Curto — 40 questões (2 h)'], [80, 'Médio — 80 questões (4 h)'], [160, 'Completo — 160 questões (8 h; faça em dois dias)']],
          real: [] },
        nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
        notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com regras, exceções, prazos e armadilhas. Acrescente o que aprender com os erros nas questões.',
        cicloEst: {
          ordem: ['cont', 'leg', 'adm', 'port', 'esp', 'aud', 'rlm', 'inf', 'priv'], alvo: 4, simMin: 80,
          peso: { cont: 4, leg: 4, esp: 4, aud: 4, adm: 3, port: 3, rlm: 3, inf: 3, priv: 3 },
          porque: 'Ordem sugerida: primeiro a base de toda prova fiscal (Contabilidade, Tributário, Constitucional e Administrativo, Português); depois as matérias de maior peso no AFRE (Legislação do RS e Auditoria, 40 pontos cada); por fim Raciocínio Lógico, TI e Direito Civil, Empresarial e Penal.',
          disc: '<b>Discursiva do AFRE:</b> na fase final, escreva uma questão discursiva por semana (ICMS, CTN, Contabilidade ou Auditoria), com tempo e limite de linhas, e confira com a lei.'
        },
        plano: plano,
        rotinaHTML: '<div class="rotina"><div><b>1h30</b><span>Bloco específico: um ciclo de 90 min de Tributário, Legislação do RS, Contabilidade ou Auditoria (alterne)</span></div><div><b>45 min</b><span>Bloco geral: Português, RLM, TI ou os Direitos (alterne)</span></div><div><b>30 min</b><span>Questões FCC do dia + revisão dos erros</span></div><div><b>1× por semana</b><span>Discursiva: uma resposta escrita à mão, com tempo</span></div></div>' +
          '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">Em 2018, 190 das 260 questões eram de matérias fiscais e jurídicas, e a Legislação Tributária do RS e a Auditoria tinham 40 questões cada. Por isso o bloco específico vem primeiro todos os dias. Prioridade dentro da Legislação Estadual: ICMS (regra-matriz, base de cálculo, créditos e substituição tributária) e o processo administrativo tributário.</p>',
        planoCfg: {
          html: function (P) {
            return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
              '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">O edital da Sefaz/RS ainda não saiu. O plano tem 10 etapas; sem data de prova, cada etapa dura 14 dias (cerca de 4 meses e meio). Quando a data for divulgada, informe-a aqui: as etapas são redistribuídas para terminar na véspera da prova (se houver pelo menos 50 dias).</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<button class="btn" id="pcOk">Salvar datas</button>' + (pv ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Tirar a data da prova</button>' : '') + '</div>' +
              (pv && dif(ini, pv) < 50 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 50 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize ICMS, CTN, Contabilidade e Auditoria.</p>' : '') + '</div>';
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
    return '<div class="card"><h2>🔎 Raio-X: o concurso da Sefaz/RS e a FCC</h2>' +
      '<p><b>Situação (dezembro de 2026):</b> a Secretaria da Fazenda contratou a <b>Fundação Carlos Chagas (FCC)</b> por dispensa de licitação (autorizada em 24/09/2026, publicada no Diário Oficial em 29/09/2026) para o concurso de <b>Auditor Fiscal da Receita Estadual (AFRE)</b> e <b>Analista Tributário da Receita Estadual (ATRE)</b>, o antigo Técnico Tributário. As notícias falam em <b>46 vagas</b> (29 de AFRE e 17 de ATRE). O edital ainda não foi publicado, e o novo governo, que assume em janeiro de 2027, indicou que vai reavaliar o quadro antes de lançá-lo: o mais provável é que o edital saia em 2027.</p>' +
      '<p><b>Prova prevista</b> (proposta divulgada pela imprensa especializada, a confirmar no edital): para AFRE, <b>80 questões objetivas de Conhecimentos Gerais</b>, <b>80 de Conhecimentos Específicos</b> e uma <b>prova discursiva com 3 questões</b> de Específicos, eliminatória e classificatória; para ATRE, 80 + 80 objetivas, sem discursiva. A aplicação pode ser em dois dias (sábado à tarde e domingo).</p>' +
      '<div class="warn"><b>Este material é uma projeção.</b> Ele segue o <b>programa de 2018</b> (Cebraspe), atualizado com as leis que mudaram depois — sobretudo a <b>reforma tributária</b> (EC 132/2023 e LC 214/2025) e as alterações do ICMS (LC 190/2022 e LC 194/2022). Quando o edital da FCC sair, confira o programa: matérias podem entrar, sair ou mudar de peso.</div></div>' +
      '<div class="card"><h2>Como foi a prova de 2018 (Cebraspe)</h2><div class="tw"><table><tr><th>Bloco</th><th>Disciplinas</th><th>Questões</th></tr>' +
      '<tr><td rowspan="4">I (5 h)</td><td>Língua Portuguesa</td><td>26</td></tr><tr><td>Direito Empresarial, Civil e Penal</td><td>28</td></tr><tr><td>Tecnologia da Informação</td><td>26</td></tr><tr><td>Matemática e Raciocínio Lógico</td><td>20</td></tr>' +
      '<tr><td rowspan="3">II (4 h)</td><td>Contabilidade</td><td>30</td></tr><tr><td>Direito Administrativo e Constitucional</td><td>20</td></tr><tr><td>Direito Tributário</td><td>30</td></tr>' +
      '<tr><td rowspan="2">III</td><td>Legislação Tributária Estadual (RS)</td><td>40</td></tr><tr><td>Auditoria Contábil e Fiscal</td><td>40</td></tr>' +
      '<tr><th colspan="2">Total</th><th>260 objetivas (5 alternativas)</th></tr></table></div>' +
      '<p class="muted">Em 2018 o cargo exigia nível superior em qualquer área. As áreas deste app seguem esses blocos; o simulado usa a mesma proporção.</p></div>' +
      '<div class="card"><h2>Formatos de questão da FCC</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Enunciado direto</b></td><td>"De acordo com o Código Tributário Nacional, ..." / "Nos termos da Lei nº 8.820/1989, ..." — a alternativa certa costuma ser a letra da lei, e as erradas trocam prazo, verbo ou exceção.</td><td>Fichas de legislação e os quadros de "termos trocados".</td></tr>' +
      '<tr><td><b>Itens I, II e III</b></td><td>"Considere as afirmações abaixo. (...) Está correto o que se afirma em" — alternativas "I, apenas.", "I e II, apenas.", "I, II e III."</td><td>Julgue primeiro o item de que tem certeza e corte alternativas.</td></tr>' +
      '<tr><td><b>Caso prático</b></td><td>"A empresa Alfa vendeu mercadorias... O valor do ICMS devido é" / "Em 31/12, a Cia. Beta apresentava..." — muito comum em Contabilidade, Auditoria e ICMS.</td><td>Escreva os lançamentos ou a conta antes de olhar as alternativas. A FCC coloca nas erradas os resultados de erros típicos (ICMS somado em vez de "por dentro", depreciação sem valor residual).</td></tr>' +
      '<tr><td><b>Lacunas</b></td><td>"Preenchem, correta e respectivamente, as lacunas" — comum em Português e em prazos de lei.</td><td>Use a lacuna mais fácil para cortar alternativas.</td></tr>' +
      '<tr><td><b>Jurisprudência</b></td><td>Súmulas e teses do STF e do STJ ("Segundo entendimento do STF, ...").</td><td>Os tópicos de Tributário e Penal trazem as súmulas mais cobradas.</td></tr></table></div></div>' +
      '<div class="card"><h2>A prova discursiva (só para AFRE)</h2><ul>' +
      '<li>Pela proposta, são <b>3 questões</b> sobre Conhecimentos Específicos, com caráter eliminatório e classificatório. O número de linhas e os critérios só saem no edital.</li>' +
      '<li><b>Roteiro de resposta:</b> (1) responda logo na primeira frase ao que foi perguntado; (2) dê o fundamento — artigo do CTN, da LC 87/96, da Lei 8.820, do CPC ou da NBC TA; (3) aplique ao caso, com o cálculo quando houver; (4) feche com uma conclusão curta. Responda a <b>todos os itens</b> do comando, na ordem pedida.</li>' +
      '<li><b>Temas prováveis:</b> responsabilidade tributária, decadência e prescrição, lançamento, base de cálculo e créditos do ICMS, substituição tributária, presunções de omissão de receita, provisões e estoques, opinião do auditor.</li>' +
      '<li><b>Treino:</b> uma resposta por semana a partir da etapa 6 e duas por semana a partir da etapa 9, escritas à mão e com tempo (cerca de 40 minutos cada).</li></ul></div>' +
      '<div class="card"><h2>Português, RLM e TI na FCC</h2><ul>' +
      '<li><b>Português</b>: textos longos e interpretação mais refinada que a das bancas regionais, com gramática aplicada ao texto (reescrita, pontuação, concordância, regência, crase e o valor dos conectivos). Veja o <b>Tópico 0 de Português</b>.</li>' +
      '<li><b>Raciocínio Lógico</b>: a FCC mistura lógica de argumentação, problemas aritméticos com enunciado longo, sequências, porcentagem e, nas provas fiscais, <b>matemática financeira</b> e <b>estatística</b> (Tópicos 10 e 11).</li>' +
      '<li><b>TI</b>: nas provas fiscais recentes, o foco saiu do Office e foi para <b>banco de dados e SQL, BI e mineração de dados, segurança e LGPD</b> e noções de programação e análise de dados.</li></ul>' +
      '<div class="box">As questões deste app são <b>autorais, no estilo da FCC</b>, com gabarito comentado. Português, RLM e Direito Constitucional e Administrativo reaproveitam o banco do IMA (bancas regionais, filtro <b>Outras bancas</b>). Para treinar com provas reais da FCC, use os links abaixo.</div>' +
      '<div class="links"><a href="https://www.pciconcursos.com.br/provas/fcc" target="_blank" rel="noopener">🔗 Provas da FCC no PCI</a><a href="https://www.pciconcursos.com.br/provas/auditor-fiscal" target="_blank" rel="noopener">🔗 Provas de Auditor Fiscal no PCI</a><a href="https://www.qconcursos.com" target="_blank" rel="noopener">🔗 Questões da FCC no Qconcursos</a><a href="https://receita.fazenda.rs.gov.br" target="_blank" rel="noopener">🔗 Receita Estadual do RS</a></div></div>';
  }

  /* ================= painel Hoje ================= */
  function info2() {
    return '<div class="info2"><div class="card"><h2>A prova do AFRE: 2018 e o que se espera da FCC</h2>' +
      '<div class="tw"><table><tr><th>Área</th><th>2018 (Cebraspe)</th><th>Tempo diário sugerido (~2h45)</th></tr>' +
      '<tr><td>Legislação Tributária do RS</td><td>40</td><td rowspan="4"><b>1h30</b>: um ciclo de 90 min por dia, alternando as quatro</td></tr>' +
      '<tr><td>Auditoria</td><td>40</td></tr><tr><td>Direito Tributário</td><td>30</td></tr><tr><td>Contabilidade</td><td>30</td></tr>' +
      '<tr><td>Direito Civil, Empresarial e Penal</td><td>28</td><td rowspan="5"><b>45 min</b>, alternando</td></tr>' +
      '<tr><td>Português</td><td>26</td></tr><tr><td>Tecnologia da Informação</td><td>26</td></tr><tr><td>Raciocínio Lógico e Matemática</td><td>20</td></tr><tr><td>Dir. Constitucional e Administrativo</td><td>20</td></tr>' +
      '<tr><th>Total</th><th>260</th><th>+ 30 min de questões e revisão</th></tr></table></div>' +
      '<div class="box"><b>FCC (proposta, a confirmar):</b> 80 questões de Conhecimentos Gerais + 80 de Conhecimentos Específicos + discursiva com 3 questões de Específicos. A divisão das matérias entre os dois blocos só sai no edital; neste app, Português, RLM, TI e os Direitos Civil, Empresarial, Penal, Constitucional e Administrativo estão em Gerais, e Tributário, Legislação do RS, Contabilidade e Auditoria em Específicos.</div>' +
      '<p class="muted">Remuneração inicial noticiada para AFRE: cerca de R$ 38 a 40 mil. Em 2018 o requisito era nível superior em qualquer área.</p></div>' +
      '<div class="card"><h2>Novo concurso</h2><div class="tw"><table>' +
      '<tr><td>Banca</td><td>FCC (contratada em setembro de 2026)</td></tr><tr><td>Vagas previstas</td><td>29 AFRE + 17 ATRE</td></tr><tr><td>Edital</td><td>não publicado — provável em 2027</td></tr><tr><td>Data da prova</td><td>a definir — informe-a no Plano para ajustar as etapas</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="https://receita.fazenda.rs.gov.br" target="_blank" rel="noopener">receita.fazenda.rs.gov.br</a> e no Diário Oficial do Estado.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 10 etapas).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>revisões do dia</b> aqui no painel (mesmo dia, 1, 3, 7, 14 e 30 dias), respondendo sem consultar.</li><li>Use os <b>Quadros e fichas</b> para os pares que a FCC troca (decadência × prescrição, provisão × passivo contingente, ressalva × adversa).</li><li>Na reta final, faça <b>simulados completos</b> e escreva discursivas com tempo.</li></ol>' +
      '<p class="muted">O progresso da Sefaz é separado do IMA/SC e do IRGA: troque de concurso no menu lateral.</p></div></div>';
  }

  /* helper: alternativas em lista (I, II...) ou numéricas ficam na ordem */
  var FX = function (q) { if (q.o.every(function (x) { return /^(I|II|III|IV|V)\b|^R\$|^\d/.test(x); })) q.fix = 1; return q; };
  window.FXsefaz = FX;

  /* ================= Português ================= */
  var port = cl(IMA.areas.port);
  port.qtd = 26;
  port.extras = (port.extras || []).map(function (x) { return /FURB/.test(x[0]) ? ['Provas da FCC (PCI)', 'https://www.pciconcursos.com.br/provas/fcc'] : x; });
  port.intro = '26 questões em 2018. A FCC cobra <b>interpretação de textos longos</b> (argumentativos e jornalísticos) e <b>gramática aplicada</b>: reescrita que mantém o sentido e a correção, pontuação, concordância, regência e crase, colocação pronominal e o valor semântico dos conectivos. Comece pelo <b>Tópico 0</b>. As questões vêm do banco do IMA (bancas regionais) e de textos de treino.';
  port.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
  port.topicos[0] = { t: '0. Raio-X: como a FCC cobra Português', html: `
  <h3>Como é a prova</h3>
  <ul><li>Dois ou três textos (crônica, artigo de opinião, ensaio, reportagem), com 4 a 8 questões cada. A FCC <b>não costuma numerar as linhas</b>: cita o trecho entre aspas e o parágrafo.</li>
  <li>Em provas fiscais, o equilíbrio é de cerca de um terço de interpretação e dois terços de gramática aplicada ao texto.</li></ul>
  <h3>Formatos recorrentes (e onde estudar)</h3>
  <div class="tw"><table><tr><th>Formato</th><th>Exemplo de enunciado</th><th>Tópico</th></tr>
  <tr><td>Interpretação e inferência</td><td>"Depreende-se corretamente do texto que..."; "O autor defende que..."</td><td>1</td></tr>
  <tr><td>Reescrita</td><td>"Mantendo-se a correção e, em linhas gerais, o sentido, o trecho ... pode ser reescrito como:"</td><td>4, 7 e 11</td></tr>
  <tr><td>Valor do conectivo</td><td>"O elemento sublinhado expressa ideia de: concessão / causa / conclusão / finalidade"</td><td>4</td></tr>
  <tr><td>Concordância</td><td>"O verbo flexionado no plural para concordar com o termo sublinhado é..."; "haver" e "fazer" impessoais</td><td>8</td></tr>
  <tr><td>Regência e crase</td><td>"O sinal indicativo de crase deve ser empregado em..."; verbos como assistir, visar, aspirar, implicar, preferir</td><td>9</td></tr>
  <tr><td>Pronomes</td><td>"Substituindo-se o termo sublinhado por um pronome, tem-se:" (lo, la, lhe; próclise e ênclise)</td><td>6 e 9</td></tr>
  <tr><td>Pontuação</td><td>"Está plenamente correta a pontuação de:"; vírgula antes de oração adjetiva explicativa × restritiva</td><td>10</td></tr>
  <tr><td>Vozes verbais</td><td>"Transpondo-se para a voz passiva, a forma verbal resultante será:"</td><td>7</td></tr></table></div>
  <h3>Técnicas que funcionam</h3>
  <ul><li><b>Reescrita:</b> confira três filtros — sentido (o conectivo novo tem o mesmo valor?), correção (concordância, regência, crase, pontuação) e paralelismo. A alternativa errada da FCC costuma trocar uma concessiva por uma adversativa com outra relação de sentido, ou deslocar uma vírgula entre sujeito e verbo.</li>
  <li><b>Substituição por pronome:</b> objeto direto vira o/a/os/as (ou lo/la depois de verbo terminado em r, s, z; no/na depois de som nasal); objeto indireto vira lhe.</li>
  <li><b>Voz passiva:</b> o verbo "ser" vai para o mesmo tempo e modo do verbo da ativa ("adotara" → "fora adotado"; "tem adotado" → "tem sido adotado").</li>
  <li>Em interpretação, desconfie de alternativas com generalizações ("sempre", "todos", "exclusivamente") que o texto não autoriza.</li></ul>
  <div class="box">A FCC é a banca dos tribunais e das secretarias de Fazenda (SP, PE, BA, GO, MA, AP...). Provas recentes de Auditor Fiscal da FCC estão no PCI e no Qconcursos.</div>`,
    links: [['Provas da FCC no PCI', 'https://www.pciconcursos.com.br/provas/fcc'], ['Videoaulas: Português FCC', YT('português FCC reescrita concurso')]] };
  var B = 'sefaz1';
  DB.textos = cl(IMA.textos);
  DB.textos[B] = '<p><b>Texto — O imposto que ninguém vê</b> (texto de treino, autoral)</p>' +
    '<p>Poucos tributos são tão presentes na vida do cidadão quanto o ICMS, e poucos são tão invisíveis. Embutido no preço do pão, da conta de luz e do combustível, ele raramente aparece de forma destacada para quem paga — embora a lei exija que o valor aproximado dos tributos conste do cupom fiscal. Essa invisibilidade tem consequências: quem não percebe o imposto dificilmente cobra do Estado o uso que dele se faz.</p>' +
    '<p>Para as administrações tributárias, o desafio é outro. Ainda que a nota fiscal eletrônica tenha transformado a fiscalização, permitindo cruzar milhões de documentos em poucos minutos, a complexidade das regras continua a abrir espaço para o planejamento agressivo e para a sonegação. Não por acaso, a reforma tributária aprovada em 2023 promete substituir esse emaranhado por um imposto de base ampla, cobrado no destino e com crédito amplo.</p>' +
    '<p>A transição, contudo, será longa. Entre 2029 e 2032, o ICMS será reduzido gradualmente, enquanto o novo imposto ganha espaço; somente em 2033 o sistema antigo deixará de existir. Durante esse período, auditores e contribuintes conviverão com dois modelos ao mesmo tempo, o que exigirá, mais do que nunca, conhecimento técnico e diálogo.</p>';
  [
    { top: 1, q: 'Depreende-se corretamente do texto que', o: ['a invisibilidade do ICMS decorre da ausência de qualquer exigência legal de informar o valor do tributo ao consumidor.', 'a nota fiscal eletrônica eliminou a sonegação, ao permitir o cruzamento de milhões de documentos.', 'a percepção do imposto pelo cidadão está relacionada à disposição de fiscalizar o uso dos recursos públicos.', 'a reforma tributária extinguirá o ICMS imediatamente após a sua aprovação.', 'o planejamento agressivo é consequência exclusiva da nota fiscal eletrônica.'], a: 2, e: 'O 1º parágrafo conclui que "quem não percebe o imposto dificilmente cobra do Estado o uso que dele se faz" — logo, perceber o imposto está ligado a fiscalizar seu uso. As demais contrariam o texto: a lei exige o valor aproximado no cupom; a NF-e "transformou" a fiscalização, mas a complexidade ainda abre espaço à sonegação; o ICMS só deixa de existir em 2033; e o planejamento agressivo é atribuído à complexidade das regras.' },
    { top: 4, q: 'No segundo parágrafo, o segmento "Ainda que a nota fiscal eletrônica tenha transformado a fiscalização" expressa, em relação à oração principal, ideia de', o: ['causa.', 'concessão.', 'condição.', 'finalidade.', 'conformidade.'], a: 1, e: '"Ainda que" é conjunção concessiva: admite um fato (a NF-e transformou a fiscalização) que não impede o da oração principal (a complexidade continua a abrir espaço à sonegação). Equivale a "embora", "mesmo que", "conquanto".' },
    { top: 4, q: 'Mantendo-se a correção e o sentido, o segmento "A transição, contudo, será longa" pode ser reescrito como:', o: ['A transição, portanto, será longa.', 'A transição, entretanto, será longa.', 'A transição, porquanto, será longa.', 'A transição, conforme, será longa.', 'A transição, logo, será longa.'], a: 1, e: '"Contudo" é adversativo, como "entretanto", "todavia", "no entanto". "Portanto" e "logo" são conclusivos; "porquanto" é causal; "conforme" é conformativo e não funciona isolado entre vírgulas.' },
    { top: 7, q: 'Transpondo-se para a voz passiva o segmento "a nota fiscal eletrônica tenha transformado a fiscalização", a forma verbal resultante será:', o: ['tenha sido transformada', 'foi transformada', 'tinha sido transformada', 'seja transformada', 'teria sido transformada'], a: 0, e: '"Tenha transformado" é o pretérito perfeito composto do subjuntivo. Na passiva analítica, o verbo "ser" assume o mesmo tempo e modo ("tenha sido") e o particípio concorda com o novo sujeito, "a fiscalização": "Ainda que a fiscalização tenha sido transformada pela nota fiscal eletrônica".' },
    { top: 8, q: 'Considerando-se o assunto do texto, a frase em que a concordância verbal está plenamente correta é:', o: ['Fazem dez anos que a nota fiscal eletrônica transformou a fiscalização.', 'Haviam muitos desafios para as administrações tributárias.', 'Cada um dos contribuintes conviverão com dois modelos.', 'Devem existir, durante a transição, regras para os dois modelos.', 'Ainda falta, para o fim da transição, muitos anos.'], a: 3, e: '"Devem existir regras": "existir" é pessoal e concorda com o sujeito "regras"; o auxiliar "devem" vai para o plural. Nas outras: "fazer" indicando tempo é impessoal ("Faz dez anos"); "haver" no sentido de existir é impessoal ("Havia muitos desafios"); "cada um dos" pede singular ("conviverá"); e "muitos anos" é sujeito posposto de "faltar" ("faltam muitos anos").' },
    { top: 10, q: 'Está plenamente correta a pontuação da seguinte frase, adaptada do texto:', o: ['A reforma tributária, aprovada em 2023 promete substituir esse emaranhado.', 'A reforma tributária aprovada em 2023, promete substituir esse emaranhado.', 'Durante esse período auditores, e contribuintes conviverão com dois modelos.', 'Entre 2029 e 2032, o ICMS será reduzido gradualmente, enquanto o novo imposto ganha espaço.', 'Embutido no preço do pão da conta de luz, e do combustível ele raramente aparece.'], a: 3, e: 'Na alternativa correta, a vírgula isola o adjunto adverbial deslocado ("Entre 2029 e 2032") e separa a oração adverbial ("enquanto..."). Nas outras: vírgula só de um lado do aposto/expressão explicativa; vírgula entre sujeito e verbo; vírgula separando os núcleos "auditores e contribuintes"; enumeração sem a vírgula entre "pão" e "da conta de luz".' }
  ].forEach(function (q) { q.base = B; FX(q); port.questoes.push(q); });
  DB.add(port);

  /* ================= Raciocínio Lógico e Matemática ================= */
  var rlm = cl(IMA.areas.rlm);
  rlm.qtd = 20;
  rlm.nome = 'Raciocínio Lógico e Matemática';
  rlm.intro = '20 questões em 2018 (Matemática e Raciocínio Lógico). A FCC mistura <b>lógica de argumentação</b> (equivalências, negações, verdades e mentiras), <b>problemas aritméticos</b> com enunciado longo (porcentagem, proporção, contagem) e, nas provas fiscais, <b>matemática financeira</b> (juros, descontos, taxas e amortização) e <b>estatística descritiva</b>. Comece pelo <b>Tópico 0</b>; os Tópicos 10 e 11 são exclusivos deste concurso.';
  rlm.questoes.forEach(function (q) { if (q.src && !q.outra) q.outra = 1; });
  rlm.topicos[0] = { t: '0. Raio-X: como a FCC cobra Raciocínio Lógico e Matemática', html: `
  <h3>O que mais cai</h3>
  <div class="tw"><table><tr><th>Bloco</th><th>Como aparece na FCC</th><th>Tópico</th></tr>
  <tr><td>Lógica proposicional</td><td>Negação de condicional e de "e/ou", equivalências (contrapositiva, De Morgan), "é verdade que..."</td><td>1 e 2</td></tr>
  <tr><td>Argumentação</td><td>Quantificadores (todo, algum, nenhum), diagramas, "conclui-se corretamente que"</td><td>3</td></tr>
  <tr><td>Lógica informal</td><td>Verdades e mentiras, associação (quem é quem), ordenação, calendário</td><td>9 e 8</td></tr>
  <tr><td>Aritmética aplicada</td><td>Porcentagem sucessiva, proporção, regra de três, divisão proporcional, problemas de idade e de trabalho</td><td>4 e 5</td></tr>
  <tr><td>Contagem e probabilidade</td><td>Princípio multiplicativo, combinação, probabilidade simples e condicional</td><td>7</td></tr>
  <tr><td>Matemática financeira</td><td>Juros simples e compostos, desconto, taxas equivalentes, nominal × efetiva, SAC × Price</td><td>10</td></tr>
  <tr><td>Estatística</td><td>Média, mediana, moda, variância, desvio-padrão, quartis e propriedades</td><td>6 e 11</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Traduza para símbolos antes de olhar as alternativas: "Se A, então B" → A → B; a negação é <b>A e não B</b>.</li>
  <li>Em porcentagens sucessivas, multiplique fatores: aumento de 20% seguido de desconto de 20% = 1,2 × 0,8 = 0,96 (queda de 4%).</li>
  <li>Em matemática financeira, a FCC costuma dar no enunciado os valores de (1 + i)ⁿ. Identifique se o regime é simples (linear) ou composto (exponencial) antes de calcular.</li>
  <li>Teste as alternativas quando o problema for de "descobrir o número" — é mais rápido do que montar a equação.</li></ul>`,
    links: [['Provas da FCC no PCI', 'https://www.pciconcursos.com.br/provas/fcc'], ['Videoaulas: RLM FCC', YT('raciocínio lógico FCC questões resolvidas')]] };
  /* tópico 9: lógica informal (do IRGA) */
  var irl = IRGA.areas.rlm, i9 = irl.topicos.findIndex(function (t) { return /^9\./.test(t.t); });
  if (i9 >= 0) {
    rlm.topicos.push(cl(irl.topicos[i9]));
    irl.questoes.filter(function (q) { return q.top === 9 && !q.src; }).forEach(function (q) { rlm.questoes.push(cl(q)); });
  }
  rlm.topicos.push({ t: '10. Matemática financeira: juros, descontos, taxas e amortização', html: `
  <h3>Juros simples × compostos</h3>
  <div class="tw"><table><tr><th></th><th>Simples</th><th>Compostos</th></tr>
  <tr><td>Montante</td><td>M = C (1 + i·n)</td><td>M = C (1 + i)ⁿ</td></tr>
  <tr><td>Crescimento</td><td>linear (progressão aritmética)</td><td>exponencial (progressão geométrica)</td></tr>
  <tr><td>Comparação</td><td colspan="2">Para <b>n &lt; 1</b> período, o simples rende mais; para <b>n = 1</b>, iguais; para <b>n &gt; 1</b>, o composto rende mais.</td></tr></table></div>
  <ul><li>Taxa e prazo sempre na <b>mesma unidade</b>. No regime simples, as taxas são <b>proporcionais</b> (2% a.m. = 24% a.a.); no composto, <b>equivalentes</b>: (1 + i<sub>a</sub>) = (1 + i<sub>m</sub>)¹².</li>
  <li><b>Taxa nominal × efetiva:</b> "24% ao ano capitalizados mensalmente" é nominal; a efetiva mensal é 24% ÷ 12 = 2% a.m., e a efetiva anual é 1,02¹² − 1 ≈ 26,82%.</li>
  <li><b>Taxa real</b> (descontada a inflação): (1 + i<sub>aparente</sub>) = (1 + i<sub>real</sub>)(1 + inflação). Ex.: rendimento de 10% com inflação de 4% → real = 1,10/1,04 − 1 ≈ 5,77%.</li></ul>
  <h3>Descontos simples</h3>
  <div class="tw"><table><tr><th>Tipo</th><th>Fórmula</th><th>Base</th></tr>
  <tr><td>Comercial (por fora, bancário)</td><td>D = N·i·n; A = N (1 − i·n)</td><td>valor nominal (N)</td></tr>
  <tr><td>Racional (por dentro)</td><td>D = A·i·n; A = N ÷ (1 + i·n)</td><td>valor atual (A)</td></tr></table></div>
  <p>Com a mesma taxa e o mesmo prazo, o <b>desconto comercial é maior</b> que o racional. No regime composto, o desconto racional é A = N ÷ (1 + i)ⁿ.</p>
  <h3>Sistemas de amortização</h3>
  <div class="tw"><table><tr><th></th><th>SAC</th><th>Price (francês)</th></tr>
  <tr><td>Amortização</td><td><b>constante</b> (saldo ÷ n)</td><td>crescente</td></tr>
  <tr><td>Prestação</td><td>decrescente (cai sempre o mesmo valor)</td><td><b>constante</b></td></tr>
  <tr><td>Juros</td><td>decrescentes</td><td>decrescentes</td></tr>
  <tr><td>Total de juros pagos</td><td>menor</td><td>maior</td></tr></table></div>
  <ul><li>Em qualquer sistema: <b>prestação = amortização + juros</b>; juros do período = taxa × saldo devedor do início do período.</li>
  <li>No SAC, a 1ª prestação é a maior; no Price, a 1ª tem a maior parcela de juros e a menor de amortização.</li></ul>`,
    links: [['Videoaulas: matemática financeira para concursos', YT('matemática financeira concurso juros compostos SAC Price')]] });
  rlm.topicos.push({ t: '11. Estatística descritiva: dispersão, quartis e propriedades', html: `
  <h3>Medidas de posição</h3>
  <ul><li><b>Média</b> sente os valores extremos; <b>mediana</b> (valor central do rol) e <b>moda</b> (mais frequente) não. Em distribuição assimétrica à direita (cauda longa de valores altos): moda &lt; mediana &lt; média.</li>
  <li><b>Quartis:</b> Q1 deixa 25% abaixo, Q2 = mediana, Q3 deixa 75% abaixo. Amplitude interquartil = Q3 − Q1 (base do boxplot).</li></ul>
  <h3>Medidas de dispersão</h3>
  <ul><li><b>Amplitude</b> = maior − menor. <b>Variância</b> = média dos quadrados dos desvios em relação à média (populacional: divide por n; amostral: por n − 1). <b>Desvio-padrão</b> = √variância, na mesma unidade dos dados. <b>Coeficiente de variação</b> = desvio-padrão ÷ média (sem unidade; compara dispersões de grupos diferentes).</li></ul>
  <h3>Propriedades que a FCC cobra</h3>
  <div class="tw"><table><tr><th>Operação com todos os dados</th><th>Média</th><th>Desvio-padrão</th><th>Variância</th></tr>
  <tr><td>Somar uma constante k</td><td>+ k</td><td>não muda</td><td>não muda</td></tr>
  <tr><td>Multiplicar por k</td><td>× k</td><td>× |k|</td><td>× k²</td></tr></table></div>
  <ul><li>A soma dos desvios em relação à média é <b>zero</b>.</li>
  <li><b>Distribuição normal:</b> simétrica (média = mediana = moda); cerca de 68% dos dados a ±1 desvio-padrão, 95% a ±2 e 99,7% a ±3.</li></ul>`,
    links: [['Videoaulas: estatística para concursos', YT('estatística descritiva concurso desvio padrão variância quartis')]] });
  [
    { top: 10, q: 'Um capital de R$ 10.000,00 foi aplicado a juros compostos de 2% ao mês durante 3 meses. Considerando 1,02³ = 1,061208, o total de juros obtido foi de', o: ['R$ 600,00', 'R$ 606,00', 'R$ 612,08', 'R$ 620,00', 'R$ 640,00'], a: 2, e: 'M = 10.000 × 1,061208 = 10.612,08. Juros = 612,08. A alternativa de R$ 600,00 é o resultado em juros simples (10.000 × 0,02 × 3) — a armadilha clássica.' },
    { top: 10, q: 'Um título de valor nominal de R$ 5.000,00 foi descontado 3 meses antes do vencimento, com desconto comercial simples à taxa de 2% ao mês. O valor recebido foi de', o: ['R$ 4.700,00', 'R$ 4.716,98', 'R$ 4.750,00', 'R$ 4.800,00', 'R$ 4.900,00'], a: 0, e: 'Desconto comercial (por fora): D = N × i × n = 5.000 × 0,02 × 3 = 300. Valor atual = 4.700. O valor de R$ 4.716,98 seria o desconto racional (5.000 ÷ 1,06).' },
    { top: 10, q: 'Em um financiamento de R$ 120.000,00 pelo Sistema de Amortização Constante (SAC), em 12 prestações mensais, à taxa de 1% ao mês, o valor da segunda prestação é', o: ['R$ 10.000,00', 'R$ 10.900,00', 'R$ 11.000,00', 'R$ 11.100,00', 'R$ 11.200,00'], a: 3, e: 'Amortização = 120.000 ÷ 12 = 10.000 por mês. 1ª prestação: juros de 1% × 120.000 = 1.200 → 11.200. Depois dela, o saldo é 110.000; os juros do 2º mês são 1% × 110.000 = 1.100 → 2ª prestação = 10.000 + 1.100 = 11.100. No SAC, cada prestação cai 100 (1% de 10.000) em relação à anterior.' },
    { top: 10, q: 'Uma taxa nominal de 12% ao ano, com capitalização trimestral, corresponde a uma taxa efetiva anual de, aproximadamente,', o: ['12,00%', '12,36%', '12,55%', '12,68%', '13,00%'], a: 2, e: 'Taxa efetiva trimestral = 12% ÷ 4 = 3%. Efetiva anual = 1,03⁴ − 1 = 1,1255 − 1 ≈ 12,55%. (12,36% seria a capitalização semestral: 1,06² − 1; 12,68% a mensal: 1,01¹² − 1.)' },
    { top: 11, q: 'Os salários dos funcionários de uma empresa têm média de R$ 4.000,00 e desvio-padrão de R$ 800,00. Se todos receberem um aumento de 10% e, depois, um abono fixo de R$ 200,00, a nova média e o novo desvio-padrão serão, respectivamente,', o: ['R$ 4.600,00 e R$ 880,00', 'R$ 4.600,00 e R$ 1.080,00', 'R$ 4.400,00 e R$ 880,00', 'R$ 4.620,00 e R$ 880,00', 'R$ 4.600,00 e R$ 800,00'], a: 0, e: 'Multiplicar por 1,1 multiplica média e desvio-padrão por 1,1: 4.400 e 880. Somar 200 soma 200 à média (4.600) e não altera o desvio-padrão (880).' },
    { top: 11, q: 'Considere o conjunto de dados: 2, 3, 3, 5, 7, 10, 12. É correto afirmar que', o: ['a média é igual à mediana.', 'a moda é maior que a mediana.', 'a mediana é 5 e a média é 6.', 'a mediana é 7 e a moda é 3.', 'a média é menor que a moda.'], a: 2, e: 'Rol com 7 valores: a mediana é o 4º, 5. Média = (2+3+3+5+7+10+12) ÷ 7 = 42 ÷ 7 = 6. Moda = 3. Logo, moda (3) < mediana (5) < média (6): assimetria à direita.' }
  ].forEach(function (q) { FX(q); rlm.questoes.push(q); });
  DB.add(rlm);
})();
