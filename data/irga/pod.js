/* ===================== PODCASTS NO SPOTIFY (IRGA/RS) =====================
   Mesmo formato de data/pod.js: em cada tópico, uma busca de episódios no Spotify com os
   termos do assunto e, quando encontrei, episódios e programas reais sobre o tema.
   Português e Raciocínio Lógico já vêm do IMA com os podcasts; aqui ficam os tópicos
   próprios do IRGA (Raio-X da FUNDATEC, lógica informal, Legislação, Informática e Agronomia). */
(function () {
  var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
  var EP = function (id) { return 'https://open.spotify.com/episode/' + id; };
  var SH = function (id) { return 'https://open.spotify.com/show/' + id; };
  var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };

  var P = {
    port: {
      0: [['Programa: Português com Letícia (questões de concursos)', SH('5JifZ6oABMvmshGw9pGBNV')],
          ['Programa: Dicas da Língua Portuguesa (aulas curtas de gramática)', SH('6AuybScLdLFp5OEp7S5F4x')],
          B('português para concursos'), B('interpretação de texto concurso')]
    },
    rlm: {
      0: [['Programa: Raciocínio lógico sem dúvidas (concursos)', SH('5ZVYriTzN9hScATc9diYQe')],
          B('raciocínio lógico concurso')],
      9: [B('verdades e mentiras raciocínio lógico'), B('associação lógica'), B('sequências lógicas')]
    },
    leg: {
      1: [B('estatuto do servidor público'), B('estágio probatório'), B('provimento e vacância cargo público')],
      2: [B('direitos do servidor público'), B('licenças do servidor público')],
      3: [['Programa: Descomplica Administrativo (direito administrativo para concursos)', SH('30fMcc3rSzUWzpQZkCx1D8')],
          B('processo administrativo disciplinar'), B('deveres e proibições do servidor')],
      4: [B('IRGA arroz'), B('autarquia administração indireta')],
      5: [B('ética no serviço público'), B('código de conduta servidor público')],
      6: [['Programa: Voxjus — legislação em áudio (tem episódio da Lei 11.340)', SH('16fyonVQwABcKv3j9Xw11w')],
          ['Programa: Lei Maria da Penha em áudio (leitura do texto da lei)', SH('3js7la0tamUrnn8ZL3PEZr')],
          ['Ep.: Maria da Penha para Todas — Ceafcast (MPRS) #36', EP('0NC3BoIbpZbR8CbO7cWppr')],
          B('lei maria da penha')],
      7: [['Ep.: Estatuto da Igualdade Racial — leitura da lei (Áudio da Lei)', EP('1bAu8C4CK9hRbv5EGLbFPQ')],
          B('estatuto da igualdade racial'), B('ações afirmativas')]
    },
    inf: {
      1: [B('windows informática para concursos'), B('atalhos do windows')],
      2: [B('word para concursos'), B('libreoffice writer')],
      3: [B('excel para concursos'), B('fórmulas do excel')],
      4: [B('navegadores internet concursos'), B('correio eletrônico e-mail concursos')],
      5: [['Programa: Apocalipse Hacker (segurança da informação)', SH('7fjfUpmlhvIzWV0e4oDcdH')],
          B('segurança da informação concursos'), B('backup ransomware')]
    },
    esp: {
      1: [B('arroz irrigado'), B('orizicultura Rio Grande do Sul'), B('mercado do arroz')],
      2: [B('fenologia do arroz'), B('cultura do arroz')],
      3: [B('solos de várzea'), B('solo alagado'), B('terras baixas')],
      4: [['Ep.: CTC, CTA e fertilidade do solo — Agro de Respeito', EP('72i8VosF9AMO9dya2xpJzp')],
          B('adubação do arroz irrigado'), B('adubação nitrogenada'), B('calagem')],
      5: [B('semeadura do arroz'), B('plantio direto arroz'), B('cultivares de arroz')],
      6: [['Programa: Irricast — Mundo Irrigação', SH('2MYyFfXIC1KK8CekzV0haG')],
          ['Ep.: Atlas Irrigação — Podcast ANA #17', EP('4AFsAATUPRRGLQg1xCoMWi')],
          B('irrigação do arroz'), B('outorga de uso da água')],
      7: [['Ep.: O estado da arte no controle de plantas daninhas — SolloCast #4', EP('7p6HXv62wuWizxmtQt6hnn')],
          ['Programa: Panorama Agrícola (Epagri; tem notícia de planta daninha no arroz de SC)', SH('2LbeE08bvS0TbLjIUcqBTM')],
          B('arroz vermelho'), B('plantas daninhas resistência a herbicidas')],
      8: [B('brusone'), B('doenças do arroz'), B('manejo de doenças fungicidas')],
      9: [['Programa: MIP em Dia (manejo integrado de pragas)', SH('1fILgVBB6hCy35XGy5LZZL')],
          ['Ep.: Bioinseticidas da Embrapa (controle biológico) — Café com Ciência', EP('1R2VnkVm8XUgLoLE4RUmCh')],
          B('pragas do arroz'), B('manejo integrado de pragas')],
      10: [['Programa: Papo de Armazém (pós-colheita de grãos)', SH('3c0OOz47TKifPFUQ1ZTwPQ')],
           B('secagem de grãos'), B('armazenagem de grãos'), B('beneficiamento do arroz')],
      11: [B('produção de sementes'), B('sementes certificadas'), B('proteção de cultivares')],
      12: [['Ep.: Soja, regiões edafoclimáticas e ZARC — Agro Depende AD237', EP('5jmPvzNz6rPcDfsxNRJUp5')],
           B('soja em terras baixas'), B('integração lavoura pecuária'), B('rotação de culturas')],
      13: [['Programa: Podcast da Emater/RS-Ascar', SH('4Md8FT1SptHfmn6bntYtf7')],
           ['Programa: Panorama Agrícola (Epagri, extensão rural)', SH('2LbeE08bvS0TbLjIUcqBTM')],
           ['Ep.: Uma reflexão sobre a agricultura familiar — Agro Saúde e Cooperação #56', EP('5qANCKtApXDg6hgPMVRKOm')],
           B('extensão rural'), B('cooperativismo agro')],
      14: [['Programa: Ciência Rural (Unijuí; tem episódio de melhoramento de soja)', SH('376cYsN6XSBBmc8lDbjmVx')],
           ['Ep.: GDM, a tecnologia que nasce dentro da semente (melhoramento) — Rural Talks #172', EP('12KRNF9b0qkI54y55clsaA')],
           B('melhoramento genético de plantas'), B('experimentação agrícola'), B('estatística experimental')],
      15: [B('tecnologia de aplicação'), B('aviação agrícola'), B('agricultura de precisão'), B('topografia')],
      16: [['Ep.: A evolução dos agrotóxicos — Momento Químico', EP('4xEZGK0Xw7w0WXUTkjIzgs')],
           ['Programa: Luft Talks (ep. 4: inpEV e embalagens de defensivos)', SH('0qilcJSEfM7EYMLsk8LBJN')],
           ['Programa: Geografia em Meia Hora (tem o ep. "Código florestal pra que te quero")', SH('2yHcM4wECyVQEKWIVWTbtt')],
           B('lei dos agrotóxicos'), B('receituário agronômico'), B('código florestal')],
      17: [['Ep.: Agroecologia não é mercadoria — Prato Cheio', EP('2FoYTWzxPxWV6eK3bMkSdB')],
           B('arroz orgânico'), B('arroz agroecológico'), B('produção orgânica certificação')]
    }
  };

  Object.keys(P).forEach(function (id) {
    var a = DB.areas[id]; if (!a) return;
    a.topicos.forEach(function (t) {
      var l = P[id][parseInt(t.t, 10)]; if (!l) return;
      /* não repete um link que o tópico já tenha (Português e RLM vêm do IMA) */
      var tem = {}; (t.links || []).forEach(function (x) { tem[x[1]] = 1; });
      t.links = (t.links || []).concat(l.filter(function (x) { return !tem[x[1]]; }));
    });
  });
})();
