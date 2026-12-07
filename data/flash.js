/* Flashcards (aba 🃏 Flashcards). Cada cartão: área, número do tópico, frente e verso.
   Marcação do verso: linha que começa com '- ' vira lista; linhas que começam com '|' viram tabela
   (a 1ª é o cabeçalho); **texto** fica em negrito; *texto* em itálico.
   ex = 1: cartões transcritos do caderno do usuário (Solos I). */
(function () {
  var F = DB.flash = DB.flash || [];
  function A(ar, t, l, ex) { l.forEach(function (c) { F.push({ ar: ar, t: t, f: c[0], v: c[1], ex: ex ? 1 : 0 }); }); }

/* ===== Agronomia · Tópico 2 — Solos I (cartões do caderno do usuário) ===== */
A('esp', 2, [
[`Feições morfológicas: o que são e quais são?`,
 `Características **observáveis no campo**, usadas para **descrever e identificar os horizontes** e **diagnosticar os processos de formação** do solo.
 - Cor
 - Textura
 - Estrutura
 - Consistência
 - Porosidade
 - Cerosidade
 - Transição entre horizontes
 - Concreções e nódulos`],
[`Fatores, processos e feições morfológicas: como se relacionam?`,
 `São conceitos **diferentes**, mas ligados:
 **Fatores** (combinados entre si) → desencadeiam os **processos pedogenéticos** → que geram as **feições morfológicas** que conseguimos ver.
 Resultado: um **perfil de solo** com todos os horizontes, ou pelo menos alguns deles, conforme a atuação dos processos pedogenéticos.`],
[`Latolização (ferralitização)`,
 `Intemperismo **intenso**, **perda de sílica e bases** (dessilicação), concentração de **Fe e Al** (óxidos) e formação de **caulinita**.
 → **Latossolos**`],
[`Argiluviação (lessivagem)`,
 `A **argila sai do horizonte A/E e vai para o B** (eluviação → iluviação) → forma o **horizonte B textural**.
 → **Argissolos** e **Luvissolos**`],
[`Processos pedogenéticos gerais (Simonson): quais são?`,
 `| Processo | O que é | Exemplos
 | **Adição** | entrada de material no perfil | MO (folhas, raízes), sedimentos, sais e nutrientes pela chuva, adubos
 | **Perda/remoção** | saída de material do perfil para o meio externo | lixiviação de íons (bases, sílica), erosão, perdas gasosas
 | **Transformação** | modificação física e química dos constituintes | intemperismo de minerais (feldspato → caulinita; esmectita → caulinita), humificação da MO, formação de óxidos
 | **Translocação** | mudança de posição do material **dentro** do perfil | argila do A para o B (argiluviação), MO e Fe/Al no podzol, bioturbação`],
[`Processo geral: **Adição**`,
 `**Entrada de material** no perfil.
 Ex.: matéria orgânica (folhas, raízes), sedimentos, sais e nutrientes trazidos pela chuva, adubos.`],
[`Processo geral: **Perda / remoção**`,
 `**Saída de material do perfil** para o meio externo.
 Ex.: lixiviação de íons (bases, sílica), erosão, perdas gasosas (CO₂, N₂).`],
[`Processo geral: **Transformação**`,
 `**Modificação física e química** dos constituintes do solo.
 Ex.: intemperismo de minerais (feldspato → caulinita; esmectita → caulinita), humificação da MO, formação de óxidos.`],
[`Processo geral: **Translocação**`,
 `**Mudança de posição** do material **dentro** do perfil (não sai do solo).
 Ex.: argila do horizonte A para o B (argiluviação), MO e Fe/Al no podzol (podzolização), bioturbação.`],
[`Rocha básica (basalto) × rocha ácida (granito): compare`,
 `| Característica | Básica (basalto) | Ácida (granito)
 | Sílica | menor teor | maior teor
 | Fe e Mg | teores maiores | teores menores
 | Ca | teores maiores | teores menores
 | Potencial de fertilidade | maior | menor
 | Minerais comuns | piroxênios e plagioclásios | quartzo e feldspatos`],
[`Relevo: que solos aparecem em cada posição da paisagem?`,
 `- **Topos e encostas suaves** → solos profundos e bem drenados (**Latossolos**)
 - **Encostas íngremes** → solos rasos (**Neossolos** e **Cambissolos**)
 - **Baixadas mal drenadas** → **Gleissolos, Organossolos e Planossolos**`],
[`Fatores de formação: quais são **ativos** e quais são **passivos**?`,
 `**Ativos**
 - Organismos: vegetação, fauna, microrganismos, homem
 - Clima: temperatura e precipitação controlam o intemperismo e a lixiviação
 **Passivos**
 - Material de origem
 - Relevo: posição na paisagem, drenagem, erosão
 - Tempo: por quanto tempo os outros fatores atuaram (idade do solo)`],
[`Material de origem: que solo cada tipo de rocha tende a formar?`,
 `- Ígneas **ácidas** (granito — ricas em quartzo (SiO₂) e feldspatos) → solos mais **arenosos**, menos férteis, **menor ASE** (área superficial específica)
 - Ígneas **básicas** (basalto — ricas em minerais ferromagnesianos) → solos **argilosos**, vermelhos (óxidos de Fe), mais férteis e com **maior ASE**
 - **Sedimentares**: arenitos → arenosos; argilitos → argilosos`],
[`Equação de formação do solo (Jenny)`,
 `**S = f(cl, o, r, p, t)** — **CLORPT**
 clima (climate), organismos (organisms), relevo (relief), material de origem (parent material) e tempo (time).
 O solo resulta da **interação** desses fatores; a combinação deles determina as características e os processos de formação do solo.`],
[`⚠️ Pegadinha: fator de formação × processo pedogenético`,
 `Os **5 fatores** (clima, organismos, relevo, material de origem e tempo) **NÃO** devem ser confundidos com os **processos pedogenéticos**: adição, perda, transformação e translocação.`],
], 1);

/* ===== Agronomia · Tópico 2 — Solos I (cartões novos) ===== */
A('esp', 2, [
[`Feição morfológica: **Cor** — como se descreve e o que indica?`,
 `Carta de **Munsell**: matiz, valor e croma (ex.: 2,5YR 3/6).
 - Escura (valor e croma baixos) → matéria orgânica
 - Vermelha → hematita; amarela → goethita (solo bem drenado)
 - Cinzenta, azulada ou esverdeada → redução do Fe por excesso de água (gleização)
 - Mosqueados → oscilação do lençol freático`],
[`Feição morfológica: **Textura** — frações e tamanhos`,
 `Proporção de areia, silte e argila:
 - Areia: 2 a 0,05 mm
 - Silte: 0,05 a 0,002 mm
 - Argila: < 0,002 mm
 A classe textural sai do **triângulo textural**; no campo, avalia-se pelo tato com a amostra molhada.`],
[`Feição morfológica: **Estrutura** — como se descreve?`,
 `Arranjo das partículas em agregados.
 - **Tipo**: granular, blocos angulares e subangulares, prismática, colunar, laminar
 - **Grau**: fraca, moderada, forte
 - **Tamanho**: muito pequena a muito grande
 Granular muito pequena (microagregados) é típica do B latossólico.`],
[`Feição morfológica: **Consistência** — o que se avalia em cada umidade?`,
 `- Solo **seco** → dureza (solta, macia, dura…)
 - Solo **úmido** → friabilidade (friável, firme…)
 - Solo **molhado** → plasticidade e pegajosidade`],
[`Feição morfológica: **Cerosidade**`,
 `Filmes de argila **brilhantes** nas faces dos agregados (argila iluviada).
 Típica do **B textural** e do **B nítico**.`],
[`Feição morfológica: **Porosidade**`,
 `Volume do solo ocupado por poros:
 - Macroporos → aeração e drenagem
 - Microporos → retenção de água
 Porosidade total = 1 − Ds/Dp. No campo, descreve-se o tamanho e a quantidade de poros.`],
[`Feição morfológica: **Transição entre horizontes**`,
 `Como um horizonte passa para o seguinte:
 - **Nitidez**: abrupta, clara, gradual ou difusa
 - **Forma** (topografia): plana, ondulada, irregular ou quebrada`],
[`Feição morfológica: **Concreções e nódulos**`,
 `Corpos endurecidos pelo acúmulo de compostos (sobretudo óxidos de Fe e Mn, ou carbonatos), que podem ser retirados inteiros do solo.
 **Concreções** têm camadas internas concêntricas; **nódulos**, não. Indicam ciclos de umedecimento e secagem (oxirredução).`],
[`Podzolização`,
 `Migração de complexos de **matéria orgânica + Al (e Fe)** → horizonte eluvial **E álbico** (claro, rico em quartzo) sobre **B espódico** (Bh, Bs, Bhs).
 → **Espodossolos** (A-E-Bhs-C), típicos das restingas arenosas do litoral de SC.`],
[`Gleização`,
 `**Redução do ferro** (Fe³⁺ → Fe²⁺) em ambiente saturado de água, sem oxigênio → cores **cinzentas, azuladas ou esverdeadas** (horizonte glei).
 → **Gleissolos**`],
[`Plintitização`,
 `Segregação e concentração de **ferro** com a **oscilação do lençol** → **plintita**, que endurece de forma irreversível (petroplintita) com ciclos de umedecimento e secagem.
 → **Plintossolos**`],
[`Melanização`,
 `Escurecimento do material mineral pela incorporação de **matéria orgânica humificada** → horizontes A espessos e escuros (chernozêmico, proeminente, húmico).
 → **Chernossolos** e outros solos de A escuro`],
[`Paludização`,
 `**Acúmulo de material orgânico** em ambiente **alagado** → horizonte **hístico**.
 → **Organossolos**`],
[`Vertissolização (argilopedoturbação)`,
 `Expansão e contração de argilas **2:1 (esmectitas)** → **fendas** e superfícies de fricção (**slickensides**).
 → **Vertissolos**`],
[`Ferrólise, salinização, solonização e calcificação`,
 `- **Ferrólise**: destruição da argila por ciclos de oxirredução (Planossolos)
 - **Salinização**: acúmulo de sais solúveis
 - **Solonização**: acúmulo de sódio
 - **Calcificação**: acúmulo de carbonatos em clima seco`],
[`Horizontes principais do perfil: O, H, A, E, B, C, F, R`,
 `- **O**: orgânico, bem drenado · **H**: orgânico, saturado de água
 - **A**: mineral superficial com acúmulo de MO
 - **E**: eluvial, perdeu argila/Fe/MO, cor clara
 - **B**: máxima expressão pedogenética (iluviação, cor, estrutura)
 - **C**: pouco afetado pela pedogênese (saprolito)
 - **F**: material laterítico endurecido · **R**: rocha`],
[`Sufixos dos horizontes: t, w, i, g, h, s, f`,
 `- **t**: acúmulo de argila (Bt)
 - **w**: intemperismo intenso (Bw)
 - **i**: incipiente (Bi)
 - **g**: glei
 - **h**: MO iluvial · **s**: sesquióxidos iluviais
 - **f**: plintita · também: n (sódio), k (carbonatos), p (arado), r (rocha branda)`],
[`Fator **tempo**: o que significa na formação do solo?`,
 `É a **duração** da atuação dos demais fatores. Solos jovens (pouco tempo ou rejuvenescidos por erosão/deposição) têm horizontes pouco diferenciados (ex.: Neossolos); solos velhos e estáveis são muito intemperizados (ex.: Latossolos).`],
]);

/* ===== Agronomia · Tópico 1 — Licenciamento na prática ===== */
A('esp', 1, [
[`Impacto ambiental segundo a CONAMA 01/1986`,
 `Qualquer **alteração das propriedades físicas, químicas e biológicas** do meio ambiente, causada por qualquer forma de matéria ou energia resultante das **atividades humanas**, que afete saúde, segurança e bem-estar da população, atividades sociais e econômicas, biota, condições estéticas e sanitárias e qualidade dos recursos ambientais.`],
[`AIA: qual a natureza e a ordem das etapas?`,
 `Instrumento **preventivo** da PNMA (antes da decisão sobre a viabilidade).
 Triagem → escopo e Termo de Referência → diagnóstico da área de influência → identificação, previsão e avaliação dos impactos → medidas → planos e programas → análise técnica → participação pública → decisão → acompanhamento.`],
[`ADA, AID e AII`,
 `- **ADA**: área diretamente afetada (onde a obra ocorre)
 - **AID**: área de influência direta
 - **AII**: área de influência indireta
 Sempre considerando a **bacia hidrográfica**.`],
[`Matriz de Leopold (1971)`,
 `Cruza **ações do projeto** (colunas) com **fatores ambientais** (linhas); cada célula recebe **magnitude** e **importância** (escala de 1 a 10).
 Vantagem: visual e abrangente. Limitação: não capta impactos indiretos de ordem superior.`],
[`Métodos de AIA: qual mostra impactos indiretos? E qual é melhor para alternativas locacionais?`,
 `- **Redes de interação**: causa → efeito primário → secundário → terciário (mostram impactos **indiretos**)
 - **Superposição de mapas (overlay)**, hoje em SIG: ótima para **alternativas locacionais**
 - Ad hoc: rápido, subjetivo · Check-lists: fáceis, sem causa-efeito · Modelos de simulação: quantitativos`],
[`Atributos de classificação dos impactos`,
 `Natureza (positivo/negativo), forma (direto/indireto), abrangência (local, regional, estratégica), temporalidade (imediato, médio, longo prazo), duração (temporário, cíclico, permanente), reversibilidade, probabilidade, **magnitude** (grandeza), **importância** (significância), cumulatividade e sinergia.`],
[`Hierarquia da mitigação`,
 `**Evitar → minimizar → reparar/recuperar → compensar.**
 A compensação trata só do **impacto residual**, que não pôde ser evitado nem mitigado.`],
[`Medidas mitigadoras × compensatórias × potencializadoras`,
 `- **Mitigadoras**: reduzem a magnitude (drenagem e controle de erosão, cortina vegetal, tratamento de efluentes)
 - **Compensatórias**: contrabalançam o impacto não mitigável (compensação SNUC art. 36, Lei da Mata Atlântica, reposição florestal)
 - **Potencializadoras**: ampliam impactos positivos (mão de obra local)`],
[`PBA e condicionantes`,
 `**PBA** (Plano Básico Ambiental): reúne os programas — monitoramento de água, fauna e flora, resgate de germoplasma, recuperação de áreas, educação ambiental, comunicação social, resíduos, controle de erosão.
 **Condicionantes**: obrigações fixadas na licença; acompanhar seu cumprimento é tarefa central do analista do IMA.`],
[`Supressão de vegetação: o que se exige?`,
 `Autorização do órgão (ou do licenciador, se ligada a licenciamento — LC 140, art. 13, §2º), **CAR**, enquadramento na Lei da Mata Atlântica (estágio sucessional) e no Código Florestal (APP, RL).
 Com vegetação primária ou em estágio médio/avançado: provar **inexistência de alternativa técnica e locacional**.
 Estudos: florística, fitossociologia, inventário, espécies ameaçadas, resgate de flora, afugentamento de fauna, DOF do material lenhoso.`],
[`Inventário florestal: tipos de amostragem`,
 `- **Casual simples**: parcelas sorteadas (florestas homogêneas)
 - **Estratificada**: divide em estratos homogêneos (mais eficiente em florestas heterogêneas)
 - **Sistemática**: parcelas em grade
 - Conglomerados · **Bitterlich** (relascopia, área variável)
 - **Censo** (100%) em áreas pequenas
 Erro admissível comum: 10% da média a 95% de probabilidade.`],
[`DAP, CAP e área seccional (g)`,
 `- **DAP**: diâmetro a **1,30 m** do solo · **CAP**: circunferência (DAP = CAP/π)
 - **g = π · DAP² / 40.000** (DAP em cm → g em m²)
 - **Área basal (G)** = Σg por hectare (m²/ha)`],
[`Volume de árvores e cubagem rigorosa`,
 `**V = g × h × f** (f = fator de forma, ~0,5 a 0,7 em nativas: volume real ÷ volume do cilindro).
 Cubagem: **Smalian** (média das áreas das extremidades × comprimento), **Huber** (área no meio × comprimento), Newton.
 Lenha em **estéreo** (st): madeira empilhada com os espaços.`],
[`Fitossociologia: IVI e IVC`,
 `- Densidade (ind./ha), frequência (% de parcelas com a espécie), dominância (área basal)
 - **IVI = DR + FR + DoR** (máximo 300%)
 - **IVC = DR + DoR**
 Diversidade: Shannon (H') e equabilidade de Pielou (J).`],
[`Distribuição diamétrica em "J invertido"`,
 `Típica de florestas nativas **inequiâneas**: muitas árvores finas e poucas grossas.`],
]);

/* ===== Agronomia · Tópico 3 — SiBCS ===== */
A('esp', 3, [
[`SiBCS: quantos e quais são os níveis categóricos?`,
 `**6 níveis**: ordem → subordem → grande grupo → subgrupo → família → série.
 As classes se definem por **horizontes** e **atributos diagnósticos**.`],
[`Quais são as 13 ordens do SiBCS?`,
 `Argissolos, Cambissolos, Chernossolos, Espodossolos, Gleissolos, Latossolos, Luvissolos, Neossolos, Nitossolos, Organossolos, Planossolos, Plintossolos e Vertissolos.`],
[`A chernozêmico × A proeminente × A húmico`,
 `- **Chernozêmico**: espesso, escuro, estrutura desenvolvida e **V ≥ 65%**
 - **Proeminente**: igual em cor, espessura e estrutura, mas **V < 65%**
 - **Húmico**: proeminente com **carbono elevado** em toda a espessura (comum no planalto catarinense)`],
[`A moderado, A fraco e A antrópico`,
 `- **Moderado**: não se enquadra nos demais (o mais comum)
 - **Fraco**: cores claras, pouco carbono, estrutura fraca
 - **Antrópico**: formado pela ação humana (ex.: terra preta de índio)`],
[`B textural (Bt)`,
 `Acúmulo de **argila por iluviação**; **gradiente textural** (B mais argiloso que o A); **cerosidade**; pode ter mudança textural abrupta.
 → Argissolos, Luvissolos (e Chernossolos Argilúvicos)`],
[`B latossólico (Bw)`,
 `Intemperismo avançado; espessura **≥ 50 cm**; **CTC < 17 cmolc/kg de argila**; quase sem minerais primários alteráveis; pouca diferenciação entre horizontes; estrutura granular muito pequena (microagregados) ou blocos fracos.
 → Latossolos`],
[`B nítico`,
 `**Argila ≥ 350 g/kg**; estrutura em blocos ou prismática moderada a forte; **cerosidade** no mínimo comum e moderada; **pequeno gradiente textural**; superfícies brilhantes.
 → Nitossolos`],
[`B incipiente (Bi)`,
 `Pouco desenvolvido: pequena alteração física e química, ainda com minerais primários e fragmentos da rocha.
 → Cambissolos`],
[`B espódico, B plânico e horizonte glei`,
 `- **B espódico** (Bh, Bs, Bhs): acúmulo iluvial de MO + Al, com ou sem Fe → Espodossolos
 - **B plânico**: mudança textural abrupta, cores de redução, adensado, baixa permeabilidade → Planossolos
 - **Glei**: cores de redução (cinzentas, azuladas, esverdeadas) por saturação com água → Gleissolos`],
[`Atividade da argila: Ta × Tb`,
 `- **Ta** (alta): CTC **≥ 27 cmolc/kg de argila**
 - **Tb** (baixa): **< 27**
 Ta + V alta: Chernossolos, Luvissolos (e muitos Vertissolos). Tb típica: Latossolos, maioria dos Argissolos e Nitossolos.`],
[`Eutrófico, distrófico e caráter alumínico`,
 `- **Eutrófico**: V **≥ 50%** · **Distrófico**: V **< 50%**
 - **Alumínico**: Al³⁺ extraível **≥ 4 cmolc/kg**, com saturação por Al (m) ≥ 50% e/ou V < 50%`],
[`Caráter flúvico`,
 `Solos formados sob influência de **sedimentos aluviais**, com distribuição **irregular (errática) do carbono** em profundidade e/ou camadas estratificadas.
 Ocorre em Neossolos Flúvicos, Cambissolos Flúvicos e Gleissolos.`],
[`Latossolos: características`,
 `**B latossólico**; profundos, muito intemperizados, bem drenados, boa estrutura; argila de **atividade baixa**; mineralogia caulinítica-oxídica; em geral distróficos e ácidos; **menor erodibilidade**.`],
[`Argissolos: por que são mais suscetíveis à erosão?`,
 `Têm **B textural com gradiente textural**: a água infiltra rápido no A (mais arenoso) e devagar no Bt (mais argiloso) → saturação do A e enxurrada.`],
[`Nitossolos`,
 `**B nítico**, argila ≥ 350 g/kg, pequeno gradiente textural. Derivados de **basalto/diabásio**.
 Nitossolo Vermelho = antiga "terra roxa estruturada", comum no oeste e meio-oeste de SC.`],
[`Neossolos: quais são as subordens?`,
 `Sem horizonte B diagnóstico (pouco evoluídos):
 - **Litólicos**: A-R, rasos
 - **Regolíticos**: A-C
 - **Quartzarênicos**: areia
 - **Flúvicos**: camadas aluviais`],
[`Vertissolos`,
 `**Horizonte vértico**: argilas expansivas 2:1, fendas, slickensides; muito plásticos e pegajosos; **alta CTC**; manejo físico difícil.`],
[`Chernossolos e Luvissolos`,
 `- **Chernossolos**: A chernozêmico + B textural/incipiente/cálcico, argila de atividade alta e V alta; alta fertilidade (melanização)
 - **Luvissolos**: B textural com argila de atividade alta e V alta; férteis, pouco profundos; comuns no semiárido`],
[`Espodossolos, Gleissolos, Organossolos, Planossolos e Plintossolos`,
 `- **Espodossolos**: B espódico; arenosos, ácidos, pobres (restingas)
 - **Gleissolos**: glei próximo à superfície; várzeas; arroz irrigado
 - **Organossolos**: hístico espesso; turfeiras; subsidência após drenagem
 - **Planossolos**: B plânico; mudança textural abrupta
 - **Plintossolos**: plintita ou petroplintita`],
[`Como ler o nome "Cambissolo Hístico Distrófico"?`,
 `De trás para a frente do nível mais alto:
 **Cambissolo** = B incipiente (ordem) · **Hístico** = horizonte hístico (subordem) · **Distrófico** = V < 50% (grande grupo).`],
[`Levantamento de solos: detalhe × escala`,
 `Quanto mais detalhado, **maior a escala** (menor o denominador).
 Ultradetalhado (> 1:5.000) → detalhado (≥ 1:20.000) → semidetalhado (≥ 1:50.000) → reconhecimento → exploratório (≤ 1:750.000) → esquemático.
 Latossolos, Argissolos e Neossolos cobrem ~70% do Brasil.`],
]);

/* ===== Agronomia · Tópico 4 — Solos III ===== */
A('esp', 4, [
[`Caulinita`,
 `Argila **1:1** (lâmina tetraedral de Si + octaedral de Al), **não expansiva**, **baixa CTC** (1–15 cmolc/kg), baixa plasticidade, maior estabilidade e menor erodibilidade.
 Predomina em solos **intemperizados** (Latossolos, Argissolos).`],
[`Esmectita (montmorilonita)`,
 `Argila **2:1 expansiva**: **alta CTC** (80–150 cmolc/kg), alta área superficial, contrai e expande (fendas), muito plástica e pegajosa.
 Solos **pouco intemperizados** (Vertissolos, Chernossolos).`],
[`Vermiculita e ilita`,
 `- **Vermiculita**: 2:1 parcialmente expansiva, alta CTC, **fixa K e NH₄⁺**
 - **Ilita** (mica): 2:1 não expansiva (K entre camadas), CTC intermediária, reserva de K`],
[`Óxidos de Fe e Al: quais são e o que fazem?`,
 `**Hematita** (vermelha), **goethita** (amarela), **gibbsita** (Al).
 Carga **variável** (dependente do pH), **adsorvem fortemente fosfato** (fixação de P); indicam intemperismo químico intenso.`],
[`Sequência de intemperismo (Goldich/Jackson)`,
 `Minerais primários → argilas 2:1 → **caulinita** → **óxidos**.
 Quanto mais intemperizado: **menor CTC**, maior acidez e maior fixação de P.`],
[`Densidade do solo (Ds) e de partículas (Dp)`,
 `- **Ds** = massa de solo seco ÷ volume total (anel volumétrico). Argilosos 1,0–1,4; arenosos 1,3–1,7 g/cm³. Alta = compactação.
 - **Dp** ≈ **2,65 g/cm³** (quartzo); menor em solos orgânicos.
 - **Porosidade total = 1 − Ds/Dp**`],
[`Umidade gravimétrica × volumétrica`,
 `- **Ug** = (massa úmida − massa seca) ÷ massa seca
 - **θ = Ug × Ds** (densidade da água = 1)`],
[`Cálculo (FURB 2025): anel de 100 cm³, massa úmida 150 g, Ug = 25%. Ds e θ?`,
 `Massa seca = 150 ÷ 1,25 = **120 g**
 Ds = 120 ÷ 100 = **1,2 g/cm³**
 θ = 0,25 × 1,2 = **0,30 cm³/cm³**`],
[`Água disponível no solo`,
 `**AD = capacidade de campo (−10 a −33 kPa) − ponto de murcha permanente (−1.500 kPa)**.
 Lâmina (mm) = (θcc − θpmp) × profundidade (mm).`],
[`Compactação: causas, efeitos e correção`,
 `- Causas: tráfego de máquinas com solo úmido, pisoteio animal
 - Efeitos: ↑ Ds, ↓ macroporos e infiltração
 - Correção: escarificação/subsolagem, plantas de raiz agressiva (nabo forrageiro, braquiária), aumento de MO`],
[`CTC, SB e CTC efetiva`,
 `- **SB** = Ca²⁺ + Mg²⁺ + K⁺ (+ Na⁺)
 - **CTC (pH 7)** = SB + (H + Al)
 - **CTC efetiva** = SB + Al³⁺
 A MO contribui muito para a CTC em solos tropicais (cargas dependentes de pH).`],
[`V% e m%: fórmulas`,
 `- **V% = SB ÷ CTC(pH 7) × 100** (saturação por bases)
 - **m% = Al ÷ (SB + Al) × 100** (saturação por alumínio)`],
[`Tipos de acidez do solo`,
 `- **Ativa**: H⁺ na solução (pH)
 - **Trocável**: Al³⁺
 - **Potencial**: H + Al
 Em pH < 5,5 o Al³⁺ é tóxico; a maioria dos nutrientes fica mais disponível entre pH 6 e 7.`],
[`Calagem: efeitos`,
 `Eleva o pH, **neutraliza o Al tóxico**, fornece **Ca e Mg**, aumenta a CTC efetiva e a disponibilidade de **P e Mo**, favorece a FBN e a atividade microbiana.
 O calcário é pouco solúvel e **pouco móvel** (age onde é incorporado).`],
[`Calcário: calcítico, magnesiano, dolomítico e PRNT`,
 `- Calcítico: MgO **< 5%** · Magnesiano: **5–12%** · Dolomítico: **> 12%**
 - **PRNT = PN × RE ÷ 100**
 - RS/SC: dose pelo **índice SMP** (Manual da CQFS-RS/SC) para elevar o pH a 6,0 (ou 5,5)`],
[`Gesso agrícola × calcário`,
 `Gesso (CaSO₄·2H₂O): **não corrige a acidez** (não eleva o pH), é **mais solúvel e móvel**, leva **Ca em profundidade**, reduz a atividade do Al em subsuperfície (AlSO₄⁺) e fornece **enxofre**.`],
[`Amostragem de solo (CQFS-RS/SC)`,
 `**15 a 20 subamostras** por área homogênea = 1 amostra composta.
 - Convencional ou implantação do plantio direto: **0–20 cm**
 - Plantio direto consolidado: **0–10 cm**
 - Frutíferas/florestais na implantação: 0–20 e 20–40 cm
 - Pastagem natural: 0–10 cm`],
[`Nutrientes móveis × imóveis na planta: onde aparece o sintoma?`,
 `- **Móveis** (N, P, K, Mg) → sintomas nas folhas **velhas**
 - **Imóveis** (Ca, B, Fe, Mn, Zn, Cu) e pouco móvel (S) → folhas **novas** e pontos de crescimento`],
[`Sintomas: N, P, K e Mg`,
 `- **N**: clorose em folhas velhas
 - **P**: folhas velhas arroxeadas
 - **K**: necrose nas bordas das folhas velhas
 - **Mg**: clorose internerval em folhas velhas (é o átomo central da clorofila)`],
[`Cálcio e boro: funções e sintomas`,
 `- **Ca**: parede celular (pectato de Ca da lamela média) e membranas; imóvel → podridão apical do tomate
 - **B**: parede celular, translocação de açúcares, meristemas e tubo polínico; imóvel → morte de gemas, deformação de folhas novas e frutos`],
[`Fe, Zn, Mo e Ni: funções`,
 `- **Fe**: síntese de clorofila, citocromos → clorose internerval em folhas novas; toxidez (bronzeamento) em solo alagado
 - **Zn**: síntese de auxina → folhas pequenas, entrenós curtos
 - **Mo**: nitrogenase e redutase do nitrato (FBN); disponibilidade **aumenta com o pH**
 - **Ni**: urease`],
[`Cobre no solo`,
 `Fortemente **retido pela MO** (efeito residual de anos). Acumula em solos de **vinhedos** (fungicidas cúpricos) e com **dejetos suínos**. Funções: enzimas oxidativas, plastocianina, lignificação.`],
]);

/* ===== Agronomia · Tópico 5 — Aptidão, capacidade de uso e degradação ===== */
A('esp', 5, [
[`Aptidão agrícola (Ramalho Filho & Beek): níveis de manejo A, B e C`,
 `- **A**: primitivo, sem capital, trabalho braçal
 - **B**: pouco desenvolvido, modesta aplicação de capital, tração animal
 - **C**: desenvolvido, alto nível tecnológico, capital intensivo, motomecanização`],
[`Aptidão agrícola: grupos 1 a 6`,
 `- **1, 2 e 3**: lavouras (classes boa, regular e restrita)
 - **4**: pastagem plantada
 - **5**: silvicultura e/ou pastagem natural
 - **6**: sem aptidão agrícola (preservação da flora e da fauna)`],
[`Aptidão agrícola: como ler "2(a)bc"?`,
 `Maiúscula = **boa**; minúscula = **regular**; minúscula entre parênteses = **restrita**; letra ausente = inapta naquele nível.
 2(a)bc = grupo 2: restrita no nível A, regular no B e no C.`],
[`Aptidão agrícola: fatores limitantes avaliados`,
 `Comparados a um solo hipotético ideal: deficiência de **fertilidade**, deficiência de **água**, **excesso de água** (deficiência de oxigênio), suscetibilidade à **erosão** e impedimentos à **mecanização**.
 Graus: nulo, ligeiro, moderado, forte, muito forte.`],
[`Capacidade de uso (Lepsch): grupos A, B e C`,
 `- **A** (classes I–IV): cultivos anuais, perenes, pastagem e reflorestamento
 - **B** (V–VII): impróprias para cultivos intensivos, aptas a pastagem e/ou reflorestamento
 - **C** (VIII): só proteção da flora e da fauna, recreação, armazenamento de água`],
[`Capacidade de uso: classes I a IV`,
 `- **I**: sem problemas especiais de conservação
 - **II**: problemas simples
 - **III**: problemas complexos
 - **IV**: cultivos ocasionais ou limitados, sérios problemas de conservação`],
[`Capacidade de uso: classes V a VIII`,
 `- **V**: sem problemas de conservação, mas com outras limitações (encharcamento, pedregosidade)
 - **VI**: problemas simples · **VII**: problemas complexos
 - **VIII**: impróprias para cultura, pastagem ou reflorestamento`],
[`Capacidade de uso: subclasses (ex.: IIIe)`,
 `Indicam a natureza da limitação: **e** (erosão), **s** (solo), **a** (excesso de água), **c** (clima).`],
[`Degradação física, química e biológica do solo`,
 `- **Física**: erosão, compactação, selamento superficial, perda de agregação, menor infiltração
 - **Química**: acidificação, perda de nutrientes, salinização/sodificação, contaminação (Cu e Zn de dejetos e cúpricos, agrotóxicos)
 - **Biológica**: perda de MO e de biodiversidade, menor atividade microbiana`],
[`Indicadores de qualidade do solo`,
 `- **Físicos**: Ds, porosidade, infiltração, estabilidade de agregados
 - **Químicos**: pH, MO, CTC, V%
 - **Biológicos**: carbono da biomassa microbiana, respiração basal, quociente metabólico, atividade enzimática`],
[`Recuperação de solo degradado: o que é fundamental?`,
 `O aporte e o **balanço positivo de matéria orgânica**: a melhora física só se mantém pela via **biológica** (raízes, organismos, decomposição). Adubação verde, plantas condicionadoras, plantio direto e menos revolvimento.`],
]);

/* ===== Agronomia · Tópico 6 — Erosão, conservação, poluição difusa, bacias ===== */
A('esp', 6, [
[`Erosão hídrica: as três fases`,
 `**Desagregação** (impacto da gota e cisalhamento da enxurrada) → **transporte** → **deposição**.`],
[`Formas de erosão hídrica (em ordem)`,
 `Salpico → **laminar** (uniforme, quase imperceptível, a mais danosa à fertilidade) → sulcos → ravinas → **voçorocas** (podem atingir o lençol, com desmoronamento das paredes).`],
[`Fator isolado mais importante no controle da erosão`,
 `A **cobertura do solo** (viva ou morta): dissipa a energia das gotas, reduz o selamento e a velocidade da enxurrada e aumenta a infiltração.`],
[`USLE: A = R · K · L · S · C · P`,
 `- **A**: perda anual de solo (t/ha·ano)
 - **R**: erosividade da chuva (EI₃₀)
 - **K**: erodibilidade do solo
 - **LS**: comprimento e declividade da rampa
 - **C**: uso e manejo (solo descoberto = 1)
 - **P**: práticas conservacionistas (morro abaixo = 1)`],
[`Erodibilidade (K): quais solos têm K alto e baixo?`,
 `Depende de textura, MO, estrutura e permeabilidade.
 **Alta**: siltosos e Argissolos com gradiente textural. **Baixa**: Latossolos argilosos.`],
[`Tolerância de perda de solo (T)`,
 `Perda máxima admitida mantendo a produtividade: em geral **4 a 15 t/ha·ano**, conforme profundidade e tipo de solo. Variantes da USLE: RUSLE e MUSLE (por evento).`],
[`Práticas conservacionistas de caráter **vegetativo**`,
 `Usam a vegetação: florestamento/reflorestamento, pastagens bem manejadas, plantas de cobertura, cobertura morta, culturas em faixas, cordões de vegetação permanente, alternância de capinas, faixas de bordadura, quebra-ventos.`],
[`Práticas de caráter **edáfico** × **mecânico**`,
 `- **Edáficas** (melhoram o solo): controle de queimadas, calagem, adubação química, orgânica e verde, rotação de culturas
 - **Mecânicas** (estruturas): plantio em nível, terraceamento, sulcos e camalhões, canais escoadouros, bacias de captação (barraginhas), subsolagem, locação de estradas`],
[`Terraços: de infiltração × de drenagem`,
 `- **Infiltração/absorção**: em nível, extremidades fechadas, solos permeáveis
 - **Drenagem/escoamento**: em desnível, levam o excesso a canais escoadouros vegetados, solos menos permeáveis
 Base: estreita (< 3 m), média (3–6 m), larga (6–12 m). Patamar (banqueta) em declives fortes.`],
[`Sistema plantio direto: os três pilares`,
 `1. **Mínimo revolvimento** (só na linha)
 2. **Cobertura permanente** (palhada)
 3. **Rotação de culturas**
 Mesmo no plantio direto, conforme o relevo, o terraço complementa a cobertura.`],
[`Poluição difusa × pontual`,
 `- **Difusa** (não pontual): poluentes chegam distribuídos pela paisagem, sem ponto definido de lançamento; difícil medir e controlar
 - **Pontual**: lançamento em ponto definido (ex.: tubo de efluente)`],
[`Poluição difusa: vias e dinâmica`,
 `- **Escoamento superficial**: sedimentos, **fósforo adsorvido**, agrotóxicos sorvidos, coliformes
 - **Lixiviação**: **nitrato** e agrotóxicos móveis → águas subterrâneas
 - Picos nas **primeiras chuvas** após adubos, dejetos ou agrotóxicos; maior contribuição de áreas próximas aos rios e de solo descoberto`],
[`Monitoramento da poluição difusa`,
 `Coletas no **exutório da microbacia** (regulares e em eventos de chuva) + **vazão** para calcular **cargas** (concentração × vazão).
 Parâmetros: turbidez, sólidos, N, P total, DBO, OD, E. coli, agrotóxicos; bioindicadores (macroinvertebrados); modelos (SWAT).`],
[`Manejo integrado de bacias: unidade e programas de SC`,
 `**Microbacia** = unidade de planejamento (solo, água, vegetação, estradas, saneamento, renda, participação).
 Diagnóstico participativo → plano → práticas → monitoramento.
 SC: programas **Microbacias** e **SC Rural** (Epagri).`],
]);

/* ===== Agronomia · Tópico 7 — RAD e PRAD ===== */
A('esp', 7, [
[`Área degradada × área perturbada`,
 `- **Degradada**: perdeu a capacidade de voltar naturalmente ao estado anterior (**baixa resiliência**) — sem vegetação, solo fértil, banco de sementes, fauna dispersora
 - **Perturbada**: sofreu distúrbio, mas **mantém meios de regeneração natural**`],
[`Recuperação × restauração × reabilitação`,
 `- **Recuperação** (SNUC): volta a uma condição não degradada, que **pode ser diferente da original**
 - **Restauração** (SNUC): volta **o mais próximo possível da condição original**
 - **Reabilitação**: volta a um **uso produtivo** estável, não necessariamente o original`],
[`Sucessão primária × secundária`,
 `- **Primária**: ambiente nunca ocupado (rocha nua, lava, dunas); pioneiros: liquens e musgos
 - **Secundária**: onde já houve comunidade (clareira, lavoura abandonada), com solo e banco de sementes — **mais rápida**`],
[`O que aumenta ao longo da sucessão?`,
 `Biomassa, diversidade, complexidade estrutural, estratificação, ciclagem fechada de nutrientes e MO do solo. A comunidade final relativamente estável é o **clímax**.`],
[`Espécies pioneiras: características e exemplos em SC`,
 `Exigentes em **luz**, crescimento **rápido**, ciclo curto, sementes pequenas e numerosas, dispersão por vento/aves.
 Ex.: embaúba, aroeira-vermelha, capororoca, bracatinga, vassourão.`],
[`Secundárias e clímax: exemplos`,
 `- **Secundárias iniciais**: ingá, tanheiro, angico
 - **Secundárias tardias**: cedro, canjerana
 - **Clímax** (tolerantes à sombra, crescimento lento, sementes grandes): canelas, palmito-juçara, imbuia, peroba`],
[`Formações florestais de SC (100% Mata Atlântica)`,
 `- **Ombrófila Densa**: litoral e encostas
 - **Ombrófila Mista** (Mata de Araucárias): planalto acima de ~500–800 m
 - **Estacional Decidual**: oeste, vale do rio Uruguai (região de **Concórdia**); > 50% das árvores perdem as folhas no inverno
 - **Estepe/Campos**: planalto serrano · Formações pioneiras: restinga, mangue (limite sul em Laguna), dunas`],
[`Plantio total: linhas de preenchimento × de diversidade`,
 `- **Preenchimento**: pioneiras de crescimento rápido e boa copa (sombreiam e controlam gramíneas)
 - **Diversidade**: secundárias e clímax
 Espaçamentos: 3 × 2 m (≈ 1.667 mudas/ha) ou 2 × 2 m (2.500 mudas/ha).`],
[`Condução da regeneração natural × enriquecimento`,
 `- **Condução**: quando há resiliência (banco de sementes, rebrota, fragmentos próximos); coroamento e adubação dos regenerantes
 - **Enriquecimento**: plantio de espécies desejáveis (não pioneiras, ameaçadas) em floresta secundária empobrecida`],
[`Nucleação (Reis et al.): técnicas`,
 `Núcleos de diversidade que irradiam a sucessão:
 - Poleiros artificiais (atraem aves dispersoras)
 - Transposição de solo (banco de sementes e microbiota)
 - Transposição de galharia (abrigo e MO)
 - Grupos de Anderson (mudas em ilhas), chuva de sementes`],
[`Isolamento dos fatores de degradação`,
 `Cercamento (gado), aceiros contra fogo, controle de **formigas cortadeiras** e de **gramíneas exóticas** (braquiária, capim-gordura), retirada de exóticas invasoras (pínus, uva-do-japão).`],
[`Bioengenharia de solos: o que é e técnicas`,
 `Uso de **plantas vivas como material construtivo**, sozinhas ou com materiais inertes, para estabilizar taludes e margens.
 Técnicas: estacas vivas, fascinas, esteiras vivas, grades vivas, paliçadas, enrocamento vegetado, krainer, biomantas.
 Espécies: salgueiro, sarandis, vetiver.`],
[`Proteção de nascentes`,
 `Tipos: pontual × difusa; perene, intermitente, efêmera.
 Cercamento (APP de **raio de 50 m**), recomposição da vegetação, controle de erosão na recarga, evitar pisoteio.
 SC: modelo **Caxambu** (Epagri) de proteção de fontes.`],
[`PRAD: quando é exigido?`,
 `Condicionante de licença (na **mineração** é exigência constitucional), termo de compromisso/TAC, conversão de multa, adesão ao PRA, reparação de dano constatado em fiscalização.`],
[`PRAD: conteúdo típico`,
 `Interessado e responsável técnico (**ART**); localização georreferenciada; diagnóstico (causa e grau da degradação, potencial de regeneração); objetivos e metas; metodologia (isolamento, solo, técnica, espécies, espaçamento, tratos, formigas, replantio); **cronograma físico-financeiro**; monitoramento e relatórios.`],
[`PRAD: indicadores de monitoramento`,
 `Cobertura do solo por nativas (%), densidade de regenerantes (ind./ha), número de espécies nativas, mortalidade de mudas, altura e cobertura de copa, invasoras, processos erosivos, retorno da fauna.`],
]);
/* ===== Agronomia · Tópico 8 — Geoprocessamento ===== */
A('esp', 8, [
[`Geoide, elipsoide e datum`,
 `- **Geoide**: superfície equipotencial próxima ao nível médio do mar
 - **Elipsoide**: modelo matemático usado nos cálculos
 - **Datum**: define a origem e a orientação do sistema de coordenadas`],
[`Datum oficial do Brasil (horizontal e vertical)`,
 `- Horizontal: **SIRGAS 2000** (substituiu SAD 69 e Córrego Alegre)
 - Vertical (altitudes): marégrafo de **Imbituba (SC)** — e Santana (AP) para o Amapá`],
[`Projeção UTM: características`,
 `Cilíndrica transversa, **conforme** (preserva ângulos/formas em pequenas áreas); **60 fusos de 6°**; coordenadas em metros: **E = 500.000 m** no meridiano central e **N = 10.000.000 m** no Equador (hemisfério sul); fator de escala **0,9996** no meridiano central.
 SC: quase toda no **fuso 22** (MC 51° O).`],
[`Projeções conformes, equivalentes e equidistantes`,
 `- **Conformes**: preservam ângulos (UTM, Mercator)
 - **Equivalentes**: preservam áreas (Albers)
 - **Equidistantes**: distâncias em certas direções
 Nenhuma preserva tudo.`],
[`Escala: grande × pequena e erro gráfico`,
 `Escala grande = **denominador pequeno** = mais detalhe (1:2.000 > 1:100.000). 1:50.000 → 1 cm = 500 m. Áreas variam com o **quadrado** da escala.
 **Erro gráfico ≈ 0,2 mm × denominador** (1:50.000 → 10 m).`],
[`Curvas de nível`,
 `Linhas de **mesma altitude**, com equidistância constante; curvas **próximas = terreno íngreme**; mestras (grossas, cotadas) e intermediárias. **Nunca se cruzam.**`],
[`Declividade: cálculo e classes de relevo (Embrapa)`,
 `**Declividade (%) = diferença de nível ÷ distância horizontal × 100** (45° = 100%).
 Plano 0–3% · suave ondulado 3–8% · ondulado 8–20% · forte ondulado 20–45% · montanhoso 45–75% · escarpado > 75%.`],
[`Planimetria × altimetria`,
 `- **Planimetria**: distâncias e ângulos horizontais (poligonais, perímetros, áreas)
 - **Altimetria**: cotas e altitudes (nivelamento geométrico — o mais preciso; trigonométrico; GNSS)
 Planialtimetria = as duas.`],
[`Azimute × rumo`,
 `- **Azimute**: 0° a 360°, a partir do **Norte**, no sentido **horário**
 - **Rumo**: 0° a 90°, com o quadrante (ex.: N 45° E)
 Norte verdadeiro × magnético (declinação) × de quadrícula (convergência meridiana).`],
[`GNSS: posicionamento absoluto × relativo`,
 `Constelações: GPS (EUA), GLONASS (Rússia), Galileo (UE), BeiDou (China).
 - **Absoluto** (um receptor): precisão de **metros**
 - **Relativo/diferencial** (RTK, pós-processamento, RBMC): **centimétrica** — exigida no georreferenciamento de imóveis rurais (Lei 10.267/2001, SIGEF/INCRA)`],
[`SIG: modelo vetorial × matricial (raster)`,
 `- **Vetorial**: pontos, linhas e polígonos com tabela de atributos; limites precisos (shapefile, GeoPackage, KML)
 - **Raster**: grade de pixels com valores (imagens, MDE, declividade, uso do solo); GeoTIFF; resolução = tamanho do pixel`],
[`Operações de SIG: buffer e overlay`,
 `- **Buffer**: área a uma distância (ex.: faixa de APP de 30 m ao longo do rio)
 - **Overlay** (interseção, união, recorte, diferença): ex.: cruzar APP com uso do solo para achar conflitos
 Outras: dissolve, reclassificação, álgebra de mapas, interpolação (IDW, krigagem), declividade a partir do MDE.`],
[`Sensores passivos × ativos`,
 `- **Passivos** (ópticos): dependem da luz solar e de céu sem nuvens
 - **Ativos**: emitem a própria energia — **radar/SAR** (atravessa nuvens, ex.: Sentinel-1) e LiDAR`],
[`As quatro resoluções em sensoriamento remoto`,
 `- **Espacial**: tamanho do pixel
 - **Espectral**: número e largura das bandas
 - **Radiométrica**: níveis de cinza (8 bits = 256)
 - **Temporal**: frequência de revisita`],
[`Comportamento espectral da vegetação sadia`,
 `**Absorve** azul e vermelho (clorofila), reflete um pouco o verde e **reflete muito o infravermelho próximo** (mesófilo). A água foliar absorve no infravermelho médio (SWIR).
 Água limpa: escura no infravermelho.`],
[`NDVI: fórmula e valores`,
 `**NDVI = (NIR − Vermelho) ÷ (NIR + Vermelho)**, de −1 a +1.
 Vegetação densa ~0,6–0,9 · solo exposto ~0,1–0,2 · água: negativo.
 Outros: EVI, NDWI (água), **NBR** (queimadas).`],
[`Composição falsa-cor`,
 `RGB = **infravermelho próximo, vermelho, verde** → a vegetação aparece **vermelha**. (Cor verdadeira: RGB = vermelho, verde, azul.)`],
[`Classificação supervisionada × não supervisionada`,
 `- **Supervisionada**: o analista dá amostras de treinamento (máxima verossimilhança, Random Forest)
 - **Não supervisionada**: agrupamento automático (K-means, ISODATA)
 Acurácia: matriz de confusão, exatidão global, índice **Kappa**.`],
[`Satélites: Landsat, Sentinel-2, MODIS, CBERS`,
 `- **Landsat 8/9**: 30 m, 16 dias, série desde 1972 (análises históricas, como 22/07/2008)
 - **Sentinel-2**: 10 m, 5 dias
 - **MODIS**: 250 m–1 km, diário (focos de calor)
 - **CBERS-4/4A e Amazonia-1**: programa brasileiro`],
[`PRODES, DETER, MapBiomas`,
 `- **PRODES** (INPE): taxa **anual** de desmatamento por corte raso
 - **DETER** (INPE): alertas **quase diários** para fiscalização
 - **MapBiomas**: mapas anuais de uso e cobertura desde 1985 (30 m); MapBiomas Alerta valida alertas com laudos`],
]);

/* ===== Agronomia · Tópico 9 — Agrotóxicos: ambiente e toxicologia ===== */
A('esp', 9, [
[`DT₅₀ (meia-vida)`,
 `Tempo para dissipar/degradar **50%** do produto. **Maior DT₅₀ = mais persistente.**`],
[`Koc alto: o que significa?`,
 `Produto **fortemente sorvido** ao carbono orgânico: pouco lixiviável, mas pode ser carregado **aderido a sedimentos** pela erosão.`],
[`Solubilidade (Sw), Kow, pressão de vapor/Henry e pKa`,
 `- **Sw alta** → lixiviação e escoamento em solução
 - **Kow alto** → lipofílico, tende à **bioacumulação**
 - **Pressão de vapor/Henry altas** → volatilização (aumenta com a temperatura)
 - **pKa**: a forma aniônica (pH alto) é menos sorvida e mais móvel`],
[`Índice GUS: fórmula e interpretação`,
 `**GUS = log(DT₅₀) × (4 − log Koc)**
 - > 2,8 → provável **lixiviador**
 - < 1,8 → não lixiviador
 - 1,8 a 2,8 → transição
 Persistente + pouco sorvido = risco à água subterrânea (ex.: atrazina).`],
[`Qual a principal via de dissipação dos agrotóxicos no solo e o que a favorece?`,
 `A **degradação microbiana**, favorecida por umidade e temperatura. MO e argila aumentam a sorção; solos arenosos, pobres em MO e com lençol raso são os mais vulneráveis.`],
[`Deriva: condições inadequadas × adequadas de aplicação`,
 `Inadequadas: gotas finas, vento > ~10 km/h, temperatura > 30 °C, UR < 55%.
 Adequadas: **vento 3–10 km/h, T < 30 °C, UR > 55%**, gotas adequadas ao alvo.
 2,4-D (auxínico) causa dano por deriva a videira, frutíferas e hortaliças.`],
[`Aplicação aérea (IN MAPA 2/2008): distâncias`,
 `Proibida a menos de **500 m** de povoações, cidades, vilas, bairros e **mananciais de abastecimento público**; e a menos de **250 m** de mananciais de água, moradias isoladas e agrupamentos de animais.`],
[`DL₅₀ e CL₅₀`,
 `- **DL₅₀**: dose letal para 50% dos animais-teste (oral ou dérmica, mg/kg) — **quanto menor, mais tóxico**
 - **CL₅₀**: concentração letal (inalatória ou na água)`],
[`NOAEL, IDA, LMR, carência e reentrada`,
 `- **NOAEL**: maior dose sem efeito adverso → com fatores de segurança gera a **IDA**
 - **LMR**: limite máximo de resíduo no alimento
 - **Carência**: dias entre a última aplicação e a colheita
 - **Reentrada**: tempo para voltar à área sem EPI`],
[`Organofosforados e carbamatos: mecanismo e antídoto`,
 `**Inibem a acetilcolinesterase** → sintomas colinérgicos (salivação, sudorese, miose, tremores). Antídoto: **atropina**.`],
[`Mecanismos: piretroides, neonicotinoides, glifosato e atrazina`,
 `- **Piretroides e organoclorados**: canais de sódio
 - **Neonicotinoides**: agonistas de receptores nicotínicos (muito tóxicos a abelhas)
 - **Glifosato**: inibe a **EPSPs**
 - **Atrazina**: inibe o **fotossistema II**`],
[`Classificação toxicológica (Anvisa, RDC 294/2019 — GHS)`,
 `- Cat. 1: extremamente tóxico · Cat. 2: altamente tóxico → faixa **vermelha**
 - Cat. 3: moderadamente tóxico → **amarela**
 - Cat. 4: pouco tóxico · Cat. 5: improvável de causar dano agudo → **azul**
 - Não classificado → **verde**`],
[`Classificação ambiental (Ibama, Portaria 84/1996)`,
 `Potencial de periculosidade ambiental:
 **I** altamente perigoso · **II** muito perigoso · **III** perigoso · **IV** pouco perigoso.`],
[`Bioconcentração × bioacumulação × biomagnificação`,
 `- **Bioconcentração**: acúmulo a partir da **água** (BCF)
 - **Bioacumulação**: acúmulo por **todas as vias** ao longo do tempo
 - **Biomagnificação**: aumento ao longo dos **níveis tróficos** (DDT, mercúrio)`],
[`Organismos-teste em ecotoxicologia`,
 `Algas (*Raphidocelis subcapitata*), **Daphnia magna** (CE₅₀ 48 h — imobilidade), peixes (*Danio rerio* — CL₅₀ 96 h), abelhas (*Apis mellifera* — DL₅₀ 48 h), minhocas (*Eisenia fetida*), microrganismos do solo, aves.`],
[`Impactos dos agrotóxicos em organismos não alvo`,
 `Polinizadores (neonicotinoides e fipronil; pior na floração), eliminação de inimigos naturais (**ressurgência** e pragas secundárias), fauna aquática (piretroides muito tóxicos a peixes), fauna do solo, microbiota, seleção de resistência.`],
]);

/* ===== Agronomia · Tópico 10 — MIP/MID ===== */
A('esp', 10, [
[`MIP: conceito e pilares`,
 `Sistema de decisão que usa **várias táticas de forma harmônica** para manter as populações **abaixo do nível de dano econômico**, com critérios econômicos, ecológicos e sociais.
 Pilares: monitoramento, identificação, níveis de decisão e táticas integradas.`],
[`NE, NDE e NC`,
 `- **NE** (nível de equilíbrio): densidade média sem intervenção
 - **NDE** (nível de dano econômico): menor densidade que causa dano econômico (prejuízo = custo do controle)
 - **NC** (nível de controle/ação): abaixo do NDE — quando se deve **agir** para a praga não chegar ao NDE`],
[`Monitoramento de pragas: exemplos`,
 `Pano de batida (soja), contagem em plantas, **armadilhas com feromônio** (mariposas), armadilhas adesivas e luminosas, inspeção de frutos, estações meteorológicas (modelos de risco).`],
[`Controle legislativo e cultural`,
 `- **Legislativo**: quarentena, **vazio sanitário da soja** contra a ferrugem-asiática (CIDASC em SC), zoneamento
 - **Cultural**: rotação de culturas, época de semeadura, destruição de restos, plantas-armadilha, adubação equilibrada, espaçamento`],
[`Controle comportamental e por resistência de plantas`,
 `- **Comportamental**: feromônios (monitoramento, coleta massal, **confusão sexual**), atraentes, repelentes
 - **Resistência de plantas**: antibiose, antixenose (não preferência), tolerância`],
[`Controle químico no MIP e plantas Bt`,
 `Químico: produtos **seletivos**, só ao atingir o **NC**, com **rotação de mecanismos de ação** (IRAC, FRAC, HRAC).
 Plantas **Bt**: exigem **área de refúgio** para retardar a resistência.`],
[`Controle biológico clássico, aumentativo e conservativo`,
 `- **Clássico**: importa inimigo natural exótico contra praga exótica
 - **Aumentativo**: criação massal e liberações inoculativas ou inundativas (*Trichogramma*; *Cotesia flavipes* na broca-da-cana)
 - **Conservativo**: protege os inimigos naturais já presentes (refúgios, plantas floríferas, produtos seletivos)`],
[`Agentes de controle biológico: exemplos`,
 `- **Predadores**: joaninhas, crisopídeos, sirfídeos, ácaros fitoseídeos
 - **Parasitoides**: *Trichogramma* e *Telenomus podisi* (de ovos), braconídeos
 - **Entomopatógenos**: *Bacillus thuringiensis*, *Beauveria*, *Metarhizium*, **Baculovirus anticarsia** (lagarta-da-soja, Embrapa)
 - **Antagonistas**: *Trichoderma*, *Bacillus subtilis*`],
[`Controle biológico: vantagens e limitações`,
 `Vantagens: especificidade, baixo risco de resistência, **sem resíduos e sem carência**, seguro, compatível com orgânicos.
 Limitações: ação mais lenta, exige monitoramento e logística, sensível a agrotóxicos não seletivos.`],
[`Triângulo da doença`,
 `**Hospedeiro suscetível + patógeno virulento + ambiente favorável** (+ tempo e ação humana).`],
[`Princípios de Whetzel`,
 `- **Exclusão**: evitar a entrada (sementes sadias, quarentena)
 - **Erradicação**: eliminar o inóculo (roguing, restos)
 - **Proteção**: barreira (fungicidas protetores, calda bordalesa)
 - **Imunização**: cultivares resistentes
 - **Terapia**: curar · **Regulação**: modificar o ambiente`],
[`Helmintosporiose × cercosporiose do milho`,
 `- **Helmintosporiose** (*Exserohilum turcicum*): lesões **alongadas, elípticas**, paralelas às nervuras, verde-acinzentadas a marrons
 - **Cercosporiose**: lesões **retangulares**, limitadas pelas nervuras`],
[`Plantas daninhas: PAI, PTPI e PCPI`,
 `- **PAI**: período anterior à interferência
 - **PTPI**: período total de prevenção da interferência
 - **PCPI**: período **crítico** — quando o controle é indispensável`],
[`Métodos de manejo de plantas daninhas`,
 `Preventivo (sementes certificadas, limpeza de máquinas), cultural (rotação, densidade, palhada e coberturas alelopáticas — aveia-preta, centeio), mecânico/físico, biológico, químico (pré e pós-emergentes, seletivos e não seletivos).`],
[`Resistência de plantas daninhas a herbicidas`,
 `Uso repetido do **mesmo mecanismo de ação** seleciona biótipos resistentes (Sul: **buva** e **azevém** resistentes ao glifosato).
 Prevenção: rotação de mecanismos, misturas, métodos não químicos, rotação de culturas.`],
]);

/* ===== Agronomia · Tópico 11 — Efluentes, qualidade da água, eutrofização ===== */
A('esp', 11, [
[`DBO₅ × DQO × OD`,
 `- **DBO₅**: O₂ consumido por microrganismos para degradar a MO biodegradável em **5 dias a 20 °C**
 - **DQO**: oxidação química (inclui o não biodegradável) → **DQO ≥ DBO**
 - **OD**: oxigênio dissolvido, essencial à vida aquática`],
[`Ordem de grandeza da DBO: esgoto × dejeto suíno`,
 `Esgoto doméstico ~**300 mg/L**; dejeto líquido de suínos e soro de leite: **dezenas de milhares de mg/L** — dezenas de vezes mais poluentes.`],
[`Dejetos suínos: o que contêm?`,
 `Alta carga orgânica, **N, P, K, Cu e Zn** (das rações), patógenos e resíduos de antibióticos. SC é o maior produtor de suínos do Brasil (oeste; Embrapa Suínos e Aves em Concórdia).`],
[`Esterqueira/bioesterqueira e lagoas em série`,
 `- **Esterqueira/bioesterqueira**: armazenamento anaeróbio com tempo de retenção (estabilização, menos patógenos) e depois uso agronômico
 - **Lagoas em série**: anaeróbia → facultativa → maturação`],
[`Biodigestor e compostagem de dejetos`,
 `- **Biodigestor**: digestão anaeróbia → biogás (**~60–70% de CH₄**) + biofertilizante
 - **Compostagem**: dejeto + maravalha/serragem; processo **aeróbio** com fase termofílica (**55–65 °C**) que elimina patógenos`],
[`Uso agronômico de dejetos: regras`,
 `Dose pelo **nutriente mais limitante** (geralmente N ou P), conforme a cultura (Manual CQFS-RS/SC) e as análises do solo e do dejeto. Respeitar distâncias de rios, nascentes, poços e APP; não aplicar em solo saturado, declive acentuado ou antes de chuvas.
 Excesso acumula **P, Cu e Zn** e polui as águas.`],
[`Etapas do tratamento de efluentes`,
 `- **Preliminar**: gradeamento, caixa de areia e de gordura
 - **Primário**: sedimentação, flotação
 - **Secundário** (biológico): lodos ativados, filtros, **UASB**, lagoas
 - **Terciário**: remoção de N e P, desinfecção`],
[`CONAMA 430/2011: padrões de lançamento`,
 `pH **5 a 9**; temperatura **< 40 °C**; sedimentáveis até **1 mL/L**; óleos minerais até **20 mg/L** e vegetais/gorduras até **50 mg/L**; sem flutuantes; **DBO com remoção mínima de 60%**.
 O lançamento não pode fazer o corpo receptor ultrapassar a sua classe (CONAMA 357/2005).`],
[`Eutrofização: sequência`,
 `Excesso de **N e P** (P costuma ser o **limitante** em água doce) → florações de algas e cianobactérias (toxinas, ex.: microcistina) → turbidez, menos luz → morte e decomposição → **queda do OD** → mortandade, odor, perda de biodiversidade.`],
[`Estados tróficos e bom bioindicador de eutrofização`,
 `Oligotrófico → mesotrófico → eutrófico → hipereutrófico (Índice de Estado Trófico).
 O **fitoplâncton** é ótimo bioindicador, porque responde rápido ao aumento de nutrientes.`],
[`Autodepuração dos rios (Streeter-Phelps)`,
 `Zonas: **degradação → decomposição ativa → recuperação → águas limpas**. A matéria orgânica consome o OD, que depois se recupera.`],
[`Resíduos agroindustriais: exemplos`,
 `Frigoríficos (sangue, gordura — alta DBO, óleos e graxas), laticínios (**soro de leite**), fecularias (**manipueira**, com cianeto), vinícolas, usinas de álcool (**vinhaça** — fertirrigação controlada).`],
]);

/* ===== Agronomia · Tópico 12 — Agroecologia, orgânicos, SAF, ILPF, PSA ===== */
A('esp', 12, [
[`Agroecologia: conceito`,
 `Ciência/enfoque que aplica princípios ecológicos ao **desenho e manejo de agroecossistemas sustentáveis** (Gliessman, Altieri), integrando dimensões ecológica, econômica, social, cultural, política e ética.`],
[`Níveis da transição agroecológica (Gliessman)`,
 `1. Aumentar a **eficiência** das práticas convencionais
 2. **Substituir** insumos e práticas convencionais
 3. **Redesenhar** o agroecossistema com base em processos ecológicos
 4. Reconectar produtores e consumidores
 5. Construir um sistema alimentar global equitativo`],
[`Escolas: orgânica, biodinâmica, biológica e natural`,
 `- **Orgânica**: Albert Howard (Inglaterra) — compostagem, saúde do solo
 - **Biodinâmica**: Rudolf Steiner (1924) — propriedade como organismo, preparados 500–507, calendário astronômico, selo Demeter
 - **Biológica**: Müller, Rusch, Aubert — fertilidade biológica, rochas moídas
 - **Natural**: Okada e Fukuoka (Japão) — mínima intervenção`],
[`Permacultura e agricultura sintrópica`,
 `- **Permacultura**: Mollison e Holmgren (Austrália, anos 1970) — paisagens desenhadas que imitam padrões da natureza; zoneamento; cuidar da terra, das pessoas e partilhar
 - **Sintrópica**: Ernst Götsch — SAFs sucessionais e estratificados, poda intensa`],
[`Produção orgânica: leis e o que é proibido`,
 `Lei **10.831/2003** e Decreto **6.323/2007**.
 Proibidos: agrotóxicos sintéticos, fertilizantes sintéticos solúveis (ureia, NPK), reguladores sintéticos, **OGMs**, irradiação. Não há fase de conversão em que sejam liberados.`],
[`Produção orgânica: insumos permitidos`,
 `Compostos orgânicos, biofertilizantes, adubação verde, pós de rocha, calcário, fosfatos naturais, **caldas bordalesa e sulfocálcica** (com limite de cobre), extratos vegetais, controle biológico, feromônios.`],
[`Orgânicos: período de conversão`,
 `Em regra **12 meses** para culturas **anuais** e **18 meses** para **perenes** antes de vender como orgânico.`],
[`Mecanismos de garantia da qualidade orgânica (SisOrg)`,
 `- **Certificação por auditoria** (certificadora credenciada) — com selo
 - **SPG** (Sistema Participativo de Garantia, via **OPAC**) — com selo
 - **OCS** (controle social na venda direta por agricultores familiares) — **sem selo**, só venda direta`],
[`SAF: classificação`,
 `Consórcio de lenhosas perenes com cultivos e/ou animais:
 - **Silviagrícola**: árvores + culturas
 - **Silvipastoril**: árvores + pastagem + animais
 - **Agrossilvipastoril**: os três`],
[`ILPF (Lei 12.805/2013): modalidades`,
 `- **ILP**: agropastoril · **IPF**: silvipastoril · **ILF**: silviagrícola · **ILPF**: agrossilvipastoril
 Em consórcio, sucessão ou rotação. Integra o **Plano ABC+**.`],
[`Pastoreio rotativo (Voisin): número de piquetes`,
 `**Nº de piquetes = (período de descanso ÷ período de ocupação) + 1**`],
[`Fixação biológica de N e micorrizas`,
 `- **Rizóbios** + leguminosas (*Bradyrhizobium* na soja dispensa adubo nitrogenado)
 - **Azospirillum**: associativa, promotora de crescimento em gramíneas
 - **Micorrizas arbusculares**: ampliam a absorção de **P** e água`],
[`Adubação verde: funções das espécies`,
 `- **Leguminosas** (mucuna, crotalária, feijão-de-porco, ervilhaca, tremoço): fixam N
 - **Gramíneas** (aveia-preta, milheto): produzem palha
 - **Nabo forrageiro**: descompacta`],
[`Compostagem: condições ideais`,
 `Processo **aeróbio**: **C/N inicial ~25–35:1**, umidade **50–60%**, revolvimento, fase **termofílica** (sanitização) e maturação.`],
[`Serviços ecossistêmicos: as quatro categorias`,
 `- **Provisão**: alimentos, água, madeira
 - **Regulação**: clima, polinização, erosão, pragas, água
 - **Culturais**: lazer, turismo, valores espirituais
 - **Suporte**: ciclagem, formação do solo, produção primária`],
[`PSA (Lei 14.119/2021): serviço ecossistêmico × ambiental; pagador × provedor`,
 `- **Ecossistêmicos**: benefícios gerados pelos ecossistemas
 - **Ambientais**: atividades humanas que mantêm, recuperam ou melhoram os serviços ecossistêmicos
 - **Pagador**: poder público, OSC ou agente privado · **Provedor**: quem mantém/recupera as condições ambientais
 Princípio do **protetor-recebedor**.`],
[`PSA: modalidades de pagamento`,
 `Pagamento direto (monetário ou não), melhorias sociais a comunidades, compensação vinculada a certificado de redução de emissões, títulos verdes, comodato e **CPR verde**.`],
[`Programa Produtor de Água e PSA em SC`,
 `**Produtor de Água (ANA)**: paga produtores que conservam solo, recuperam APP e protegem nascentes em bacias de mananciais (pioneiro: Extrema/MG).
 SC: **Lei 15.133/2010** (política estadual de serviços ambientais e PSA).`],
]);

/* ===== Agronomia · Tópico 13 — Atividades técnicas e fiscalização ===== */
A('esp', 13, [
[`Vistoria × perícia`,
 `- **Vistoria**: constatação de um fato com exame circunstanciado e descrição minuciosa, **sem indagar causas**
 - **Perícia**: apura as **causas** de um evento ou a asserção de direitos`],
[`Avaliação, arbitramento, laudo e parecer`,
 `- **Avaliação**: valor de um bem (imóvel rural: NBR 14653-3)
 - **Arbitramento**: posição entre alternativas tecnicamente controversas
 - **Laudo**: relata o observado e apresenta conclusões fundamentadas
 - **Parecer**: opinião técnica fundamentada para subsidiar decisão`],
[`ART: o que é e qual a lei?`,
 `Anotação de Responsabilidade Técnica (**Lei 6.496/1977**): todo contrato de serviço de Engenharia/Agronomia exige ART no CREA. O servidor registra ART de **cargo ou função**.`],
[`Estrutura de um laudo/parecer`,
 `Identificação → objetivo → legislação e normas → metodologia → caracterização da área (georreferenciada) → análise e enquadramento legal → **conclusão objetiva (responder aos quesitos)** → anexos (fotos georreferenciadas, mapas) → assinatura e ART.`],
[`Perícia judicial ambiental: como funciona?`,
 `O **juiz nomeia o perito**; as partes indicam **assistentes técnicos** e apresentam **quesitos**; o perito entrega o laudo.
 Lei 9.605, art. 19: a perícia de constatação do dano, sempre que possível, **fixa o montante do prejuízo**.`],
[`Valoração de danos ambientais`,
 `Métodos: custo de reposição/restauração, custos evitados, produtividade marginal, preços hedônicos, custo de viagem, **valoração contingente** (disposição a pagar).
 A **reparação in natura** tem prioridade; a indenização é complementar.`],
[`VPL e TIR`,
 `- **VPL** = Σ FCt/(1 + i)ᵗ − investimento; viável se **VPL > 0** (i = TMA)
 - **TIR**: taxa que zera o VPL; viável se **TIR > TMA**`],
[`Payback e relação B/C`,
 `- **Payback**: tempo para recuperar o investimento (simples ignora o valor do dinheiro no tempo; descontado considera); não mede o retorno depois disso
 - **B/C** = VP benefícios ÷ VP custos; viável se **> 1**`],
[`Orçamento: custo direto, BDI e referências`,
 `Quantitativos × composições de custo unitário = custo direto; + custos indiretos e **BDI**. Referências: **SINAPI** (obras), Epagri/Cepa, Conab.`],
[`ISO 9001 × ISO 14001`,
 `- **ISO 9001**: gestão da qualidade
 - **ISO 14001**: sistema de gestão **ambiental** (desempenho ambiental, conformidade legal, prevenção da poluição)`],
[`Auto de infração: o que deve conter?`,
 `Descrição clara da conduta, local, data, **dispositivo legal infringido**, sanção indicada, identificação do autuado e do agente. Mais os termos próprios (embargo, apreensão, depósito, destruição) e relatório de fiscalização; comunicar o **MP** se houver indício de crime.`],
[`Processo administrativo sancionador: etapas`,
 `Ciência ao autuado → **defesa (20 dias)** → instrução e manifestação técnica → julgamento motivado → recurso → cobrança ou **conversão da multa** → acompanhamento da reparação (PRAD).`],
[`Vistoria de fiscalização: o que registrar e verificar?`,
 `Coordenadas (com **datum e fuso**), fotos georreferenciadas, croqui, medições (área suprimida, faixa de APP), amostras com **cadeia de custódia**; documentos: licenças, outorga, DOF, CTF, receituários, devolução de embalagens, plano de aplicação de dejetos.`],
[`Omitir ou falsear informação em laudo ou fiscalização é crime?`,
 `Sim — **art. 66 da Lei 9.605/1998** (funcionário público que faz afirmação falsa ou enganosa, omite a verdade ou sonega informações em procedimento de autorização ou licenciamento).`],
]);

/* ===== Agronomia · Tópico 14 — Lei 14.785/2023 ===== */
A('esp', 14, [
[`Lei 14.785/2023: o que revogou e quando entrou em vigor?`,
 `Revogou as Leis **7.802/1989** e **9.974/2000**; entrou em vigor na publicação (**28/12/2023**).`],
[`Quem registra agrotóxicos e produtos de controle ambiental?`,
 `Registro prévio federal obrigatório (art. 3º):
 - **MAPA**: agrotóxicos, produtos técnicos e afins
 - **Ibama**: produtos de controle ambiental`],
[`Papéis de MAPA, Anvisa e Ibama no registro`,
 `- **MAPA**: concede registros, coordena reanálises, emite o RET, monitora resíduos
 - **Anvisa** (saúde): monografias dos ingredientes ativos; homologa a avaliação de **risco toxicológico**
 - **Ibama**: exigências de ecotoxicologia; homologa a análise de **risco ambiental**`],
[`Quando o registro é proibido?`,
 `Quando o produto apresenta **risco inaceitável** para os seres humanos ou o meio ambiente, por permanecer inseguro mesmo com medidas de gestão de risco (art. 4º). A análise de risco é obrigatória.`],
[`Prazos para análise dos pleitos de registro`,
 `- Produto **novo**: **24 meses**
 - Formulado, genérico, técnico equivalente, atípico, pré-mistura: **12 meses**
 - Formulado **idêntico**: **60 dias**
 - **RET**: **30 dias** · Demais alterações: 180 dias
 - Reanálise: até 1 ano (+6 meses)`],
[`Competências: União, Estados e Municípios`,
 `- **União**: produção, registro, comércio interestadual, importação/exportação, transporte, classificação
 - **Estados/DF**: legislam supletivamente sobre uso, produção, consumo, comércio e armazenamento; fiscalizam
 - **Municípios**: supletivamente sobre **uso e armazenamento**`],
[`Receita agronômica (art. 39)`,
 `Venda ao usuário só com **receita agronômica** de profissional habilitado. Pode ser **preventiva** (antes da praga) e recomendar **mistura em tanque**.`],
[`Embalagens vazias: prazo e responsabilidades`,
 `Usuário devolve onde comprou (ou posto/central) em até **1 ano da compra** (ou do vencimento). Embalagens rígidas laváveis: **tríplice lavagem**. Fabricantes e comerciantes dão a destinação (sistema Campo Limpo/inpEV).`],
[`Responsabilidade por danos (arts. 49 e 50)`,
 `Profissional (receita errada), usuário/prestador (contra a receita), comerciante (venda sem receita), registrante (informação incorreta), agricultor (sem destinar embalagens), empregador (sem EPI).
 Respondem **solidariamente** pela reparação integral.`],
[`Multas administrativas (arts. 52 e 55)`,
 `De **R$ 2.000,00 a R$ 2.000.000,00**, proporcionais à gravidade; **em dobro** na reincidência; diárias na infração continuada.`],
[`Crimes da Lei 14.785/2023`,
 `- Produzir, armazenar, transportar, importar, usar ou vender agrotóxico **não registrado**: reclusão de **3 a 9 anos** e multa (aumentos se houver dano, lesão grave ou morte)
 - Dar destino a resíduos e embalagens em desacordo: reclusão de **2 a 4 anos** e multa`],
[`Normas correlatas aos agrotóxicos`,
 `- **Lei 15.070/2024**: bioinsumos (saíram da Lei 14.785)
 - **IN MAPA 2/2008**: aviação agrícola (500 m / 250 m)
 - **NR-31**; **CONAMA 465/2014** (recebimento de embalagens)
 - SC: **CIDASC** fiscaliza comércio e uso; **CONSEMA** regula aspectos ambientais`],
]);
/* ===== Legislação · Tópico 1 — CF art. 225 e competências ===== */
A('leg', 1, [
[`Art. 225, caput: o que diz?`,
 `Todos têm direito ao **meio ambiente ecologicamente equilibrado**, **bem de uso comum do povo** e essencial à sadia qualidade de vida, impondo-se ao **Poder Público e à coletividade** o dever de defendê-lo e preservá-lo para as **presentes e futuras gerações**.`],
[`Art. 225, §1º: incumbências do Poder Público (I a VII)`,
 `I. preservar e restaurar processos ecológicos essenciais
 II. preservar a diversidade e o patrimônio genético
 III. definir espaços protegidos (alteração e supressão **só por lei**)
 IV. exigir **estudo prévio de impacto ambiental**, com publicidade
 V. controlar substâncias e técnicas de risco
 VI. promover a **educação ambiental** em todos os níveis
 VII. proteger fauna e flora (vedada a crueldade)`],
[`Art. 225, §§ 2º e 3º`,
 `- §2º: quem **explora recursos minerais** é obrigado a **recuperar** o meio ambiente degradado
 - §3º: condutas lesivas sujeitam PF ou PJ a sanções **penais e administrativas**, **independentemente** da obrigação de reparar (tríplice responsabilização)`],
[`Art. 225, §4º: o que é patrimônio nacional?`,
 `Floresta **Amazônica**, **Mata Atlântica**, **Serra do Mar**, **Pantanal** Mato-Grossense e **Zona Costeira**.
 ⚠️ Cerrado, Caatinga e Pampa **não** estão no texto.`],
[`Art. 225, §§ 5º, 6º e 7º`,
 `- §5º: indisponíveis as terras devolutas necessárias à proteção dos ecossistemas
 - §6º: usinas nucleares com localização definida em **lei federal**
 - §7º (EC 96/2017): não são cruéis práticas desportivas com animais que sejam manifestações culturais registradas como patrimônio imaterial`],
[`Competência comum (art. 23, III, VI, VII)`,
 `**Administrativa** — União, Estados, DF e Municípios: proteger paisagens notáveis, o meio ambiente, combater a poluição, preservar florestas, fauna e flora.
 Regulamentada pela **LC 140/2011**.`],
[`Competência concorrente (art. 24, VI, VII, VIII)`,
 `**Legislativa** — União, Estados e DF (Municípios não estão no art. 24).
 União: **normas gerais**; Estados: **suplementam**; sem norma geral, o Estado tem competência **plena** até lei federal suspender a eficácia no que for contrário.`],
[`Competência privativa da União (art. 22) e dos Municípios (art. 30)`,
 `- **União** (art. 22): legislar sobre **águas**, energia, jazidas e minas, atividades nucleares
 - **Municípios** (art. 30, I e II): assuntos de **interesse local** e suplementar a legislação federal e estadual`],
[`Regra do STF sobre normas ambientais estaduais e municipais`,
 `Estados e municípios podem ser **mais protetivos** que a União, mas **não podem afrouxar** as normas gerais federais.`],
[`Rios da União × águas dos Estados`,
 `- **União** (art. 20): rios que banhem **mais de um Estado**, sirvam de **limite com outro país** ou se estendam a território estrangeiro
 - **Estados** (art. 26): águas superficiais ou subterrâneas, fluentes, emergentes e em depósito, ressalvadas as da União`],
]);

/* ===== Legislação · Tópico 2 — LC 140/2011 ===== */
A('leg', 2, [
[`LC 140/2011: instrumentos de cooperação (art. 4º)`,
 `Consórcios públicos, convênios e acordos de cooperação técnica, **Comissão Tripartite Nacional**, Comissões Tripartites Estaduais, Comissão Bipartite do DF, fundos, **delegação de atribuições** e **delegação da execução de ações** (o delegado precisa ter órgão capacitado e conselho de meio ambiente).`],
[`Quem licencia: União (IBAMA) — art. 7º, XIV`,
 `Empreendimentos: no Brasil e em país limítrofe; no mar territorial, plataforma continental ou ZEE; em **terras indígenas**; em UCs da União (**exceto APAs**); em **2 ou mais Estados**; militares; com material radioativo/energia nuclear; tipologias do Decreto 8.437/2015.`],
[`Quem licencia: Estados (IMA em SC) — art. 8º, XIV`,
 `Competência **residual**: tudo o que não for da União nem do Município; e em UCs estaduais (**exceto APAs**).
 Também aprova manejo e supressão de vegetação em florestas públicas estaduais, UCs estaduais e **imóveis rurais**.`],
[`Quem licencia: Municípios — art. 9º, XIV`,
 `Atividades de **impacto ambiental local**, conforme **tipologia definida pelo Conselho Estadual** (em SC, o **CONSEMA**), considerando porte, potencial poluidor e natureza; e em UCs municipais (exceto APAs).`],
[`E se o empreendimento estiver numa APA?`,
 `O licenciamento segue os **critérios gerais** (arts. 7º, 8º e 9º), **não** o ente que criou a APA (art. 12).`],
[`Licenciamento por quantos entes? (art. 13)`,
 `Por **um único ente**. Os demais interessados podem se manifestar de forma **não vinculante**. A supressão de vegetação ligada ao licenciamento é autorizada pelo **ente licenciador** (§2º).`],
[`Prazo de licenciamento vencido sem resposta: licença tácita?`,
 `**Não.** O decurso do prazo não gera emissão tácita, mas instaura a **competência supletiva** (art. 14, §3º).`],
[`Renovação da licença (art. 14, §4º)`,
 `Pedida com antecedência mínima de **120 dias** do vencimento → a licença fica **automaticamente prorrogada** até a manifestação definitiva do órgão.`],
[`Atuação supletiva × subsidiária`,
 `- **Supletiva** (art. 15): **substitui** o ente originário sem órgão capacitado ou conselho — no Estado → União; no Município → Estado; nos dois → União
 - **Subsidiária** (art. 16): **auxilia**, a pedido do ente originário (apoio técnico, científico, administrativo ou financeiro)`],
[`Fiscalização na LC 140 (art. 17)`,
 `Lavrar auto e instaurar processo cabe ao **órgão licenciador**. A fiscalização é **comum** a todos, mas **prevalece o auto do órgão licenciador**. Qualquer pessoa pode representar; quem souber de degradação iminente deve agir e comunicar o órgão competente.`],
]);

/* ===== Legislação · Tópico 3 — PNMA e SISNAMA ===== */
A('leg', 3, [
[`PNMA (Lei 6.938/1981): objetivo geral (art. 2º)`,
 `Preservação, melhoria e recuperação da **qualidade ambiental propícia à vida**, visando assegurar condições ao desenvolvimento socioeconômico, aos interesses da segurança nacional e à proteção da dignidade da vida humana.`],
[`Meio ambiente segundo a PNMA (art. 3º, I)`,
 `Conjunto de **condições, leis, influências e interações** de ordem física, química e biológica, que **permite, abriga e rege a vida em todas as suas formas**.`],
[`Poluição e poluidor (art. 3º)`,
 `- **Poluição**: degradação resultante de atividades que prejudiquem saúde, segurança e bem-estar; criem condições adversas às atividades sociais e econômicas; afetem a biota ou condições estéticas e sanitárias; ou lancem matéria/energia fora dos padrões
 - **Poluidor**: PF ou PJ, de direito **público ou privado**, responsável **direta ou indiretamente**`],
[`Poluidor-pagador e usuário-pagador (art. 4º, VII)`,
 `- **Poluidor-pagador**: o poluidor e o predador devem **recuperar e/ou indenizar** os danos
 - **Usuário-pagador**: o usuário **contribui** pela utilização de recursos ambientais com fins econômicos`],
[`Estrutura do SISNAMA (art. 6º)`,
 `- **Superior**: Conselho de Governo
 - **Consultivo e deliberativo**: **CONAMA**
 - **Central**: Ministério do Meio Ambiente
 - **Executores**: IBAMA e ICMBio
 - **Seccionais**: órgãos estaduais (SC: **IMA**)
 - **Locais**: órgãos municipais`],
[`CONAMA: o que faz e o que não faz?`,
 `Estabelece **normas e critérios** para o licenciamento, padrões de qualidade ambiental e de poluição por veículos, e determina estudos de alternativas e consequências.
 ⚠️ **Não fiscaliza** nem faz perícias.`],
[`Instrumentos da PNMA (art. 9º): cite os principais`,
 `Padrões de qualidade, **zoneamento** ambiental, **avaliação de impactos**, **licenciamento**, incentivos a tecnologias limpas, espaços protegidos, SINIMA, Cadastros Técnicos Federais, penalidades, Relatório de Qualidade do Meio Ambiente, informações ambientais e instrumentos econômicos (concessão florestal, **servidão ambiental**, seguro ambiental).`],
[`Servidão ambiental (art. 9º-A)`,
 `O proprietário limita o uso do imóvel, total ou parcialmente, para preservar recursos ambientais; **averbada na matrícula**.
 Não se aplica às **APPs** nem à **RL mínima**. Temporária (**mínimo 15 anos**) ou **perpétua**, que equivale à RPPN **para fins creditícios, tributários e de acesso a fundos públicos** (art. 9º-B, § 2º).`],
[`Responsabilidade civil ambiental (art. 14, §1º)`,
 `**Objetiva**: o poluidor repara **independentemente de culpa**. Jurisprudência: **solidária**, **propter rem** (acompanha o imóvel), **imprescritível** quanto à reparação (STF, Tema 999) e baseada no **risco integral**. O MP propõe ação civil e criminal.`],
[`TCFA (art. 17-B)`,
 `Taxa de Controle e Fiscalização Ambiental, devida ao **IBAMA** pelas atividades potencialmente poluidoras.`],
]);

/* ===== Legislação · Tópico 4 — Licenciamento ===== */
A('leg', 4, [
[`LP, LI e LO (conceitos clássicos — CONAMA 237/1997)`,
 `- **LP**: fase de planejamento; aprova **localização e concepção**, atesta a viabilidade
 - **LI**: autoriza a **instalação** conforme planos e projetos aprovados
 - **LO**: autoriza a **operação** após verificar o cumprimento das anteriores`],
[`Lei 15.190/2025: vigência e alcance`,
 `Lei Geral do Licenciamento Ambiental: normas gerais para todo o país. Vigência **180 dias após a publicação (08/08/2025)**; aplica-se aos processos iniciados depois da entrada em vigor.`],
[`Lei 15.190/2025: autoridade licenciadora × autoridade envolvida`,
 `- **Licenciadora**: órgão do Sisnama competente (LC 140), com **poder decisório**
 - **Envolvida**: pode se manifestar sobre terras indígenas/quilombolas, patrimônio cultural ou UCs — manifestação **não vinculante**; a ausência no prazo não impede a licença`],
[`Lei 15.190/2025: validade das licenças`,
 `- **LP**: 3 a 6 anos
 - **LI** (e LP/LI): 3 a 6 anos
 - **LO** (e LI/LO), **LAU, LAC, LOC, LAE**: 5 a 10 anos
 Vedada licença por prazo indeterminado.`],
[`Lei 15.190/2025: prazos máximos de análise`,
 `- LP com EIA: **10 meses** · LP com outros estudos: 6 meses
 - LI, LO, LAU, LOC: **3 meses**
 - LAE: **12 meses** · Bifásico sem EIA: 4 meses`],
[`LAU, LAC, LOC e LAE`,
 `- **LAU** (Única): viabilidade + instalação + operação numa etapa (RCA + PCA)
 - **LAC** (Adesão e Compromisso): por declaração, com RCE
 - **LOC** (Operação Corretiva): regulariza quem opera sem licença
 - **LAE** (Especial): atividades estratégicas; obrigatória para hidrelétricas`],
[`LOC e o crime do art. 60 da Lei 9.605`,
 `Se a LOC for pedida **espontaneamente** e cumpridas as exigências, **extingue-se a punibilidade** do crime do art. 60 (funcionar sem licença).`],
[`LAC: requisitos (art. 22)`,
 `Porte **pequeno ou médio** e potencial poluidor **baixo ou médio**; conhecimento prévio da região e dos impactos.
 Não cabe para: mineração (salvo areia, cascalho, brita), supressão que exija autorização, UC (salvo APA), terras indígenas/quilombolas, área contaminada, sítio Ramsar, entre outros.`],
[`Agropecuária dispensada de licenciamento (art. 9º)`,
 `Cultivo de espécies agrícolas; pecuária **extensiva e semi-intensiva**; pecuária intensiva de **pequeno porte**; pesquisa sem risco biológico — **se o imóvel estiver regular ou em regularização** (CAR, PRA).
 Não dispensa supressão de vegetação, outorga, regras de agrotóxicos.`],
[`Complementações e arquivamento na Lei 15.190/2025`,
 `A autoridade pede complementações **uma única vez** (salvo fato novo); o empreendedor tem até **4 meses** para atender, sob pena de arquivamento. Processo parado **2 anos** por inércia do empreendedor pode ser arquivado.`],
[`Condicionantes na Lei 15.190/2025`,
 `Prioridade: **prevenção → mitigação → compensação**. Devem ser **proporcionais** e ter **nexo causal**; não compensam impactos de terceiros nem suprem omissões do poder público. Revisão pedida em **30 dias**.`],
[`Participação pública na Lei 15.190/2025 (art. 39)`,
 `Consulta pública (**15 a 60 dias**), tomada de subsídios, reunião participativa e audiência pública. Com EIA: pelo menos **1 audiência antes da LP**, com EIA/Rima disponíveis **45 dias antes**.`],
[`EIA (CONAMA 01/1986): diretrizes gerais`,
 `Contemplar **todas as alternativas tecnológicas e de localização**, confrontando-as com a **hipótese de não execução**; avaliar impactos na implantação e operação; definir áreas de influência considerando a **bacia hidrográfica**; considerar planos governamentais.`],
[`Atividades com EIA (CONAMA 01/1986): exemplos`,
 `Rodovias com 2 ou mais faixas, ferrovias, portos, aeroportos, oleodutos, linhas de transmissão **> 230 kV**, hidrelétricas **> 10 MW**, mineração, aterros sanitários, distritos industriais, exploração de madeira **> 100 ha**.`],
[`RIMA: o que é?`,
 `Reflete as conclusões do EIA em **linguagem acessível**, com mapas, quadros e gráficos. Inclui alternativas, impactos, qualidade ambiental futura **com e sem o projeto**, medidas e recomendação da melhor alternativa. É **público** (respeitado o sigilo industrial).`],
[`Audiência pública (CONAMA 09/1987)`,
 `Quando o órgão julgar necessário ou a pedido de **entidade civil, MP ou 50 ou mais cidadãos**. Se pedida e não realizada, a licença **não terá validade**.`],
[`Quem paga e quem elabora o EIA?`,
 `Custeado pelo **empreendedor**, elaborado por **equipe multidisciplinar** habilitada, que responde pelas informações (crime do art. 69-A da Lei 9.605).`],
[`CONSEMA 250/2024 (SC): modalidades de licenciamento`,
 `- **Trifásico**: LAP, LAI e LAO
 - **Simplificado**: **AuA** (Autorização Ambiental), só nos casos do Anexo VI
 - **Por compromisso**: **LAC**, eletrônica, etapa única`],
[`CONSEMA 250/2024: estudos ambientais`,
 `- **RAP**: Relatório Ambiental Prévio (diagnóstico simplificado)
 - **EAS**: Estudo Ambiental Simplificado (equipe multidisciplinar)
 - **EIA/RIMA**: significativo impacto
 - **ECA**: Estudo de Conformidade Ambiental (regularização)
 AuA dispensa estudo.`],
[`CONSEMA 250/2024: validade das licenças em SC`,
 `- **LAP**: até 5 anos · **LAI**: até 6 anos
 - **LAO**: 4 a 10 anos · **AuA**: 4 a 10 anos
 - **LAC**: 3 a 5 anos
 - Declaração de Atividade Não Constante: até 1 ano`],
[`CONSEMA 250/2024: prazos diversos`,
 `Recurso contra indeferimento: **20 dias úteis** · encerramento da atividade: comunicar com **90 dias** · revisão de condicionantes: **30 dias úteis** · empresa com Sistema de Gestão Ambiental: LAO prorrogada por **2 anos**, uma vez.`],
[`CONSEMA 250/2024: granja de suínos de ciclo completo (01.54.03)`,
 `Potencial poluidor **G**.
 - Mínimo (5 a 59 matrizes) → **AuA**
 - Pequeno (60 a 99) e médio (100 a 229) → **RAP**
 - Grande (230 ou mais) → **EAS**`],
]);

/* ===== Legislação · Tópico 5 — Lei 9.605/1998 e Decreto 6.514/2008 ===== */
A('leg', 5, [
[`Responsabilidade da pessoa jurídica (art. 3º)`,
 `PJ responde **administrativa, civil e penalmente** quando a infração for cometida por decisão de seu representante ou órgão colegiado, **no interesse ou benefício** da entidade. Não exclui a responsabilidade das pessoas físicas. Desconsideração da PJ quando obstáculo ao ressarcimento (art. 4º).`],
[`Penas da pessoa jurídica (art. 21)`,
 `**Multa**; **restritivas de direitos** (suspensão de atividades, interdição temporária, proibição de contratar com o poder público); **prestação de serviços à comunidade**. PJ criada para facilitar crime: **liquidação forçada** (art. 24).`],
[`Atenuantes (art. 14) × agravantes (art. 15)`,
 `- **Atenuantes**: baixo grau de instrução, arrependimento com reparação espontânea, comunicação prévia do perigo, colaboração com a fiscalização
 - **Agravantes**: reincidência, vantagem pecuniária, atingir UC, **à noite**, época de **seca**, **domingos ou feriados**, facilitada por funcionário público`],
[`Ação penal nos crimes ambientais`,
 `**Pública incondicionada** (art. 26). A **transação penal** depende da **prévia composição do dano** (art. 27).`],
[`Art. 29: crime contra a fauna`,
 `Matar, perseguir, caçar, apanhar ou utilizar fauna silvestre sem autorização: **detenção de 6 meses a 1 ano** e multa.`],
[`Art. 32: maus-tratos a animais`,
 `Detenção de **3 meses a 1 ano** e multa. Se for **cão ou gato**: reclusão de **2 a 5 anos** (Lei 14.064/2020).`],
[`Arts. 38 e 38-A: florestas de APP e Mata Atlântica`,
 `- **38**: destruir ou danificar floresta de **preservação permanente**, mesmo em formação — detenção 1 a 3 anos (culposo: pela metade)
 - **38-A**: vegetação primária ou secundária em estágio **avançado ou médio** da **Mata Atlântica** — detenção 1 a 3 anos`],
[`Arts. 40 e 41: UCs e incêndio`,
 `- **40**: dano direto ou indireto a **Unidade de Conservação** — **reclusão 1 a 5 anos**
 - **41**: provocar **incêndio** em mata ou floresta — **reclusão 2 a 4 anos** (culposo: detenção 6 meses a 1 ano)`],
[`Arts. 46, 48 e 50`,
 `- **46**: receber madeira, lenha, carvão sem licença (DOF) — detenção 6 meses a 1 ano
 - **48**: **impedir a regeneração natural** — detenção 6 meses a 1 ano
 - **50**: destruir vegetação fixadora de dunas, protetora de mangues ou objeto de especial preservação — detenção 3 meses a 1 ano`],
[`Art. 54: poluição`,
 `Poluição que resulte ou possa resultar em dano à saúde humana, mortandade de animais ou destruição significativa da flora: **reclusão 1 a 4 anos** (culposo: detenção 6 meses a 1 ano). Qualificado (área imprópria, interromper abastecimento de água): reclusão 1 a 5 anos.`],
[`Art. 56: substâncias tóxicas`,
 `Produzir, transportar, armazenar, usar etc. produto tóxico, perigoso ou nocivo em desacordo com a lei (inclui **abandonar embalagens**): **reclusão 1 a 4 anos** e multa.`],
[`Art. 60: funcionar sem licença (redação da Lei 15.190/2025)`,
 `Construir, instalar ou fazer funcionar atividade potencialmente poluidora **sem licença**: **detenção 6 meses a 2 anos**, ou multa, ou ambas; **até o dobro** se o licenciamento exigir EIA.`],
[`Crimes do funcionário público: arts. 66 e 67`,
 `- **66**: afirmação falsa, omitir a verdade ou sonegar informações no licenciamento — **reclusão 1 a 3 anos** e multa
 - **67**: conceder **dolosamente** licença em desacordo com as normas — detenção 1 a 3 anos (a forma **culposa foi revogada** pela Lei 15.190/2025)`],
[`Arts. 68, 69 e 69-A`,
 `- **68**: deixar de cumprir obrigação de relevante interesse ambiental — detenção 1 a 3 anos
 - **69**: obstar a fiscalização — detenção 1 a 3 anos
 - **69-A**: estudo, laudo ou relatório **falso ou enganoso** no licenciamento — **reclusão 3 a 6 anos** (culposo: detenção 1 a 3 anos)`],
[`Infração administrativa: conceito e quem autua`,
 `Toda **ação ou omissão** que viole regras de uso, gozo, promoção, proteção e recuperação do meio ambiente. Autuam os **funcionários do SISNAMA designados para a fiscalização** e os agentes das Capitanias dos Portos. Quem souber deve apurar, sob pena de corresponsabilidade.`],
[`Prazos do processo administrativo (art. 71)`,
 `- **20 dias**: defesa (da ciência do auto)
 - **30 dias**: julgamento (da lavratura)
 - **20 dias**: recurso
 - **5 dias**: pagar a multa (da notificação)`],
[`Sanções administrativas (art. 72)`,
 `Advertência; multa simples; multa diária; apreensão; destruição ou inutilização; suspensão de venda e fabricação; **embargo**; demolição; suspensão de atividades; restritivas de direitos (cancelar licença, perder incentivos, proibição de contratar com a Administração por até **3 anos**).`],
[`Multa: valores e conversão (arts. 72 e 75)`,
 `Mínimo **R$ 50,00**, máximo **R$ 50.000.000,00**. A multa simples pode ser **convertida em serviços** de preservação, melhoria e recuperação ambiental. Multa paga a Estado ou Município **substitui** a federal na mesma hipótese (art. 76).`],
[`Decreto 6.514: advertência e reincidência`,
 `- **Advertência**: infrações de menor lesividade (multa consolidada até **R$ 1.000,00**)
 - **Reincidência**: nova infração em até **5 anos** da decisão definitiva → multa em **triplo** (mesma infração) ou em **dobro** (infração distinta)`],
[`Decreto 6.514: embargo`,
 `Restrito aos **locais onde se caracterizou a infração**; impede a continuidade do dano e propicia a regeneração. Descumprir o embargo é **infração autônoma**.`],
[`Decreto 6.514: multas por destruir APP e por funcionar sem licença`,
 `- Art. 43 (vegetação em **APP**): **R$ 5.000 a R$ 50.000 por hectare** ou fração
 - Art. 66 (atividade poluidora **sem licença**): **R$ 500 a R$ 10.000.000**`],
[`Prescrição da pretensão punitiva (infração administrativa)`,
 `**5 anos** da prática do ato (ou da cessação, se permanente). **Intercorrente**: processo parado por mais de **3 anos** pendente de julgamento.`],
]);
/* ===== Legislação · Tópico 6 — Código Florestal ===== */
A('leg', 6, [
[`APP: conceito (art. 3º, II)`,
 `Área protegida, **coberta ou não por vegetação nativa**, com a função de preservar os recursos hídricos, a paisagem, a estabilidade geológica e a biodiversidade, facilitar o fluxo gênico, proteger o solo e assegurar o bem-estar das populações.`],
[`Reserva Legal: conceito (art. 3º, III)`,
 `Área do imóvel rural para assegurar o **uso econômico sustentável** dos recursos naturais, auxiliar a conservação e reabilitação dos processos ecológicos e conservar a biodiversidade.`],
[`Área rural consolidada: qual a data-marco?`,
 `Ocupação antrópica preexistente a **22 de julho de 2008**, com edificações, benfeitorias ou atividades agrossilvipastoris (admitido o pousio).`],
[`Nascente × olho d'água`,
 `- **Nascente**: afloramento natural do lençol que apresenta **perenidade** e dá início a um curso d'água
 - **Olho d'água**: afloramento natural, **mesmo que intermitente**`],
[`Pousio: Código Florestal × Lei da Mata Atlântica`,
 `- **Código Florestal**: até **5 anos**, em até **25%** da área produtiva
 - **Lei da Mata Atlântica**: até **10 anos**`],
[`APP de cursos d'água: faixas (art. 4º, I)`,
 `Medidas desde a borda da calha do leito regular:
 | Largura do rio | APP
 | < 10 m | **30 m**
 | 10 a 50 m | **50 m**
 | 50 a 200 m | **100 m**
 | 200 a 600 m | **200 m**
 | > 600 m | **500 m**`],
[`APP de lagos, nascentes e reservatórios`,
 `- Lagos naturais **rurais**: **100 m** (**50 m** se até 20 ha) · **urbanos**: **30 m**
 - **Nascentes e olhos d'água perenes**: raio de **50 m**
 - Reservatórios artificiais de barramento: faixa definida na **licença**
 - Sem APP: acumulações **< 1 ha** e reservatórios que não barram curso natural`],
[`Outras APPs: encostas, topos, altitude, restingas, veredas`,
 `- Encostas **> 45°** (100%): toda a encosta
 - **Topos de morro** (≥ 100 m de altura e inclinação média > 25°): terço superior
 - Altitude **> 1.800 m**: toda a área
 - Restingas fixadoras de dunas/estabilizadoras de mangues; manguezais
 - Bordas de chapadas: 100 m · Veredas: 50 m`],
[`Intervenção em APP: quando é permitida?`,
 `Só em casos de **utilidade pública**, **interesse social** ou **baixo impacto** (art. 8º). A supressão da vegetação protetora de **nascentes, dunas e restingas**, só por **utilidade pública**.
 A obrigação de recompor APP é **real** (passa ao sucessor — art. 7º).`],
[`Áreas de uso restrito: inclinação de 25° a 45° (art. 11)`,
 `Permitidos manejo florestal sustentável e atividades agrossilvipastoris; **vedada a conversão de novas áreas**.`],
[`Reserva Legal: percentuais (art. 12)`,
 `- Amazônia Legal: **80%** florestas · **35%** cerrado · **20%** campos gerais
 - Demais regiões (todo SC): **20%**`],
[`Cômputo da APP na Reserva Legal (art. 15)`,
 `Permitido se: **não implicar conversão de novas áreas**; a APP estiver **conservada ou em recuperação**; e o proprietário tiver requerido a inclusão no **CAR**.`],
[`CAR (art. 29)`,
 `Registro público **eletrônico** nacional, **obrigatório para todos os imóveis rurais**, com APP, RL, uso restrito, remanescentes e áreas consolidadas. **Não é título de propriedade ou posse.** Sistema: SICAR. A RL no CAR dispensa averbação em cartório.`],
[`PRA (arts. 59 e 60)`,
 `Implantado pelos **Estados**; adesão exige **CAR + termo de compromisso**. Cumprido o termo: não há autuação por infrações antes de 22/07/2008 em APP, RL e uso restrito, e as multas são **convertidas em serviços ambientais**. Suspende a punibilidade dos crimes dos arts. 38, 39 e 48 da Lei 9.605.`],
[`CRA — Cota de Reserva Ambiental (art. 44)`,
 `Título nominativo de **1 hectare** com vegetação nativa (existente ou em recuperação) sob servidão ambiental, RL voluntária acima do mínimo, RPPN ou área em UC pública não desapropriada. Compensa déficit de RL **no mesmo bioma**.`],
[`Recomposição de APP em área consolidada (art. 61-A): cursos d'água`,
 `| Imóvel | Faixa a recompor
 | Até 1 MF | **5 m**
 | 1 a 2 MF | **8 m**
 | 2 a 4 MF | **15 m**
 | > 4 MF | conforme PRA: **20 a 100 m**`],
[`Área consolidada: nascentes, lagos e teto de recomposição`,
 `- Nascentes e olhos d'água perenes: raio mínimo de **15 m** (qualquer imóvel)
 - Lagos: 5/8/15 m (até 4 MF) e 30 m (> 4 MF)
 - **Teto** (art. 61-B): até 2 MF → APPs a recompor ≤ **10%** do imóvel; 2 a 4 MF → **20%**`],
[`Regularização da RL com déficit em 22/07/2008 (art. 66)`,
 `Recompor (em até **20 anos**, **1/10 a cada 2 anos**, exóticas intercaladas até 50%), permitir a **regeneração natural** ou **compensar** (CRA, arrendamento de servidão/RL, doação de área em UC, outra área no mesmo bioma).`],
[`Imóveis até 4 MF com RL menor que o percentual (art. 67)`,
 `A RL é a **vegetação nativa existente em 22/07/2008**, sem obrigação de recompor.`],
[`Reposição florestal (art. 33)`,
 `Obrigatória para quem usa matéria-prima de **supressão de vegetação nativa**; feita no Estado de origem, preferencialmente com nativas. Isentos: costaneiras e aparas, PMFS, florestas plantadas, não madeireiros.`],
[`Uso do fogo (art. 38)`,
 `**Proibido**, salvo: práticas agropastoris ou florestais com **aprovação prévia do órgão estadual**; em UCs conforme o plano de manejo; pesquisa; prevenção e combate. Ver Lei 14.944/2024 (Manejo Integrado do Fogo).`],
[`Módulo fiscal e porte do imóvel`,
 `Unidade em hectares fixada pelo **INCRA** para cada município. Lei 8.629/1993: pequena propriedade = **até 4 MF**; média = **4 a 15 MF**.`],
]);

/* ===== Legislação · Tópico 7 — SNUC ===== */
A('leg', 7, [
[`Unidade de Conservação: conceito (art. 2º, I)`,
 `Espaço territorial e seus recursos ambientais (incluindo águas jurisdicionais), com características naturais relevantes, **legalmente instituído pelo Poder Público**, com objetivos de conservação e **limites definidos**, sob **regime especial de administração**.`],
[`Proteção integral × uso sustentável`,
 `- **Proteção integral**: só **uso indireto** (sem consumo, coleta, dano ou destruição)
 - **Uso sustentável**: exploração que garanta a perenidade dos recursos (**uso direto**, com coleta e uso)`],
[`Plano de manejo, zona de amortecimento e corredores`,
 `- **Plano de manejo**: zoneamento e normas de uso da UC (em até **5 anos** da criação)
 - **Zona de amortecimento**: entorno com normas e restrições específicas
 - **Corredores ecológicos**: ligam UCs, permitindo fluxo gênico`],
[`As 5 categorias de Proteção Integral (macete)`,
 `"**Eu Respeito Parque, Monumento e Refúgio**":
 **E**stação Ecológica, **R**eserva Biológica, **P**arque, **M**onumento Natural, **R**efúgio de Vida Silvestre.
 Todo o resto é Uso Sustentável (7 categorias).`],
[`As 7 categorias de Uso Sustentável`,
 `APA, ARIE, Floresta Nacional, Reserva Extrativista, Reserva de Fauna, Reserva de Desenvolvimento Sustentável e **RPPN**.`],
[`Estação Ecológica × Reserva Biológica`,
 `Ambas de posse e domínio **públicos**, visitação proibida (exceto educacional).
 - **ESEC**: preservação e **pesquisa**; alterações em até **3%** da área (máx. 1.500 ha) para pesquisa
 - **REBIO**: preservação integral da biota, sem interferência humana direta (exceto recuperação)`],
[`Parque, Monumento Natural e Refúgio de Vida Silvestre`,
 `- **Parque**: público; ecossistemas relevantes e beleza cênica; pesquisa, educação, recreação, turismo
 - **Monumento Natural** e **Refúgio**: **podem ter áreas particulares**, se compatíveis`],
[`APA × ARIE`,
 `Terras públicas ou privadas.
 - **APA**: em geral **extensa**, com certo grau de **ocupação humana**; disciplina a ocupação
 - **ARIE**: **pequena**, pouca ou nenhuma ocupação, características naturais extraordinárias`],
[`RESEX, RDS e Floresta Nacional`,
 `- **RESEX**: domínio público, uso concedido a extrativistas tradicionais; **Conselho Deliberativo**; proibidas mineração e caça
 - **RDS**: populações tradicionais com exploração sustentável; Conselho Deliberativo
 - **FLONA**: pública; espécies nativas; uso múltiplo; admite populações tradicionais que já a habitavam`],
[`RPPN`,
 `Área **privada**, gravada com **perpetuidade**, averbada na matrícula. Permitidas pesquisa e visitação turística, recreativa e educacional.`],
[`Criação de UC: requisitos`,
 `Ato do Poder Público (decreto ou lei), precedido de **estudos técnicos e consulta pública**. **ESEC e REBIO dispensam a consulta pública.**`],
[`Redução de limites, desafetação e ampliação de UC`,
 `- **Desafetação ou redução**: só por **lei específica**
 - **Ampliar** ou transformar uso sustentável em proteção integral: instrumento do **mesmo nível hierárquico**, com consulta`],
[`Limitações administrativas provisórias`,
 `Durante os estudos de criação: até **7 meses**, improrrogáveis.`],
[`Zona de amortecimento: quais UCs não precisam?`,
 `**APA e RPPN**. Definida, a zona de amortecimento **não pode virar zona urbana**; a área de UC de proteção integral é considerada **zona rural**.`],
[`Conselho consultivo × deliberativo`,
 `Consultivo na maioria das UCs; **deliberativo** nas **Reservas Extrativistas** e de **Desenvolvimento Sustentável**.`],
[`Compensação ambiental do SNUC (art. 36)`,
 `Empreendimentos de **significativo impacto (EIA/RIMA)** apoiam a implantação e manutenção de UC de **Proteção Integral**. O STF (ADI 3.378) afastou o piso de 0,5%: valor **proporcional ao impacto**. Se afetar UC específica ou sua zona de amortecimento, ela deve ser beneficiária (Lei 15.190/2025).`],
[`UCs estaduais de SC geridas pelo IMA`,
 `Parques Estaduais da **Serra do Tabuleiro** (o maior), Serra Furada, Araucárias, **Fritz Plaumann** (Concórdia), Rio Canoas, Rio Vermelho e Acaraí; Reservas Biológicas do Sassafrás, do Aguaí e da Canela Preta.`],
]);

/* ===== Legislação · Tópico 8 — Lei da Mata Atlântica ===== */
A('leg', 8, [
[`Mata Atlântica: formações abrangidas (art. 2º)`,
 `Florestas Ombrófila Densa, **Ombrófila Mista** (Araucárias), Ombrófila Aberta, Estacional Semidecidual e **Estacional Decidual**; e ecossistemas associados: manguezais, restingas, campos de altitude, brejos interioranos e encraves do Nordeste. **Todo SC está no bioma.**`],
[`Pequeno produtor rural na Lei da Mata Atlântica (art. 3º)`,
 `Reside na zona rural, gleba **até 50 ha**, trabalho pessoal e da família (ajuda eventual de terceiros) e no mínimo **80% da renda bruta** de atividades agrícolas, pecuárias, silviculturais ou extrativistas.`],
[`Estágios sucessionais em SC: qual norma define?`,
 `Vegetação **primária** × **secundária** (inicial, médio, avançado). Para SC: **Resolução CONAMA 4/1994** (fisionomia, estratos, altura, DAP, epífitas, trepadeiras, serapilheira, espécies indicadoras).`],
[`Supressão de vegetação **primária**`,
 `Só em caráter **excepcional**: utilidade pública, pesquisa científica e práticas preservacionistas (art. 20).`],
[`Supressão de secundária em estágio **avançado** × **médio**`,
 `- **Avançado** (art. 21): utilidade pública, pesquisa, práticas preservacionistas; em área urbana, conforme arts. 30 e 31
 - **Médio** (art. 23): também **interesse social** e atividades imprescindíveis à subsistência do **pequeno produtor** e populações tradicionais (ressalvadas APP e RL)`],
[`Supressão de secundária em estágio **inicial** (art. 25)`,
 `Autorizada pelo **órgão estadual**; em Estados com remanescentes **< 5%** da área original, segue o regime do estágio **médio**.`],
[`Vedações à supressão (art. 11)`,
 `Primária ou secundária média/avançada **não** pode ser suprimida se: abrigar **espécies ameaçadas** (com risco à sobrevivência); proteger **mananciais** ou controlar **erosão**; formar **corredores**; proteger entorno de **UCs**; tiver excepcional valor paisagístico; ou se o proprietário descumprir APP e RL.`],
[`Requisitos para suprimir primária ou secundária média/avançada (art. 14)`,
 `Procedimento administrativo próprio e **inexistência de alternativa técnica e locacional**. (Os §§ 1º e 2º do art. 14 foram **revogados** pela Lei 15.190/2025; a competência segue a LC 140.)`],
[`Compensação ambiental na Lei da Mata Atlântica (art. 17)`,
 `Destinar **área equivalente** à desmatada, com as mesmas características ecológicas, **na mesma bacia** (se possível, na mesma microbacia). Se impossível: reposição florestal com nativas na mesma bacia.`],
[`Mata Atlântica em áreas urbanas`,
 `- **Primária**: vedada para loteamento ou edificação
 - **Avançado**: perímetros anteriores à lei → preservar **≥ 50%**; posteriores → vedada
 - **Médio**: preservar **≥ 30%** (anteriores) ou **≥ 50%** (posteriores)`],
[`Mineração em vegetação de estágio médio ou avançado`,
 `Licenciamento com **EIA/RIMA**, inexistência de alternativa técnica e locacional e **compensação**.`],
[`Regulamento e fundo da Lei da Mata Atlântica`,
 `Regulamentada pelo **Decreto 6.660/2008**; cria o **Fundo de Restauração do Bioma Mata Atlântica**.`],
]);

/* ===== Legislação · Tópico 9 — PNRS ===== */
A('leg', 9, [
[`PNRS: ordem de prioridade (art. 9º)`,
 `**Não geração → redução → reutilização → reciclagem → tratamento → disposição final ambientalmente adequada dos rejeitos.**
 Recuperação energética: admitida com viabilidade comprovada e monitoramento de emissões.`],
[`Reutilização × reciclagem`,
 `- **Reutilização**: aproveitamento **sem** transformação biológica, física ou físico-química
 - **Reciclagem**: **com** transformação`],
[`Rejeito × resíduo; destinação × disposição final`,
 `- **Rejeito**: resíduo que, esgotadas as possibilidades de tratamento e recuperação viáveis, **só admite disposição final**
 - **Destinação**: reutilização, reciclagem, compostagem, recuperação, aproveitamento energético
 - **Disposição final**: distribuição ordenada de **rejeitos** em aterros`],
[`Princípios da PNRS (art. 6º): cite alguns`,
 `Prevenção e precaução; **poluidor-pagador e protetor-recebedor**; visão sistêmica; ecoeficiência; cooperação; **responsabilidade compartilhada pelo ciclo de vida**; resíduo reciclável como bem econômico e de valor social; direito à informação; razoabilidade e proporcionalidade.`],
[`Logística reversa obrigatória (art. 33)`,
 `**Agrotóxicos** (resíduos e embalagens), **pilhas e baterias**, **pneus**, **óleos lubrificantes** (resíduos e embalagens), **lâmpadas** fluorescentes, de vapor de sódio e mercúrio e de luz mista, e **eletroeletrônicos**.
 Consumidor devolve → comerciante recebe → fabricante/importador dá a destinação.`],
[`Classificação dos resíduos (art. 13)`,
 `- **Origem**: domiciliares, limpeza urbana, comerciais, saneamento, industriais, serviços de saúde, construção civil, **agrossilvopastoris**, transportes, mineração
 - **Periculosidade**: perigosos × não perigosos`],
[`Proibições da PNRS (arts. 47 e 48)`,
 `Lançar em praias, mar ou corpos hídricos; lançar in natura a céu aberto (exceto mineração); **queimar a céu aberto**. Nas áreas de disposição: proibidos catação, alimentação com rejeitos, criação de animais e moradias.`],
[`Planos de resíduos e PGRS`,
 `Planos nacional, estaduais, regionais, intermunicipais e municipais. **PGRS** dos geradores: indústrias, saúde, mineração, construção civil, saneamento, comércio com perigosos, terminais e, se exigido, atividades agrossilvopastoris.`],
[`Catadores e fim dos lixões`,
 `Prioridade às **cooperativas de catadores**. O Novo Marco do Saneamento (**Lei 14.026/2020**) fixou prazos escalonados (até 2024) para o fim dos lixões.`],
]);

/* ===== Legislação · Tópico 10 — PNRH e Lei SC 9.748/1994 ===== */
A('leg', 10, [
[`PNRH (Lei 9.433/1997): fundamentos (art. 1º)`,
 `- Água é **bem de domínio público**, recurso **limitado**, com **valor econômico**
 - Na escassez: prioridade ao **consumo humano e à dessedentação de animais**
 - Gestão deve proporcionar o **uso múltiplo**
 - **Bacia hidrográfica** = unidade territorial
 - Gestão **descentralizada e participativa** (Poder Público, usuários e comunidades)`],
[`Instrumentos da PNRH (art. 5º)`,
 `**Planos** de Recursos Hídricos, **enquadramento** dos corpos d'água em classes, **outorga** de direito de uso, **cobrança** pelo uso e **Sistema de Informações**. (A compensação a municípios foi vetada.)`],
[`Enquadramento: classes das águas doces (CONAMA 357/2005)`,
 `**Especial, 1, 2, 3 e 4**. A classe 4 serve só à **navegação** e à **harmonia paisagística**. Salinas e salobras: especial, 1, 2 e 3.`],
[`O que depende de outorga?`,
 `Captação para consumo ou insumo produtivo (inclusive **irrigação**), extração de aquífero, **lançamento de efluentes**, aproveitamento **hidrelétrico** e outros usos que alterem regime, quantidade ou qualidade.`],
[`O que independe de outorga?`,
 `Necessidades de **pequenos núcleos populacionais rurais** e usos, captações, lançamentos e acumulações **insignificantes** (definidos pelo comitê de bacia).`],
[`Outorga: prazo, natureza e suspensão`,
 `Prazo máximo de **35 anos**, renovável. **Não aliena as águas** (inalienáveis): é só direito de uso. Pode ser suspensa por descumprimento, **ausência de uso por 3 anos consecutivos**, calamidade, grave degradação, usos prioritários.`],
[`Cobrança pelo uso da água`,
 `Objetivos: reconhecer a água como bem econômico, incentivar a racionalização e obter recursos para o Plano. Cobram-se os usos sujeitos a outorga; recursos aplicados **prioritariamente na bacia** (até **7,5%** para custeio administrativo).`],
[`SINGREH (art. 33)`,
 `Conselho Nacional de Recursos Hídricos; **ANA**; Conselhos Estaduais; **Comitês de Bacia**; órgãos públicos relacionados; **Agências de Água**.`],
[`Comitê de Bacia: composição e competências`,
 `"Parlamento das águas": União (rio federal), Estados, Municípios, **usuários** e entidades civis (Executivo com **no máximo metade**).
 Aprova o **Plano da bacia**, **arbitra conflitos em 1ª instância**, propõe usos insignificantes, estabelece mecanismos de cobrança e sugere valores. Recurso ao Conselho Estadual ou Nacional.`],
[`Agências de Água`,
 `Secretaria executiva de um ou mais comitês; exigem **prévia existência do comitê** e **viabilidade financeira** assegurada pela cobrança.`],
[`Lei SC 9.748/1994`,
 `Política Estadual de Recursos Hídricos: bacia como unidade, água bem público de valor econômico, gestão descentralizada e participativa; Conselho Estadual, Comitês, **Fundo Estadual de Recursos Hídricos**, outorga e cobrança. SC tem **10 Regiões Hidrográficas**.`],
]);

/* ===== Legislação · Tópico 11 — Código Ambiental de SC e Lei do IMA ===== */
A('leg', 11, [
[`SISEMA (Lei 14.675/2009, art. 10): estrutura`,
 `- **Consultivo e deliberativo**: CONSEMA
 - **Central**: Secretaria de Estado do meio ambiente
 - **Executores**: **IMA** e **Polícia Militar Ambiental**
 - **Julgador intermediário**: Juntas Administrativas Regionais de Infrações Ambientais
 - **Locais**: órgãos municipais e consórcios
 - **Integração**: Secretaria da Agricultura (CAR, PRA, CRA)`],
[`CONSEMA: natureza e competências`,
 `Instância superior do SISEMA, colegiada, **consultiva, deliberativa e recursal**, com participação social paritária. Estabelece padrões, expede resoluções, julga recursos, aprova a **listagem de atividades licenciáveis**, regula biossegurança e **agrotóxicos**, define a **tipologia de impacto local**.`],
[`Competências do IMA no Código Ambiental (art. 14)`,
 `Manuais e instruções normativas; sistemas informatizados; **licenciar ou autorizar** (LC 140); **fiscalizar**, auditar e acompanhar condicionantes; lavrar auto em **formulário único**; implantar o **SEUC**; articular-se com a PMA.`],
[`Fundos ambientais de SC`,
 `**FEPEMA** (Fundo Especial de Proteção ao Meio Ambiente) e **FCAD** (Fundo de Compensação Ambiental e Desenvolvimento).`],
[`Prazos de análise das licenças em SC (art. 36)`,
 `- **LAP**: 3 meses (salvo EIA/RIMA ou audiência)
 - **LAI**: 3 meses
 - **LAO**: **2 meses**
 A contagem fica suspensa durante as complementações. A LAP pode dispensar a LAI em certos casos.`],
[`LAC em SC: regras`,
 `Eletrônica, por **declaração de compromisso**, para pequeno ou médio porte e potencial poluidor (definidos pelo CONSEMA). Informação falsa → **nulidade** e penalidades. Com supressão, outorga ou anuência de UC, sai junto com esses atos. Avicultura e suinocultura podem usar LAC independentemente do porte, sem corte de vegetação.`],
[`Processo infracional no Código Ambiental de SC`,
 `Após o auto: prazo para pedir **audiência de conciliação** (art. 72-A); **defesa prévia em 20 dias**; análise da defesa pelo agente autuante; decisão em **30 dias**; parcelamento, termo de compromisso e conversão em serviços ambientais.`],
[`APP no Código Ambiental de SC hoje`,
 `Após alterações (ex.: Lei 16.342/2014), reproduz as faixas do **Código Florestal** (30/50/100/200/500 m; nascentes 50 m; lagos rurais 100 m ou 50 m até 20 ha; topos de morro; > 1.800 m) e as regras de áreas consolidadas.`],
[`PSA no Código Ambiental de SC`,
 `Capítulo X-A: "**transação de natureza voluntária**, mediante a qual um **pagador** transfere a um **provedor** recursos financeiros ou outra forma de remuneração".`],
[`Lei 17.354/2017: o que criou e o que extinguiu?`,
 `Criou o **IMA** (autarquia) e extinguiu a **FATMA**, cuja estrutura, pessoal, patrimônio, receitas, direitos e obrigações foram absorvidos pelo IMA (art. 6º).`],
[`Competências do IMA (Lei 17.354/2017, art. 2º)`,
 `Sistema de controle ambiental (licenciamento, autuações, usos de APP); manuais e instruções normativas; **licenciar, autorizar e auditar**; **fiscalizar** condicionantes; programas de proteção de ecossistemas; transporte de produtos perigosos; convênios; implantar o **SEUC**; fiscalização articulada.`],
[`Estrutura básica do IMA (LC 885/2025)`,
 `Gabinetes do Presidente e do Vice-Presidente, Procuradoria Jurídica e as Diretorias de **Administração**, **Engenharia e Qualidade Ambiental**, **Regularização Ambiental** e **Biodiversidades e Florestas**.`],
[`Receitas do IMA (art. 5º)`,
 `Dívida ativa própria, dotações, convênios, autuações, emolumentos e taxas — em especial a **TFASC** (Taxa de Fiscalização Ambiental de SC, Lei 14.601/2008) —, doações e legados.`],
]);
/* ===== Administração · Tópico 1 — CF: princípios, direitos e garantias ===== */
A('adm', 1, [
[`Fundamentos da República (art. 1º)`,
 `"**SO-CI-DI-VA-PLU**": **so**berania, **ci**dadania, **di**gnidade da pessoa humana, **va**lores sociais do trabalho e da livre iniciativa, **plu**ralismo político.`],
[`Objetivos fundamentais (art. 3º)`,
 `Sempre **verbos**: **construir** sociedade livre, justa e solidária; **garantir** o desenvolvimento nacional; **erradicar** a pobreza e a marginalização e **reduzir** as desigualdades; **promover** o bem de todos, sem preconceitos.`],
[`Princípios das relações internacionais (art. 4º): cite alguns`,
 `Independência nacional, **prevalência dos direitos humanos**, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação, **asilo político**, integração latino-americana.`],
[`Art. 5º: incisos II, XXXV e XXXVI`,
 `- **II**: ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de **lei**
 - **XXXV**: a lei não excluirá do Judiciário lesão ou ameaça a direito
 - **XXXVI**: a lei não prejudicará o **direito adquirido**, o **ato jurídico perfeito** e a **coisa julgada**`],
[`Art. 5º: incisos XXXIII, XXXIV, LV, LXXVIII e LXXIX`,
 `- **XXXIII**: receber informações dos órgãos públicos (base da LAI)
 - **XXXIV**: petição e certidões **sem taxas**
 - **LV**: **contraditório e ampla defesa** (judicial e administrativo)
 - **LXXVIII**: razoável duração do processo
 - **LXXIX**: proteção dos **dados pessoais** (EC 115/2022)`],
[`Habeas corpus × habeas data`,
 `- **Habeas corpus**: liberdade de **locomoção** (gratuito)
 - **Habeas data**: acesso/retificação de **informações pessoais** em bancos de dados públicos (gratuito)`],
[`Mandado de segurança × mandado de injunção`,
 `- **MS**: direito **líquido e certo** não amparado por HC/HD, contra ilegalidade ou abuso de poder
 - **MI**: **falta de norma regulamentadora** que inviabilize direito constitucional`],
[`Ação popular`,
 `**Qualquer cidadão**: anular ato lesivo ao patrimônio público, à moralidade administrativa, ao **meio ambiente** e ao patrimônio histórico e cultural. Isento de custas, salvo má-fé.`],
[`Direitos sociais (art. 6º)`,
 `Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados.`],
]);

/* ===== Administração · Tópico 2 — Arts. 37 a 41 ===== */
A('adm', 2, [
[`Princípios do art. 37, caput`,
 `**LIMPE**: Legalidade, Impessoalidade, Moralidade, Publicidade e **Eficiência** (incluída pela **EC 19/1998**).`],
[`Legalidade e impessoalidade na Administração`,
 `- **Legalidade**: a Administração só faz o que a lei **permite/determina** (o particular faz tudo o que a lei não proíbe)
 - **Impessoalidade**: finalidade pública, **vedada promoção pessoal** (§1º); atos imputados ao órgão, não ao agente`],
[`Moralidade, publicidade e eficiência`,
 `- **Moralidade**: probidade, boa-fé; **Súmula Vinculante 13** veda nepotismo até o **3º grau**
 - **Publicidade**: condição de **eficácia**; exceções por segurança e intimidade
 - **Eficiência**: resultados, qualidade, economicidade`],
[`Concurso público: validade (art. 37, III e IV)`,
 `Validade de **até 2 anos**, **prorrogável uma vez, por igual período**. Durante o prazo improrrogável, o aprovado tem **prioridade** sobre novos concursados.`],
[`Função de confiança × cargo em comissão (art. 37, V)`,
 `- **Função de confiança**: **exclusivamente** servidores efetivos
 - **Cargo em comissão**: servidores de carreira nos **percentuais mínimos** da lei (livre nomeação e exoneração)
 Ambos só para **direção, chefia e assessoramento**.`],
[`Acumulação remunerada de cargos (art. 37, XVI)`,
 `Vedada, salvo com **compatibilidade de horários**:
 - dois de **professor**
 - um de professor + um **técnico ou científico**
 - dois privativos de **profissionais de saúde**`],
[`Improbidade na CF (art. 37, §4º)`,
 `Suspensão dos **direitos políticos**, perda da **função pública**, **indisponibilidade dos bens** e **ressarcimento** ao erário, sem prejuízo da ação penal.`],
[`Responsabilidade civil do Estado (art. 37, §6º)`,
 `**Objetiva**: PJ de direito público e privadas **prestadoras de serviço público** respondem pelos danos que seus agentes causarem a terceiros; **regresso** contra o agente em caso de **dolo ou culpa**.`],
[`Readaptação (art. 37, §13 — EC 103/2019)`,
 `O servidor efetivo pode ser readaptado para cargo compatível com a **limitação física ou mental**, enquanto durar, se tiver a habilitação e a escolaridade exigidas, **mantida a remuneração do cargo de origem**. (Caiu literal na FURB em 2024.)`],
[`Estabilidade (art. 41)`,
 `Após **3 anos de efetivo exercício**, para nomeados em cargo efetivo por concurso; condição: **avaliação especial de desempenho** por comissão.`],
[`Como o servidor estável perde o cargo?`,
 `1. **Sentença judicial** transitada em julgado
 2. **Processo administrativo** com ampla defesa
 3. **Avaliação periódica de desempenho** (lei complementar)
 4. **Excesso de despesa com pessoal** (art. 169)`],
[`Reintegração, recondução, disponibilidade e aproveitamento`,
 `- **Reintegração**: volta do estável quando **invalidada a demissão**
 - **Recondução**: volta ao cargo anterior
 - **Disponibilidade**: com remuneração **proporcional** ao tempo de serviço
 - **Aproveitamento**: retorno do servidor em disponibilidade`],
]);

/* ===== Administração · Tópico 3 — Regime jurídico, princípios implícitos e poderes ===== */
A('adm', 3, [
[`Administração em sentido subjetivo × objetivo`,
 `- **Subjetivo/orgânico**: conjunto de órgãos, entidades e agentes
 - **Objetivo/material**: a atividade administrativa (serviço público, polícia administrativa, fomento, intervenção)`],
[`Regime jurídico-administrativo`,
 `**Prerrogativas** (supremacia do interesse público: poder de polícia, autoexecutoriedade, cláusulas exorbitantes) + **sujeições** (indisponibilidade do interesse público: concurso, licitação, legalidade estrita, controle).`],
[`Autotutela (Súmulas 346 e 473 do STF)`,
 `A Administração **anula** seus atos **ilegais** e **revoga** os **inconvenientes ou inoportunos**.`],
[`Motivação e teoria dos motivos determinantes`,
 `Motivar = indicar os pressupostos de **fato e de direito**. Pela teoria dos motivos determinantes, o **motivo declarado vincula** a validade do ato, mesmo que a motivação não fosse exigida.`],
[`Razoabilidade e proporcionalidade`,
 `Adequação, necessidade e proporcionalidade em sentido estrito; vedam excessos (ex.: multa desproporcional).`],
[`Poder hierárquico × disciplinar`,
 `- **Hierárquico**: ordenar, coordenar, controlar, rever, **delegar e avocar**
 - **Disciplinar**: apurar e punir infrações de **servidores** e de quem tem vínculo especial com a Administração`],
[`Poder de polícia: conceito e atributos`,
 `Limitar direitos individuais em favor do **interesse público** (CTN, art. 78) — fundamenta a **fiscalização ambiental**.
 Atributos: **discricionariedade** (em regra), **autoexecutoriedade**, **coercibilidade**.`],
[`Ciclo de polícia`,
 `**Ordem** (norma) → **consentimento** (licença, autorização) → **fiscalização** → **sanção**.`],
[`Abuso de poder: excesso × desvio`,
 `- **Excesso de poder**: vai **além da competência**
 - **Desvio de finalidade**: pratica o ato com **fim diverso** do previsto`],
]);

/* ===== Administração · Tópico 4 — Organização administrativa ===== */
A('adm', 4, [
[`Descentralização × desconcentração`,
 `- **Descentralização**: transfere a atividade a **outra pessoa jurídica** (outorga por lei — ex.: autarquia; ou delegação por contrato — concessões)
 - **Desconcentração**: distribui competências **dentro da mesma pessoa jurídica**, criando **órgãos** com hierarquia`],
[`Órgão público: tem personalidade jurídica?`,
 `**Não.** É centro de competência sem personalidade (teoria do órgão/imputação). Ex. de órgãos colegiados: CONAMA, CONSEMA.`],
[`Autarquia`,
 `**Direito público**, **criada por lei específica**; atividades típicas de Estado; bens públicos; imunidade tributária; servidores estatutários; responsabilidade objetiva.
 Ex.: **IMA**, IBAMA, ICMBio, INSS. Agências reguladoras = autarquias em regime especial.`],
[`Empresa pública × sociedade de economia mista`,
 `Ambas de **direito privado**, **autorizadas** por lei específica.
 - **Empresa pública**: capital **100% público**, qualquer forma societária (Embrapa, Caixa, Correios)
 - **Economia mista**: forma de **S/A**, maioria do capital votante público (Banco do Brasil, Petrobras, Casan, Celesc)`],
[`Fundação pública`,
 `Direito público ou privado; **autorizada** por lei específica (lei complementar define as áreas). Patrimônio personalizado para fins sociais; de direito público = "autarquia fundacional".`],
[`Há hierarquia entre Administração Direta e Indireta?`,
 `**Não.** Há **controle finalístico** (supervisão, **tutela**).`],
[`Terceiro Setor: OS, OSCIP e OSC`,
 `Não integram a Administração.
 - **OS** (Lei 9.637/1998): **contrato de gestão**
 - **OSCIP** (Lei 9.790/1999): **termo de parceria**
 - **OSC** (Lei 13.019/2014): termos de colaboração/fomento e acordo de cooperação
 - Sistema S: serviços sociais autônomos`],
[`IMA/SC: natureza jurídica`,
 `**Autarquia** criada pela Lei estadual **17.354/2017**, sucessora da FATMA; licenciamento, fiscalização e gestão das UCs estaduais.`],
]);

/* ===== Administração · Tópico 5 — Atos administrativos ===== */
A('adm', 5, [
[`Elementos do ato administrativo`,
 `"**COFIFOMOB**": **Co**mpetência, **Fi**nalidade, **Fo**rma, **Mo**tivo, **Ob**jeto.
 Sempre vinculados: competência, finalidade e forma. Podem ser discricionários: motivo e objeto (= **mérito**).`],
[`Vícios: quais elementos admitem convalidação?`,
 `- **Competência**: convalidável se **não for exclusiva**
 - **Forma**: convalidável se **não for essencial**
 - **Finalidade** (desvio), motivo e objeto: **não** convalidam`],
[`Mérito administrativo e controle judicial`,
 `Motivo + objeto discricionários = **mérito** (conveniência e oportunidade). O Judiciário **não revê o mérito**; controla legalidade, razoabilidade e proporcionalidade.`],
[`Atributos do ato administrativo`,
 `"**PATI**": **P**resunção de legitimidade e veracidade, **A**utoexecutoriedade, **T**ipicidade, **I**mperatividade.`],
[`Presunção de legitimidade e autoexecutoriedade`,
 `- **Presunção**: **relativa** (admite prova em contrário; inverte o ônus); presente em **todos** os atos
 - **Autoexecutoriedade**: executar sem ordem judicial (embargo, apreensão); **não** está em todos (cobrança de multa exige execução fiscal)`],
[`Imperatividade: em quais atos falta?`,
 `Impor obrigações independentemente de concordância. **Ausente** nos atos **negociais** e **enunciativos** (licença, certidão).`],
[`Ato simples × complexo × composto`,
 `- **Simples**: um órgão
 - **Complexo**: vontades de dois ou mais órgãos **se fundem** num único ato
 - **Composto**: ato principal + outro **acessório** que o ratifica ou aprova`],
[`Licença × autorização`,
 `- **Licença**: **vinculada** e definitiva (a ambiental tem prazo e pode ser revista)
 - **Autorização**: **discricionária** e **precária**`],
[`Espécies: normativos, ordinatórios, negociais, enunciativos, punitivos`,
 `- **Normativos**: decretos, regulamentos, resoluções, IN
 - **Ordinatórios**: portarias, circulares, ordens de serviço
 - **Negociais**: licença, autorização, permissão, homologação
 - **Enunciativos**: certidões, atestados, **pareceres**
 - **Punitivos**: multas, interdição, embargo`],
[`Anulação × revogação`,
 `- **Anulação**: **ilegalidade**; Administração ou Judiciário; **ex tunc**; prazo de **5 anos** para atos favoráveis (salvo má-fé)
 - **Revogação**: **conveniência e oportunidade** (ato válido); só a **própria Administração**; **ex nunc**`],
[`Quais atos não podem ser revogados?`,
 `**Vinculados**, **consumados**, que geraram **direito adquirido**, **enunciativos** e os integrantes de procedimento já superado.`],
[`Cassação, caducidade e contraposição`,
 `- **Cassação**: o beneficiário **descumpriu condições** (ex.: cassar licença por descumprir condicionantes)
 - **Caducidade**: **lei nova** incompatível
 - **Contraposição**: ato novo com efeitos opostos (exoneração × nomeação)`],
[`Convalidação`,
 `Correção de **vício sanável** (competência não exclusiva, forma não essencial), sem lesão ao interesse público nem prejuízo a terceiros; efeitos **retroativos**.`],
]);

/* ===== Administração · Tópico 6 — Lei 9.784/1999 ===== */
A('adm', 6, [
[`Lei 9.784/1999: a quem se aplica?`,
 `Administração **Federal** direta e indireta e, **subsidiariamente**, a Estados e Municípios sem lei própria (STJ, **Súmula 633**).`],
[`Órgão × entidade × autoridade (art. 1º)`,
 `- **Órgão**: unidade **sem** personalidade jurídica
 - **Entidade**: unidade **com** personalidade jurídica
 - **Autoridade**: servidor ou agente com **poder de decisão**`],
[`Direitos do administrado (art. 3º)`,
 `Ser tratado com respeito; ciência da tramitação, vista e cópias; formular alegações e apresentar documentos **antes da decisão**; fazer-se assistir, **facultativamente**, por advogado.`],
[`O que não pode ser delegado?`,
 `"**NO-RE-EX**": atos **no**rmativos, decisão de **re**cursos administrativos e matérias de competência **ex**clusiva.`],
[`Delegação × avocação`,
 `- **Delegação**: parcial, a outros órgãos ou titulares, **mesmo não subordinados**; ato publicado, revogável a qualquer tempo; decisões consideradas do **delegado**
 - **Avocação**: temporária, excepcional, motivada, de órgão **hierarquicamente inferior**`],
[`Impedimento (art. 18) × suspeição (art. 20)`,
 `- **Impedimento** (presunção absoluta; dever de comunicar): interesse direto ou indireto; ter atuado como perito, testemunha ou representante; litígio com o interessado
 - **Suspeição** (pode ser arguida): **amizade íntima** ou **inimizade notória**
 Parentes e afins até o 3º grau.`],
[`Prazos: prática de atos, intimação, parecer e alegações finais`,
 `- Prática de atos: **5 dias** (até o dobro)
 - Intimação: antecedência de **3 dias úteis**
 - Parecer obrigatório: **15 dias**
 - Alegações finais: **10 dias**`],
[`Prazos: decisão, recurso e reconsideração`,
 `- Decisão após a instrução: **30 dias** (+30, motivadamente)
 - Recurso: **10 dias** da ciência
 - Reconsideração: **5 dias**
 - Decisão do recurso: **30 dias** (+30)
 - Alegações de outros interessados no recurso: 5 dias úteis`],
[`Prazo para anular atos favoráveis`,
 `**5 anos** (decadência), contados da data em que foram praticados, **salvo comprovada má-fé** (art. 54).`],
[`Quando a motivação é obrigatória (art. 50)?`,
 `Atos que neguem, limitem ou afetem direitos; imponham deveres ou **sanções**; decidam ou dispensem licitação; decidam **recursos**; decorram de reexame de ofício; deixem de aplicar jurisprudência ou pareceres; importem **anulação, revogação, suspensão ou convalidação**.
 Pode ser por concordância com parecer anterior (**aliunde**).`],
[`Recurso administrativo: características`,
 `Por legalidade e mérito; **independe de caução** (SV 21); no máximo **3 instâncias**; em regra **sem efeito suspensivo**. Pode haver **reformatio in pejus**, desde que o recorrente seja cientificado.`],
[`Quando o recurso não é conhecido?`,
 `Fora do prazo; perante órgão incompetente; por quem não seja legitimado; após exaurida a esfera administrativa.`],
[`Revisão do processo sancionador`,
 `A qualquer tempo, de ofício ou a pedido, diante de **fatos novos** ou circunstâncias relevantes. **Não pode agravar** a sanção.`],
[`Prioridade de tramitação (art. 69-A)`,
 `Pessoa com **60 anos ou mais**, pessoa com **deficiência** e portador de **doença grave**.`],
]);

/* ===== Administração · Tópico 7 — Orçamento ===== */
A('adm', 7, [
[`PPA: conteúdo, duração e prazos`,
 `Diretrizes, objetivos e metas **regionalizados** para despesas de capital e programas de duração continuada. **4 anos**: do 2º ano de um mandato ao 1º do seguinte.
 União: envio até **31/8** do 1º ano do mandato.`],
[`LDO: conteúdo e prazos`,
 `Metas e prioridades, **orienta a LOA**, alterações tributárias, política das agências de fomento; Anexos de **Metas** e de **Riscos Fiscais** (LRF).
 União: envio até **15/4**, devolução até **17/7** (sem aprovação, não há recesso).`],
[`LOA: os três orçamentos`,
 `Orçamento **fiscal**, de **investimento das estatais** e da **seguridade social**. União: envio até **31/8**, devolução até 22/12.`],
[`Princípios: unidade, universalidade, anualidade e exclusividade`,
 `- **Unidade**: uma só lei orçamentária por ente
 - **Universalidade**: todas as receitas e despesas
 - **Anualidade**: exercício = ano civil
 - **Exclusividade**: só previsão de receita e fixação de despesa (exceção: créditos suplementares e operações de crédito)`],
[`Orçamento bruto e não afetação`,
 `- **Bruto**: valores totais, sem deduções
 - **Não afetação**: receita de **impostos** não vinculada a órgão, fundo ou despesa (exceções: saúde, educação, administração tributária, repartições)`],
[`Créditos adicionais: suplementares, especiais e extraordinários`,
 `- **Suplementares**: reforço de dotação existente (autorização em lei, abertos por decreto)
 - **Especiais**: despesa **sem dotação específica** (lei específica)
 - **Extraordinários**: despesas **imprevisíveis e urgentes** (guerra, comoção, calamidade) — na União, por **medida provisória**`],
[`Estágios da despesa e da receita`,
 `- **Despesa**: fixação → **empenho** → **liquidação** → **pagamento**
 - **Receita**: previsão → lançamento → arrecadação → recolhimento`],
]);

/* ===== Administração · Tópico 8 — LAI ===== */
A('adm', 8, [
[`LAI: quem está sujeito?`,
 `Todos os Poderes e esferas, Tribunais de Contas, MP, autarquias, fundações, estatais. **Entidades privadas sem fins lucrativos** com recursos públicos: quanto à parcela recebida.`],
[`Transparência ativa × passiva`,
 `- **Ativa** (art. 8º): divulgar **independentemente de pedido** (competências, repasses, despesas, licitações, contratos, FAQ). Municípios até **10.000 habitantes** dispensados da internet
 - **Passiva**: atender pedidos de qualquer interessado`],
[`Pedido de acesso: pode exigir o motivo?`,
 `**Não.** São vedadas exigências relativas aos **motivos** do pedido. Basta identificação e especificação da informação.`],
[`LAI: prazos de resposta e recurso`,
 `- Acesso **imediato**; se não possível, até **20 dias** (+10 com justificativa)
 - Recurso contra negativa: **10 dias**, à autoridade superior, que responde em **5 dias**`],
[`LAI: graus de sigilo e prazos`,
 `- **Ultrassecreta**: **25 anos** (prorrogável uma vez)
 - **Secreta**: **15 anos**
 - **Reservada**: **5 anos**
 - Informações **pessoais**: até **100 anos**`],
[`LAI: gratuidade`,
 `Busca e fornecimento **gratuitos**; pode-se cobrar o custo de **reprodução** (isento quem declarar insuficiência econômica).`],
[`Informações que nunca podem ser negadas`,
 `As necessárias à **tutela de direitos fundamentais** e as sobre condutas que **violem direitos humanos** praticadas por agentes públicos.`],
]);

/* ===== Administração · Tópico 9 — Improbidade ===== */
A('adm', 9, [
[`Improbidade após a Lei 14.230/2021: exige dolo?`,
 `**Sim.** Só há improbidade **dolosa** (vontade livre e consciente de alcançar o resultado ilícito). Não existe mais modalidade culposa; divergência de interpretação sem dolo não é improbidade.`],
[`As três modalidades de improbidade`,
 `- **Art. 9º**: enriquecimento ilícito
 - **Art. 10**: lesão ao erário (dolosa)
 - **Art. 11**: violação de princípios (**rol taxativo**)`],
[`Sanções: enriquecimento ilícito (art. 9º)`,
 `Perda dos bens acrescidos, perda da função, suspensão dos direitos políticos **até 14 anos**, multa equivalente ao acréscimo, proibição de contratar **até 14 anos**.`],
[`Sanções: lesão ao erário (art. 10)`,
 `Perda da função, suspensão dos direitos políticos **até 12 anos**, multa equivalente ao dano, proibição de contratar **até 12 anos**.`],
[`Sanções: violação de princípios (art. 11)`,
 `Multa de **até 24 vezes a remuneração** e proibição de contratar **até 4 anos** — **sem** perda da função nem suspensão de direitos políticos.`],
[`Improbidade: prescrição`,
 `**8 anos** da ocorrência do fato (ou da cessação da permanência); prescrição **intercorrente de 4 anos**. O ressarcimento por ato **doloso** é **imprescritível** (STF, Tema 897).`],
[`Quem propõe a ação de improbidade?`,
 `O **Ministério Público** (o STF, em 2022, reconheceu também a legitimidade da **pessoa jurídica lesada**). Admite **acordo de não persecução civil**.`],
[`Sujeitos da improbidade`,
 `- **Ativo**: agente público (inclusive temporário e sem remuneração) e **particular** que induza, concorra ou se beneficie dolosamente
 - **Passivo**: Administração direta e indireta e entidades que recebam recursos públicos`],
]);

/* ===== Administração · Tópico 10 — LGPD ===== */
A('adm', 10, [
[`Dado pessoal × dado sensível × dado anonimizado`,
 `- **Pessoal**: relacionado a pessoa natural **identificada ou identificável**
 - **Sensível**: origem racial/étnica, religião, opinião política, filiação sindical, saúde, vida sexual, genético, biométrico
 - **Anonimizado**: **não é dado pessoal**, salvo se revertido`],
[`Controlador, operador e encarregado`,
 `- **Controlador**: **decide** sobre o tratamento
 - **Operador**: trata **em nome** do controlador
 - **Encarregado**: canal entre controlador, titulares e **ANPD**`],
[`LGPD: quando não se aplica (art. 4º)?`,
 `Pessoa natural para fins particulares não econômicos; fins exclusivamente **jornalísticos, artísticos ou acadêmicos**; **segurança pública**, defesa nacional, segurança do Estado, investigação e repressão penal.`],
[`Princípios da LGPD (art. 6º)`,
 `Boa-fé + finalidade, adequação, **necessidade** (mínimo necessário), livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas.`],
[`O consentimento é sempre exigido?`,
 `**Não.** É só uma das **bases legais** (art. 7º). Outras: obrigação legal, **execução de políticas públicas**, pesquisa, contrato, exercício de direitos, proteção da vida, tutela da saúde, legítimo interesse, proteção do crédito.`],
[`Direitos do titular (arts. 18 e 20)`,
 `Confirmação e acesso; correção; anonimização, bloqueio ou eliminação; portabilidade; informação sobre compartilhamento; revogação do consentimento; **revisão de decisões automatizadas** (art. 20).`],
[`ANPD e sanções a órgãos públicos`,
 `ANPD: autarquia de natureza especial; sanções: advertência, multa de até **2% do faturamento** (limite **R$ 50 milhões** por infração), publicização, bloqueio, eliminação, suspensão.
 Órgãos públicos **não sofrem multas**, mas sofrem as demais sanções.`],
]);

/* ===== Administração · Tópico 11 — IA e governo digital ===== */
A('adm', 11, [
[`IA no setor público: riscos`,
 `**Vieses** (dados históricos reproduzem discriminação), **opacidade** (caixa-preta), alucinações/erros, dependência tecnológica, vazamento de dados, ataques cibernéticos, deslocamento de responsabilidade.`],
[`Princípios de IA responsável`,
 `Transparência, **explicabilidade**, confiabilidade e robustez, **supervisão humana** (human in the loop), responsabilização (accountability), privacidade e segurança, não discriminação, finalidade pública.`],
[`Ato administrativo com apoio de IA precisa de motivação?`,
 `**Sim**, continua exigindo motivação; e decisões automatizadas que afetem o titular podem ter **revisão** solicitada (LGPD, art. 20). A decisão final que afeta direitos fica com o agente público.`],
[`Lei 14.129/2021 (Governo Digital)`,
 `Desburocratização, serviços digitais, **interoperabilidade** de dados, transparência, governo como plataforma, **dados abertos**. A regulação geral da IA tramita no Congresso (PL 2.338/2023).`],
[`Pilares da segurança da informação`,
 `- **Confidencialidade**: só quem deve acessa
 - **Integridade**: não alterada indevidamente
 - **Disponibilidade**: acessível quando necessário
 - **Autenticidade**: origem verdadeira
 - **Não repúdio**: o autor não pode negar (assinatura digital)`],
]);

/* ===== Administração · Tópico 12 — Ética e relações humanas ===== */
A('adm', 12, [
[`Moral × ética`,
 `- **Moral**: normas e costumes de um grupo, mutáveis no tempo e no espaço
 - **Ética**: reflexão filosófica sobre a moral (fundamentos e parâmetros de julgamento)
 Na origem, *ethos* (grego) e *mos/mores* (latim) significam **costume**.`],
[`Código de Ética do Servidor Federal (Decreto 1.171/1994): pena`,
 `A Comissão de Ética aplica a pena de **censura**. A moralidade visa ao **bem comum**; o servidor não pode omitir a verdade.`],
[`Vedações ao servidor (Decreto 1.171/1994)`,
 `Usar o cargo para favorecimento, prejudicar a reputação de colegas ou cidadãos, ser conivente com erro ou infração, retardar o serviço, **aceitar presentes ou vantagens**, desviar servidor para atendimento particular.`],
[`Conflito de interesses (Lei 12.813/2013)`,
 `Confronto entre interesses **públicos e privados** que possa comprometer o interesse coletivo ou influenciar impropriamente a função. Ex.: fiscal que presta **consultoria às empresas que fiscaliza**; uso de informação privilegiada.`],
[`Código de Ética da Engenharia e Agronomia`,
 `**Resolução CONFEA 1.002/2002**: honestidade, competência, sigilo, respeito à profissão e ao meio ambiente, recusar exercício ilegal, não aceitar remuneração vil.`],
[`Comunicação não violenta (Rosenberg)`,
 `**Observação → sentimento → necessidade → pedido.**`],
[`Inteligência emocional (Goleman)`,
 `**Autoconsciência, autocontrole, automotivação, empatia** e **habilidades sociais**.`],
[`Gestão de conflitos (Thomas-Kilmann)`,
 `Competição, acomodação, evitação, **compromisso** (cada lado cede) e **colaboração** (ganha-ganha — a mais indicada para relações duradouras).`],
[`Clima × cultura organizacional`,
 `- **Clima**: percepção **momentânea** dos servidores sobre o ambiente (pesquisa de clima)
 - **Cultura**: valores e crenças compartilhados, **mais estáveis**`],
[`Liderança situacional (Hersey e Blanchard)`,
 `O estilo (**determinar, persuadir, compartilhar, delegar**) se adapta à **maturidade** do liderado.`],
[`Feedback eficaz`,
 `**Específico, oportuno, descritivo** (não avaliativo da pessoa) e focado no **comportamento**.`],
[`Assédio moral × assédio sexual`,
 `- **Moral**: exposição **repetitiva e prolongada** a situações humilhantes
 - **Sexual**: constranger com intuito de vantagem sexual, prevalecendo-se de **superioridade hierárquica** (crime — art. 216-A do CP)`],
]);
/* ===== Português · Tópico 0 — Raio-X FURB ===== */
A('port', 0, [
[`FURB: questão de asserções ligadas por PORQUE — como resolver?`,
 `Julgue a **I sozinha**, depois a **II sozinha**. Só se **ambas forem verdadeiras** analise se a II justifica a I. Se uma for falsa, a relação nem importa.`],
[`FURB: questão de V/F em sequência — estratégia`,
 `Comece pelo item de que você tem **mais certeza** e elimine as alternativas incompatíveis. Muitas vezes dois itens bastam.`],
[`Formatos típicos de Português na FURB`,
 `1. V/F em sequência
 2. Itens I, II, III ("É correto o que se afirma em…")
 3. Associação de colunas
 4. Asserções com PORQUE / DESDE QUE / CONTUDO
 5. Lacunas ("correta e respectivamente preenche")`],
]);

/* ===== Português · Tópico 1 — Interpretação ===== */
A('port', 1, [
[`Compreensão × interpretação`,
 `- **Compreensão**: o que está **explícito** ("segundo o texto", "de acordo com o autor")
 - **Interpretação**: o que está **implícito** ("infere-se", "depreende-se", "conclui-se")`],
[`Pressuposto × subentendido`,
 `- **Pressuposto**: marcado na língua, **não pode ser negado** sem contradição ("O rio **voltou a** transbordar" → já havia transbordado). Marcadores: deixar de, continuar, passar a, ainda, já, também
 - **Subentendido**: insinuação que depende do contexto; o falante **pode negar**`],
[`Os 3 erros que as alternativas erradas exploram`,
 `- **Extrapolação**: vai além do texto (desconfie de sempre, nunca, todos, apenas, exclusivamente)
 - **Redução**: um detalhe apresentado como ideia central
 - **Contradição**: afirma o oposto (troca de conectivo ou palavra-chave)`],
[`Questões de resumo na FURB: o que procurar?`,
 `Cinco resumos quase iguais, cada um com um detalhe mudado: **nome técnico trocado**, **informação acrescentada** que não está no texto, **elemento importante omitido**, erro de grafia. Compare-os palavra por palavra e depois com o texto.`],
[`Tipos de argumento`,
 `De **autoridade** (especialista/pesquisa), por **exemplificação**, por **dados estatísticos**, de **causa e consequência**, por **comparação/analogia**, de **consenso**.`],
]);

/* ===== Português · Tópico 2 — Tipos e gêneros ===== */
A('port', 2, [
[`Tipos textuais e suas marcas`,
 `- **Narrativo**: fatos no tempo, personagens, pretérito perfeito
 - **Descritivo**: caracterização, adjetivos, pretérito imperfeito
 - **Expositivo**: explica, presente atemporal, definições
 - **Argumentativo**: defende tese, operadores e modalizadores
 - **Injuntivo**: orienta ações, imperativo/infinitivo`],
[`Notícia × reportagem`,
 `- **Notícia**: fato **recente**, objetiva, 3ª pessoa, **lide** no 1º parágrafo, pirâmide invertida
 - **Reportagem**: **aprofunda** um tema (não necessariamente recente), entrevistas, dados, várias fontes; pode ter traços de autoria`],
[`Divulgação científica × artigo científico`,
 `- **Divulgação**: resultados de pesquisas para o **público leigo**, linguagem explicativa e didática; voz do pesquisador em discurso direto ou indireto
 - **Artigo científico**: linguagem especializada, metodologia, resultados e discussão aprofundados`],
[`Artigo de opinião, editorial, crônica e resenha`,
 `- **Artigo de opinião**: assinado, defende ponto de vista
 - **Editorial**: opinião do **veículo**, sem assinatura individual
 - **Crônica**: curta, cotidiana, tom leve/reflexivo
 - **Resenha**: resume **e avalia** uma obra`],
[`Lide (notícia)`,
 `Responde no 1º parágrafo: **o quê, quem, quando, onde, como e por quê**.`],
]);

/* ===== Português · Tópico 3 — Funções e figuras ===== */
A('port', 3, [
[`Funções da linguagem (Jakobson)`,
 `- **Referencial**: referente — informar, 3ª pessoa
 - **Emotiva**: emissor — 1ª pessoa, subjetividade
 - **Conativa**: receptor — persuasão, imperativo, vocativo
 - **Fática**: canal — "Alô", "Entendeu?"
 - **Metalinguística**: código — dicionário, gramática
 - **Poética**: mensagem — forma, rima, ritmo`],
[`Metáfora × comparação × metonímia`,
 `- **Metáfora**: comparação **implícita** ("o rio é uma veia da cidade")
 - **Comparação**: com conectivo ("como ouro líquido")
 - **Metonímia**: substituição por proximidade (autor pela obra, marca pelo produto, parte pelo todo)`],
[`Catacrese, antonomásia e sinestesia`,
 `- **Catacrese**: metáfora desgastada por falta de termo próprio ("pé da mesa")
 - **Antonomásia**: nome por característica ("o Poeta dos Escravos")
 - **Sinestesia**: mistura de sentidos ("voz doce")`],
[`Elipse × zeugma`,
 `- **Elipse**: omissão de termo facilmente identificável ("Na sala, apenas dois técnicos")
 - **Zeugma**: omissão de termo **já expresso** ("Ele estuda solos; ela, botânica")`],
[`Polissíndeto × assíndeto`,
 `- **Polissíndeto**: **repetição** de conectivos ("e chove, e venta, e alaga")
 - **Assíndeto**: **ausência** de conectivos ("Vim, vi, venci")`],
[`Hipérbato, anacoluto, pleonasmo e silepse`,
 `- **Hipérbato**: inversão da ordem direta
 - **Anacoluto**: termo solto, quebra sintática ("O produtor, ninguém o ouviu")
 - **Pleonasmo**: repetição enfática ("vi com meus próprios olhos")
 - **Silepse**: concordância com a **ideia** (número, gênero ou pessoa)`],
[`Antítese × paradoxo`,
 `- **Antítese**: ideias opostas **lado a lado** ("lucro e prejuízo")
 - **Paradoxo/oxímoro**: opostos que se **fundem** numa afirmação aparentemente absurda ("silêncio ensurdecedor")`],
[`Hipérbole, eufemismo, ironia, prosopopeia, gradação e apóstrofe`,
 `- **Hipérbole**: exagero · **Eufemismo**: suavização
 - **Ironia**: dizer o contrário
 - **Prosopopeia**: ação humana a seres inanimados
 - **Gradação**: sequência crescente/decrescente
 - **Apóstrofe**: invocação ("Ó mar salgado…")`],
]);

/* ===== Português · Tópico 4 — Coesão e conectivos ===== */
A('port', 4, [
[`Anáfora × catáfora (coesão)`,
 `- **Anáfora**: **retoma** algo já dito ("O IMA publicou o edital. **Ele** prevê…")
 - **Catáfora**: **antecipa** algo que virá ("Só quero **isto**: aprovação")`],
[`Como achar o referente de um termo anafórico?`,
 `Volte ao texto e **substitua** o termo pelo candidato a referente: se o sentido se mantém, achou.`],
[`Adversativas × concessivas`,
 `- **Adversidade**: mas, porém, contudo, todavia, entretanto, no entanto — a ideia que vem **depois prevalece**
 - **Concessão**: embora, conquanto, ainda que, mesmo que, apesar de — verbo no **subjuntivo**; a ideia principal está na **outra** oração`],
[`Conclusão × explicação: o caso do "pois"`,
 `- **pois** deslocado (**depois do verbo**) = **conclusão** (= portanto): "O desafio, **pois**, não é técnico"
 - **pois** **antes do verbo** = **explicação**: "Saia, **pois** vai chover"`],
[`Causa × consequência`,
 `- **Causa**: porque, **como** (no início), já que, visto que, uma vez que
 - **Consequência**: (tão/tanto/tal)… **que**, de modo que: "Choveu **tanto que** a ponte caiu"`],
[`"Desde que": condição ou tempo?`,
 `- **+ subjuntivo** = **condição** ("desde que **cumpra** as condicionantes")
 - **+ indicativo** = **tempo** ("desde que **chegou**, trabalha")`],
[`"À medida que" × "na medida em que"`,
 `- **À medida que** = **proporção** (quanto mais… mais)
 - **Na medida em que** = **causa**`],
[`Condição, finalidade e conformidade: conectivos`,
 `- **Condição**: se, caso, contanto que, a menos que
 - **Finalidade**: para que, a fim de que, para (+ infinitivo)
 - **Conformidade**: conforme, segundo, consoante, como (= conforme)`],
[`Operadores argumentativos`,
 `- **até, inclusive, mesmo**: argumento mais forte
 - **aliás, além do mais**: argumento adicional decisivo
 - **ou seja, isto é**: reformulação
 - **apenas, só**: restrição`],
[`Coerência: o que é?`,
 `A lógica interna do texto: **não contradição**, continuidade temática, **progressão** (informação nova) e relação com o mundo real.`],
]);

/* ===== Português · Tópico 5 — Ortografia e acentuação ===== */
A('port', 5, [
[`Os quatro porquês`,
 `- **por que**: pergunta; = pelo qual ("Por que foi negada?")
 - **por quê**: **fim de frase** ("Faltou por quê?")
 - **porque**: conjunção = pois ("Aumentou porque há demanda")
 - **porquê**: **substantivo** = o motivo ("O porquê do crescimento")`],
[`Acentuação das oxítonas e proparoxítonas`,
 `- **Oxítonas**: terminadas em **a, e, o, em, ens** (+ s): sofá, café, avô, também, parabéns
 - **Proparoxítonas**: **todas** (agrícola, fósforo)`],
[`Acentuação das paroxítonas`,
 `Acentuadas as terminadas em **l, n, r, x, ps, ã(s), ão(s), i(s), u(s), um, uns, on(s), ditongo**: útil, hífen, caráter, tórax, bíceps, órgão, vírus, álbum, história.
 **Não** se acentuam em a, e, o, em, ens: item, **hifens**, jovem.`],
[`Ditongos abertos éi/ói e hiatos`,
 `- **éi, ói**: só em oxítonas e monossílabos (papéis, herói); paroxítonas **sem** acento: **ideia, assembleia, heroico, jiboia**
 - Hiatos i/u tônicos sozinhos: saída, saúde, país — mas **rainha**, **xiita**, **feiura** sem acento`],
[`Acentos diferenciais mantidos e palavras sem acento`,
 `- Mantidos: **pôde** × pode; **pôr** × por; **têm/vêm** (plural) × tem/vem
 - Sem acento: **voo, enjoo, creem, leem, veem, deem**`],
[`Hífen com prefixos: regra prática`,
 `- Vogal + **mesma vogal** → hífen (micro-ondas, anti-inflamatório); vogais diferentes → junto (**autoestima, agroindústria, infraestrutura**)
 - Prefixo + **h** → hífen (anti-higiênico)
 - Vogal + **r/s** → dobra (antirrábico, ultrassom)
 - Sempre hífen: ex-, vice-, pré-, pós-, pró-, recém-, sem-`],
[`Há × a; mal × mau; senão × se não`,
 `- **há**: tempo passado/existir ("há dez anos") · **a**: futuro/distância ("daqui a dois dias")
 - **mal**: oposto de bem · **mau**: oposto de bom
 - **senão**: caso contrário/mas sim · **se não**: caso não`],
[`Acerca de, há cerca de, a cerca de; onde × aonde`,
 `- **acerca de**: sobre · **há cerca de**: faz aproximadamente · **a cerca de**: distância
 - **onde**: lugar fixo · **aonde**: com verbos de movimento (ir, chegar)`],
[`Parônimos clássicos`,
 `**eminente** (ilustre) × **iminente** (prestes a ocorrer) · **ratificar** (confirmar) × **retificar** (corrigir) · **infligir** (aplicar pena) × **infringir** (violar) · **deferir** (atender) × **diferir** (adiar) · **descriminar** (inocentar) × **discriminar** (distinguir).`],
]);

/* ===== Português · Tópico 6 — Morfologia ===== */
A('port', 6, [
[`Classes de palavras variáveis × invariáveis`,
 `- **Variáveis** (6): substantivo, artigo, adjetivo, numeral, pronome, verbo
 - **Invariáveis** (4): advérbio, preposição, conjunção, interjeição`],
[`QUE: pronome relativo × conjunção integrante`,
 `- **Relativo**: retoma antecedente; troca por **"o qual"** ("O técnico que vistoriou")
 - **Integrante**: inicia oração substantiva; troca a oração por **"isso"** ("Sei que passarei" → Sei isso)`],
[`SE: apassivador × índice de indeterminação`,
 `- **Apassivador** (VTD): "**Vendem-se** mudas" = mudas são vendidas (verbo **concorda**)
 - **Indeterminação** (VTI, VI, VL): "**Precisa-se de** técnicos" (verbo no **singular**)`],
[`Derivação parassintética × prefixal e sufixal`,
 `- **Parassintética**: prefixo e sufixo **ao mesmo tempo**, sem os quais a palavra não existe (**entristecer, amanhecer, esverdear**)
 - **Prefixal e sufixal**: existe com só um dos afixos (**infelizmente**: infeliz / felizmente)`],
[`Derivação regressiva e imprópria`,
 `- **Regressiva**: redução, em geral substantivo a partir de verbo (o combate, a pesca)
 - **Imprópria**: mudança de classe ("o não", "o jantar")`],
[`Composição por justaposição × aglutinação`,
 `- **Justaposição**: sem perda de fonemas (girassol, pontapé, passatempo)
 - **Aglutinação**: com perda (**planalto**, **embora**, fidalgo, aguardente)
 Hibridismo: radicais de línguas diferentes (automóvel, sociologia).`],
[`Tempos do indicativo: imperfeito, mais-que-perfeito e futuro do pretérito`,
 `- **Pretérito imperfeito**: habitual/durativo no passado ("fazia")
 - **Mais-que-perfeito**: anterior a outro passado ("fizera" = tinha feito)
 - **Futuro do pretérito**: condição, hipótese, polidez ("faria")`],
[`Voz passiva analítica: como manter o tempo?`,
 `**ser + particípio**, com o **mesmo tempo** do verbo da ativa: colheu → **foi** colhido; colhia → **era** colhido; colherá → **será** colhido; tem colhido → **tem sido** colhido.`],
[`Este × esse (demonstrativos)`,
 `- **Este**: o que **vai ser dito** e o mais próximo
 - **Esse**: o que **já foi dito**`],
]);

/* ===== Português · Tópico 7 — Sintaxe ===== */
A('port', 7, [
[`Oração sem sujeito: quando ocorre?`,
 `**Haver** = existir; **fazer/estar/ser** indicando tempo; **fenômenos da natureza**.`],
[`Sujeito indeterminado`,
 `3ª pessoa do **plural** sem referente ("Roubaram a placa") ou **VTI/VI/VL + se** ("Precisa-se de fiscais").`],
[`Predicado verbal, nominal e verbo-nominal`,
 `- **Verbal**: núcleo = verbo de ação
 - **Nominal**: verbo de ligação + predicativo do sujeito
 - **Verbo-nominal**: dois núcleos ("Os técnicos **voltaram exaustos**")`],
[`Complemento nominal × adjunto adnominal`,
 `Com preposição:
 - **Complemento nominal**: sentido **passivo** (é alvo): "a vistoria **da área**" (a área é vistoriada)
 - **Adjunto adnominal**: sentido **ativo** ou de posse: "a vistoria **do fiscal**" (o fiscal vistoria)`],
[`Aposto explicativo × especificativo`,
 `- **Explicativo**: entre vírgulas ("Leonardo, **professor da Unicamp**,")
 - **Especificativo**: sem vírgula, individualiza um termo genérico ("a cidade **de Concórdia**")`],
[`Orações adjetivas restritivas × explicativas`,
 `- **Restritivas**: **sem vírgula**, delimitam
 - **Explicativas**: **com vírgula**, generalizam
 Trocar uma pela outra **altera o sentido**.`],
[`Orações subordinadas substantivas`,
 `Equivalem a "**isso**": subjetiva ("É necessário **que…**"), objetiva direta, objetiva indireta, completiva nominal, predicativa e apositiva.`],
[`Orações reduzidas`,
 `Sem conectivo, verbo no **infinitivo, gerúndio ou particípio**: "**Concluída a vistoria**, o fiscal lavrou o auto" (= quando foi concluída).`],
[`Como contar orações num período?`,
 `**1 verbo (ou locução verbal) = 1 oração.** "podem ser feitos" é uma locução só.`],
]);

/* ===== Português · Tópico 8 — Concordância ===== */
A('port', 8, [
[`Haver e fazer impessoais`,
 `**Haver** (= existir) e **fazer** (tempo) ficam no **singular**: "Houve falhas", "Faz dez anos", "**Deve** haver soluções" (o auxiliar também).
 Existir, ocorrer, acontecer **concordam**: "Existem falhas".`],
[`Voz passiva sintética × índice de indeterminação`,
 `- **VTD + se**: concorda — "**Recuperam-se** áreas"
 - **VTI + se**: singular — "**Trata-se** de normas", "Precisa-se de fiscais"`],
[`Expressões partitivas e porcentagens`,
 `- "A maioria dos produtores **aderiu/aderiram**" (as duas)
 - Porcentagem: com o numeral ou o especificador ("1% dos solos **está**"; "30% da área **foi**"); com determinante, concorda com ele ("**Os** 20% restantes **foram**")`],
[`"Um dos que", "fui eu que" e "fui eu quem"`,
 `- "Ele é um dos técnicos que mais **trabalham**" (plural preferencial)
 - "Fui eu que **fiz**" (concorda com o antecedente)
 - "Fui eu quem **fez/fiz**" (3ª pessoa ou antecedente)`],
[`Verbo ser: concordância`,
 `Preferencialmente com o **predicativo plural** ou com pessoa: "Tudo **são** flores"; "O problema **são** os agrotóxicos". Horas: "**São** dez horas", "**É** uma hora".`],
[`É proibido / é necessário: varia?`,
 `**Invariável sem determinante** ("É proibido entrada"); **concorda com determinante** ("É proibid**a** **a** entrada").`],
[`Anexo, mesmo, obrigado, quite × em anexo, menos, alerta`,
 `- **Concordam**: anexo, incluso, obrigado, mesmo, próprio, quite ("Seguem **anexas** as fotos")
 - **Invariáveis**: **em anexo**, **menos**, **alerta**`],
[`Meio e bastante`,
 `- **Meio**: advérbio invariável ("**meio** preocupada"); numeral concorda ("**meia** hora")
 - **Bastante**: advérbio invariável ("bastante cansados"); adjetivo/pronome varia ("**bastantes** razões")`],
]);

/* ===== Português · Tópico 9 — Regência, crase, colocação ===== */
A('port', 9, [
[`Assistir, aspirar e visar: regência`,
 `- **Assistir** (ver) → VTI **a**: "assistir **ao** vídeo"; (ajudar) → VTD
 - **Aspirar** (desejar) → VTI **a**: "aspira **ao** cargo"; (inalar) → VTD
 - **Visar** (pretender) → VTI **a**: "visa **à** proteção"; (mirar/dar visto) → VTD`],
[`Preferir, implicar, obedecer e proceder`,
 `- **Preferir** algo **a** algo (nunca "do que", nem "mais")
 - **Implicar** (acarretar) → VTD, **sem "em"**: "implica riscos"
 - **Obedecer** → VTI **a**: "obedecer **às** normas"
 - **Proceder** (realizar) → VTI **a**: "procedeu **à** vistoria"`],
[`Pronome relativo com preposição; "cujo"`,
 `A preposição exigida pelo verbo vai **antes** do relativo: "O cargo **a que** aspiro"; "A norma **de que** precisamos".
 **Cujo** nunca leva artigo depois ("cujo o" é erro).`],
[`Crase: o truque da troca`,
 `Troque a palavra feminina por uma masculina; se aparecer **"ao"**, há crase. "Fui **à** lavoura" → "Fui **ao** campo".
 Lugares: "Vou **a** Florianópolis / volto **de**" (sem crase) × "Vou **à** Bahia / volto **da**" (com crase).`],
[`Crase proibida`,
 `Antes de **masculino**, **verbo**, pronomes pessoais e de tratamento (exceto senhora), indefinidos (toda, cada, qualquer), **"uma"**, entre palavras repetidas (gota a gota), "a" singular + plural ("a inovações"), números de quantidade ("chegou a 14%").`],
[`Crase obrigatória e facultativa`,
 `- **Obrigatória**: locuções femininas (**às vezes**, à noite, **à medida que**), **horas** definidas ("às 14h", "das 8h às 12h"), "à moda de" ("bife à milanesa")
 - **Facultativa**: antes de **possessivo feminino** singular, nomes femininos de pessoas, depois de **até**`],
[`Próclise obrigatória: palavras atrativas`,
 `**Negativas** (não, nunca, ninguém), **pronomes relativos**, **indefinidos** (alguém, todos), interrogativos, advérbios sem pausa (já, sempre, aqui), **conjunções subordinativas**, orações optativas, "em" + gerúndio.
 ✔ "Não **nos** haviam informado" · ✘ "Alguém disse-nos"`],
[`Ênclise e mesóclise`,
 `- **Ênclise**: início de frase ("Disseram-me"), após pausa, imperativo afirmativo, infinitivo impessoal, gerúndio sem atrativo
 - **Mesóclise**: futuro do presente e do pretérito **sem atrativo** ("Informar-te-ei", "Far-se-ia"); com atrativo, próclise ("Não te informarei")`],
[`Colocação pronominal em locuções verbais`,
 `Com infinitivo/gerúndio: "Vou informar-**lhe**" ou "Vou-**lhe** informar"; com atrativo, antes do auxiliar ("Não **lhe** vou informar").
 Com **particípio**, **nunca depois dele**: "Tinham-**me** informado".`],
]);

/* ===== Português · Tópico 10 — Pontuação ===== */
A('port', 10, [
[`Onde a vírgula é proibida?`,
 `Entre **sujeito e verbo** (mesmo com sujeito longo), entre **verbo e complemento** e entre nome e **complemento nominal**.`],
[`Usos obrigatórios da vírgula`,
 `Enumeração; **aposto explicativo** e **vocativo**; **adjunto adverbial longo** deslocado; **orações adjetivas explicativas** (abrir e fechar!); orações adverbiais antepostas ou intercaladas; conjunções deslocadas ("O desafio**,** portanto**,** não é técnico").`],
[`Vírgula antes de "e"`,
 `Facultativa entre coordenadas com **sujeitos diferentes**; usada quando o "e" tem **valor adversativo**. Também antes de "mas" (adversativas).`],
[`Vírgula na zeugma e em datas`,
 `- **Zeugma** (elipse do verbo): "Ele estudou solos; ela**,** botânica"
 - **Datas e lugares**: "Florianópolis**,** 14 de fevereiro de 2027"`],
[`Ponto e vírgula, dois-pontos e travessão`,
 `- **Ponto e vírgula**: itens de enumeração longa; coordenadas extensas ou com vírgulas
 - **Dois-pontos**: enumeração, explicação, citação
 - **Travessão duplo**: intercalação com ênfase (substitui vírgulas ou parênteses)`],
[`"Qual sentença com a pontuação alterada ainda está correta?" — checklist`,
 `1. Separou **sujeito de verbo**?
 2. Abriu uma intercalação **sem fechar**?
 3. Tirou vírgula **obrigatória** (aposto, adjetiva explicativa)?
 4. Dois-pontos ou ponto introduzem algo coerente?`],
]);

/* ===== Português · Tópico 11 — Semântica e reescrita ===== */
A('port', 11, [
[`Denotação × conotação`,
 `- **Denotação**: sentido **literal** ("o primeiro passo do bebê"); termos técnicos no sentido próprio são denotativos
 - **Conotação**: sentido **figurado** ("o primeiro passo foi entender…" = etapa)`],
[`Hiperônimo × hipônimo; polissemia × ambiguidade`,
 `- **Hiperônimo**: geral ("cultura agrícola") · **Hipônimo**: específico ("milho")
 - **Polissemia**: uma palavra, vários sentidos relacionados ("cabeça")
 - **Ambiguidade**: duplo sentido indesejado ("encontrou o produtor em **sua** propriedade")`],
[`Reescrita com troca de conectivo: o que conferir?`,
 `Se a **relação de sentido é a mesma** (mas → porém ✔; mas → portanto ✘) e se o **modo verbal** foi ajustado (embora + subjuntivo; apesar de + infinitivo).`],
[`Discurso direto → indireto`,
 `"Eu **vou** vistoriar **amanhã**", disse ele → Ele disse que **iria** vistoriar **no dia seguinte**.
 Presente → imperfeito/futuro do pretérito; eu → ele; amanhã → no dia seguinte; este → aquele.`],
[`Tipos de variação linguística`,
 `- **Diatópica**: regional
 - **Diastrática**: social (escolaridade, idade, profissão)
 - **Diafásica**: situacional (formal × informal)
 - **Diacrônica**: histórica
 Não há "erro", e sim **adequação** à situação.`],
]);

/* ===== RLM · Tópico 0 — Raio-X FURB ===== */
A('rlm', 0, [
[`Tipos de problema de RLM que a FURB mais cobra`,
 `Média ponderada com incógnita; razão com subgrupos; custo **fixo × variável**; lucro por unidade; porcentagem de desconto; **desconto inverso** (achar o original); fração de um total; matriz por lei de formação.`],
[`Dica de prova para RLM na FURB`,
 `As alternativas trazem os resultados de **erros previsíveis** (peso errado, esquecer o custo fixo, desconto sobre o valor final). **Confira substituindo a resposta no enunciado.**`],
]);

/* ===== RLM · Tópico 1 — Proposições e tabela-verdade ===== */
A('rlm', 1, [
[`O que não é proposição?`,
 `Perguntas, ordens, exclamações, **sentenças abertas** ("x + 2 = 5", "Ele é fiscal" sem referente) e **paradoxos** ("Esta frase é falsa").`],
[`Conjunção (∧) × disjunção inclusiva (∨)`,
 `- **p ∧ q**: só **V** se **ambas V**
 - **p ∨ q**: só **F** se **ambas F**`],
[`Condicional (→) × bicondicional (↔) × ou exclusivo (⊻)`,
 `- **p → q**: só **F** em **V → F**
 - **p ↔ q**: V se valores **iguais**
 - **p ⊻ q**: V se valores **diferentes**`],
[`Número de linhas da tabela-verdade`,
 `**2ⁿ**, sendo n o número de proposições simples distintas.`],
[`Tautologia, contradição e contingência`,
 `- **Tautologia**: sempre V (p ∨ ~p)
 - **Contradição**: sempre F (p ∧ ~p)
 - **Contingência**: depende dos valores`],
[`Outras formas de dizer "se p, então q"`,
 `"Quando p, q"; "p implica q"; "Todo p é q"; "p é **condição suficiente** para q"; "q é **condição necessária** para p"; "p **somente se** q".`],
]);

/* ===== RLM · Tópico 2 — Equivalências e negações ===== */
A('rlm', 2, [
[`Negação de p → q`,
 `**p ∧ ~q** — macete **MANE**: **MA**ntém a primeira **E** **NE**ga a segunda.`],
[`Equivalências de p → q`,
 `- **~q → ~p** (contrapositiva)
 - **~p ∨ q** (macete **NEYMAR**: NEga a primeira, OU, MAntém a segunda)
 ⚠️ Recíproca (q → p) e inversa (~p → ~q) **não** são equivalentes.`],
[`Negação de p ∧ q e de p ∨ q (De Morgan)`,
 `- ~(p ∧ q) = **~p ∨ ~q**
 - ~(p ∨ q) = **~p ∧ ~q**`],
[`Negação de p ↔ q`,
 `**p ⊻ q** (ou **p ↔ ~q**).`],
[`Negação de "Todo A é B" e de "Algum A é B"`,
 `- "Todo A é B" → **"Algum A não é B"**
 - "Algum A é B" → **"Nenhum A é B"**
 ⚠️ "Nenhum agrotóxico é tóxico" é o **contrário**, não a negação de "Todos são tóxicos".`],
[`Negação de "Nenhum A é B" e de "Algum A não é B"`,
 `- "Nenhum A é B" → **"Algum A é B"**
 - "Algum A não é B" → **"Todo A é B"**`],
]);

/* ===== RLM · Tópico 3 — Argumentos e diagramas ===== */
A('rlm', 3, [
[`Modus ponens × modus tollens`,
 `- **Modus ponens**: p → q; p ⊢ **q**
 - **Modus tollens**: p → q; ~q ⊢ **~p**`],
[`Falácias do condicional`,
 `- **Afirmar o consequente**: p → q; q ⊢ p ✘
 - **Negar o antecedente**: p → q; ~p ⊢ ~q ✘`],
[`Como testar se um argumento é válido?`,
 `Suponha a **conclusão falsa** e tente tornar **todas as premissas verdadeiras**. Se conseguir, o argumento é **inválido**. (Validade ≠ verdade dos fatos.)`],
[`Silogismo hipotético e disjuntivo`,
 `- **Hipotético**: p → q; q → r ⊢ **p → r**
 - **Disjuntivo**: p ∨ q; ~p ⊢ **q**`],
[`Diagramas: todo, nenhum, algum`,
 `- "Todo A é B": círculo **A dentro de B**
 - "Nenhum A é B": círculos **separados**
 - "Algum A é B": **interseção** não vazia
 Conclusão necessária = vale em **todos** os cenários.`],
[`Verdades e mentiras: estratégia`,
 `Suponha que um personagem diz a verdade e veja se gera **contradição**. Entre afirmações contraditórias, **exatamente uma** é verdadeira.`],
]);

/* ===== RLM · Tópico 4 — Frações, razão e proporção ===== */
A('rlm', 4, [
[`Razão mulheres/homens = 2/3 num grupo de 20: quantos de cada?`,
 `Divida em **2 + 3 = 5 partes**: 1 parte = 4 → **8 mulheres** e **12 homens**.`],
[`Divisão diretamente × inversamente proporcional`,
 `- **Direta** a 2, 3 e 5 de T: k = T/(2+3+5); partes 2k, 3k, 5k
 - **Inversa** a 2, 3 e 6: use 1/2, 1/3, 1/6 → MMC 6 → **3, 2, 1** → divida diretamente`],
[`Propriedade fundamental da proporção`,
 `**a/b = c/d ⟺ a·d = b·c** (produto dos meios = produto dos extremos).`],
[`Regra de três composta: 5 tratores aram 40 ha em 4 dias. 8 tratores, 96 ha?`,
 `Mais área → mais dias (direta); mais tratores → menos dias (inversa).
 x = 4 × (96/40) × (5/8) = **6 dias**.`],
[`Escala 1:50.000: 1 cm e 1 cm² correspondem a quanto?`,
 `1 cm = **500 m**; 1 cm² = (500 m)² = 250.000 m² = **25 ha** (área escala ao quadrado).`],
]);

/* ===== RLM · Tópico 5 — Porcentagem ===== */
A('rlm', 5, [
[`Aumentos e descontos sucessivos`,
 `**Multiplicam**: +20% e +10% → 1,2 × 1,1 = **1,32** (+32%); −10% e −10% → 0,81 (**−19%**); +25% e −20% → 1,25 × 0,8 = **1** (volta ao original).`],
[`Achar o preço original depois de um desconto`,
 `Divida pelo fator: preço com 25% de desconto = R$ 45 → original = 45 ÷ **0,75** = **R$ 60**.`],
[`Qual o percentual de um desconto de R$ 42,87 sobre R$ 285,80?`,
 `(parte ÷ total) × 100 = 42,87 ÷ 285,80 = 0,15 → **15%**.`],
[`Custo total e lucro`,
 `- **Custo total = custo fixo + custo variável × quantidade**
 - **Lucro = receita − custo**
 - Lucro por unidade = lucro total ÷ quantidade`],
[`Lucro sobre o custo × sobre a venda`,
 `Margem de 20% **sobre o custo** ≠ 20% **sobre o preço de venda** (a base muda).`],
[`Juros simples × compostos`,
 `- **Simples**: J = C · i · t
 - **Compostos**: M = C · (1 + i)ᵗ`],
]);

/* ===== RLM · Tópico 6 — Médias ===== */
A('rlm', 6, [
[`Média ponderada`,
 `**Σ(valor × peso) ÷ Σ(pesos)**. Ex.: pesos 5, 3 e 2 e nota final 7,5 → 5T + 3P + 2E = 7,5 × 10 = **75**.`],
[`Como achar um valor que falta numa média?`,
 `Se a média de n valores é M, a **soma é n · M**. Subtraia os valores conhecidos.`],
[`Mediana × moda`,
 `- **Mediana**: valor central do rol ordenado (n par: média dos dois centrais)
 - **Moda**: valor mais frequente`],
[`Gráfico de setores: quantos graus vale 1%?`,
 `360° = 100% → **1% = 3,6°**.`],
[`Pontos percentuais × variação percentual`,
 `De 10% para 15%: **+5 pontos percentuais**, mas **+50%** de variação relativa.`],
]);

/* ===== RLM · Tópico 7 — Conjuntos, contagem e probabilidade ===== */
A('rlm', 7, [
[`União de conjuntos`,
 `**n(A ∪ B) = n(A) + n(B) − n(A ∩ B)**. No diagrama, comece pela interseção mais interna.`],
[`Arranjo × combinação`,
 `- **Arranjo** (ordem importa — cargos, senhas, pódio): A(n,p) = n!/(n−p)!
 - **Combinação** (ordem não importa — comissões): C(n,p) = n!/[p!(n−p)!]
 C(7,3) = 35; C(10,2) = 45`],
[`Permutação simples, com repetição e circular`,
 `- Simples: **n!**
 - Com repetição (anagramas): **n!/(a!·b!…)**
 - Circular: **(n−1)!**`],
[`Probabilidade de "pelo menos um"`,
 `**1 − P(nenhum)**.`],
[`P(A ou B) e P(A e B)`,
 `- P(A ou B) = P(A) + P(B) − P(A e B)
 - P(A e B), independentes = P(A) × P(B)
 - Condicional: P(A|B) = P(A ∩ B) ÷ P(B)`],
[`Quantos subconjuntos tem um conjunto de n elementos?`,
 `**2ⁿ**.`],
]);

/* ===== RLM · Tópico 8 — Sequências, matrizes, sistema métrico ===== */
A('rlm', 8, [
[`PA × PG: termo geral`,
 `- **PA**: aₙ = a₁ + (n−1)·r; soma = (a₁ + aₙ)·n/2
 - **PG**: aₙ = a₁ · qⁿ⁻¹`],
[`Ciclos: que dia da semana cai 100 dias após uma segunda-feira?`,
 `Use o resto: 100 = 14 × 7 + **2** → segunda + 2 = **quarta-feira**.`],
[`Matriz 3×3 com aᵢⱼ = i + j: qual a 1ª linha?`,
 `a₁₁ = 2, a₁₂ = 3, a₁₃ = 4 → **2, 3, 4** (produto = 24). Diagonal principal: i = j.`],
[`Conversões de área e volume`,
 `- Área: ×100 a cada passo (1 m² = 10.000 cm²); **1 ha = 10.000 m²**; 1 km² = 100 ha
 - Volume: ×1.000; **1 m³ = 1.000 L**; 1 dm³ = 1 L; 1 cm³ = 1 mL`],
[`Horas decimais: quanto é 1,2 h?`,
 `1,2 h = 1 h + 0,2 × 60 min = **1 h 12 min**.`],
[`Ângulo entre os ponteiros do relógio`,
 `**|30h − 5,5m|** (h = horas, m = minutos). Ex.: 3h00 → 90°.`],
]);
})();
