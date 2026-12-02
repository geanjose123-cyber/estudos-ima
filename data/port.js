/* ===================== LÍNGUA PORTUGUESA ===================== */
DB.textos.port1 = `<p><b>Texto 1 — Sem abelhas, sem safra</b></p>
<p>(1) Durante muito tempo, a polinização foi tratada como um serviço gratuito e inesgotável, que a natureza oferecia ao agricultor sem cobrar nada em troca. Hoje, porém, sabe-se que cerca de três quartos das culturas agrícolas dependem, em algum grau, de polinizadores — e que essas populações estão diminuindo em ritmo preocupante.</p>
<p>(2) As causas são múltiplas. A perda de hábitat, provocada pela conversão de remanescentes florestais em lavouras, reduz os locais de nidificação e as fontes de pólen e néctar. O uso inadequado de inseticidas, sobretudo quando aplicados no período de floração, elimina não apenas as pragas, mas também as abelhas que visitam as flores. A isso se somam as mudanças climáticas, que desajustam o calendário entre a floração das plantas e a atividade dos insetos.</p>
<p>(3) Embora o cenário seja grave, há saídas conhecidas. A manutenção de faixas de vegetação nativa próximas às lavouras, o manejo integrado de pragas e a aplicação de defensivos em horários de menor atividade das abelhas são medidas que, adotadas em conjunto, reduzem significativamente as perdas. Em Santa Catarina, produtores de maçã que alugam colmeias durante a florada já perceberam que o investimento na conservação retorna em forma de frutos maiores e mais uniformes.</p>
<p>(4) O desafio, portanto, não é apenas técnico. Trata-se de reconhecer que a produtividade agrícola depende de processos ecológicos que não aparecem na nota fiscal, mas que, se interrompidos, cobram um preço alto. Proteger os polinizadores é, antes de tudo, proteger a própria agricultura.</p>
<p class="muted">Texto elaborado para fins didáticos.</p>`;

DB.add({
 id:'port', nome:'Língua Portuguesa', mod:'Conhecimentos Gerais', qtd:6, icon:'📝',
 intro:`6 questões (1 ponto cada), 4º critério de desempate. Nas provas de nível superior da FURB (Eng. Agrônomo FLORAM 2024, Biguaçu 2025 e Guabiruba 2024), <b>todas as questões de Português partem de um texto-base</b> — geralmente uma reportagem de divulgação científica sobre meio ambiente, energia ou agricultura (biodiesel, combustível sustentável de aviação etc.). As questões misturam interpretação com gramática <i>aplicada a trechos do texto</i>.`,
 topicos:[
 {t:'0. Raio-X: como a FURB cobra Português', html:`
  <p>Analisando as provas de nível superior da FURB de 2019 a 2025, os assuntos que mais aparecem são:</p>
  <table><tr><th>Assunto</th><th>Como aparece</th><th>Frequência</th></tr>
  <tr><td>Interpretação e resumo</td><td>"Assinale o resumo mais adequado"; "É correto o que se afirma em I, II..."; V/F sobre o texto</td><td>★★★★★</td></tr>
  <tr><td>Gêneros textuais</td><td>Lista de características (I a IV) — quais pertencem ao gênero do texto (reportagem, notícia, artigo de divulgação científica)</td><td>★★★★</td></tr>
  <tr><td>Relações de sentido / conectivos</td><td>"Assinale a relação de sentido construída no excerto" (causa e consequência, concessão, explicação...)</td><td>★★★★</td></tr>
  <tr><td>Pontuação</td><td>"As sentenças tiveram sua pontuação alterada. Qual ainda pode ser considerada correta?"; associar função da vírgula (isolar adjunto, aposto, enumeração)</td><td>★★★★</td></tr>
  <tr><td>Crase e homófonos (há/a/à)</td><td>Texto com lacunas: "preenche correta e respectivamente"</td><td>★★★</td></tr>
  <tr><td>Colocação pronominal</td><td>"Assinale a correta colocação pronominal segundo a norma-padrão"</td><td>★★★</td></tr>
  <tr><td>Sintaxe</td><td>V/F sobre funções sintáticas de trechos (sujeito, adjunto, aposto, orações)</td><td>★★★</td></tr>
  <tr><td>Semântica</td><td>Denotação/conotação; sinônimo "sem prejuízo de sentido"</td><td>★★★</td></tr>
  <tr><td>Funções da linguagem</td><td>Asserção I PORQUE asserção II</td><td>★★</td></tr>
  <tr><td>Figuras de linguagem</td><td>Frases com a figura entre parênteses — quais estão corretas</td><td>★★</td></tr>
  <tr><td>Porquês, formação de palavras, aposto, referenciação (anáforas)</td><td>Itens I a V; associação de colunas</td><td>★★</td></tr></table>
  <div class="box"><b>Formatos típicos da banca</b> (treine todos):<br>
  1) <b>V/F em sequência</b>: "(__) ... Assinale a sequência correta: V − F − V".<br>
  2) <b>Itens I, II, III</b>: "É correto o que se afirma em: I e III, apenas".<br>
  3) <b>Associação de colunas</b>: "Associe a segunda coluna de acordo com a primeira".<br>
  4) <b>Asserções</b> ligadas por PORQUE / DESDE QUE / CONTUDO / SENDO QUE: decidir se cada uma é verdadeira e se a II justifica (ou complementa) a I.<br>
  5) <b>Lacunas</b>: "correta e respectivamente preenche as lacunas".</div>
  <p><b>Estratégia para asserções:</b> julgue a I sozinha, depois a II sozinha. Só se ambas forem verdadeiras você analisa a relação ("a II justifica a I?"). Se uma for falsa, a relação nem importa.</p>
  <p><b>Estratégia para V/F:</b> comece pelo item de que você tem mais certeza e elimine as alternativas incompatíveis. Muitas vezes dois itens bastam.</p>`,
  links:[['Como resolver questões de asserção-razão',YT('questões de asserção e razão como resolver concurso')],['Provas FURB no PCI Concursos','https://www.pciconcursos.com.br/provas/furb']]},

 {t:'1. Compreensão, interpretação, inferência e resumo', html:`
  <h3>Compreender × interpretar</h3>
  <ul><li><b>Compreensão</b>: recuperar o que está <u>explícito</u>. Perguntas do tipo "segundo o texto", "de acordo com o autor".</li>
  <li><b>Interpretação</b>: deduzir o que está <u>implícito</u> a partir de pistas do texto. Perguntas do tipo "infere-se", "depreende-se", "conclui-se".</li></ul>
  <h3>Implícitos</h3>
  <ul><li><b>Pressuposto</b>: informação que está <u>marcada linguisticamente</u> e não pode ser negada sem contradição. Marcadores: verbos que indicam mudança/permanência (<i>deixar de, continuar, passar a, voltar a</i>), advérbios (<i>ainda, já, também, até</i>), adjetivos e orações adjetivas. Ex.: "O rio <u>voltou</u> a transbordar" → pressupõe que já havia transbordado.</li>
  <li><b>Subentendido</b>: insinuação que <u>depende do contexto</u> e de quem fala; o falante pode negar ("eu não disse isso"). Ex.: "Nossa, como esta sala está abafada" (pedido para abrir a janela).</li>
  <li><b>Inferência</b>: conclusão lógica autorizada pelo texto. Não pode depender de conhecimento externo que contradiga o texto.</li></ul>
  <h3>Os 3 erros que as alternativas erradas exploram</h3>
  <ol><li><b>Extrapolação</b>: vai além do que o texto permite ("o hidrogel <u>acaba</u> com a absorção de água" quando o texto diz que <u>controla</u>). Desconfie de <i>sempre, nunca, todos, exclusivamente, apenas, somente, totalmente</i>.</li>
  <li><b>Redução</b>: pega um detalhe e apresenta como ideia central.</li>
  <li><b>Contradição</b>: afirma o oposto do texto, às vezes trocando um conectivo ou uma palavra-chave.</li></ul>
  <h3>Questões de resumo (muito comuns na FURB)</h3>
  <p>A banca apresenta 5 resumos quase iguais e muda <b>um detalhe</b> em cada: um nome técnico trocado (pallets × recheios), uma informação acrescentada que não está no texto ("biodiesel <u>brasileiro</u>"), um elemento importante omitido (a origem científica da informação), um erro de grafia. Compare os resumos <u>entre si</u>, palavra por palavra, e depois com o texto.</p>
  <h3>Tese, argumentos e estrutura</h3>
  <ul><li><b>Tese</b>: a ideia defendida (geralmente na introdução ou na conclusão).</li>
  <li>Tipos de argumento: de autoridade (cita especialista/pesquisa), por exemplificação, por dados estatísticos, de causa e consequência, por comparação/analogia, de consenso.</li>
  <li>Na divulgação científica, a voz do pesquisador aparece em <b>discurso direto</b> (entre aspas) ou <b>indireto</b> ("o pesquisador explica que...").</li></ul>`,
  links:[['Interpretação de texto – técnicas',YT('interpretação de texto técnicas para concurso extrapolação redução contradição')],['Pressuposto e subentendido',YT('pressupostos e subentendidos aula')],['Como resolver questões de resumo',YT('questão de resumo de texto concurso como resolver')]]},

 {t:'2. Tipos e gêneros textuais', html:`
  <h3>Tipos (sequências) textuais — estrutura</h3>
  <table><tr><th>Tipo</th><th>Marcas</th></tr>
  <tr><td>Narrativo</td><td>Fatos em sequência temporal, personagens, verbos no pretérito perfeito, marcadores de tempo</td></tr>
  <tr><td>Descritivo</td><td>Caracterização, adjetivos, verbos de estado, pretérito imperfeito, simultaneidade</td></tr>
  <tr><td>Expositivo</td><td>Explica um assunto de forma objetiva, presente atemporal, definições, dados</td></tr>
  <tr><td>Argumentativo/dissertativo</td><td>Defende tese, operadores argumentativos, modalizadores ("é preciso", "certamente")</td></tr>
  <tr><td>Injuntivo/instrucional</td><td>Orienta ações, imperativo ou infinitivo (manuais, receitas, normas)</td></tr></table>
  <h3>Gêneros (uso social) mais cobrados</h3>
  <ul>
  <li><b>Notícia</b>: relata fato <u>recente</u> e relevante, linguagem objetiva, 3ª pessoa, lide (o quê, quem, quando, onde, como, por quê) no primeiro parágrafo, pirâmide invertida.</li>
  <li><b>Reportagem</b>: aprofunda um tema, <u>não necessariamente recente</u>; traz entrevistas, dados, contexto e várias fontes. Pode ter traços de autoria e de exposição.</li>
  <li><b>Nota</b> (jornalística): informação curta, de rápido consumo.</li>
  <li><b>Artigo de divulgação científica</b>: compartilha resultados de pesquisas para o público leigo, com linguagem <u>explicativa e didática</u>, diferente da linguagem especializada do <b>artigo científico</b> acadêmico (que tem autoria declarada, metodologia, resultados e discussão aprofundados).</li>
  <li><b>Artigo de opinião</b>: dissertativo-argumentativo, assinado, defende ponto de vista. <b>Editorial</b>: opinião do veículo, sem assinatura individual.</li>
  <li><b>Crônica</b>: texto curto, cotidiano, tom leve/reflexivo, mistura narração e comentário.</li>
  <li><b>Resenha</b>: resume <u>e</u> avalia uma obra (descrição + opinião).</li>
  <li><b>Textos técnicos/oficiais</b>: ofício, memorando (hoje "ofício" no padrão da Redação Oficial), parecer, laudo, relatório, ata — impessoalidade, clareza, concisão, formalidade, padronização.</li></ul>
  <div class="box">Na FURB, a pergunta costuma ser: "São relativas ao gênero do texto lido as características indicadas em...". Identifique primeiro o gênero (quase sempre reportagem ou divulgação científica) e depois avalie cada item.</div>`,
  links:[['Tipos e gêneros textuais',YT('tipos textuais e gêneros textuais diferença concurso')],['Notícia x reportagem',YT('diferença entre notícia e reportagem')],['Divulgação científica',YT('gênero texto de divulgação científica características')]]},

 {t:'3. Funções da linguagem e figuras de linguagem', html:`
  <h3>Funções da linguagem (Jakobson)</h3>
  <table><tr><th>Função</th><th>Elemento</th><th>Características</th></tr>
  <tr><td>Referencial (denotativa)</td><td>Referente/contexto</td><td>Informar com objetividade, 3ª pessoa. Predomina em notícias, reportagens, textos científicos.</td></tr>
  <tr><td>Emotiva (expressiva)</td><td>Emissor</td><td>1ª pessoa, subjetividade, interjeições, exclamações.</td></tr>
  <tr><td>Conativa (apelativa)</td><td>Receptor</td><td>Persuasão, imperativo, vocativo, 2ª pessoa (você). Publicidade, discursos.</td></tr>
  <tr><td>Fática</td><td>Canal</td><td>Testar/manter contato: "Alô", "Entendeu?", "Bom dia".</td></tr>
  <tr><td>Metalinguística</td><td>Código</td><td>Linguagem falando de si mesma: dicionário, gramática, filme sobre cinema.</td></tr>
  <tr><td>Poética</td><td>Mensagem</td><td>Foco na forma: rima, ritmo, sonoridade, figuras.</td></tr></table>
  <p class="muted">Pegadinha FURB: a asserção II descreve a função <u>conativa</u> (foco no receptor) como se fosse a referencial. I verdadeira, II falsa.</p>
  <h3>Figuras de linguagem</h3>
  <p><b>De palavra (semânticas)</b></p>
  <ul><li><b>Metáfora</b>: comparação implícita ("Aquele rio é uma veia da cidade"). <b>Comparação/símile</b>: com conectivo ("é <u>como</u> ouro líquido"). Atenção: com "como", a rigor é comparação, mas muitas bancas aceitam como metáfora em sentido amplo.</li>
  <li><b>Metonímia</b>: substituição por relação de proximidade (autor pela obra, continente pelo conteúdo, marca pelo produto, parte pelo todo — esta última também chamada <b>sinédoque</b>).</li>
  <li><b>Catacrese</b>: metáfora desgastada por falta de termo próprio ("pé da mesa", "braço da cadeira").</li>
  <li><b>Antonomásia</b>: nome substituído por característica ("o Poeta dos Escravos").</li>
  <li><b>Sinestesia</b>: mistura de sentidos ("voz doce", "cheiro quente").</li></ul>
  <p><b>De construção (sintáticas)</b></p>
  <ul><li><b>Elipse</b>: omissão de termo facilmente identificável ("Na sala, apenas dois técnicos").</li>
  <li><b>Zeugma</b>: omissão de termo já expresso ("Ele estuda solos; ela, botânica").</li>
  <li><b>Hipérbato</b>: inversão da ordem direta ("Criaram diversos empregos as empresas" — sujeito no fim).</li>
  <li><b>Anacoluto</b>: termo solto, quebra sintática ("O produtor, ninguém o ouviu").</li>
  <li><b>Pleonasmo</b>: repetição enfática ("Vi com meus próprios olhos"). Vicioso: "subir para cima".</li>
  <li><b>Polissíndeto</b>: repetição de conectivos ("e chove, e venta, e alaga"). <b>Assíndeto</b>: ausência de conectivos ("Vim, vi, venci"). Atenção: uma frase com "e ... e ..." é polissíndeto, não assíndeto!</li>
  <li><b>Silepse</b>: concordância com a ideia, não com a forma — de número ("A maioria dos investidores <u>ficaram</u>"), de gênero ("Vossa Excelência está <u>preocupado</u>"), de pessoa ("Os brasileiros <u>somos</u> otimistas").</li>
  <li><b>Anáfora</b> (figura): repetição no início de versos/frases.</li></ul>
  <p><b>De pensamento</b></p>
  <ul><li><b>Antítese</b>: ideias opostas lado a lado ("lucro e prejuízo"). <b>Paradoxo/oxímoro</b>: ideias opostas que se fundem numa afirmação aparentemente absurda ("gastar para economizar", "silêncio ensurdecedor").</li>
  <li><b>Hipérbole</b>: exagero. <b>Eufemismo</b>: suavização ("partiu" = morreu). <b>Ironia</b>: dizer o contrário. <b>Prosopopeia/personificação</b>: ação humana a seres inanimados. <b>Gradação</b>: sequência crescente/decrescente. <b>Apóstrofe</b>: invocação ("Ó mar salgado...").</li></ul>`,
  links:[['Funções da linguagem',YT('funções da linguagem Jakobson aula concurso')],['Figuras de linguagem completas',YT('figuras de linguagem todas aula completa concurso')],['Silepse, hipérbato, assíndeto',YT('silepse hipérbato assíndeto polissíndeto figuras de sintaxe')]]},

 {t:'4. Coesão, coerência, referenciação e conectivos', html:`
  <h3>Coesão referencial</h3>
  <ul><li><b>Anáfora</b>: o termo retoma algo já dito ("O IMA publicou o edital. <u>Ele</u> prevê..."). <b>Catáfora</b>: antecipa algo que virá ("Só quero <u>isto</u>: aprovação").</li>
  <li>Mecanismos: pronomes, advérbios (<i>lá, aí</i>), numerais (<i>o primeiro... o segundo</i>), <b>sinônimos</b>, <b>hiperônimos</b> (soja → "a leguminosa"), <b>expressões nominais definidas</b> ("o fabricante de São José dos Campos" = Embraer), <b>elipse</b>, nominalização ("Os técnicos vistoriaram... <u>A vistoria</u>...").</li>
  <li>Questão típica FURB: "indique o referente de cada termo anafórico" — volte ao texto e substitua o termo pelo candidato a referente; se o sentido se mantém, achou.</li></ul>
  <h3>Coesão sequencial: relações de sentido</h3>
  <table><tr><th>Relação</th><th>Conectivos</th><th>Observação</th></tr>
  <tr><td>Adição</td><td>e, nem, também, além disso, ademais, não só... mas também</td><td>"nem" = e não</td></tr>
  <tr><td>Adversidade (oposição)</td><td>mas, porém, contudo, todavia, entretanto, no entanto, não obstante</td><td>Ideia de oposição <b>prevalece</b> (vem depois)</td></tr>
  <tr><td>Concessão</td><td>embora, conquanto, ainda que, mesmo que, posto que, apesar de (que), se bem que</td><td>Verbo no <b>subjuntivo</b>; a ideia principal está na outra oração</td></tr>
  <tr><td>Alternância</td><td>ou, ou...ou, ora...ora, quer...quer</td><td></td></tr>
  <tr><td>Conclusão</td><td>logo, portanto, por isso, assim, então, pois (deslocado, após o verbo)</td><td>"O desafio, <u>portanto</u>, não é técnico"</td></tr>
  <tr><td>Explicação</td><td>pois (antes do verbo), porque, que, porquanto</td><td>Coordenada explicativa justifica uma ordem/opinião</td></tr>
  <tr><td>Causa</td><td>porque, como (no início), já que, visto que, uma vez que, dado que</td><td>Subordinada adverbial causal</td></tr>
  <tr><td>Consequência</td><td>(tão/tanto/tal)... que, de modo que, de sorte que</td><td>"Choveu tanto <u>que</u> a ponte caiu"</td></tr>
  <tr><td>Condição</td><td>se, caso, desde que, contanto que, a menos que, salvo se</td><td>"desde que" + subjuntivo = condição</td></tr>
  <tr><td>Finalidade</td><td>para que, a fim de que, para (+ infinitivo)</td><td></td></tr>
  <tr><td>Conformidade</td><td>conforme, segundo, consoante, como (= conforme)</td><td></td></tr>
  <tr><td>Comparação</td><td>como, tal qual, (mais/menos)... (do) que</td><td></td></tr>
  <tr><td>Proporção</td><td>à medida que, à proporção que, ao passo que, quanto mais... mais</td><td>≠ "na medida em que" (causa)</td></tr>
  <tr><td>Tempo</td><td>quando, enquanto, assim que, logo que, desde que (+ indicativo)</td><td>"desde que" + indicativo = tempo</td></tr></table>
  <div class="box">💡 Uma relação de <b>causa e consequência</b> também aparece sem conectivo explícito: "como a proporção de biodiesel iria crescer, seria exigida a adoção de tecnologias" (o crescimento é causa; a exigência, consequência). Foi exatamente o que a FURB cobrou em 2024.</div>
  <h3>Operadores argumentativos</h3>
  <p><i>até, inclusive, mesmo</i> (argumento mais forte); <i>aliás, além do mais</i> (argumento adicional decisivo); <i>ou seja, isto é</i> (reformulação); <i>pelo contrário</i>; <i>apenas, só</i> (restrição); <i>quase</i>; <i>ainda</i> (continuidade ou acréscimo).</p>
  <h3>Coerência</h3>
  <p>É a lógica interna do texto: não contradição, continuidade temática, progressão (o texto acrescenta informação nova) e relação com o mundo real.</p>`,
  links:[['Coesão referencial e anáfora',YT('coesão referencial anáfora catáfora concurso')],['Conectivos e relações de sentido',YT('conectivos relações de sentido concurso aula completa')],['Operadores argumentativos',YT('operadores argumentativos aula')]]},

 {t:'5. Ortografia, acentuação, porquês e palavras confusas', html:`
  <h3>Porquês</h3>
  <table><tr><th>Forma</th><th>Uso</th><th>Exemplo</th></tr>
  <tr><td>por que</td><td>Pergunta direta ou indireta; = pelo qual / pela qual / por qual motivo</td><td>"Por que a licença foi negada?" / "Explicou <u>por que</u> faltou" / "O caminho por que passei"</td></tr>
  <tr><td>por quê</td><td>Fim de frase (antes de pontuação)</td><td>"Faltou por quê?"</td></tr>
  <tr><td>porque</td><td>Conjunção causal/explicativa (= pois, uma vez que)</td><td>"Aumentou porque há demanda"</td></tr>
  <tr><td>porquê</td><td>Substantivo (= o motivo), vem com determinante</td><td>"O porquê do crescimento"</td></tr></table>
  <h3>Acentuação (regras atuais)</h3>
  <ul><li><b>Oxítonas</b>: acentuam-se as terminadas em <b>a, e, o, em, ens</b> (+ s): sofá, café, avô, também, parabéns.</li>
  <li><b>Paroxítonas</b>: acentuam-se as terminadas em <b>l, n, r, x, ps, ã(s), ão(s), i(s), u(s), um, uns, on(s), ditongo oral</b>: útil, hífen, caráter, tórax, bíceps, órfã, órgão, júri, vírus, álbum, próton, história, água. <u>Não</u> se acentuam paroxítonas terminadas em <b>a, e, o, em, ens</b>: item, itens, hifens (sem acento!), jovem.</li>
  <li><b>Proparoxítonas</b>: todas (agrícola, hidráulica, fósforo).</li>
  <li><b>Hiatos</b> i/u tônicos, sozinhos na sílaba ou com s: saída, saúde, baú, país. Não se acentuam antes de nh (rainha), nem quando repetidos (xiita), nem paroxítonas com ditongo antes (feiura, baiuca).</li>
  <li>Ditongos abertos <b>éi, ói</b> só levam acento em oxítonas e monossílabos (papéis, herói, dói); nas paroxítonas não: ideia, assembleia, heroico, jiboia.</li>
  <li>Sem acento: voo, enjoo, creem, leem, veem, deem. <b>Diferenciais mantidos</b>: pôde (passado) × pode; pôr (verbo) × por; têm/vêm (plural) × tem/vem; fôrma (opcional).</li></ul>
  <h3>Hífen com prefixos (regra prática)</h3>
  <ul><li>Prefixo terminado em vogal + palavra iniciada por <b>vogal igual</b> → hífen: micro-ondas, anti-inflamatório. Vogais diferentes → junto: autoestima, agroindústria, infraestrutura.</li>
  <li>Prefixo + palavra iniciada por <b>h</b> → hífen: anti-higiênico, super-homem (exceção: subumano, reabilitar...).</li>
  <li>Prefixo terminado em vogal + r/s → dobra: antirrábico, ultrassom, contrarregra.</li>
  <li>Sempre com hífen: ex-, vice-, pré-, pós-, pró- (tônicos), além-, recém-, sem-.</li></ul>
  <h3>Palavras confusas</h3>
  <ul><li><b>há</b> (tempo passado/existir: "há dez anos") × <b>a</b> (futuro/distância: "daqui a dois dias", "a 5 km").</li>
  <li><b>mal</b> (oposto de bem; advérbio/substantivo) × <b>mau</b> (oposto de bom; adjetivo).</li>
  <li><b>senão</b> (caso contrário; mas sim; defeito) × <b>se não</b> (caso não).</li>
  <li><b>a fim de</b> (finalidade) × <b>afim</b> (semelhante). <b>acerca de</b> (sobre) × <b>há cerca de</b> (faz aproximadamente) × <b>a cerca de</b> (distância).</li>
  <li><b>onde</b> (lugar fixo) × <b>aonde</b> (verbos de movimento com "a": ir, chegar).</li>
  <li><b>tampouco</b> (também não) × <b>tão pouco</b> (muito pouco). <b>demais</b> (excessivamente; os outros) × <b>de mais</b> (oposto de "de menos").</li>
  <li>Parônimos: <b>eminente</b> (ilustre) × <b>iminente</b> (prestes a ocorrer); <b>ratificar</b> (confirmar) × <b>retificar</b> (corrigir); <b>infligir</b> (aplicar pena) × <b>infringir</b> (violar); <b>descriminar</b> (inocentar) × <b>discriminar</b> (distinguir); <b>deferir</b> (atender) × <b>diferir</b> (adiar/divergir); <b>vultoso</b> (grande) × <b>vultuoso</b> (inchado).</li></ul>`,
  links:[['Porquês em 10 minutos',YT('uso dos porquês aula rápida concurso')],['Acentuação – Novo Acordo',YT('regras de acentuação novo acordo ortográfico concurso')],['Hífen com prefixos',YT('uso do hífen com prefixos novo acordo')],['Há x a, mal x mau, senão x se não',YT('há ou a mal ou mau senão ou se não')]]},

 {t:'6. Morfologia: classes, formação de palavras, verbos', html:`
  <h3>Classes de palavras (10)</h3>
  <p><b>Variáveis</b>: substantivo, artigo, adjetivo, numeral, pronome, verbo. <b>Invariáveis</b>: advérbio, preposição, conjunção, interjeição.</p>
  <ul><li>A mesma palavra muda de classe conforme o contexto (<b>derivação imprópria</b>): "o <u>jantar</u>" (verbo → substantivo), "falou <u>alto</u>" (adjetivo → advérbio).</li>
  <li><b>Pronomes</b>: pessoais (retos e oblíquos), de tratamento, possessivos, demonstrativos (este/esse/aquele — <i>este</i> para o que vai ser dito e o mais próximo; <i>esse</i> para o que já foi dito), indefinidos (alguém, ninguém, todo, algum, qualquer), interrogativos, relativos (que, o qual, cujo, onde, quem, quanto).</li></ul>
  <h3>Valores do QUE</h3>
  <ul><li><b>Pronome relativo</b>: retoma antecedente; troca por "o qual" ("O técnico <u>que</u> vistoriou").</li>
  <li><b>Conjunção integrante</b>: inicia oração substantiva; troca a oração por "isso" ("Sei <u>que</u> passarei" → Sei isso).</li>
  <li><b>Conjunção</b> causal, explicativa, consecutiva ("tão alto <u>que</u>"), comparativa ("mais <u>que</u>"), adversativa ("outro <u>que</u> não ele").</li>
  <li><b>Advérbio de intensidade</b> ("<u>Que</u> lindo!"), <b>pronome interrogativo/indefinido</b>, <b>substantivo</b> ("um quê de mistério" — acentuado), <b>preposição</b> ("tenho <u>que</u> ir").</li>
  <li><b>Partícula expletiva/de realce</b> ("Nós é <u>que</u> decidimos" — pode ser retirada).</li></ul>
  <h3>Valores do SE</h3>
  <ul><li><b>Pronome apassivador</b> (VTD): "Vendem-se mudas" = mudas são vendidas (verbo concorda).</li>
  <li><b>Índice de indeterminação do sujeito</b> (VTI, VI, VL): "Precisa-se de técnicos"; "Vive-se bem aqui" (verbo no singular).</li>
  <li><b>Pronome reflexivo/recíproco</b>, <b>parte integrante do verbo</b> (queixar-se, arrepender-se), <b>conjunção condicional</b> (se = caso) ou <b>integrante</b> ("Não sei <u>se</u> virá"), <b>partícula expletiva</b> ("Foi-se embora").</li></ul>
  <h3>Formação de palavras</h3>
  <ul><li><b>Derivação prefixal</b> (refazer, desleal, infeliz, reflorestar) e <b>sufixal</b> (gasificar = gás + ificar; hidrogenar = hidrogênio + ar; florestal = floresta + al).</li>
  <li><b>Prefixal e sufixal</b> (a palavra existe com só um dos afixos): infelizmente (infeliz / felizmente existem).</li>
  <li><b>Parassintética</b>: prefixo e sufixo <u>ao mesmo tempo</u>, sem os quais a palavra não existe: entristecer, amanhecer, emagrecer, esverdear, esfriar, desalmado.</li>
  <li><b>Regressiva</b>: redução, geralmente substantivo a partir de verbo: o combate (combater), a pesca (pescar), o debate.</li>
  <li><b>Imprópria</b>: mudança de classe ("o não", "o porquê").</li>
  <li><b>Composição por justaposição</b> (sem perda de fonemas): girassol, pontapé, guarda-chuva, passatempo. <b>Por aglutinação</b> (com perda): planalto (plano+alto), embora (em boa hora), fidalgo, aguardente.</li>
  <li><b>Compostos eruditos</b> com radicais gregos/latinos: <i>biodegradável, fotossíntese, hidrelétrica, geotérmico, agrotóxico</i> — tratados como composição (radical + radical). <b>Hibridismo</b>: radicais de línguas diferentes (automóvel, sociologia, televisão, burocracia).</li>
  <li>Outros: abreviação (moto, foto), sigla (IMA, CAR), onomatopeia.</li></ul>
  <h3>Verbos: tempos, modos e vozes</h3>
  <ul><li><b>Indicativo</b> (certeza): presente, pretérito perfeito (ação concluída: "fiz"), imperfeito (habitual/durativa no passado: "fazia"), mais-que-perfeito (anterior a outro passado: "fizera" = tinha feito), futuro do presente ("farei"), futuro do pretérito (condição, hipótese, polidez: "faria").</li>
  <li><b>Subjuntivo</b> (dúvida, hipótese, desejo): presente ("que eu faça"), pretérito imperfeito ("se eu fizesse"), futuro ("quando eu fizer").</li>
  <li><b>Imperativo</b>: ordem, pedido, conselho.</li>
  <li>Formas nominais: infinitivo, gerúndio, particípio.</li>
  <li><b>Voz passiva analítica</b>: ser + particípio, mantendo o tempo do verbo da ativa: "colheu" → "foi colhido"; "colhia" → "era colhido"; "colherá" → "será colhido"; "tem colhido" → "tem sido colhido".</li></ul>`,
  links:[['Classes de palavras',YT('classes de palavras resumo concurso')],['Funções do QUE e do SE',YT('funções do que e do se concurso aula')],['Formação de palavras (derivação e composição)',YT('processos de formação de palavras derivação parassintética composição aglutinação')],['Vozes verbais e transposição',YT('voz ativa para voz passiva transposição concurso')]]},

 {t:'7. Sintaxe: termos da oração e período composto', html:`
  <h3>Termos essenciais</h3>
  <ul><li><b>Sujeito</b>: simples, composto, oculto/desinencial, indeterminado (3ª pessoa do plural sem referente; VTI/VI/VL + se), oração sem sujeito (haver = existir; fazer/estar/ser indicando tempo; fenômenos da natureza).</li>
  <li><b>Predicado</b>: verbal (núcleo = verbo de ação), nominal (verbo de ligação + predicativo do sujeito), verbo-nominal (dois núcleos: "Os técnicos voltaram <u>exaustos</u>").</li></ul>
  <h3>Termos integrantes</h3>
  <ul><li><b>Objeto direto</b> (sem preposição obrigatória) e <b>indireto</b> (com preposição exigida pelo verbo).</li>
  <li><b>Complemento nominal</b>: completa substantivo abstrato, adjetivo ou advérbio, com preposição; tem sentido <u>passivo</u> (é alvo): "a proteção <u>das nascentes</u>" (as nascentes são protegidas).</li>
  <li><b>Agente da passiva</b>: "foi lavrado <u>pelo fiscal</u>".</li></ul>
  <h3>Termos acessórios</h3>
  <ul><li><b>Adjunto adnominal</b>: caracteriza o substantivo (artigos, adjetivos, pronomes, numerais, locuções adjetivas). Com preposição, tem sentido <u>ativo</u> ou de posse: "a vistoria <u>do fiscal</u>" (o fiscal vistoria) × "a vistoria <u>da área</u>" (complemento nominal: a área é vistoriada).</li>
  <li><b>Adjunto adverbial</b>: circunstância (tempo, lugar, modo, causa, intensidade...). Deslocado para o início, costuma vir com vírgula (obrigatória se for longo).</li>
  <li><b>Aposto</b>: <i>explicativo</i> (entre vírgulas: "Leonardo, <u>professor da Unicamp</u>,"), <i>especificativo</i> (sem vírgula, individualiza um termo genérico: "o engenheiro químico <u>Leonardo</u>", "a cidade <u>de Concórdia</u>"), enumerativo, resumitivo ("tudo, nada"), distributivo.</li>
  <li><b>Vocativo</b>: chamamento, isolado por vírgula, não pertence à oração.</li>
  <li><b>Predicativo</b>: termos como "Tecnicamente conhecidos como recheios, os tubinhos..." funcionam como <u>predicativo do sujeito deslocado</u> (atribuem característica ao sujeito), e não como adjunto adverbial.</li></ul>
  <h3>Período composto por coordenação</h3>
  <p>Orações independentes sintaticamente: aditivas, adversativas, alternativas, conclusivas, explicativas, e as <b>assindéticas</b> (sem conectivo).</p>
  <h3>Período composto por subordinação</h3>
  <ul><li><b>Substantivas</b> (equivalem a "isso"): subjetiva ("É necessário <u>que</u>..."), objetiva direta, objetiva indireta, completiva nominal, predicativa, apositiva.</li>
  <li><b>Adjetivas</b> (pronome relativo): <i>restritivas</i> (sem vírgula, delimitam) × <i>explicativas</i> (com vírgula, generalizam). A troca altera o sentido!</li>
  <li><b>Adverbiais</b>: causais, comparativas, concessivas, condicionais, conformativas, consecutivas, finais, proporcionais, temporais.</li>
  <li><b>Reduzidas</b>: sem conectivo, com verbo no infinitivo, gerúndio ou particípio ("<u>Concluída a vistoria</u>, o fiscal lavrou o auto" = quando foi concluída).</li></ul>
  <div class="box">Para contar orações: <b>1 verbo (ou locução verbal) = 1 oração</b>. "podem ser feitos" é uma locução só.</div>`,
  links:[['Termos da oração – aula completa',YT('termos essenciais integrantes acessórios da oração aula completa')],['Complemento nominal x adjunto adnominal',YT('complemento nominal ou adjunto adnominal diferença')],['Aposto explicativo x especificativo',YT('aposto explicativo e especificativo diferença')],['Orações subordinadas',YT('orações subordinadas substantivas adjetivas adverbiais resumo')]]},

 {t:'8. Concordância verbal e nominal', html:`
  <h3>Concordância verbal — casos clássicos</h3>
  <ul><li><b>Haver</b> (= existir/ocorrer) e <b>fazer</b> (tempo decorrido) são impessoais: "<u>Houve</u> falhas", "<u>Faz</u> dez anos", "<u>Deve haver</u> soluções" (o auxiliar também fica no singular). <b>Existir</b>, <b>ocorrer</b>, <b>acontecer</b> concordam: "<u>Existem</u> falhas".</li>
  <li><b>Voz passiva sintética</b> (VTD + se): concorda com o sujeito paciente — "<u>Recuperam-se</u> áreas degradadas". <b>Índice de indeterminação</b> (VTI + se): singular — "<u>Trata-se</u> de normas", "<u>Precisa-se</u> de fiscais".</li>
  <li><b>Sujeito posposto</b>: concorda normalmente — "<u>Chegaram</u> os laudos".</li>
  <li><b>Expressões partitivas</b> (a maioria de, grande parte de, metade de) + plural: verbo no singular ou plural (silepse): "A maioria dos produtores <u>aderiu/aderiram</u>".</li>
  <li><b>Porcentagem</b>: concorda com o numeral ou com o especificador: "1% dos solos <u>está</u> contaminado"; "30% da área <u>foi</u> desmatada"; com determinante, concorda com ele: "<u>Os</u> 20% restantes <u>foram</u>".</li>
  <li><b>Um dos que</b>: preferencialmente plural — "Ele é um dos técnicos que mais <u>trabalham</u>".</li>
  <li><b>Pronome relativo "que"</b>: verbo concorda com o antecedente — "Fui eu que <u>fiz</u>". Com <b>"quem"</b>: 3ª pessoa do singular ou concorda com o antecedente — "Fui eu quem <u>fez/fiz</u>".</li>
  <li><b>Sujeito composto anteposto</b>: plural. Posposto: plural ou concorda com o mais próximo.</li>
  <li><b>Verbo ser</b>: concorda preferencialmente com o predicativo plural ou com pessoa: "Tudo <u>são</u> flores"; "O problema <u>são</u> os agrotóxicos"; horas e datas: "<u>São</u> dez horas", "<u>É</u> uma hora".</li>
  <li><b>Nomes próprios no plural</b> com artigo plural: "Os Estados Unidos <u>são</u>"; sem artigo: singular.</li></ul>
  <h3>Concordância nominal</h3>
  <ul><li>Adjetivo posposto a vários substantivos: concorda com o mais próximo ou vai ao plural ("solo e água <u>contaminada/contaminados</u>"). Anteposto: concorda com o mais próximo ("<u>contaminada</u> água e solo").</li>
  <li><b>É proibido / é necessário / é bom</b>: invariável sem determinante ("É proibido <u>entrada</u>"); concorda com determinante ("É proibid<u>a</u> <u>a</u> entrada").</li>
  <li><b>Anexo, incluso, obrigado, mesmo, próprio, quite, leso</b>: concordam ("Seguem <u>anexas</u> as fotos"; "Elas <u>mesmas</u>"). <b>Em anexo</b> é invariável.</li>
  <li><b>Meio</b>: advérbio (= um pouco) invariável ("meio preocupada"); numeral concorda ("meia hora", "meio-dia e meia").</li>
  <li><b>Bastante</b>: advérbio invariável ("bastante cansados"); adjetivo/pronome varia ("bastantes razões").</li>
  <li><b>Menos</b> e <b>alerta</b> são invariáveis ("menos pessoas", "Estamos alerta").</li>
  <li><b>Possível</b> em "o mais/menos ... possível" concorda com o artigo: "áreas <u>o mais</u> preservadas <u>possível</u>"; "áreas <u>as mais</u> preservadas <u>possíveis</u>".</li></ul>`,
  links:[['Concordância verbal completa',YT('concordância verbal casos especiais concurso aula completa')],['Concordância nominal',YT('concordância nominal casos especiais concurso')],['Haver e fazer impessoais',YT('verbo haver e fazer impessoal concordância')]]},

 {t:'9. Regência, crase e colocação pronominal', html:`
  <h3>Regência verbal — verbos que mais caem</h3>
  <table><tr><th>Verbo</th><th>Sentido → regência</th></tr>
  <tr><td>Assistir</td><td>ver/presenciar → VTI (a): "assistir <u>ao</u> vídeo"; ajudar → VTD; morar → VI (em)</td></tr>
  <tr><td>Aspirar</td><td>desejar → VTI (a): "aspira <u>ao</u> cargo"; inalar → VTD</td></tr>
  <tr><td>Visar</td><td>pretender → VTI (a) ("visa <u>à</u> proteção"); mirar/dar visto → VTD</td></tr>
  <tr><td>Obedecer / desobedecer</td><td>VTI (a): "obedecer <u>às</u> normas"</td></tr>
  <tr><td>Preferir</td><td>VTDI: preferir algo <u>a</u> algo (nunca "do que", nem "mais")</td></tr>
  <tr><td>Implicar</td><td>acarretar → VTD: "implica riscos" (sem "em")</td></tr>
  <tr><td>Chegar / ir</td><td>VI com preposição <u>a</u>: "chegou <u>ao</u> local", "foi <u>à</u> fazenda"</td></tr>
  <tr><td>Esquecer / lembrar</td><td>VTD ("esqueci o laudo") ou pronominal + de ("esqueci-me do laudo")</td></tr>
  <tr><td>Informar, avisar, comunicar</td><td>alguém de algo / algo a alguém</td></tr>
  <tr><td>Pagar / perdoar</td><td>algo (coisa) a alguém (pessoa)</td></tr>
  <tr><td>Proceder</td><td>realizar → VTI (a): "procedeu <u>à</u> vistoria"</td></tr>
  <tr><td>Responder</td><td>VTI (a): "responder <u>ao</u> ofício"</td></tr>
  <tr><td>Simpatizar / antipatizar</td><td>com (não são pronominais)</td></tr>
  <tr><td>Morar, residir, situar-se</td><td>em: "residente <u>na</u> rua"</td></tr></table>
  <p><b>Regência nominal</b>: acessível a, ansioso por/de, apto a/para, compatível com, favorável a, imune a/de, necessário a, nocivo a, paralelo a, preferível a, propenso a, relativo a, residente em, sensível a.</p>
  <p><b>Pronome relativo com preposição</b>: a preposição exigida pelo verbo vai antes do relativo: "O cargo <u>a que</u> aspiro"; "A norma <u>de que</u> precisamos"; "A área <u>em que</u> (onde) moro"; "O técnico <u>cujo</u> laudo foi aceito" (cujo nunca leva artigo depois: "cujo o" é erro).</p>
  <h3>Crase</h3>
  <p>Crase = <b>a</b> (preposição) + <b>a</b> (artigo ou início de aquele/aquela/aquilo/a qual).</p>
  <ul><li><b>Truque</b>: troque a palavra feminina por uma masculina; se aparecer "ao", há crase. "Fui <u>à</u> lavoura" → "Fui <u>ao</u> campo". Para lugares: "Vou a Florianópolis, volto <u>de</u> Florianópolis" (sem crase); "Vou <u>à</u> Bahia, volto <u>da</u> Bahia" (com crase).</li>
  <li><b>Proibida</b>: antes de masculino, verbo, pronomes pessoais, de tratamento (exceto senhora, senhorita, dona), indefinidos (toda, cada, qualquer), demonstrativos este/esse; antes de "uma" (numeral/indefinido); entre palavras repetidas (gota a gota, frente a frente); <b>"a" singular diante de palavra plural</b> ("a inovações" — sem crase; "às inovações" — com); antes de números de quantidade ("chegou <u>a</u> 14%"); com "a" + palavra feminina em sentido genérico ("submeteu-se a provas").</li>
  <li><b>Obrigatória</b>: locuções femininas adverbiais, prepositivas e conjuntivas (às vezes, às pressas, à noite, à medida que, à custa de, à vista); horas definidas ("às 14h", "das 8h às 12h"); "à moda de" mesmo implícita ("bife à milanesa").</li>
  <li><b>Facultativa</b>: antes de pronome possessivo feminino singular ("à/a sua área"), de nomes próprios femininos de pessoas ("à/a Maria"), depois de "até" ("até à/a porta").</li></ul>
  <h3>Colocação pronominal (norma-padrão)</h3>
  <ul><li><b>Próclise obrigatória</b> com palavras atrativas: <u>negativas</u> (não, nunca, ninguém, nada, jamais), <u>pronomes relativos</u> (que, o qual), <u>pronomes indefinidos</u> (alguém, todos, tudo), <u>pronomes interrogativos</u>, <u>advérbios</u> sem pausa (aqui, já, sempre, também), <u>conjunções subordinativas</u> (quando, se, porque, embora), orações optativas ("Deus <u>te</u> ajude"), preposição "em" + gerúndio ("em <u>se</u> tratando").
   <br>Corretas: "Não <u>nos</u> haviam informado"; "Alguém <u>nos</u> disse"; "A informação que <u>lhe</u> passei". Erradas: "Alguém disse-nos", "não informou-lhe", "que passei-lhe".</li>
  <li><b>Ênclise</b>: início de frase ("Disseram-me"), após pausa (vírgula), com verbo no imperativo afirmativo, no infinitivo impessoal e no <b>gerúndio</b> sem atrativo ("..., informando-lhes que..."; "lhes informando" é próclise inadequada).</li>
  <li><b>Mesóclise</b>: futuro do presente e do pretérito sem palavra atrativa ("Informar-te-ei", "Far-se-ia"). Com atrativo, próclise: "Não te informarei".</li>
  <li><b>Locuções verbais</b>: com infinitivo/gerúndio, o pronome pode ficar depois do principal ("Vou informar-lhe") ou do auxiliar com hífen ("Vou-lhe informar"); havendo atrativo, antes do auxiliar ("Não lhe vou informar"). Com particípio, nunca depois do particípio: "Tinham-me informado" / "Não me tinham informado".</li></ul>`,
  links:[['Regência verbal – principais verbos',YT('regência verbal principais verbos concurso')],['Crase – aula completa',YT('crase aula completa concurso todos os casos')],['Crase com lacunas (exercícios)',YT('crase exercícios resolvidos concurso lacunas')],['Colocação pronominal',YT('colocação pronominal próclise ênclise mesóclise concurso')]]},

 {t:'10. Pontuação', html:`
  <h3>Vírgula — NÃO se usa</h3>
  <ul><li>Entre <b>sujeito e verbo</b> (mesmo com sujeito longo): "Os técnicos que vistoriaram a área do oeste catarinense<s>,</s> assinaram o laudo" (errado com vírgula).</li>
  <li>Entre <b>verbo e complemento</b> (objeto direto/indireto) e entre nome e complemento nominal.</li></ul>
  <h3>Vírgula — usa-se</h3>
  <ul><li><b>Enumeração</b> de termos de mesma função ("solos, rios e florestas").</li>
  <li><b>Aposto explicativo</b> e <b>vocativo</b>.</li>
  <li><b>Adjunto adverbial deslocado</b> (início ou meio da frase): obrigatória se longo; facultativa se curto ("Ontem(,) choveu").</li>
  <li><b>Orações adjetivas explicativas</b> ("A engenheira Letícia, que trabalha com o pesquisador, explica..." — a ausência da segunda vírgula é erro!).</li>
  <li><b>Orações adverbiais</b> antepostas ou intercaladas ("Se a temperatura cair, a capacidade diminuirá").</li>
  <li><b>Conjunções coordenativas intercaladas ou deslocadas</b> (porém, contudo, portanto, pois conclusivo): "O desafio, portanto, não é técnico".</li>
  <li><b>Orações coordenadas</b> com sujeitos diferentes ligadas por "e" (facultativa), adversativas ("..., mas"), e antes de "e" com valor adversativo.</li>
  <li><b>Expressões explicativas/retificativas</b>: isto é, ou seja, por exemplo, aliás.</li>
  <li><b>Elipse do verbo</b> (zeugma): "Ele estudou solos; ela, botânica".</li>
  <li>Datas e lugares: "Florianópolis, 14 de fevereiro de 2027".</li></ul>
  <h3>Outros sinais</h3>
  <ul><li><b>Ponto e vírgula</b>: separa itens de enumeração longa, orações coordenadas extensas ou que já têm vírgulas.</li>
  <li><b>Dois-pontos</b>: anunciam enumeração, explicação, citação, esclarecimento ("o biodiesel tem alta capacidade de absorver umidade<u>:</u> 6,5 vezes mais que o diesel").</li>
  <li><b>Travessão</b> (duplo): isola intercalações com ênfase (pode substituir vírgulas ou parênteses). <b>Parênteses</b>: informações acessórias. <b>Aspas</b>: citações diretas, ironia, estrangeirismos, neologismos.</li></ul>
  <div class="box">Questão típica: "as sentenças tiveram a pontuação alterada; qual ainda está correta?". Confira em cada uma: (1) separou sujeito de verbo? (2) abriu uma intercalação sem fechar? (3) suprimiu vírgula obrigatória (aposto, adjetiva explicativa)? (4) os dois-pontos/ponto introduzem algo coerente?</div>`,
  links:[['Uso da vírgula – regras',YT('uso da vírgula regras concurso aula completa')],['Pontuação: ponto e vírgula, dois-pontos, travessão',YT('ponto e vírgula dois pontos travessão uso concurso')]]},

 {t:'11. Semântica, reescrita e variação linguística', html:`
  <ul><li><b>Denotação</b>: sentido literal, de dicionário ("o primeiro <u>passo</u> do bebê"). <b>Conotação</b>: sentido figurado ("o primeiro <u>passo</u> foi entender..." = etapa). Termos técnicos usados no sentido próprio da área ("afinidade química") são denotativos.</li>
  <li><b>Sinônimos</b> "sem prejuízo de sentido": teste a troca na frase original. "Saturado" (cheio até o limite, encharcado) ≈ <u>impregnado</u>; não "apinhado" (cheio de gente), "enfadado" (entediado), "farto".</li>
  <li><b>Antônimos</b>; <b>hiperônimo</b> (geral: "cultura agrícola") × <b>hipônimo</b> (específico: "milho"); <b>homônimos</b> (mesma forma, sentidos diferentes: são, cedo); <b>parônimos</b> (formas parecidas); <b>polissemia</b> (uma palavra, vários sentidos relacionados: "manga", "cabeça"); <b>ambiguidade</b> (duplo sentido indesejado: "O fiscal encontrou o produtor em sua propriedade" — de quem?).</li></ul>
  <h3>Reescrita (equivalência de sentido + correção)</h3>
  <ul><li>Troca de conectivo: só vale se a <b>relação</b> for a mesma (mas → porém ✔; mas → portanto ✘) e se o <b>modo verbal</b> for ajustado (embora + subjuntivo; apesar de + infinitivo).</li>
  <li>Voz ativa ↔ passiva: mantenha o tempo verbal e o agente.</li>
  <li>Discurso direto ↔ indireto: "Eu vou vistoriar amanhã", disse ele → Ele disse que <u>iria</u> vistoriar <u>no dia seguinte</u> (presente → pretérito imperfeito/futuro do pretérito; eu → ele; amanhã → no dia seguinte; este → aquele).</li>
  <li>Substituição de oração desenvolvida por reduzida e vice-versa ("Quando terminou a vistoria" = "Terminada a vistoria" = "Ao terminar a vistoria").</li>
  <li>Nominalização ("Os técnicos vistoriaram" → "A vistoria dos técnicos").</li></ul>
  <h3>Variação linguística</h3>
  <ul><li><b>Diatópica</b> (regional), <b>diastrática</b> (social: escolaridade, idade, profissão — jargões e gírias), <b>diafásica</b> (situacional: formal × informal), <b>diacrônica</b> (histórica).</li>
  <li>Norma-padrão é a referência para textos formais; não existe "erro" nas variedades, mas <b>adequação/inadequação</b> à situação. Preconceito linguístico é tema recorrente.</li></ul>`,
  links:[['Denotação e conotação',YT('denotação e conotação aula concurso')],['Reescrita de frases – questões',YT('reescrita de frases questões comentadas concurso')],['Discurso direto e indireto',YT('discurso direto indireto transposição concurso')],['Variação linguística',YT('variação linguística tipos aula concurso')]]},
 ],
 extras:[['Canal Professor Noslen',YT('Professor Noslen português concurso')],['Português com Letícia',YT('Português com Letícia concurso')],['Pablo Jamilk – Português para concursos',YT('Pablo Jamilk português concurso')],['Provas FURB (PCI) – nível superior','https://www.pciconcursos.com.br/provas/furb']],
 questoes:[
  // ---- Texto 1
  {base:'port1',q:'A partir da leitura do Texto 1, analise as afirmações a seguir: I. A polinização era vista, no passado, como um serviço ilimitado e sem custo. II. O texto afirma que todas as culturas agrícolas dependem integralmente de polinizadores. III. Segundo o texto, o uso de inseticidas é a única causa do declínio dos polinizadores. IV. O texto apresenta um exemplo de retorno econômico obtido com a conservação dos polinizadores. É correto o que se afirma em:',o:['I e IV, apenas.','I, II e IV, apenas.','II e III, apenas.','III e IV, apenas.','I, II, III e IV.'],a:0,e:'I: "serviço gratuito e inesgotável" (§1). IV: produtores de maçã (§3). II extrapola ("três quartos... em algum grau"). III contradiz o §2 ("as causas são múltiplas").'},
  {base:'port1',q:'No trecho "Embora o cenário seja grave, há saídas conhecidas" (§3), a oração destacada estabelece com a oração principal relação de:',o:['causa.','condição.','concessão.','consequência.','conformidade.'],a:2,e:'"Embora" introduz oração subordinada adverbial concessiva (com verbo no subjuntivo "seja"): um fato que poderia impedir o outro, mas não impede.'},
  {base:'port1',q:'Assinale a alternativa que reescreve "Embora o cenário seja grave, há saídas conhecidas" mantendo o sentido original e a correção gramatical:',o:['O cenário é grave, portanto há saídas conhecidas.','Apesar de o cenário ser grave, há saídas conhecidas.','Como o cenário é grave, há saídas conhecidas.','Se o cenário for grave, haverá saídas conhecidas.','O cenário é grave, visto que há saídas conhecidas.'],a:1,e:'"Apesar de" + infinitivo mantém a concessão. As demais trocam por conclusão, causa, condição e explicação. Note também "apesar de o" (sem contração com o sujeito do infinitivo) na norma-padrão.'},
  {base:'port1',q:'Em "O desafio, portanto, não é apenas técnico" (§4), o termo "portanto" pode ser substituído, sem alteração de sentido, por:',o:['contudo','todavia','por conseguinte','entretanto','no entanto'],a:2,e:'"Portanto" é conclusivo, como "por conseguinte", "logo", "assim". As demais são adversativas.'},
  {base:'port1',q:'No §2, em "A isso se somam as mudanças climáticas", o pronome "isso" retoma:',o:['apenas a perda de hábitat.','apenas o uso inadequado de inseticidas.','as causas mencionadas anteriormente: perda de hábitat e uso inadequado de inseticidas.','a polinização como serviço gratuito.','as medidas de conservação citadas no §3.'],a:2,e:'"Isso" é anafórico e resume o conjunto de causas apresentadas antes no parágrafo.'},
  {base:'port1',q:'Considerando o gênero e a função da linguagem do Texto 1, analise as asserções: I. Predomina no texto a função referencial da linguagem. PORQUE II. O texto tem como foco principal o próprio código linguístico, explicando o significado das palavras empregadas. A respeito dessas asserções, assinale a opção correta:',o:['As asserções I e II são verdadeiras, e a II é uma justificativa correta da I.','As asserções I e II são verdadeiras, mas a II não é uma justificativa correta da I.','A asserção I é verdadeira, e a II é falsa.','A asserção I é falsa, e a II é verdadeira.','As asserções I e II são falsas.'],a:2,e:'O texto informa sobre um tema (referencial, com traços argumentativos no §4). A II descreve a função metalinguística — falsa para este texto.'},
  {base:'port1',q:'Em "que a natureza oferecia ao agricultor sem cobrar nada em troca" (§1), a palavra "que" classifica-se como:',o:['conjunção integrante.','pronome relativo.','conjunção causal.','advérbio de intensidade.','partícula expletiva.'],a:1,e:'Retoma "serviço" e pode ser trocado por "o qual" (o qual a natureza oferecia): pronome relativo, introduzindo oração adjetiva restritiva.'},
  {base:'port1',q:'No trecho "a aplicação de defensivos em horários de menor atividade das abelhas" (§3), o termo "de defensivos" exerce a função de:',o:['adjunto adnominal.','complemento nominal.','objeto indireto.','adjunto adverbial.','agente da passiva.'],a:1,e:'Completa o substantivo abstrato "aplicação" com sentido passivo (os defensivos são aplicados): complemento nominal.'},
  // ---- Avulsas
  {q:'Assinale a alternativa que apresenta a correta colocação pronominal, segundo a norma-padrão:',o:['Alguém disse-nos que a licença foi emitida.','Não nos haviam informado sobre a vistoria.','A pesquisadora não informou-lhe o resultado.','A informação que passei-lhe estava correta.','Me disseram que o prazo terminou.'],a:1,e:'"Não" atrai o pronome (próclise). "Alguém" (indefinido), "não" e "que" (relativo) também exigiriam próclise nas alternativas A, C e D; não se inicia frase com pronome átono (E). (Modelo cobrado pela FURB, Eng. Agrônomo – FLORAM 2024.)',src:'Adaptada de FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Analise as sentenças: I. Por quê o biodiesel é uma alternativa promissora? II. Você já se perguntou por quê o biodiesel reduz emissões? III. O porquê do crescimento do biodiesel está ligado à menor emissão de gases. IV. As políticas promovem o biodiesel por que ele é renovável. V. A produção aumenta porque há demanda por energia limpa. Está correto o emprego dos "porquês" em:',o:['I, II e IV, apenas.','III e V, apenas.','I, II, III, IV e V.','III, IV e V, apenas.','I e II, apenas.'],a:1,e:'I e II: "por que" (pergunta direta e indireta, não está no fim). III: substantivo "porquê". IV: causa → "porque". V: correto.',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Assinale a alternativa que preenche correta e respectivamente as lacunas: "O contexto é favorável __ inovações desse tipo. __ proporção obrigatória de biodiesel chegou __ 14% em março e poderá ir __ 15%. A medida deverá evitar __ emissão de 5 milhões de toneladas de CO2."',o:['à − A − à − à − a','às − Há − a − à − a','às − A − a − a − a','à − Há − à − à − a','a − À − à − a − à'],a:2,e:'"favorável a + as inovações" = às; "A proporção" (artigo, início de frase); não há crase antes de número ("chegou a 14%", "ir a 15%"); "evitar a emissão" (VTD, só artigo).',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Assinale a alternativa em que a concordância verbal está de acordo com a norma-padrão:',o:['Haviam muitas irregularidades no processo.','Fazem dois anos que a área foi embargada.','Devem existir alternativas ao uso de agrotóxicos.','Precisam-se de técnicos com experiência em geoprocessamento.','Vende-se terrenos em área de preservação.'],a:2,e:'"Existir" é pessoal e concorda com "alternativas" (o auxiliar "devem" concorda). Haver/fazer impessoais ficam no singular; "precisa-se de" (índice de indeterminação) fica no singular; "vendem-se terrenos" (passiva sintética) vai ao plural.'},
  {q:'Associe a segunda coluna de acordo com a primeira: (1) Aposto especificativo (2) Aposto explicativo. (__) "conta o engenheiro Leonardo Fregolente, um dos membros da equipe." (__) "A engenheira química Letícia Arthus explica que..." (__) "Visitamos o município de Concórdia." (__) "O IMA, autarquia estadual, publicou o edital." A sequência correta é:',o:['2 − 1 − 1 − 2','1 − 2 − 1 − 2','2 − 2 − 1 − 1','1 − 1 − 2 − 2','2 − 1 − 2 − 1'],a:0,e:'Explicativo vem isolado por vírgulas ("um dos membros da equipe", "autarquia estadual"); especificativo individualiza sem pausa ("Letícia Arthus", "de Concórdia").'},
  {q:'Em relação às figuras de linguagem, analise: I. "O biodiesel é como ouro líquido" (comparação). II. "Gastar com tecnologia para economizar" (paradoxo). III. "Criaram diversos empregos as empresas do setor" (hipérbato). IV. "Investiram, produziram, lucraram" (assíndeto). V. "A maioria dos produtores ficaram satisfeitos" (silepse de número). Está correta a classificação em:',o:['I e III, apenas.','II, IV e V, apenas.','I, II, III, IV e V.','III e V, apenas.','I, II e IV, apenas.'],a:2,e:'Todas corretas: comparação explícita com "como"; ideias opostas fundidas (paradoxo); inversão da ordem direta (hipérbato); orações sem conectivo (assíndeto); concordância com a ideia de plural (silepse).'},
  {q:'Assinale a alternativa em que o uso do acento grave indicativo de crase está INCORRETO:',o:['O fiscal chegou à propriedade às 9h.','A vistoria será feita das 8h às 12h.','Ele se referiu à norma estadual.','Os técnicos foram à Florianópolis para a reunião.','Fez o pagamento à vista.'],a:3,e:'"Ir a Florianópolis / voltar de Florianópolis" → sem crase (nome de cidade sem artigo). As demais: locuções, horas, regência + artigo.'},
  {q:'Em qual alternativa a vírgula foi empregada de forma INCORRETA?',o:['Em Santa Catarina, o IMA é responsável pelo licenciamento estadual.','O relatório, porém, não abordou a erosão.','Os produtores que aderiram ao programa de PSA, receberam o pagamento.','A engenheira, que trabalha com o pesquisador, explicou o método.','Solo, água e vegetação foram analisados.'],a:2,e:'A vírgula separa o sujeito ("Os produtores que aderiram ao programa de PSA") do verbo "receberam" — erro grave.'},
  {q:'Assinale a alternativa em que todas as palavras foram formadas por derivação parassintética:',o:['esfriar, entristecer, amanhecer','infelizmente, desleal, combate','girassol, planalto, pontapé','agrotóxico, fotossíntese, hidrelétrica','pesca, debate, ataque'],a:0,e:'Es+fri(o)+ar, en+trist(e)+ecer, a+manh(ã)+ecer: prefixo e sufixo simultâneos. B mistura prefixal-sufixal, prefixal e regressiva; C composição; D compostos eruditos; E derivação regressiva.'},
  {q:'Assinale a alternativa em que a palavra destacada está empregada em sentido CONOTATIVO:',o:['O agricultor deu o primeiro <u>passo</u> na transição agroecológica ao abandonar os herbicidas.','O bezerro deu os primeiros <u>passos</u> logo após o nascimento.','O solo argiloso tem maior <u>afinidade</u> química com cátions do que o arenoso.','A <u>raiz</u> da soja foi coletada para análise de nodulação.','O <u>fruto</u> foi colhido maduro.'],a:0,e:'Em A, "passo" significa etapa, sentido figurado. Nas demais, os termos estão no sentido literal ou técnico.'},
  {q:'"O fiscal não aceitou a justificativa, <u>visto que</u> os documentos estavam vencidos." A locução destacada pode ser substituída, sem alteração de sentido, por:',o:['embora','uma vez que','à medida que','desde que (+ subjuntivo)','a fim de que'],a:1,e:'"Visto que" = causa (uma vez que, já que, porque). "Desde que" + subjuntivo indica condição.'},
  {q:'Assinale a alternativa que apresenta ERRO de regência, segundo a norma-padrão:',o:['O técnico assistiu à audiência pública.','O programa visa à recuperação das nascentes.','Prefiro o plantio direto ao cultivo convencional.','A supressão de vegetação implica em compensação ambiental.','O candidato aspira ao cargo de analista.'],a:3,e:'"Implicar" no sentido de acarretar é transitivo direto: "implica compensação ambiental".'},
  {q:'Sobre os gêneros textuais, registre V para verdadeiras e F para falsas: (__) A notícia relata acontecimentos recentes e relevantes, com linguagem predominantemente objetiva. (__) A reportagem aprofunda um tema, podendo tratar de fatos não necessariamente recentes. (__) O artigo de divulgação científica utiliza linguagem altamente especializada, destinada apenas a pesquisadores. (__) O editorial expressa a opinião do veículo de comunicação. A sequência correta é:',o:['V − V − F − V','V − F − V − V','F − V − F − F','V − V − V − F','F − F − V − V'],a:0,e:'A divulgação científica usa linguagem didática para o público leigo; a linguagem especializada é do artigo científico acadêmico.'},
  {q:'Assinale a alternativa correta quanto ao emprego de "há" e "a":',o:['Daqui há dois meses será realizada a prova.','O município fica há 30 km da capital.','Há cerca de dez anos a área foi desmatada.','A licença venceu a três meses.','Estamos a muito tempo aguardando o laudo.'],a:2,e:'"Há" indica tempo decorrido (= faz). Futuro e distância usam "a": daqui a dois meses; a 30 km. "Venceu há três meses", "Estamos há muito tempo".'},
  {q:'"Os técnicos, que realizaram a vistoria, assinaram o laudo." Retirando-se as vírgulas, a frase passaria a indicar que:',o:['todos os técnicos realizaram a vistoria.','apenas os técnicos que realizaram a vistoria assinaram o laudo, sugerindo que havia outros.','nenhum técnico assinou o laudo.','a vistoria foi realizada após a assinatura.','não há alteração de sentido.'],a:1,e:'Sem vírgulas, a oração adjetiva passa de explicativa (generaliza) a restritiva (delimita um subgrupo).'},
  {q:'Assinale a alternativa em que a transposição para a voz passiva está correta e mantém o tempo verbal de "O IMA <u>tem fiscalizado</u> as atividades poluidoras":',o:['As atividades poluidoras foram fiscalizadas pelo IMA.','As atividades poluidoras têm sido fiscalizadas pelo IMA.','As atividades poluidoras eram fiscalizadas pelo IMA.','As atividades poluidoras tinham sido fiscalizadas pelo IMA.','Fiscalizam-se as atividades poluidoras pelo IMA.'],a:1,e:'"Tem fiscalizado" (pretérito perfeito composto) → "têm sido fiscalizadas" (ter no mesmo tempo + sido + particípio), com concordância no plural.'},
 ]
});
