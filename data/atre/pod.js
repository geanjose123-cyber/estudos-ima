/* ===================== PODCASTS NO SPOTIFY (ATRE) =====================
   Os tópicos copiados do Sefaz, do IRGA e do IMA já trazem as buscas de episódios. Aqui entram as buscas dos
   tópicos escritos para o ATRE. No fim, os tópicos de cada área são postos em ordem numérica. */
(function () {
  var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
  var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };

  var P = {
    etica: {
      1: [B('ética e moral filosofia'), B('ética no serviço público')],
      4: [B('transparência pública e controle social'), B('controle interno e externo administração pública')]
    },
    inf: { 1: [B('hardware e software para concursos'), B('informática para concursos')] },
    rlm: {
      11: [B('equações e inequações concurso'), B('progressão aritmética e geométrica')],
      12: [B('matrizes e determinantes'), B('sistemas lineares')],
      13: [B('trigonometria para concursos'), B('geometria plana e espacial concurso')]
    },
    cont: { 11: [B('ajuste a valor presente contabilidade'), B('CPC 47 receita'), B('combinação de negócios goodwill')] },
    adm: { 5: [B('serviços públicos concessão e permissão'), B('bens públicos direito administrativo')] },
    const: {
      1: [B('teoria da constituição'), B('poder constituinte'), B('eficácia das normas constitucionais')],
      3: [B('remédios constitucionais'), B('mandado de segurança e habeas data')],
      4: [B('organização do estado repartição de competências'), B('competência legislativa concorrente')],
      6: [B('constituição do estado do rio grande do sul'), B('poder legislativo estadual')],
      8: [B('crimes contra a fé pública'), B('falsidade ideológica e documental')]
    },
    leg: { 7: [B('repartição das receitas tributárias'), B('simples nacional LC 123')] },
    esp: {
      1: [B('sistema tributário estadual'), B('ICMS constituição')],
      9: [B('taxas tributo poder de polícia'), B('taxa judiciária custas')]
    }
  };
  Object.keys(P).forEach(function (id) {
    var a = DB.areas[id]; if (!a) return;
    Object.keys(P[id]).forEach(function (n) {
      var t = a.topicos.find(function (x) { return parseInt(x.t, 10) === +n; });
      if (t) t.links = (t.links || []).concat(P[id][n]);
    });
  });
  DB.ordem.forEach(function (id) {
    var a = DB.areas[id]; a.topicos.sort(function (x, y) { return parseInt(x.t, 10) - parseInt(y.t, 10); });
  });
})();
