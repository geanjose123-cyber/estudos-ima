/* ===================== RACIOCÍNIO LÓGICO-MATEMÁTICO ===================== */
DB.add({
 id:'rlm', nome:'Raciocínio Lógico-Matemático', mod:'Conhecimentos Gerais', qtd:6, icon:'🧮',
 intro:`6 questões, 5º critério de desempate. Nas provas recentes de nível superior da FURB, o RLM é <b>majoritariamente aritmético e contextualizado</b>: média ponderada, razão e proporção, porcentagem e descontos, comparação de custos, frações de um total, lucro por unidade e até matriz (a<sub>ij</sub> = i + j). O edital do IMA também lista <b>lógica proposicional, contagem e probabilidade, conjuntos e sequências</b> — por isso o material cobre os dois lados. Sem calculadora: treine as contas à mão.`,
 topicos:[
 {t:'0. Raio-X: como a FURB cobra RLM', html:`
  <table><tr><th>Tipo de problema (provas FURB 2024–2025)</th><th>Exemplo real</th></tr>
  <tr><td>Média ponderada com incógnita</td><td>Provas com pesos 5, 3 e 2; nota final 7,5; teórica 7 e prática = dobro da entrevista. Qual a prática? (FLORAM 2024)</td></tr>
  <tr><td>Razão e proporção com subgrupos</td><td>20 funcionários, razão mulheres/homens = 2/3, 4 mulheres no comercial; quantas no administrativo? (FLORAM 2024)</td></tr>
  <tr><td>Comparação de custos (fixo × variável)</td><td>Loja A: R$ 176/caixa + R$ 2,50/km; loja B: R$ 178/caixa + R$ 15 fixo (FLORAM 2024)</td></tr>
  <tr><td>Custo fixo + variável e lucro por unidade</td><td>Editoração R$ 5.400 + R$ 7,60/livro, 1.200 livros a R$ 50 (Biguaçu 2025)</td></tr>
  <tr><td>Porcentagem de desconto</td><td>Desconto de R$ 42,87 sobre R$ 285,80 (Biguaçu 2025)</td></tr>
  <tr><td>Desconto inverso (achar o preço original)</td><td>Troco de R$ 55 em nota de R$ 100 com 25% de desconto (Biguaçu 2025)</td></tr>
  <tr><td>Fração de um total</td><td>Prêmio de R$ 20.000, 2/5 para um e o restante para outro (Biguaçu 2025)</td></tr>
  <tr><td>Matriz por lei de formação</td><td>a<sub>ij</sub> = i + j, produto da 1ª linha (FLORAM 2024)</td></tr></table>
  <div class="box"><b>Dica de prova:</b> as alternativas da FURB costumam incluir o resultado de erros previsíveis (usar o peso errado, esquecer o custo fixo, calcular o desconto sobre o valor final). Confira sempre substituindo a resposta no enunciado.</div>`,
  links:[['Provas FURB no PCI','https://www.pciconcursos.com.br/provas/furb']]},

 {t:'1. Proposições, conectivos e tabela-verdade', html:`
  <ul><li><b>Proposição</b>: sentença declarativa que pode ser julgada V ou F. <u>Não</u> são proposições: perguntas, ordens, exclamações, sentenças abertas ("x + 2 = 5", "Ele é fiscal" sem referente definido), paradoxos ("Esta frase é falsa").</li>
  <li>Princípios: identidade, não contradição (não pode ser V e F ao mesmo tempo), terceiro excluído (ou V, ou F).</li></ul>
  <table><tr><th>Conectivo</th><th>Símbolo</th><th>Regra</th></tr>
  <tr><td>Negação (não)</td><td>~p</td><td>Inverte o valor</td></tr>
  <tr><td>Conjunção (e, mas, nem)</td><td>p ∧ q</td><td><b>Só V</b> se ambas V</td></tr>
  <tr><td>Disjunção inclusiva (ou)</td><td>p ∨ q</td><td><b>Só F</b> se ambas F</td></tr>
  <tr><td>Disjunção exclusiva (ou... ou)</td><td>p ⊻ q</td><td>V se valores <b>diferentes</b></td></tr>
  <tr><td>Condicional (se... então)</td><td>p → q</td><td><b>Só F</b> em V → F</td></tr>
  <tr><td>Bicondicional (se e somente se)</td><td>p ↔ q</td><td>V se valores <b>iguais</b></td></tr></table>
  <ul><li>Nº de linhas da tabela-verdade = <b>2<sup>n</sup></b> (n = proposições simples distintas).</li>
  <li><b>Tautologia</b>: sempre V (ex.: p ∨ ~p). <b>Contradição</b>: sempre F (p ∧ ~p). <b>Contingência</b>: depende.</li>
  <li>Outras formas do condicional: "Quando p, q"; "p implica q"; "Todo p é q"; "p é condição <b>suficiente</b> para q"; "q é condição <b>necessária</b> para p"; "p somente se q".</li>
  <li><b>Precedência</b>: ~, ∧, ∨, →, ↔ (sem parênteses).</li></ul>`,
  links:[['Proposições e conectivos',YT('proposições lógicas conectivos tabela verdade aula')],['Condição necessária e suficiente',YT('condição necessária e suficiente raciocínio lógico')]]},

 {t:'2. Equivalências e negações', html:`
  <table><tr><th>Proposição</th><th>Equivalente</th><th>Negação</th></tr>
  <tr><td>p ∧ q</td><td>q ∧ p</td><td>~p ∨ ~q</td></tr>
  <tr><td>p ∨ q</td><td>~p → q</td><td>~p ∧ ~q</td></tr>
  <tr><td>p → q</td><td><b>~q → ~p</b> (contrapositiva) e <b>~p ∨ q</b></td><td><b>p ∧ ~q</b></td></tr>
  <tr><td>p ↔ q</td><td>(p → q) ∧ (q → p)</td><td>p ⊻ q (ou p ↔ ~q)</td></tr>
  <tr><td>p ⊻ q</td><td>~(p ↔ q)</td><td>p ↔ q</td></tr></table>
  <ul><li>Macetes: negação do "se...então" = "<b>MA</b>ntém a primeira <b>E</b> <b>NE</b>ga a segunda" (MANE). Equivalência "NEYMAR": <b>NE</b>ga a primeira, <b>Y</b> = ou, <b>MA</b>ntém a segunda (~p ∨ q).</li>
  <li><b>Recíproca</b> (q → p) e <b>inversa</b> (~p → ~q) <u>não</u> são equivalentes a p → q (são falácias comuns nas alternativas).</li></ul>
  <h3>Quantificadores</h3>
  <table><tr><th>Proposição</th><th>Negação</th></tr>
  <tr><td>Todo A é B</td><td>Algum A não é B (existe A que não é B)</td></tr>
  <tr><td>Algum A é B</td><td>Nenhum A é B</td></tr>
  <tr><td>Nenhum A é B</td><td>Algum A é B</td></tr>
  <tr><td>Algum A não é B</td><td>Todo A é B</td></tr></table>
  <p class="muted">Erro clássico: negar "Todos os agrotóxicos são tóxicos" com "Nenhum agrotóxico é tóxico" (isso é o contrário, não a negação).</p>`,
  links:[['Negação de proposições compostas',YT('negação de proposições compostas concurso macete')],['Equivalências lógicas',YT('equivalências lógicas contrapositiva neymar concurso')],['Negação de quantificadores',YT('negação de todo algum nenhum quantificadores')]]},

 {t:'3. Argumentos, diagramas lógicos e associação', html:`
  <ul><li><b>Argumento válido</b>: a conclusão decorre necessariamente das premissas (supostas verdadeiras). Validade ≠ verdade dos fatos.</li>
  <li><b>Regras válidas</b>: <i>Modus ponens</i> (p → q; p ⊢ q); <i>Modus tollens</i> (p → q; ~q ⊢ ~p); silogismo hipotético (p → q; q → r ⊢ p → r); silogismo disjuntivo (p ∨ q; ~p ⊢ q).</li>
  <li><b>Falácias</b>: afirmar o consequente (p → q; q ⊢ p) e negar o antecedente (p → q; ~p ⊢ ~q).</li>
  <li><b>Método prático</b> para testar validade: suponha a conclusão <u>falsa</u> e tente tornar todas as premissas verdadeiras. Se conseguir, o argumento é inválido.</li>
  <li><b>Resolução por premissas</b>: comece pela premissa simples (uma proposição isolada é V) e propague os valores.</li></ul>
  <h3>Diagramas (Venn-Euler)</h3>
  <ul><li>"Todo A é B": círculo A dentro de B. "Nenhum A é B": círculos separados. "Algum A é B": interseção não vazia.</li>
  <li>Em questões de "conclusão necessária", desenhe todos os cenários possíveis; só é conclusão o que vale em <u>todos</u>.</li></ul>
  <h3>Associação lógica</h3>
  <p>Monte uma tabela (pessoas × atributos), marque ✔ para o que é certo e ✘ para o que é impossível. Cada linha e coluna tem exatamente um ✔. Comece pelas pistas mais restritivas ("X não é Y nem Z").</p>
  <h3>Verdades e mentiras</h3>
  <p>Suponha que um personagem diz a verdade e verifique se gera contradição. Afirmações contraditórias entre si: exatamente uma é verdadeira.</p>`,
  links:[['Validade de argumentos',YT('validade de argumentos lógica concurso método')],['Diagramas lógicos',YT('diagramas lógicos todo algum nenhum concurso')],['Associação lógica (tabela)',YT('associação lógica tabela raciocínio lógico')],['Verdades e mentiras',YT('problemas verdade e mentira raciocínio lógico')]]},

 {t:'4. Frações, razão, proporção e divisão proporcional', html:`
  <ul><li><b>Fração de um total</b>: "2/5 de 20.000" = 20.000 ÷ 5 × 2 = 8.000. "O restante" = 3/5 = 12.000.</li>
  <li><b>Razão a/b</b>: se mulheres/homens = 2/3 em um grupo de 20, divida em 2 + 3 = 5 partes: 1 parte = 4 → mulheres 8, homens 12.</li>
  <li><b>Proporção</b>: a/b = c/d ⟺ a·d = b·c (produto dos meios = produto dos extremos).</li>
  <li><b>Grandezas diretamente proporcionais</b>: uma dobra, a outra dobra (área e custo). <b>Inversamente</b>: uma dobra, a outra cai pela metade (trabalhadores e dias).</li>
  <li><b>Divisão diretamente proporcional</b> a 2, 3 e 5 de um total T: k = T/(2+3+5); partes = 2k, 3k, 5k.</li>
  <li><b>Divisão inversamente proporcional</b> a 2, 3 e 6: use os inversos 1/2, 1/3, 1/6 → MMC 6 → 3, 2, 1 → divida diretamente por 3, 2, 1.</li>
  <li><b>Escala</b> (ótima ponte com cartografia): E = d (mapa) / D (real). 1:50.000 → 1 cm = 500 m. Área escala ao quadrado: 1 cm² = (500 m)² = 25 ha.</li></ul>
  <h3>Regra de três</h3>
  <ul><li><b>Simples</b>: duas grandezas; identifique se é direta ou inversa.</li>
  <li><b>Composta</b>: isole a incógnita; para cada grandeza, pergunte "se esta aumenta, a incógnita aumenta (direta) ou diminui (inversa)?". Monte: x = valor conhecido × (razões diretas) × (razões inversas invertidas).</li>
  <li>Ex.: 5 tratores aram 40 ha em 4 dias; 8 tratores, 96 ha → x = 4 × (96/40) × (5/8) = 6 dias.</li></ul>`,
  links:[['Razão e proporção',YT('razão e proporção para concursos aula')],['Divisão proporcional',YT('divisão diretamente e inversamente proporcional concurso')],['Regra de três composta',YT('regra de três composta macete concurso')]]},

 {t:'5. Porcentagem, descontos, lucro e custos', html:`
  <ul><li>x% = x/100. Para calcular "qual percentual": (parte ÷ total) × 100. Ex.: 42,87 ÷ 285,80 = 0,15 → 15%.</li>
  <li><b>Fator multiplicativo</b>: aumento de i% → × (1 + i); desconto de i% → × (1 − i).</li>
  <li><b>Sucessivos</b> multiplicam: +20% e +10% → 1,2 × 1,1 = 1,32 (+32%). Desconto de 10% e depois 10% → 0,9 × 0,9 = 0,81 (−19%, não −20%). Aumento de 25% seguido de desconto de 20% → 1,25 × 0,8 = 1 (volta ao original).</li>
  <li><b>Achar o original</b>: preço com 25% de desconto = R$ 45 → original = 45 ÷ 0,75 = R$ 60.</li>
  <li><b>Lucro</b> = Receita − Custo. Custo total = custo fixo + (custo variável × quantidade). <b>Lucro por unidade</b> = lucro total ÷ quantidade.</li>
  <li><b>Comparação de planos</b> (fixo × variável): monte as duas expressões e calcule para o valor dado; ou iguale para achar o ponto de equilíbrio.</li>
  <li><b>Lucro sobre custo × sobre venda</b>: margem de 20% sobre o custo ≠ 20% sobre o preço de venda.</li>
  <li><b>Juros simples</b>: J = C·i·t; <b>compostos</b>: M = C(1 + i)<sup>t</sup> (pouco provável, mas aparece em "porcentagem").</li></ul>`,
  links:[['Porcentagem para concursos',YT('porcentagem para concursos aula completa')],['Aumentos e descontos sucessivos',YT('aumentos e descontos sucessivos porcentagem')],['Problemas de lucro e custo',YT('problemas lucro custo receita concurso matemática')]]},

 {t:'6. Médias, gráficos e tabelas', html:`
  <ul><li><b>Média aritmética simples</b>: soma ÷ quantidade. Se a média de n valores é M, a soma é n·M (muito útil para achar valor faltante).</li>
  <li><b>Média ponderada</b>: Σ(valor × peso) ÷ Σ(pesos). Ex.: pesos 5, 3 e 2 e nota final 7,5 → 5·T + 3·P + 2·E = 7,5 × 10 = 75.</li>
  <li><b>Mediana</b>: valor central do rol ordenado (com n par, média dos dois centrais). <b>Moda</b>: valor mais frequente.</li>
  <li>Gráficos: barras/colunas (comparação), linhas (evolução no tempo), setores/pizza (partes de um todo — 360° = 100%, logo 1% = 3,6°), histograma (distribuição de frequências).</li>
  <li>Em tabelas, cuidado com unidades (mil, milhões, %), com totais e com a diferença entre variação absoluta (pontos percentuais) e relativa (%).</li></ul>`,
  links:[['Média ponderada',YT('média ponderada concurso exercícios')],['Interpretação de gráficos e tabelas',YT('interpretação de gráficos e tabelas concurso')]]},

 {t:'7. Conjuntos, contagem e probabilidade', html:`
  <h3>Conjuntos</h3>
  <ul><li>n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Para 3 conjuntos: n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).</li>
  <li>No diagrama de Venn, comece preenchendo <b>a interseção mais interna</b> e desconte para fora.</li>
  <li>Conjunto com n elementos tem 2<sup>n</sup> subconjuntos.</li></ul>
  <h3>Contagem</h3>
  <ul><li><b>Princípio multiplicativo</b>: etapas sucessivas e independentes → multiplique as possibilidades. Etapas alternativas (ou) → some.</li>
  <li><b>Permutação simples</b>: P<sub>n</sub> = n!. Com repetição (anagramas de palavras com letras repetidas): n!/(a!·b!...). Circular: (n−1)!.</li>
  <li><b>Arranjo</b> (ordem importa: cargos distintos, senhas, pódio): A(n,p) = n!/(n−p)!.</li>
  <li><b>Combinação</b> (ordem não importa: comissões, grupos, escolha de amostras): C(n,p) = n!/[p!(n−p)!]. C(7,3) = 35; C(10,2) = 45.</li></ul>
  <h3>Probabilidade</h3>
  <ul><li>P = casos favoráveis / casos possíveis (equiprováveis). 0 ≤ P ≤ 1.</li>
  <li>P(não A) = 1 − P(A). "Pelo menos um" = 1 − P(nenhum).</li>
  <li>P(A e B) independentes = P(A) × P(B). P(A ou B) = P(A) + P(B) − P(A e B).</li>
  <li>Condicional: P(A|B) = P(A ∩ B)/P(B) — "dado que" reduz o espaço amostral.</li>
  <li>Sem reposição: o total diminui a cada retirada.</li></ul>`,
  links:[['Conjuntos – diagrama de Venn',YT('problemas com conjuntos diagrama de venn concurso')],['Análise combinatória do zero',YT('análise combinatória arranjo combinação permutação concurso')],['Probabilidade para concursos',YT('probabilidade para concursos aula completa')]]},

 {t:'8. Sequências, matrizes, sistema métrico e raciocínio espacial/temporal', html:`
  <ul><li><b>Sequências numéricas</b>: teste diferenças (PA: a<sub>n</sub> = a<sub>1</sub> + (n−1)r; soma = (a<sub>1</sub>+a<sub>n</sub>)·n/2), razões (PG: a<sub>n</sub> = a<sub>1</sub>·q<sup>n−1</sup>), diferenças das diferenças, sequências intercaladas (termos ímpares e pares formam duas sequências), Fibonacci (cada termo = soma dos dois anteriores), quadrados/cubos.</li>
  <li><b>Sequências de letras</b>: converta em posições do alfabeto (A=1 ... Z=26; o alfabeto oficial tem 26 letras com K, W, Y).</li>
  <li><b>Ciclos</b> (dias da semana, figuras que se repetem): use o resto da divisão. Ex.: 100 dias após uma segunda-feira → 100 = 14×7 + 2 → quarta-feira.</li>
  <li><b>Matrizes</b>: a<sub>ij</sub> = elemento da linha i e coluna j. Ordem m×n. Se a<sub>ij</sub> = i + j numa 3×3: 1ª linha = 2, 3, 4. Diagonal principal: i = j. Matriz identidade, transposta (troca linhas por colunas), soma (elemento a elemento).</li>
  <li><b>Sistema métrico</b>: km → hm → dam → m → dm → cm → mm (×10 a cada passo). Área: ×100 a cada passo (1 m² = 10.000 cm²). Volume: ×1.000 (1 m³ = 1.000 L; 1 dm³ = 1 L; 1 cm³ = 1 mL). <b>1 ha = 10.000 m²</b>; 1 km² = 100 ha; 1 alqueire paulista = 2,42 ha. Tempo: 1 h = 60 min = 3.600 s; 0,5 h = 30 min; 1,2 h = 1 h 12 min.</li>
  <li><b>Raciocínio espacial</b>: planificações de cubos (faces opostas nunca são vizinhas na planificação), rotações e vistas.</li>
  <li><b>Raciocínio temporal</b>: fusos, calendários (ano bissexto tem 366 dias, fevereiro com 29), relógios (ângulo entre ponteiros: |30h − 5,5m|).</li></ul>`,
  links:[['Sequências lógicas',YT('sequências lógicas numéricas e de letras concurso')],['Matrizes – lei de formação',YT('matriz lei de formação aij concurso')],['Sistema métrico e conversões',YT('conversão de unidades medidas área volume concurso')]]},
 ],
 extras:[['Equaciona com Paulo Pereira',YT('Equaciona com Paulo Pereira raciocínio lógico')],['Prof. Brunno Lima – RLM',YT('Brunno Lima raciocínio lógico concurso')],['Gis com Giz – Matemática',YT('Gis com Giz matemática concurso')]],
 questoes:[
  {q:'Em um concurso, o cargo teve três provas: teórica, prática e entrevista, com notas de 0 a 10 e pesos 5, 3 e 2, respectivamente. Lucas teve nota final 7,5, nota 7 na teórica e, na prática, o dobro da nota da entrevista. A nota de Lucas na prova prática foi:',o:['7','6','10','8','9'],a:2,e:'(5·7 + 3P + 2E)/10 = 7,5 → 35 + 3P + 2E = 75 → 3P + 2E = 40. Com P = 2E: 6E + 2E = 40 → E = 5 e P = 10.',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Em um setor há 20 funcionários: 12 na área comercial e 8 na administrativa. A razão entre a quantidade de mulheres e de homens no setor é de dois terços e, na área comercial, há apenas 4 mulheres. A quantidade de mulheres no setor administrativo é:',o:['4','5','3','2','6'],a:0,e:'M/H = 2/3 → 20 em 5 partes de 4: 8 mulheres e 12 homens. Comercial tem 4 mulheres → administrativo tem 8 − 4 = 4.',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Uma matriz 3×3 tem elementos a<sub>ij</sub> = i + j. O produto de todos os elementos da primeira linha é um número:',o:['primo.','múltiplo de 5.','negativo.','par.','divisível por 5.'],a:3,e:'1ª linha: a11 = 2, a12 = 3, a13 = 4. Produto = 24, que é par (e não é primo nem múltiplo de 5).',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Helena precisa de 4 caixas de piso. Na loja A, cada caixa custa R$ 176,00 e a entrega custa R$ 2,50 por quilômetro; a loja fica a 8 km. Na loja B, cada caixa custa R$ 178,00, com entrega fixa de R$ 15,00. O menor custo total é de R$ ____, na loja ____:',o:['712,00 − B','704,00 − A','727,00 − B','724,00 − A','720,00 − A'],a:3,e:'A: 4×176 + 8×2,50 = 704 + 20 = 724. B: 4×178 + 15 = 712 + 15 = 727. Menor: R$ 724,00 na loja A. As alternativas trazem os erros típicos (esquecer a entrega).',src:'FURB – Eng. Agrônomo – FLORAM (2024)'},
  {q:'Para publicar um livro há um custo fixo de editoração de R$ 5.400,00 e um custo de impressão de R$ 7,60 por exemplar. Se forem impressos e vendidos 1.200 livros a R$ 50,00 cada, o lucro por livro será de:',o:['R$ 42,40','R$ 37,90','R$ 38,40','R$ 45,50','R$ 36,10'],a:1,e:'Custo = 5.400 + 7,60×1.200 = 5.400 + 9.120 = 14.520. Receita = 60.000. Lucro = 45.480 → ÷1.200 = R$ 37,90. (R$ 42,40 é o erro de esquecer o custo fixo.)',src:'Adaptada de FURB – Eng. Ambiental/Florestal – Pref. Biguaçu (2025)'},
  {q:'Uma calça custava R$ 285,80 e foi vendida com desconto de R$ 42,87. O percentual de desconto foi de:',o:['12%','14%','15%','16%','18%'],a:2,e:'42,87 ÷ 285,80 = 0,15 = 15%. Dica: 10% de 285,80 = 28,58; 5% = 14,29; soma = 42,87.',src:'Adaptada de FURB – Pref. Biguaçu (2025)'},
  {q:'Fabiana pagou um boné com uma nota de R$ 100,00 e recebeu R$ 55,00 de troco. O boné estava com 25% de desconto sobre o preço de etiqueta. Sem o desconto, o troco teria sido de:',o:['R$ 33,75','R$ 40,00','R$ 43,75','R$ 45,00','R$ 30,00'],a:1,e:'Pagou 45 = 75% da etiqueta → etiqueta = 45 ÷ 0,75 = 60. Troco sem desconto: 100 − 60 = R$ 40,00. (33,75 é o erro de aplicar 25% sobre 45.)',src:'Adaptada de FURB – Eng. Sanitarista – Pref. Biguaçu (2025)'},
  {q:'Dois produtores receberam juntos R$ 20.000,00 de um programa de PSA. Ficou definido que o primeiro receberia dois quintos do valor e o segundo, o restante. O segundo recebeu:',o:['R$ 8.000,00','R$ 10.000,00','R$ 12.000,00','R$ 13.333,33','R$ 15.000,00'],a:2,e:'Restante = 3/5 de 20.000 = 12.000.',src:'Adaptada de FURB – Biólogo – Pref. Biguaçu (2025)'},
  {q:'A negação da proposição "Se o imóvel tem CAR, então ele pode aderir ao PRA" é:',o:['Se o imóvel não tem CAR, então não pode aderir ao PRA.','O imóvel tem CAR e não pode aderir ao PRA.','O imóvel não tem CAR ou pode aderir ao PRA.','O imóvel não tem CAR e não pode aderir ao PRA.','Se o imóvel pode aderir ao PRA, então tem CAR.'],a:1,e:'~(p → q) ≡ p ∧ ~q.'},
  {q:'É logicamente equivalente a "Se há queimada, então há perda de matéria orgânica":',o:['Se há perda de matéria orgânica, então há queimada.','Se não há queimada, então não há perda de matéria orgânica.','Se não há perda de matéria orgânica, então não há queimada.','Há queimada e não há perda de matéria orgânica.','Não há queimada e há perda de matéria orgânica.'],a:2,e:'Contrapositiva ~q → ~p. A é a recíproca e B a inversa (não equivalentes).'},
  {q:'A proposição "Não é verdade que o produtor usa MIP e respeita a carência" é equivalente a:',o:['O produtor não usa MIP e não respeita a carência.','O produtor não usa MIP ou não respeita a carência.','O produtor usa MIP ou respeita a carência.','Se o produtor usa MIP, então respeita a carência.','O produtor usa MIP e não respeita a carência.'],a:1,e:'De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q.'},
  {q:'A negação de "Todos os fiscais vistoriaram a área" é:',o:['Nenhum fiscal vistoriou a área.','Algum fiscal não vistoriou a área.','Todos os fiscais não vistoriaram a área.','Algum fiscal vistoriou a área.','Nenhum fiscal deixou de vistoriar a área.'],a:1,e:'"Todo A é B" nega-se com "Algum A não é B".'},
  {q:'Sabe-se que: "Se chove, o rio enche"; "Se o rio enche, a estrada alaga"; e "A estrada não alagou". Conclui-se que:',o:['choveu.','o rio encheu.','não choveu e o rio não encheu.','choveu, mas o rio não encheu.','o rio encheu, mas não choveu.'],a:2,e:'Modus tollens em cadeia: estrada não alagou → rio não encheu → não choveu.'},
  {q:'Considere p verdadeira e q falsa. Assinale a proposição VERDADEIRA:',o:['p ∧ q','p → q','~p ∨ q','q → p','p ↔ q'],a:3,e:'q → p = F → V = V. As demais: V∧F = F; V→F = F; F∨F = F; V↔F = F.'},
  {q:'Uma tabela-verdade da proposição (p ∧ q) → (r ∨ ~s) possui quantas linhas?',o:['4','8','12','16','32'],a:3,e:'4 proposições simples distintas (p, q, r, s): 2⁴ = 16 linhas.'},
  {q:'O preço de um fertilizante subiu 25% em um mês e caiu 20% no mês seguinte. Em relação ao preço inicial, o preço final:',o:['subiu 5%.','caiu 5%.','permaneceu igual.','subiu 2%.','caiu 2%.'],a:2,e:'1,25 × 0,80 = 1,00.'},
  {q:'Três produtores vão dividir uma despesa de R$ 9.000,00 de forma inversamente proporcional às distâncias de suas propriedades até a cooperativa: 2 km, 3 km e 6 km. Quem está a 2 km pagará:',o:['R$ 1.500,00','R$ 3.000,00','R$ 4.500,00','R$ 1.636,36','R$ 6.000,00'],a:2,e:'Inversos 1/2, 1/3, 1/6 → ×6 → 3, 2, 1 (soma 6). 9.000/6 = 1.500 → 3×1.500 = R$ 4.500,00.'},
  {q:'Para restaurar uma APP, 6 trabalhadores plantam 1.800 mudas em 5 dias de 6 horas. Quantos dias 4 trabalhadores, trabalhando 8 horas por dia, levarão para plantar 2.400 mudas?',o:['6','7','7,5','8','10'],a:2,e:'d = 5 × (2.400/1.800) × (6/4) × (6/8) = 5 × 1,333 × 1,5 × 0,75 = 7,5 dias.'},
  {q:'Uma comissão de 3 técnicos será escolhida entre 8 candidatos. Se 2 desses candidatos não podem participar juntos da comissão, o número de comissões possíveis é:',o:['56','50','48','36','20'],a:1,e:'Total C(8,3) = 56. Comissões com os dois juntos: escolhe o 3º entre os 6 restantes = 6. 56 − 6 = 50.'},
  {q:'Em uma caixa há 5 amostras de solo argiloso e 3 de solo arenoso. Retirando-se 2 amostras ao acaso, sem reposição, a probabilidade de ambas serem argilosas é:',o:['5/14','25/64','5/8','10/28','3/14'],a:0,e:'(5/8) × (4/7) = 20/56 = 5/14.'},
  {q:'Em uma pesquisa com 80 produtores, 45 usam plantio direto, 38 usam adubação verde e 15 usam ambas as práticas. O número de produtores que não usa nenhuma das duas práticas é:',o:['8','12','15','20','23'],a:1,e:'n(A∪B) = 45 + 38 − 15 = 68. Nenhuma = 80 − 68 = 12.'},
  {q:'Em um mapa na escala 1:25.000, uma área de reserva legal aparece como um retângulo de 4 cm × 2 cm. A área real é de:',o:['5 ha','20 ha','50 ha','200 ha','500 ha'],a:2,e:'4 cm = 1.000 m; 2 cm = 500 m. Área = 500.000 m² = 50 ha.'},
  {q:'Observe a sequência: 2, 5, 11, 23, 47, ... O próximo termo é:',o:['71','94','95','96','99'],a:2,e:'Cada termo = dobro do anterior + 1: 47 × 2 + 1 = 95.'},
  {q:'Um técnico iniciou um monitoramento numa segunda-feira e fará coletas a cada 9 dias. A 12ª coleta (contando a primeira, na segunda-feira) cairá em uma:',o:['segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira'],a:1,e:'Da 1ª à 12ª coleta há 11 intervalos de 9 dias = 99 dias. 99 = 14×7 + 1 → um dia depois da segunda-feira: terça-feira.'},
  {q:'A média das notas de 5 candidatos é 7,0. Excluindo-se a nota de um deles, a média dos 4 restantes passa a ser 6,5. A nota excluída é:',o:['7,5','8,0','8,5','9,0','9,5'],a:3,e:'Soma de 5 = 35; soma de 4 = 26. Nota excluída = 35 − 26 = 9,0.'},
 ]
});
