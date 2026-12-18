/* ===================== PODCASTS NO SPOTIFY (Sefaz/RS) =====================
   Mesmo formato de data/irga/pod.js: em cada tópico próprio da Sefaz, uma busca de episódios no Spotify
   com os termos do assunto. Português, RLM (tópicos 1 a 9), Dir. Administrativo (1 a 12) e o Estatuto
   do RS (tópico 16) já vêm do IMA e do IRGA com os podcasts. Programas citados por nome são os mesmos
   já conferidos nos arquivos do IMA e do IRGA. */
(function () {
  var SP = function (q) { return 'https://open.spotify.com/search/' + encodeURIComponent(q); };
  var SH = function (id) { return 'https://open.spotify.com/show/' + id; };
  var B = function (q) { return ['Buscar episódios: ' + q, SP(q)]; };

  var P = {
    port: {
      0: [['Programa: Português com Letícia (questões de concursos)', SH('5JifZ6oABMvmshGw9pGBNV')],
          B('português FCC concurso'), B('reescrita de frases concurso')]
    },
    rlm: {
      0: [['Programa: Raciocínio lógico sem dúvidas (concursos)', SH('5ZVYriTzN9hScATc9diYQe')],
          B('raciocínio lógico FCC')],
      10: [B('matemática financeira concurso'), B('juros compostos'), B('sistema SAC e Price')],
      11: [B('estatística para concursos'), B('média mediana moda desvio padrão')]
    },
    inf: {
      1: [B('SQL para concursos'), B('normalização banco de dados')],
      2: [B('data warehouse e OLAP'), B('business intelligence'), B('mineração de dados')],
      3: [B('segurança da informação concurso'), B('criptografia e certificado digital')],
      4: [B('computação em nuvem'), B('redes de computadores concurso')],
      5: [B('python para iniciantes'), B('pandas python análise de dados')],
      6: [B('LGPD'), B('governança de TI ITIL COBIT')]
    },
    priv: {
      1: [B('LINDB'), B('desconsideração da personalidade jurídica')],
      2: [B('negócio jurídico nulidade anulabilidade'), B('prescrição e decadência código civil')],
      3: [B('contratos código civil'), B('responsabilidade civil')],
      4: [B('direito empresarial concurso'), B('trespasse estabelecimento empresarial')],
      5: [B('sociedade limitada'), B('sociedade anônima')],
      6: [B('falência e recuperação judicial'), B('títulos de crédito')],
      7: [B('crimes contra a administração pública'), B('teoria do crime')],
      8: [B('crimes contra a ordem tributária'), B('sonegação fiscal crime')]
    },
    adm: {
      13: [B('poderes administrativos'), B('responsabilidade civil do estado')],
      14: [B('nova lei de licitações 14.133'), B('dispensa e inexigibilidade de licitação')],
      15: [B('processo legislativo'), B('controle de constitucionalidade')]
    },
    leg: {
      1: [B('direito tributário para concursos'), B('princípios tributários anterioridade')],
      2: [B('imunidades tributárias')],
      3: [B('espécies tributárias'), B('taxas e contribuições de melhoria')],
      4: [B('legislação tributária CTN'), B('interpretação e integração legislação tributária')],
      5: [B('obrigação tributária'), B('sujeição passiva tributária')],
      6: [B('responsabilidade tributária'), B('redirecionamento execução fiscal sócio')],
      7: [B('lançamento tributário')],
      8: [B('suspensão da exigibilidade do crédito tributário'), B('extinção do crédito tributário')],
      9: [B('decadência e prescrição tributária')],
      10: [B('garantias e privilégios do crédito tributário'), B('administração tributária CTN')],
      11: [B('reforma tributária IBS CBS'), B('reforma tributária transição ICMS')]
    },
    esp: {
      1: [B('ICMS para concursos'), B('fato gerador do ICMS')],
      2: [B('base de cálculo ICMS'), B('alíquotas do ICMS')],
      3: [B('não cumulatividade ICMS crédito')],
      4: [B('substituição tributária ICMS'), B('DIFAL ICMS')],
      5: [B('nota fiscal eletrônica'), B('obrigações acessórias ICMS')],
      6: [B('ITCMD imposto sobre herança e doação')],
      7: [B('IPVA')],
      8: [B('processo administrativo tributário'), B('auto de infração impugnação')],
      9: [B('IBS comitê gestor'), B('reforma tributária estados')]
    },
    cont: {
      1: [B('contabilidade para concursos'), B('CPC 00 estrutura conceitual')],
      2: [B('escrituração contábil'), B('operações com mercadorias CMV')],
      3: [B('balanço patrimonial e DRE')],
      4: [B('DFC demonstração dos fluxos de caixa'), B('DVA demonstração do valor adicionado')],
      5: [B('CPC 16 estoques')],
      6: [B('ativo imobilizado depreciação'), B('impairment teste de recuperabilidade')],
      7: [B('provisões passivos contingentes')],
      8: [B('equivalência patrimonial')],
      9: [B('análise das demonstrações contábeis'), B('índices de liquidez')],
      10: [B('contabilidade de custos concurso'), B('ponto de equilíbrio')]
    },
    aud: {
      1: [B('auditoria para concursos'), B('normas de auditoria NBC TA')],
      2: [B('risco de auditoria materialidade')],
      3: [B('controle interno COSO')],
      4: [B('evidência de auditoria'), B('procedimentos de auditoria')],
      5: [B('amostragem em auditoria'), B('fraude auditoria')],
      6: [B('relatório do auditor opinião modificada')],
      7: [B('auditoria fiscal'), B('fiscalização tributária')],
      8: [B('SPED EFD ICMS IPI')]
    }
  };

  Object.keys(P).forEach(function (id) {
    var a = DB.areas[id]; if (!a) return;
    a.topicos.forEach(function (t) {
      var l = P[id][parseInt(t.t, 10)]; if (!l) return;
      var tem = {}; (t.links || []).forEach(function (x) { tem[x[1]] = 1; });
      t.links = (t.links || []).concat(l.filter(function (x) { return !tem[x[1]]; }));
    });
  });
})();
