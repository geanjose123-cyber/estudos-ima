/* Sefaz/RS — Analista Tributário da Receita Estadual (ATRE), antigo Técnico Tributário (TTRE).
   Configuração do concurso (CF), plano de estudos com datas ajustáveis, Raio-X da FCC e os ajudantes que os
   outros arquivos de data/atre usam para reaproveitar tópicos, questões e cartões do Sefaz (AFRE), do IRGA e do IMA.
   O edital ainda não saiu: o material segue o programa do concurso de 2018 (Cebraspe, cargo de Técnico Tributário)
   e a estrutura que a FCC propôs para a prova (80 + 80 objetivas, sem discursiva).
   O progresso do ATRE fica separado (prefixo atre1_ no aparelho). Este arquivo é carregado depois dos do Sefaz. */
(function () {
  var cl = function (o) { return JSON.parse(JSON.stringify(o)); };
  var FX = window.FXsefaz || function (q) { return q; };

  /* ================= ajudantes de reaproveitamento ================= */
  /* tópico de uma questão na área de origem (as do IMA de Administração Pública usam o campo "tema") */
  var TEMA_IMA = { 'CF/88: princípios fundamentais e direitos': 1, 'Administração Pública na CF (arts. 37 a 41)': 2, 'Atos administrativos': 5,
    'Processo administrativo: Lei 9.784/1999': 6, 'Orçamento público': 7, 'LAI: Lei 12.527/2011': 8, 'Improbidade administrativa: Lei 8.429/1992': 9, 'LGPD: Lei 13.709/2018': 10 };
  var txt = function (q) { return (q.q + ' ' + q.o.join(' ')).replace(/<[^>]+>/g, ' '); };
  function topDe(conc, area, q) {
    if (q.top != null) return q.top;
    if (area !== 'adm' || !q.tema) return null;
    if (TEMA_IMA[q.tema]) return TEMA_IMA[q.tema];
    /* o enunciado é genérico: decide pela alternativa correta (organização → 4; regime e princípios → 3) */
    if (/^Regime jurídico/.test(q.tema)) return /administração (direta|indireta)|autarquia|fundaç|empresa pública|economia mista|desconcentra|descentraliza|órgão|agência|consórcio|entidade/i.test(String(q.o[q.a]).replace(/<[^>]+>/g, ' ')) ? 4 : 3;
    if (/^Ética/.test(q.tema)) return /inteligência artificial|governo digital|automaç|algorit|14\.129|digital/i.test(txt(q)) ? 11 : 12;
    return null;
  }
  var semBanca = function (c) { return !c.cmp && !/FURB|FUNDATEC/.test(c.f + c.v); };
  var renum = function (t, n) { return t.replace(/^\d+\./, n + '.'); };
  /* pega(área ATRE, nº novo, concurso de origem, área de origem, nº de origem[, opções])
     copia o tópico (renumerado), as questões dele (com top = nº novo) e os cartões.
     opções: titulo (novo título), troca ([[de, para]] no texto), html (acrescenta ao fim), filtro (questões),
     filtroC (cartões), so (só questões e cartões, sem o texto do tópico). */
  function pega(id, n, conc, area, m, op) {
    op = op || {};
    var S = DBS[conc], a = S.areas[area], ix = a.topicos.findIndex(function (t) { return parseInt(t.t, 10) === m; });
    if (ix < 0) throw new Error('ATRE: tópico ' + conc + '/' + area + ' ' + m + ' não encontrado');
    var t = cl(a.topicos[ix]); t.t = op.titulo ? n + '. ' + op.titulo : renum(t.t, n);
    if (op.troca) op.troca.forEach(function (r) { t.html = t.html.split(r[0]).join(r[1]); });
    if (op.html) t.html += op.html;
    var Q = a.questoes.filter(function (q) { return topDe(conc, area, q) === m && (!op.filtro || op.filtro(q)); }).map(function (q) {
      var c = cl(q); c.top = n; delete c.tema; if (c.src && !c.outra) c.outra = 1; return c;
    });
    var C = (S.flash || []).filter(function (c) { return c.ar === area && c.t === m && semBanca(c) && (!op.filtroC || op.filtroC(c)); }).map(function (c) { return { ar: id, t: n, f: c.f, v: c.v, ex: 0 }; });
    var A = DB.areas[id]; if (!op.so) A.topicos.push(t); Q.forEach(function (q) { A.questoes.push(q); });
    DB.flash = (DB.flash || []).concat(C);
    return t;
  }
  /* nova(área, tópico, questões, cartões): tópico escrito para o ATRE */
  function nova(id, t, Q, C) {
    var A = DB.areas[id], n = parseInt(t.t, 10); A.topicos.push(t);
    (Q || []).forEach(function (q) { q.top = n; A.questoes.push(FX(q)); });
    DB.flash = (DB.flash || []).concat((C || []).map(function (c) { return { ar: id, t: n, f: c[0], v: c[1], ex: 0 }; }));
  }
  /* mais(área, nº, questões, cartões): questões e cartões extras num tópico que já existe */
  function mais(id, n, Q, C) {
    var A = DB.areas[id];
    (Q || []).forEach(function (q) { q.top = n; A.questoes.push(FX(q)); });
    DB.flash = (DB.flash || []).concat((C || []).map(function (c) { return { ar: id, t: n, f: c[0], v: c[1], ex: 0 }; }));
  }
  /* área vazia, na ordem da prova; os tópicos entram pelos outros arquivos e são ordenados no fim (pod.js) */
  function area(o) { o.topicos = []; o.questoes = []; DB.add(o); return o; }
  window.ATRE = { cl: cl, FX: FX, pega: pega, nova: nova, mais: mais, area: area, topDe: topDe };
  DB.flash = [];

  /* ================= plano: 9 etapas; sem data de prova, 14 dias cada ================= */
  var ETAPAS = [
    { foco: 'Base do Direito Tributário, da Contabilidade e da Ética', rot: 'Comece pelo que sustenta o resto: competência e princípios (Tributário) e a lógica dos débitos e créditos (Contabilidade). Ética e Português entram desde o início porque somam 35 questões na prova da manhã.', tarefas: [
      'Ler o Raio-X da banca: o cargo de ATRE, a prova prevista pela FCC e a de 2018',
      'Leg. 1 e 2: competência tributária, princípios e imunidades',
      'Cont. 1 e 2: estrutura conceitual, escrituração e operações com mercadorias',
      'Ética 1: ética e moral, valores, cidadania e função pública',
      'Port. 0 e 1: como a FCC cobra Português + compreensão de texto',
      'RLM 0 e 1: como a FCC cobra Matemática e RLM + proposições e tabela-verdade'] },
    { foco: 'Espécies tributárias, ICMS e demonstrações contábeis', rot: 'A regra-matriz do ICMS (CF, Constituição do RS e LC 87/96) é o centro da Legislação Estadual. Em Contabilidade, monte BP e DRE de cabeça.', tarefas: [
      'Leg. 3 e 4: tributo, espécies tributárias e legislação tributária (vigência, aplicação, interpretação)',
      'Esp. 1 e 2: o sistema tributário na Constituição do RS e a regra-matriz do ICMS',
      'Cont. 3: Balanço Patrimonial e DRE (Lei 6.404/1976)',
      'Adm. 1 e 2: regime jurídico-administrativo, princípios e organização administrativa',
      'Port. 2 e 4: tipos textuais, coesão e conectivos'] },
    { foco: 'Sujeição passiva, alíquotas do ICMS e estoques', rot: 'Obrigação tributária e responsabilidade (CTN, arts. 113 a 138) são o coração do programa de Tributário do ATRE. No ICMS gaúcho, domine a base de cálculo "por dentro" e as alíquotas da Lei 8.820.', tarefas: [
      'Leg. 5 e 6: obrigação tributária, fato gerador, sujeição passiva e responsabilidade',
      'Esp. 3: ICMS — base de cálculo e alíquotas (Lei 8.820/1989)',
      'Cont. 4 e 5: DFC, DVA, DMPL e estoques (CPC 16)',
      'Inf. 1 e 2: hardware e software; segurança da informação',
      'RLM 2 e 3: equivalências, negações e argumentos',
      'Revisão de erros: refazer as questões erradas das etapas 1 e 2'] },
    { foco: 'Créditos e substituição tributária do ICMS, ativo não circulante e Constitucional', rot: 'Créditos, estornos e substituição tributária são as maiores fontes de erro no ICMS: faça os quadros comparativos. Em Constitucional, comece pela teoria e pelos direitos fundamentais.', tarefas: [
      'Esp. 4 e 5: ICMS — não cumulatividade e créditos; substituição tributária e DIFAL',
      'Cont. 6 e 7: imobilizado, intangível, impairment e provisões',
      'Const. 1 e 2: teoria da Constituição; princípios fundamentais, direitos e garantias',
      'Ética 2 e 3: Código de Ética do Executivo gaúcho (Decreto 45.746/2008) e a LAI',
      'Port. 5 e 6: ortografia, acentuação e classes de palavras',
      'Fazer um simulado curto (40 questões)'] },
    { foco: 'Obrigações acessórias, repartição das receitas e organização do Estado', rot: 'O ATRE lida no dia a dia com inscrição, documentos fiscais, livros e guias: o tópico de obrigações acessórias do ICMS vale mais para este cargo do que para o AFRE.', tarefas: [
      'Esp. 6: ICMS — obrigações acessórias, documentos fiscais e Simples Nacional',
      'Leg. 7: repartição das receitas tributárias e Simples Nacional (LC 123/2006)',
      'Adm. 3 e 4: poderes administrativos, responsabilidade civil do Estado e atos administrativos',
      'Const. 3 e 4: ações constitucionais e organização do Estado (competências)',
      'RLM 4 e 5: proporção, porcentagem e custos',
      'Inf. 3: internet, navegadores e correio eletrônico'] },
    { foco: 'IPVA, ITCD, investimentos e agentes públicos', rot: 'Feche os outros dois impostos estaduais. Em Administrativo, servidores públicos (CF, arts. 37 a 41) e serviços públicos. Primeiro simulado médio.', tarefas: [
      'Esp. 7 e 8: IPVA (Lei 8.115/1985) e ITCD (Lei 8.821/1989)',
      'Cont. 8 e 9: investimentos, equivalência patrimonial e análise das demonstrações',
      'Adm. 5 e 6: serviços públicos e bens públicos; agentes públicos na Constituição',
      'Const. 5: Poderes, processo legislativo e controle de constitucionalidade',
      'Port. 7 e 8: sintaxe e concordância',
      'Fazer um simulado médio (80 questões)'] },
    { foco: 'Taxas estaduais, custos, Estatuto do servidor e Constituição do RS', rot: 'As taxas estaduais e a Constituição do RS são matérias que quase ninguém estuda a fundo: são questões de diferença. A LC 10.098/1994 é a lei de pessoal do RS.', tarefas: [
      'Esp. 9: taxas estaduais — Taxa de Serviços Diversos (Lei 8.109/1985) e Taxa Única de Serviços Judiciais (Lei 14.634/2014)',
      'Cont. 10 e 11: custos; valor justo, AVP, instrumentos financeiros, receita e combinação de negócios',
      'Adm. 7, 8 e 9: Estatuto dos Servidores Civis do RS (LC 10.098/1994)',
      'Const. 6: Constituição do RS — Poderes Legislativo, Executivo e Judiciário',
      'Inf. 4 e 5: redes e nuvem; bancos de dados',
      'RLM 10 e 11: matemática financeira; equações, inequações, PA e PG'] },
    { foco: 'Direito Penal, transparência no RS e reforma tributária', rot: 'Penal no ATRE é pontual: aplicação da lei penal, teoria do crime e os crimes contra a fé pública e contra a administração. A transição do ICMS para o IBS (2026 a 2033) é tema provável num edital de 2027.', tarefas: [
      'Const. 7, 8 e 9: Direito Penal — teoria do crime, crimes contra a administração e contra a fé pública; improbidade',
      'Adm. 10 e 11: Lei Maria da Penha e igualdade racial (Lei 12.288/2010 e Lei RS 13.694/2011)',
      'Ética 4: transparência e controle no RS (Constituição do RS, art. 19; Leis 13.888/2011 e 13.596/2010)',
      'Leg. 8: reforma tributária — EC 132/2023 e LC 214/2025',
      'Esp. 10: transição do ICMS para o IBS',
      'Port. 9 e 10: regência, crase, colocação pronominal e pontuação',
      'RLM 12 e 13: matrizes, determinantes e sistemas; trigonometria e geometria plana'] },
    { foco: 'Reta final: revisão do núcleo e provas inteiras', rot: 'Revise pelo que mais pesa: Português e RLM (50 questões na manhã), ICMS, CTN e Contabilidade. Faça provas inteiras, com tempo, nas duas provas do mesmo dia.', tarefas: [
      'Port. 3 e 11: funções da linguagem, figuras, semântica e reescrita',
      'RLM 6, 7, 8 e 9: médias e gráficos, contagem, sequências e lógica informal',
      'Esp. 2, 3, 4 e 5: revisão do ICMS',
      'Leg. 5 e 6: revisão de obrigação e responsabilidade tributária',
      'Montar os quadros comparativos e revisar as fichas de legislação',
      'Fazer dois simulados completos (160 questões, 4 h por prova)',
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
    ls: 'atre1_',
    monta: function (LS) {
      var c = LS.get('cfgp', {}) || {};
      var ini = okISO(c.ini) ? c.ini : '2027-01-04', pv = okISO(c.prova) ? c.prova : '';
      var plano = montaPlano(ini, pv);
      return {
        id: 'atre', app: 'estudos-atre', arq: 'estudos-atre-progresso.json', idb: 'estudos-atre', sigla: 'ATRE/RS', ano: '2027',
        nomeApp: 'Estudos ATRE/RS', cargo: 'Analista Tributário · Receita Estadual/RS', banca: 'FCC', pdf: 'plano-atre.pdf',
        prova: pv ? new Date(pv + 'T08:00:00-03:00') : null,
        provaTxt: pv ? 'Prova em ' + fmtBR(pv) : 'Prova: data a definir',
        sub: 'Analista Tributário da Receita Estadual (ATRE, antigo Técnico Tributário) · Sefaz/RS — concurso previsto com a FCC; último concurso: Cebraspe, 2018.',
        hero: pv ? 'Provas objetivas em ' + fmtBR(pv) : 'Concurso previsto — edital ainda não publicado',
        aprov: 'Em 2018: pelo menos 50% em cada prova, 96 dos 160 pontos no conjunto e nenhuma disciplina zerada. A regra da FCC sai no edital.',
        estiloQ: 'Estilo FCC: 5 alternativas (A a E), enunciado direto ("De acordo com o CTN, ..."), itens I, II e III com "Está correto o que se afirma em" e casos práticos com cálculo.',
        curto: { port: 'Português', etica: 'Ética', inf: 'Tecnologia da Informação', rlm: 'Matemática e RLM', cont: 'Contabilidade', adm: 'Dir. Administrativo', const: 'Constitucional e Penal', leg: 'Direito Tributário', esp: 'Legislação Tributária RS' },
        sign: { Esp: 'Legislação Tributária RS', Leg: 'Direito Tributário', Cont: 'Contabilidade', Adm: 'Dir. Administrativo', Const: 'Dir. Constitucional e Penal', 'Ética': 'Ética na Administração Pública', Inf: 'Tecnologia da Informação', RLM: 'Matemática e RLM' },
        icone: { esp: 'trib', leg: 'leg', adm: 'adm' },
        prioTit: 'Prioridades de Legislação Tributária do RS',
        quadros: ['esp', 'leg', 'cont', 'adm', 'const', 'etica'],
        sim: { prop: { port: 25, etica: 10, inf: 20, rlm: 25, cont: 20, adm: 20, const: 20, leg: 10, esp: 10 }, tot: 160, seg: 180,
          gerais: ['port', 'etica', 'inf', 'rlm'], esp: ['cont', 'adm', 'const', 'leg', 'esp'],
          minTxt: 'referência de 2018: 50% em cada prova e 60% no total',
          txt: 'Sorteia questões de todas as áreas na <b>mesma proporção da prova de 2018</b>: na prova 1, Português 25, Ética 10, TI 20 e Matemática e RLM 25; na prova 2, Contabilidade 20, Dir. Administrativo 20, Dir. Constitucional e Penal 20 e Tributário com Legislação do RS 20 (aqui, 10 + 10). Tempo de referência: <b>3 min por questão</b> (4 h por prova de 80).',
          bts: [[40, 'Curto — 40 questões (2 h)'], [80, 'Médio — 80 questões (4 h)'], [160, 'Completo — 160 questões (8 h; as duas provas)']],
          real: [] },
        nSort: 20, cicloQ: 15, notaLbl: 'Meu resumo',
        notaPh: 'Meu resumo do tópico: de 5 a 10 linhas com regras, exceções, prazos e armadilhas. Acrescente o que aprender com os erros nas questões.',
        cicloEst: {
          ordem: ['cont', 'leg', 'const', 'adm', 'port', 'rlm', 'esp', 'inf', 'etica'], alvo: 4, simMin: 80,
          peso: { cont: 4, leg: 4, esp: 4, const: 3, adm: 3, port: 3, rlm: 3, inf: 3, etica: 2 },
          porque: 'Ordem sugerida para quem vem de outra área: primeiro as matérias fiscais e jurídicas, que são novas (Contabilidade e Tributário com 4 sessões por rodada, por serem as mais difíceis); Português e Matemática entram em seguida; a Legislação do RS (ICMS, IPVA, ITCD e taxas) vem depois do Tributário, que é a base dela.'
        },
        plano: plano,
        rotinaHTML: '<div class="rotina"><div><b>1h15</b><span>Bloco da prova 2: um ciclo de Contabilidade, Tributário/Legislação do RS ou Direito Administrativo, Constitucional e Penal (alterne)</span></div><div><b>1h</b><span>Bloco da prova 1: Português ou Matemática e RLM (alterne), com 15 min de Ética ou TI</span></div><div><b>30 min</b><span>Questões FCC do dia + revisão dos erros</span></div></div>' +
          '<p class="muted" style="font-size:.86rem;margin:.4em 0 0">No ATRE as duas provas pesam o mesmo (80 questões cada), e a prova 1 tem 50 questões de Português e Matemática: por isso o bloco geral é maior aqui do que no plano do AFRE. Não há discursiva.</p>',
        planoCfg: {
          html: function (P) {
            return '<div class="card mt-card" id="pcfg"><div class="kick">Datas do plano</div><h2>Início e data da prova</h2>' +
              '<p class="muted" style="font-size:.86rem;margin:.2em 0 .5em">O edital da Sefaz/RS ainda não saiu. O plano tem 9 etapas; sem data de prova, cada etapa dura 14 dias (cerca de 4 meses). Quando a data for divulgada, informe-a aqui: as etapas são redistribuídas para terminar na véspera da prova (se houver pelo menos 45 dias).</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Início do plano<input type="date" id="pcIni" value="' + ini + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<label style="display:flex;flex-direction:column;font-size:.82rem;gap:3px">Data da prova<input type="date" id="pcProva" value="' + pv + '" style="font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line,#ccc);background:var(--card);color:inherit"></label>' +
              '<button class="btn" id="pcOk">Salvar datas</button>' + (pv ? '<button class="btn" id="pcSem" style="background:var(--pri2);color:var(--pri)">Tirar a data da prova</button>' : '') + '</div>' +
              (pv && dif(ini, pv) < 45 ? '<p class="warn" style="margin-top:.6em">A prova está a menos de 45 dias do início: as etapas ficaram com 14 dias e o plano passa da data da prova. Priorize Português, RLM, ICMS, CTN e Contabilidade.</p>' : '') + '</div>';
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
    return '<div class="card"><h2>🔎 Raio-X: o concurso de ATRE e a FCC</h2>' +
      '<p><b>O cargo:</b> o <b>Analista Tributário da Receita Estadual (ATRE)</b> é o antigo <b>Técnico Tributário da Receita Estadual</b>, que teve o último concurso em 2018 (Cebraspe). Trabalha no apoio à fiscalização e à arrecadação: atendimento, cadastro, documentos e obrigações acessórias, cobrança e análise de processos.</p>' +
      '<p><b>Situação (dezembro de 2026):</b> a Secretaria da Fazenda contratou a <b>Fundação Carlos Chagas (FCC)</b> por dispensa de licitação (autorizada em 24/09/2026, publicada no Diário Oficial em 29/09/2026) para o concurso de AFRE e de ATRE. As notícias falam em <b>17 vagas de ATRE</b> (e 29 de AFRE). O edital ainda não foi publicado, e o novo governo, que assume em janeiro de 2027, indicou que vai reavaliar o quadro antes de lançá-lo: o mais provável é que o edital saia em 2027.</p>' +
      '<p><b>Prova prevista</b> (proposta divulgada pela imprensa especializada, a confirmar no edital): <b>80 questões objetivas de Conhecimentos Gerais</b> e <b>80 de Conhecimentos Específicos</b>, <b>sem prova discursiva</b> (a discursiva é só do AFRE).</p>' +
      '<div class="warn"><b>Este material é uma projeção.</b> Ele segue o <b>programa de Técnico Tributário de 2018</b>, atualizado com as leis que mudaram depois — sobretudo a <b>reforma tributária</b> (EC 132/2023 e LC 214/2025) e as alterações do ICMS (LC 190/2022 e LC 194/2022). Quando o edital da FCC sair, confira o programa: matérias podem entrar, sair ou mudar de peso.</div></div>' +
      '<div class="card"><h2>Como foi a prova de 2018 (Cebraspe)</h2><div class="tw"><table><tr><th>Prova</th><th>Disciplinas</th><th>Questões</th></tr>' +
      '<tr><td rowspan="4">P1 (manhã, 4 h)</td><td>Língua Portuguesa</td><td>25</td></tr><tr><td>Ética na Administração Pública</td><td>10</td></tr><tr><td>Tecnologia da Informação</td><td>20</td></tr><tr><td>Matemática e Raciocínio Lógico</td><td>25</td></tr>' +
      '<tr><td rowspan="4">P2 (tarde, 4 h)</td><td>Contabilidade Geral</td><td>20</td></tr><tr><td>Direito Administrativo</td><td>20</td></tr><tr><td>Direito Constitucional e Direito Penal</td><td>20</td></tr><tr><td>Direito Tributário e Legislação Tributária Estadual</td><td>20</td></tr>' +
      '<tr><th colspan="2">Total</th><th>160 objetivas (5 alternativas), no mesmo dia</th></tr></table></div>' +
      '<p><b>Aprovação em 2018:</b> pelo menos <b>50% em cada prova</b>, <b>96 dos 160 pontos</b> no conjunto e nenhuma disciplina zerada. Requisito: <b>nível superior em qualquer área</b>; 40 horas semanais.</p>' +
      '<p class="muted">Neste app, "Direito Tributário" e "Legislação Tributária RS" são áreas separadas (10 + 10 no simulado), e Ética virou área própria. O conteúdo de Português, RLM, Contabilidade, Tributário e ICMS é o mesmo do AFRE, com a profundidade do programa do técnico.</p></div>' +
      '<div class="card"><h2>ATRE × AFRE: o que muda</h2><div class="tw"><table><tr><th></th><th>ATRE</th><th>AFRE</th></tr>' +
      '<tr><td>Prova</td><td>160 objetivas</td><td>160 objetivas + discursiva (3 questões)</td></tr>' +
      '<tr><td>Matérias só deste cargo</td><td>Ética, Matemática (equações, matrizes, trigonometria, geometria), Constitucional e Penal, taxas estaduais</td><td>Auditoria, Direito Civil e Empresarial, processo tributário, estatística</td></tr>' +
      '<tr><td>Vagas noticiadas</td><td>17</td><td>29</td></tr>' +
      '<tr><td>Remuneração inicial noticiada</td><td>cerca de R$ 17 a 18 mil</td><td>cerca de R$ 38 a 40 mil</td></tr></table></div>' +
      '<p class="muted">Sem discursiva e com menos Auditoria e Direito, o ATRE costuma ter nota de corte mais alta: a disputa é decidida em Português, Matemática e nas matérias fiscais. Em 2018 a remuneração do técnico era de cerca de R$ 9.300 (parcela fixa + prêmio de produtividade); os valores atuais só saem no edital.</p></div>' +
      '<div class="card"><h2>Formatos de questão da FCC</h2><div class="tw"><table><tr><th>Formato</th><th>Como aparece</th><th>Como atacar</th></tr>' +
      '<tr><td><b>Enunciado direto</b></td><td>"De acordo com o Código Tributário Nacional, ..." / "Nos termos da Lei nº 8.820/1989, ..." — a alternativa certa costuma ser a letra da lei, e as erradas trocam prazo, verbo ou exceção.</td><td>Fichas de legislação e os quadros de "termos trocados".</td></tr>' +
      '<tr><td><b>Itens I, II e III</b></td><td>"Considere as afirmações abaixo. (...) Está correto o que se afirma em" — alternativas "I, apenas.", "I e II, apenas.", "I, II e III."</td><td>Julgue primeiro o item de que tem certeza e corte alternativas.</td></tr>' +
      '<tr><td><b>Caso prático</b></td><td>"A empresa Alfa vendeu mercadorias... O valor do ICMS devido é" / "Em 31/12, a Cia. Beta apresentava..." — comum em Contabilidade e ICMS.</td><td>Escreva os lançamentos ou a conta antes de olhar as alternativas.</td></tr>' +
      '<tr><td><b>Lacunas</b></td><td>"Preenchem, correta e respectivamente, as lacunas" — comum em Português e em prazos de lei.</td><td>Use a lacuna mais fácil para cortar alternativas.</td></tr>' +
      '<tr><td><b>Problema com enunciado longo</b></td><td>Matemática: idades, trabalho, porcentagens sucessivas, sistemas, juros — a FCC dá os valores de potências e logaritmos.</td><td>Monte a equação antes; teste as alternativas quando for mais rápido.</td></tr></table></div></div>' +
      '<div class="card"><h2>Português, Matemática, Ética e TI na FCC</h2><ul>' +
      '<li><b>Português</b> (25): textos longos e gramática aplicada ao texto (reescrita, pontuação, concordância, regência, crase e valor dos conectivos). Veja o <b>Tópico 0 de Português</b>.</li>' +
      '<li><b>Matemática e RLM</b> (25): o programa do técnico é mais "matemático" que o do auditor — além de lógica e aritmética, cai <b>equação, PA e PG, matrizes e sistemas, trigonometria, geometria plana e matemática financeira</b> (Tópicos 10 a 13).</li>' +
      '<li><b>Ética</b> (10): conceitos (ética × moral, valores, função pública), o <b>Código de Ética do Executivo gaúcho</b> (Decreto 45.746/2008), a <b>LAI</b> e as leis estaduais de transparência.</li>' +
      '<li><b>TI</b> (20): hardware e software, segurança, internet e redes, e <b>banco de dados</b> (conceitos e modelagem).</li></ul>' +
      '<div class="box">As questões deste app são <b>autorais, no estilo da FCC</b>, com gabarito comentado; parte vem do material do AFRE, do IRGA e do IMA (as de outras bancas aparecem no filtro <b>Outras bancas</b>). Para treinar com provas reais da FCC, use os links abaixo.</div>' +
      '<div class="links"><a href="https://www.pciconcursos.com.br/provas/fcc" target="_blank" rel="noopener">🔗 Provas da FCC no PCI</a><a href="https://www.qconcursos.com" target="_blank" rel="noopener">🔗 Questões da FCC no Qconcursos</a><a href="https://arquivos.qconcursos.com/regulamento/arquivo/17260/sefaz_rs_2018_tecnico_tributario-edital.pdf" target="_blank" rel="noopener">🔗 Edital de Técnico Tributário 2018</a><a href="https://receita.fazenda.rs.gov.br" target="_blank" rel="noopener">🔗 Receita Estadual do RS</a></div></div>';
  }

  /* ================= painel Hoje ================= */
  function info2() {
    return '<div class="info2"><div class="card"><h2>A prova do ATRE: 2018 e o que se espera da FCC</h2>' +
      '<div class="tw"><table><tr><th>Área</th><th>2018</th><th>Tempo diário sugerido (~2h45)</th></tr>' +
      '<tr><td>Contabilidade Geral</td><td>20</td><td rowspan="4"><b>1h15</b>: um ciclo por dia, alternando</td></tr>' +
      '<tr><td>Direito Administrativo</td><td>20</td></tr><tr><td>Dir. Constitucional e Penal</td><td>20</td></tr><tr><td>Tributário e Legislação do RS</td><td>20</td></tr>' +
      '<tr><td>Português</td><td>25</td><td rowspan="4"><b>1h</b>, alternando</td></tr>' +
      '<tr><td>Matemática e RLM</td><td>25</td></tr><tr><td>Tecnologia da Informação</td><td>20</td></tr><tr><td>Ética na Administração Pública</td><td>10</td></tr>' +
      '<tr><th>Total</th><th>160</th><th>+ 30 min de questões e revisão</th></tr></table></div>' +
      '<div class="box"><b>FCC (proposta, a confirmar):</b> 80 questões de Conhecimentos Gerais + 80 de Conhecimentos Específicos, sem discursiva. Neste app, Português, Ética, TI e Matemática formam os Gerais (a prova 1 de 2018), e as matérias jurídicas, fiscais e a Contabilidade, os Específicos.</div>' +
      '<p class="muted">Remuneração inicial noticiada para ATRE: cerca de R$ 17 a 18 mil. Em 2018 o requisito era nível superior em qualquer área.</p></div>' +
      '<div class="card"><h2>Novo concurso</h2><div class="tw"><table>' +
      '<tr><td>Banca</td><td>FCC (contratada em setembro de 2026)</td></tr><tr><td>Vagas previstas</td><td>17 ATRE (+ 29 AFRE)</td></tr><tr><td>Edital</td><td>não publicado — provável em 2027</td></tr><tr><td>Data da prova</td><td>a definir — informe-a no Plano para ajustar as etapas</td></tr></table></div>' +
      '<p class="muted">Acompanhe em <a href="https://receita.fazenda.rs.gov.br" target="_blank" rel="noopener">receita.fazenda.rs.gov.br</a> e no Diário Oficial do Estado.</p></div>' +
      '<div class="card"><h2>Como usar este material</h2><ol><li>Siga o <b>Ciclo de estudos</b>: as sessões de cada dia aparecem aqui no painel (se preferir datas fixas, a mesma aba tem o plano em 9 etapas).</li><li>Estude cada tópico no <b>▶ ciclo de 90 min</b>.</li><li>Faça as <b>revisões do dia</b> aqui no painel (mesmo dia, 1, 3, 7, 14 e 30 dias), respondendo sem consultar.</li><li>Use os <b>Quadros e fichas</b> para os pares que a FCC troca (isenção × não incidência, contribuinte × responsável, provisão × passivo contingente).</li><li>Na reta final, faça <b>simulados completos</b>: as duas provas de 4 h no mesmo dia.</li></ol>' +
      '<p class="muted">O progresso do ATRE é separado do AFRE, do IMA/SC e do IRGA: troque de concurso no menu lateral. Se você já estudou pelo plano do AFRE, os tópicos em comum precisam ser marcados de novo aqui.</p></div></div>';
  }

  /* ================= Português (o mesmo do AFRE) ================= */
  var SZ = DBS.sefaz;
  var port = cl(SZ.areas.port);
  port.qtd = 25;
  port.intro = '25 questões em 2018, na prova da manhã. A FCC cobra <b>interpretação de textos longos</b> (argumentativos e jornalísticos) e <b>gramática aplicada</b>: reescrita que mantém o sentido e a correção, pontuação, concordância, regência e crase, colocação pronominal e o valor semântico dos conectivos. Comece pelo <b>Tópico 0</b>. As questões vêm do banco do IMA (bancas regionais) e de textos de treino.';
  DB.textos = cl(SZ.textos);
  DB.add(port);
  (SZ.flash || []).forEach(function (c) { if (c.ar === 'port' && semBanca(c)) DB.flash.push({ ar: 'port', t: c.t, f: c.f, v: c.v, ex: 0 }); });

  /* ================= as outras áreas, na ordem das provas (o conteúdo entra pelos outros arquivos) ================= */
  var CG = 'Conhecimentos Gerais', CE = 'Conhecimentos Específicos';
  area({ id: 'etica', nome: 'Ética na Administração Pública', mod: CG, qtd: 10, icon: '🤝',
    intro: '10 questões em 2018. Três blocos: os <b>conceitos</b> (ética × moral, valores, ética e democracia, ética e função pública), o <b>Código de Ética do Executivo gaúcho</b> (Decreto 45.746/2008) e a <b>transparência</b> — a LAI (Lei 12.527/2011) e as leis estaduais de controle público e transparência (Leis 13.888/2011 e 13.596/2010).',
    extras: [['Decreto 45.746/2008 (Código de Ética do RS)', 'https://www.estado.rs.gov.br/upload/arquivos//decreto-45746.pdf'], ['Lei 12.527/2011 — LAI (Planalto)', PL('_ato2011-2014/2011/lei/l12527.htm')], ['Questões de Ética da FCC (busca)', G('questões FCC ética no serviço público')]] });
  area({ id: 'inf', nome: 'Tecnologia da Informação', mod: CG, qtd: 20, icon: '💻',
    intro: '20 questões em 2018. O programa do técnico é mais básico que o do auditor: <b>hardware e software</b>, <b>segurança da informação</b> (vírus, golpes, backup, criptografia, certificado digital), <b>internet e redes</b> e <b>banco de dados</b> (conceitos, modelo relacional e SQL básico).',
    extras: [['Cartilha de Segurança para Internet (CERT.br)', 'https://cartilha.cert.br'], ['Questões de Informática da FCC (busca)', G('questões FCC informática hardware software segurança redes')]] });

  /* Matemática e RLM: a do AFRE sem estatística (fora do programa do técnico) e com três tópicos novos */
  var rlm = cl(SZ.areas.rlm);
  rlm.qtd = 25;
  rlm.nome = 'Matemática e Raciocínio Lógico';
  rlm.intro = '25 questões em 2018, na prova da manhã. O programa do técnico mistura <b>lógica</b> (proposições, equivalências, argumentos, raciocínio verbal e sequencial), <b>aritmética</b> (razão, proporção, regra de três, porcentagem, conjuntos e contagem), <b>álgebra e geometria</b> (equações e inequações, PA e PG, matrizes e sistemas, trigonometria e geometria plana) e <b>matemática financeira</b>. Comece pelo <b>Tópico 0</b>; os Tópicos 11 a 13 são exclusivos deste concurso.';
  rlm.topicos = rlm.topicos.filter(function (t) { return parseInt(t.t, 10) !== 11; });
  rlm.questoes = rlm.questoes.filter(function (q) { return q.top !== 11; });
  rlm.topicos[0] = { t: '0. Raio-X: como a FCC cobra Matemática e Raciocínio Lógico', html: `
  <h3>O que mais cai</h3>
  <div class="tw"><table><tr><th>Bloco</th><th>Como aparece na FCC</th><th>Tópico</th></tr>
  <tr><td>Lógica proposicional</td><td>Negação de condicional e de "e/ou", equivalências (contrapositiva, De Morgan), "é verdade que..."</td><td>1 e 2</td></tr>
  <tr><td>Argumentação e lógica informal</td><td>Quantificadores, diagramas, verdades e mentiras, associação, ordenação</td><td>3 e 9</td></tr>
  <tr><td>Aritmética aplicada</td><td>Razão e proporção, regra de três, divisão proporcional, porcentagem sucessiva, problemas de idade e de trabalho</td><td>4 e 5</td></tr>
  <tr><td>Conjuntos e contagem</td><td>Diagramas de Venn, princípio multiplicativo, combinação, probabilidade</td><td>7</td></tr>
  <tr><td>Sequências e medidas</td><td>Próximo termo, padrões, sistema métrico, calendário</td><td>8</td></tr>
  <tr><td>Matemática financeira</td><td>Juros simples e compostos, descontos, taxas equivalentes, nominal × efetiva × real, capitais equivalentes</td><td>10</td></tr>
  <tr><td>Álgebra</td><td>Equações e inequações do 1º e 2º grau, sistemas, PA e PG, matrizes e determinantes</td><td>11 e 12</td></tr>
  <tr><td>Geometria e trigonometria</td><td>Áreas e perímetros, Pitágoras, semelhança, razões trigonométricas no triângulo retângulo</td><td>13</td></tr></table></div>
  <h3>Técnicas</h3>
  <ul><li>Traduza para símbolos antes de olhar as alternativas: "Se A, então B" → A → B; a negação é <b>A e não B</b>.</li>
  <li>Em porcentagens sucessivas, multiplique fatores: aumento de 20% seguido de desconto de 20% = 1,2 × 0,8 = 0,96 (queda de 4%).</li>
  <li>A FCC costuma dar no enunciado os valores de potências como (1,02)¹² ou de seno e cosseno. Use-os: a conta foi pensada para fechar com eles.</li>
  <li>Teste as alternativas quando o problema for de "descobrir o número" — é mais rápido do que montar a equação.</li>
  <li>O programa de 2018 não tem estatística (média e mediana ainda aparecem em problemas de tabela, no Tópico 6).</li></ul>`,
    links: [['Provas da FCC no PCI', 'https://www.pciconcursos.com.br/provas/fcc'], ['Videoaulas: Matemática FCC', YT('matemática e raciocínio lógico FCC questões resolvidas')]] };
  var t10 = rlm.topicos.find(function (t) { return parseInt(t.t, 10) === 10; });
  if (t10) t10.html += `
  <h3>Capitais equivalentes e capitalização contínua (programa do técnico)</h3>
  <ul><li><b>Capitais equivalentes:</b> dois ou mais capitais com datas diferentes são equivalentes se, levados para a <b>mesma data focal</b> com a mesma taxa, têm o mesmo valor. No regime composto, a data focal pode ser qualquer uma; no simples, o resultado depende da data escolhida (use a que o enunciado indicar).</li>
  <li>Exemplo: trocar um pagamento de R$ 11.025,00 daqui a 2 meses por um à vista, a 5% a.m. compostos: 11.025 ÷ 1,05² = 11.025 ÷ 1,1025 = <b>R$ 10.000,00</b>.</li>
  <li><b>Capitalização contínua:</b> os juros são incorporados a cada instante: <b>M = C · e<sup>i·t</sup></b> (e ≈ 2,718). A taxa efetiva correspondente é e<sup>i</sup> − 1 (10% a.a. contínuos ≈ 10,52% a.a. efetivos). A FCC dá o valor de e<sup>x</sup> ou de ln.</li></ul>`;
  DB.add(rlm);
  (SZ.flash || []).forEach(function (c) { if (c.ar === 'rlm' && c.t > 0 && c.t !== 11 && semBanca(c)) DB.flash.push({ ar: 'rlm', t: c.t, f: c.f, v: c.v, ex: 0 }); });

  area({ id: 'cont', nome: 'Contabilidade Geral', mod: CE, qtd: 20, icon: '📊',
    intro: '20 questões em 2018. O programa do técnico é o da Contabilidade Geral societária: <b>Lei 6.404/1976</b> e os <b>CPCs</b>, escrituração, Balanço Patrimonial, DRE, DFC, DVA e DMPL, estoques, imobilizado e intangível, provisões, investimentos, patrimônio líquido, custos e análise das demonstrações. A FCC cobra muito <b>caso prático</b> com lançamentos e cálculos.',
    extras: [['Lei 6.404/1976 (Planalto)', PL('leis/l6404consol.htm')], ['Pronunciamentos do CPC', 'https://www.cpc.org.br/CPC/Documentos-Emitidos/Pronunciamentos'], ['Questões de Contabilidade da FCC (busca)', G('questões FCC contabilidade geral CPC')]] });
  area({ id: 'adm', nome: 'Direito Administrativo', mod: CE, qtd: 20, icon: '🏛️',
    intro: '20 questões em 2018. Princípios e organização administrativa, <b>poderes</b>, <b>atos</b>, <b>serviços públicos</b> e <b>bens públicos</b>, agentes públicos e o <b>Estatuto dos Servidores Civis do RS</b> (LC 10.098/1994), além das leis que o edital pôs nesta disciplina: <b>Maria da Penha</b> (Lei 11.340/2006) e <b>igualdade racial</b> (Lei 12.288/2010 e Lei RS 13.694/2011).',
    extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['LC 10.098/1994 — Estatuto do servidor do RS (AL-RS)', G('LC 10.098/1994 estatuto servidores civis RS texto atualizado')], ['Questões de Dir. Administrativo da FCC (busca)', G('questões FCC direito administrativo')]] });
  area({ id: 'const', nome: 'Direito Constitucional e Direito Penal', mod: CE, qtd: 20, icon: '📜',
    intro: '20 questões em 2018, somando as duas matérias. Constitucional: <b>teoria da Constituição</b> e poder constituinte, princípios fundamentais e <b>direitos e garantias</b>, <b>ações constitucionais</b>, organização do Estado, Poderes e a <b>Constituição do RS</b>. Penal: aplicação da lei penal, crime, dolo e culpa, crimes contra a <b>fé pública</b> e contra a <b>administração pública</b>, e a improbidade administrativa.',
    extras: [['Constituição Federal (Planalto)', PL('constituicao/constituicao.htm')], ['Código Penal (Planalto)', PL('decreto-lei/del2848compilado.htm')], ['Constituição do Estado do RS (texto compilado, DireitoHD)', 'https://www.direitohd.com/ce-rs'], ['Constituição do RS na Assembleia Legislativa (busca)', G('Constituição do Estado do Rio Grande do Sul texto atualizado Assembleia Legislativa')], ['Questões de Constitucional da FCC (busca)', G('questões FCC direito constitucional')]] });
  area({ id: 'leg', nome: 'Direito Tributário', mod: CE, qtd: 10, icon: '⚖️',
    intro: 'Em 2018, Direito Tributário e Legislação Tributária Estadual dividiam 20 questões (aqui, 10 + 10). O programa do técnico vai da <b>Constituição</b> (competência, princípios, imunidades, repartição das receitas) até a <b>obrigação tributária</b> no CTN: fato gerador, sujeição ativa e passiva, solidariedade, capacidade, domicílio e responsabilidade — e o <b>Simples Nacional</b>. A reforma tributária (Tópico 8) é provável no novo edital.',
    extras: [['Código Tributário Nacional (Planalto)', PL('leis/l5172compilado.htm')], ['Constituição: arts. 145 a 162 (Planalto)', PL('constituicao/constituicao.htm#art145')], ['LC 123/2006 — Simples Nacional (Planalto)', PL('leis/lcp/lcp123.htm')], ['Questões de Tributário da FCC (busca)', G('questões FCC direito tributário CTN obrigação tributária')]] });
  area({ id: 'esp', nome: 'Legislação Tributária Estadual (RS)', mod: CE, qtd: 10, icon: '🧾',
    intro: 'O programa do técnico pede o <b>Sistema Tributário na Constituição do RS</b>, o <b>ICMS</b> (Lei 8.820/1989 e RICMS — obrigação principal e acessória: inscrição, documentos, livros, guias), o <b>IPVA</b> (Lei 8.115/1985), o <b>ITCD</b> (Lei 8.821/1989) e as <b>taxas</b> estaduais (Leis 8.109/1985 e 14.634/2014). A prioridade é o ICMS.',
    extras: [['Legislação tributária do RS (Receita Estadual)', 'https://www.legislacao.sefaz.rs.gov.br'], ['Lei 8.820/1989 — ICMS do RS (NormasBrasil)', 'https://www.normasbrasil.com.br/norma/lei-8820-1989-rs_153004.html'], ['Lei 8.109/1985 — Taxa de Serviços Diversos (NormasBrasil)', 'https://www.normasbrasil.com.br/norma/lei-8109-1985-rs_152981.html'], ['Questões de ICMS da FCC (busca)', G('questões FCC ICMS legislação tributária estadual')]] });
})();
