/* ===================== PODCASTS NO SPOTIFY (IMA/SC) =====================
   Cada tópico ganha uma busca no Spotify com os termos do assunto (sempre atual) e, quando
   encontrei, episódios e programas reais sobre o tema (links diretos). Os links entram na
   lista do tópico e aparecem também no ciclo de 90 min. Carregado antes do IRGA, que copia
   Português e Raciocínio Lógico do IMA e, por isso, também recebe estes links. */
(function () {
  var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
  var EP = function (id) { return 'https://open.spotify.com/episode/' + id; };
  var SH = function (id) { return 'https://open.spotify.com/show/' + id; };
  var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };

  var P = {
    port: {
      0: [['Programa: Português com Letícia (questões de concursos)', SH('5JifZ6oABMvmshGw9pGBNV')],
          ['Programa: Dicas da Língua Portuguesa (aulas curtas de gramática)', SH('6AuybScLdLFp5OEp7S5F4x')],
          B('português para concursos')],
      1: [B('interpretação de texto concurso'), B('pressuposto e subentendido')],
      2: [B('tipos e gêneros textuais')],
      3: [B('funções da linguagem'), B('figuras de linguagem')],
      4: [B('coesão e coerência'), B('conectivos')],
      5: [B('uso dos porquês'), B('acentuação novo acordo ortográfico'), B('uso do hífen')],
      6: [['Ep.: Classes de palavras (morfologia) — Tribo Concursos', EP('3sTrAm28dnCWQgrXvMbTVL')],
          B('funções do que e do se'), B('vozes verbais')],
      7: [B('análise sintática termos da oração'), B('orações subordinadas')],
      8: [B('concordância verbal'), B('concordância nominal')],
      9: [['Ep.: Crase com palavras repetidas — Na Ponta da Língua', EP('0o0M2dMPe7VMlfjbeWtWI6')],
          B('crase'), B('regência verbal'), B('colocação pronominal')],
      10: [B('uso da vírgula'), B('pontuação')],
      11: [B('variação linguística'), B('discurso direto e indireto')]
    },
    rlm: {
      0: [['Programa: Raciocínio lógico sem dúvidas (concursos)', SH('5ZVYriTzN9hScATc9diYQe')],
          B('raciocínio lógico concurso')],
      1: [['Ep.: O que são proposições — Focus Concursos', EP('2p4V8UXQp7sMHdnpoZqpqa')],
          ['Ep.: Lógica proposicional — Focus Concursos', EP('6jaf2kfIgG0JTOfZMmhu2o')],
          B('tabela verdade')],
      2: [['Ep.: Equivalências, negação e Leis de De Morgan — Focus Concursos', EP('3CWcWgrtnPCCuGxOpT9VFG')],
          B('negação de proposições')],
      3: [['Ep.: Proposições compostas e validade de argumentos — Filosofia UFRPE', EP('60GsM8eB0KPF2aPWyP3YI1')],
          B('diagramas lógicos'), B('validade de argumentos')],
      4: [B('razão e proporção'), B('regra de três')],
      5: [B('porcentagem concurso'), B('juros e descontos')],
      6: [B('média ponderada'), B('estatística para concursos')],
      7: [B('análise combinatória'), B('probabilidade para concursos')],
      8: [B('sequências lógicas'), B('raciocínio lógico matemático')]
    },
    adm: {
      1: [B('direitos e garantias fundamentais'), B('remédios constitucionais')],
      2: [['Programa: Direito Administrativo do Zero (episódios em sequência)', SH('0PjhgXuoOTeB69AyCDv04b')],
          B('princípios da administração pública'), B('artigo 37 da constituição')],
      3: [B('regime jurídico administrativo'), B('poderes administrativos poder de polícia')],
      4: [B('administração direta e indireta'), B('descentralização e desconcentração')],
      5: [['Ep.: Ato administrativo — conceito, requisitos e classificação (NDL)', EP('5vLOKb7ImASULtR4Igsnio')],
          B('anulação revogação convalidação')],
      6: [B('lei 9.784 processo administrativo')],
      7: [B('PPA LDO LOA orçamento público'), B('princípios orçamentários')],
      8: [B('lei de acesso à informação')],
      9: [['Ep.: Mudanças na Lei de Improbidade — Amperj Convida', EP('5SHY0ceT8k4rg6nJPoz4Kg')],
          ['Programa: Podcast Faz Direito (ep. 14: alterações da improbidade)', SH('2NM2hPBn90YywOhkdMz9qN')],
          B('nova lei de improbidade administrativa')],
      10: [['Ep.: Precedentes do STJ sobre a LGPD — STJ no Seu Dia', EP('46KZgwjavPVvj5y5L5CLtg')],
           B('LGPD setor público')],
      11: [B('governo digital'), B('inteligência artificial no setor público')],
      12: [B('ética no serviço público'), B('gestão de conflitos')]
    },
    leg: {
      1: [B('artigo 225 meio ambiente'), B('competência ambiental')],
      2: [B('lei complementar 140'), B('competência licenciamento ambiental')],
      3: [B('política nacional do meio ambiente'), B('SISNAMA')],
      4: [['Ep.: Licenciamento ambiental e descarbonização — Reset (Economia do Futuro)', EP('2yzYtvwZDxma6eQB8tHrFj')],
          ['Ep.: Críticas à flexibilização do licenciamento — A saúde é coletiva #24', EP('0ViA4X3FPiwpH2Q5FSxUSI')],
          B('lei geral do licenciamento ambiental'), B('licenciamento ambiental')],
      5: [['Ep.: Crimes ambientais, tipos e penas — Despachados', EP('4zp07vSXD8e8SFUa88BvHU')],
          ['Ep.: Crimes ambientais urbanos — MP no Rádio', EP('0LSp28z4HdACSUgW1BC3Gc')],
          B('crimes ambientais'), B('infração ambiental auto de infração')],
      6: [['Programa: Geografia em Meia Hora (tem o ep. "Código florestal pra que te quero")', SH('2yHcM4wECyVQEKWIVWTbtt')],
          B('código florestal'), B('reserva legal APP')],
      7: [B('unidades de conservação'), B('SNUC')],
      8: [B('lei da mata atlântica'), B('mata atlântica')],
      9: [['Programa: Luft Talks (ep. 4: inpEV e logística reversa no agro)', SH('0qilcJSEfM7EYMLsk8LBJN')],
          B('política nacional de resíduos sólidos'), B('logística reversa')],
      10: [['Ep.: Atlas Irrigação — Podcast ANA #17', EP('4AFsAATUPRRGLQg1xCoMWi')],
           ['Ep.: A história de um comitê de bacia e a Lei das Águas — Rio Dois Rios', EP('0L6rj99OKKJIzW0jkipjqt')],
           B('política nacional de recursos hídricos'), B('outorga de uso da água')],
      11: [B('código ambiental de santa catarina'), B('IMA Santa Catarina')]
    },
    esp: {
      1: [B('avaliação de impacto ambiental'), B('inventário florestal'), B('fitossociologia')],
      2: [['Programa: A Voz da Terra (Solos na Escola, UFRB)', SH('55nZNUULIBQkUDDslbqZnz')],
          B('formação do solo'), B('pedologia')],
      3: [B('classificação de solos'), B('SiBCS')],
      4: [['Ep.: CTC, CTA e fertilidade do solo — Agro de Respeito', EP('72i8VosF9AMO9dya2xpJzp')],
          B('calagem'), B('gessagem'), B('física do solo')],
      5: [B('aptidão agrícola'), B('capacidade de uso do solo'), B('degradação do solo')],
      6: [['Ep.: O Brasil não é terra arrasada (conservação do solo) — Cantos do Sabiá', EP('4X75I1iBR9CSuiaXAz5eHE')],
          B('conservação do solo'), B('erosão do solo'), B('microbacias')],
      7: [['Ep.: Tecnossolos e recuperação de áreas degradadas — SOHMA Cast #9', EP('5niFvRzmWQ1hmVBE2p9aoR')],
          ['Ep.: Mata Atlântica e a Década da Restauração', EP('2qccR9Qn4somkAQjNxrxpd')],
          B('restauração florestal'), B('recuperação de áreas degradadas')],
      8: [B('sensoriamento remoto'), B('geoprocessamento'), B('MapBiomas')],
      9: [['Ep.: A evolução dos agrotóxicos — Momento Químico', EP('4xEZGK0Xw7w0WXUTkjIzgs')],
          B('agrotóxicos meio ambiente'), B('agrotóxicos abelhas')],
      10: [['Programa: MIP em Dia (manejo integrado de pragas)', SH('1fILgVBB6hCy35XGy5LZZL')],
           ['Ep.: Bioinseticidas da Embrapa (controle biológico) — Café com Ciência', EP('1R2VnkVm8XUgLoLE4RUmCh')],
           B('manejo integrado de pragas'), B('controle biológico'), B('plantas daninhas resistência')],
      11: [B('dejetos suínos'), B('eutrofização'), B('qualidade da água')],
      12: [['Programa: AgrofloraCast (sistemas agroflorestais)', SH('22A2IfWvEkJ5KrVMsKh5AQ')],
           ['Ep.: Agroflorestas geram renda e preservam — Nosso Impacto #12', EP('5b1Lo3Y1rvnzto0s06nwA4')],
           B('agroecologia'), B('pagamento por serviços ambientais'), B('integração lavoura pecuária floresta')],
      13: [B('perícia ambiental'), B('laudo técnico'), B('valoração de dano ambiental')],
      14: [['Programa: Luft Talks (ep. 4: inpEV e embalagens de defensivos)', SH('0qilcJSEfM7EYMLsk8LBJN')],
           B('lei dos agrotóxicos'), B('receituário agronômico'), B('tecnologia de aplicação defensivos')]
    }
  };

  Object.keys(P).forEach(function (id) {
    var a = DB.areas[id]; if (!a) return;
    a.topicos.forEach(function (t) {
      var l = P[id][parseInt(t.t, 10)]; if (l) t.links = (t.links || []).concat(l);
    });
  });
})();
