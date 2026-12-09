/* IRGA/RS — flashcards e método (prioridades, quadros comparativos e fichas de legislação).
   Português e Raciocínio Lógico reaproveitam os cartões do IMA (menos os específicos da FURB) e
   ganham cartões do Raio-X da FUNDATEC. Marcação do verso: '- ' lista, '|' tabela, **negrito**. */
(function () {
  var F = DB.flash = [];
  function A(ar, t, l) { l.forEach(function (c) { F.push({ ar: ar, t: t, f: c[0], v: c[1], ex: 0 }); }); }

  /* ----- Português e RLM: cartões do IMA (tópicos 1 em diante, sem os da FURB) ----- */
  (DBS.ima.flash || []).forEach(function (c) {
    if ((c.ar === 'port' || c.ar === 'rlm') && c.t > 0 && !c.cmp && !/FURB/.test(c.f + c.v)) F.push({ ar: c.ar, t: c.t, f: c.f, v: c.v, ex: 0 });
  });

A('port', 0, [
[`FUNDATEC: como é a prova de Português?`,
 `Texto longo com **linhas numeradas**; quase todas as questões citam linhas ("na linha 12...").
 - **Lacunas** ("preenchem, correta e respectivamente")
 - **Substituições** que mantêm ou alteram o sentido / a correção
 - Itens **I, II, III** e **V/F** em sequência
 - Classe de palavras, função sintática, pontuação, concordância, regência e crase **dentro do texto**`],
[`FUNDATEC: estratégia para lacunas`,
 `Preencha primeiro a lacuna de que você tem **mais certeza** e elimine as alternativas incompatíveis. Confira concordância e regência com o termo que vem **depois** da lacuna.`],
[`FUNDATEC: "a substituição mantém a correção e o sentido" — o que conferir?`,
 `1. O **sentido** (conectivo com o mesmo valor: concessão, causa, conclusão...)
 2. A **regência** e a **crase** depois da troca
 3. A **concordância** com o novo termo
 4. A **pontuação** exigida pela nova construção`],
]);
A('rlm', 0, [
[`FUNDATEC: o que mais cai em Raciocínio Lógico?`,
 `**Lógica formal**: tabela-verdade, equivalências (contrapositiva, De Morgan), negação de condicional e de quantificadores, argumentos válidos. Também: verdades e mentiras, associação lógica, sequências, porcentagem e contagem.`],
[`Negação de "Se A, então B"`,
 `**A e não B**. (Não é "se não A, então não B".)`],
[`Equivalentes de "Se A, então B"`,
 `- **Se não B, então não A** (contrapositiva)
 - **Não A ou B**`],
[`Negação de "Todo X é Y" e de "Algum X é Y"`,
 `- Todo X é Y → **Algum X não é Y**
 - Algum X é Y → **Nenhum X é Y**`],
[`Número de linhas de uma tabela-verdade`,
 `**2ⁿ**, sendo n o número de proposições simples distintas. Ex.: 3 proposições → 8 linhas.`],
]);

/* ===================== Agronomia ===================== */
A('esp', 1, [
[`Quais são as seis regiões orizícolas do RS (IRGA)?`,
 `- **Fronteira Oeste** (a maior)
 - Campanha
 - Depressão Central
 - Planície Costeira Interna
 - Planície Costeira Externa
 - Zona Sul`],
[`Participação do RS na produção de arroz do Brasil`,
 `Cerca de **70%**, quase tudo em **sistema irrigado por inundação**. Santa Catarina é o 2º produtor (pré-germinado).`],
[`O que foi o Projeto 10 do IRGA?`,
 `Programa (2003) para elevar a produtividade com um pacote de manejo: preparo antecipado, **semeadura na época recomendada**, população adequada, **controle precoce de daninhas**, **N e irrigação em V3–V4** e controle fitossanitário.`],
[`Ponto de equilíbrio (sacas/ha)`,
 `**Custo por hectare ÷ preço da saca**. Ex.: R$ 12.600 ÷ R$ 90 = 140 sacas (7 t/ha, sacas de 50 kg).`],
[`Para que serve o ZARC no arroz?`,
 `Indica, por município, solo e ciclo de cultivar, as **janelas de semeadura de menor risco climático**. É condição para o **Proagro** e muitas linhas de **seguro e crédito**.`],
]);
A('esp', 2, [
[`Escala de Counce: R0 a R9`,
 `|Código|Estádio
 |R0|Iniciação da panícula
 |R1|Diferenciação da panícula
 |R2|Colar da folha bandeira (emborrachamento)
 |R3|Exserção da panícula
 |R4|Antese
 |R5–R6|Enchimento da cariopse
 |R7|Um grão com casca amarela
 |R8–R9|Maturidade (um grão / todos)`],
[`Estádio V na escala de Counce`,
 `Número de folhas com **colar formado** no colmo principal. **V3–V4** = início do perfilhamento: hora do N em solo seco e da entrada da água.`],
[`Como separar a plântula de arroz da de capim-arroz?`,
 `O arroz tem **lígula** (membranosa) e **aurículas** (pilosas); o capim-arroz (*Echinochloa*) **não tem nenhuma das duas**.`],
[`Quando o frio causa esterilidade no arroz?`,
 `Temperaturas abaixo de **~15 °C** na **microsporogênese (R2, ~10–12 dias antes da floração)** e na **antese**. Elevar a lâmina de água protege a panícula.`],
[`Componentes do rendimento do arroz e quando são definidos`,
 `- **Panículas/m²**: perfilhamento
 - **Espiguetas por panícula**: R0–R2
 - **Fertilidade das espiguetas**: R2–R4
 - **Massa dos grãos**: enchimento (R5–R8)`],
[`Graus-dia (GD)`,
 `**GD = T média − T base**, somados dia a dia. Ex.: (30 + 18) ÷ 2 = 24; 24 − 11 = **13 GD**. Limitação: considera só a temperatura.`],
[`Aerênquima`,
 `Tecido com grandes espaços de ar que leva **O₂ da parte aérea às raízes** no solo alagado; a raiz oxida a rizosfera.`],
[`Por que semear o arroz em outubro no RS?`,
 `A fase reprodutiva e o enchimento caem em **janeiro–fevereiro**, com **mais radiação solar**, e a floração foge do **frio de março**.`],
]);
A('esp', 3, [
[`Sequência de redução no solo alagado`,
 `**O₂ → NO₃⁻ → Mn⁴⁺ → Fe³⁺ → SO₄²⁻ → CO₂** (metanogênese), acompanhando a queda do potencial redox (Eh).`],
[`O que acontece com o pH do solo alagado?`,
 `**Converge para ~6,5–7**: sobe nos ácidos ("autocalagem" — a redução consome H⁺) e desce nos alcalinos (acúmulo de CO₂).`],
[`Efeitos do alagamento sobre P, Fe e N`,
 `- **P**: aumenta (fosfatos de Fe se dissolvem)
 - **Fe²⁺**: aumenta → pode causar **toxidez por ferro**
 - **NO₃⁻**: perdido por **desnitrificação** na camada reduzida`],
[`Planossolo`,
 `Horizonte **E** sobre **B plânico**, com **mudança textural abrupta**, cores acinzentadas e **drenagem imperfeita** (lençol suspenso). Bom para reter a lâmina; difícil de drenar para soja e milho.`],
[`Camada oxidada × camada reduzida`,
 `Fina camada **oxidada** (milímetros) na superfície, onde o NH₄⁺ vira NO₃⁻; abaixo, a camada **reduzida**, onde o NO₃⁻ é desnitrificado. Por isso o N vai como ureia/amônio, incorporado pela água.`],
]);
A('esp', 4, [
[`Amostragem de solo (CQFS-RS/SC 2016)`,
 `- **15 a 20 subamostras** por gleba homogênea → amostra composta
 - **0–20 cm** com preparo; **0–10 cm** no plantio direto consolidado (monitorar 10–20)
 - No plantio direto, **pá de corte**`],
[`PRNT`,
 `**PRNT = PN × RE ÷ 100**. RE pela granulometria: >2 mm = 0%; 0,84–2 mm = 20%; 0,30–0,84 mm = 60%; <0,30 mm = 100%. Dose = NC × 100 ÷ PRNT.`],
[`Quando e como aplicar o N no arroz irrigado?`,
 `Pequena dose na base; a maior parte em **V3–V4, sobre solo seco, imediatamente antes da entrada da água**; o restante até **R0** (iniciação da panícula).`],
[`Por que o arroz irrigado responde pouco à calagem?`,
 `O alagamento eleva o pH ("autocalagem") e precipita o Al. A calagem importa nas áreas em **rotação com soja, milho e pastagens**.`],
[`Gesso agrícola corrige o pH?`,
 `**Não.** Fornece **Ca e S** e reduz a atividade do **Al em subsuperfície**.`],
[`Abaixo de que pH reaparece o Al trocável?`,
 `Abaixo de **5,5**. Com pH de referência 6,0, a acidez limita pouco a produção entre 6,0 e 5,5.`],
]);
A('esp', 5, [
[`Sistemas de cultivo do arroz irrigado`,
 `|Sistema|Marca
 |Convencional|Preparo na primavera, semeadura em solo seco
 |Cultivo mínimo|Preparo antecipado + cobertura dessecada (o mais usado no RS)
 |Plantio direto|Sem revolver o solo
 |Pré-germinado|Preparo com lâmina; sementes pré-germinadas na água (controla arroz-vermelho)
 |Transplante|Mudas em bandejas`],
[`População-alvo e época de semeadura do arroz no RS`,
 `**150–300 plantas/m²** (convencionais); época conforme o **ZARC**, com preferência por **outubro e início de novembro**.`],
[`Clearfield é transgênico?`,
 `**Não.** A tolerância às **imidazolinonas** foi obtida por **mutação** induzida na enzima ALS.`],
[`Híbrido de arroz: posso guardar a semente?`,
 `**Não convém**: a geração seguinte **segrega** e perde a **heterose**. A semente híbrida é comprada a cada safra.`],
]);
A('esp', 6, [
[`Quando iniciar a irrigação do arroz?`,
 `Entre **V3 e V4**, logo após o N em solo seco e os herbicidas de pós-emergência (irrigação antecipada).`],
[`Quando suprimir a irrigação?`,
 `Na **maturação** (a partir de R7, em geral ~2 semanas após a floração plena). Supressão precoce reduz produtividade e qualidade.`],
[`Fase mais sensível à falta de água no arroz`,
 `**Reprodutiva** — do emborrachamento à floração: esterilidade e mais brusone.`],
[`Consumo de água do arroz irrigado`,
 `Cerca de **8 a 10 mil m³/ha** por safra; vazão de projeto de ~**1,5–2 L/s/ha**.`],
[`Lei RS 14.328/2013 (Política Estadual de Irrigação): dois pontos do art. 1º`,
 `- O gerenciamento da água para irrigação deve proporcionar o **uso múltiplo das águas**
 - A **unidade territorial básica** deve estar contida em **uma mesma bacia hidrográfica**`],
[`Quem concede a outorga de água no RS?`,
 `O **órgão estadual de recursos hídricos** (Lei 10.350/1994; pedidos pelo **SIOUT RS**); em rios da União, a **ANA**. O IRGA **não** concede outorga.`],
]);
A('esp', 7, [
[`Por que o arroz-vermelho é tão difícil de controlar?`,
 `É *Oryza sativa*, **a mesma espécie** do arroz cultivado (herbicidas seletivos não o separam); tem **degrane natural**, **dormência** e banco de sementes longevo.`],
[`Boas práticas do sistema Clearfield`,
 `- No máximo **2 safras seguidas**, depois rotação
 - Dose e época certas
 - **Roguing** das plantas que escapam
 - Semente certificada — evita o **arroz-vermelho resistente** (cruzamento)`],
[`Herbicidas de contato (exemplos e grupos)`,
 `Inibidores do **fotossistema I** (diquate) e da **PROTOX** (oxadiazona, saflufenacil, carfentrazona).`],
[`Herbicidas sistêmicos (grupos)`,
 `Inibidores da **ALS** (imazetapir, penoxsulam, bispiribaque), da **ACCase** (cialofope, cletodim), da **EPSPS** (glifosato), **auxinas sintéticas** (quincloraque, 2,4-D) e da síntese de **carotenoides** (clomazona).`],
[`Sintomas por mecanismo de ação`,
 `- Carotenoides (clomazona): **branqueamento**
 - ALS: amarelecimento e paralisação do crescimento
 - Auxinas: **epinastia** (retorcimento)
 - FSI e PROTOX: **necrose rápida**`],
[`PCPI`,
 `**Período crítico de prevenção da interferência**: período em que a cultura precisa estar livre de daninhas para não perder produtividade — no arroz, as primeiras semanas após a emergência.`],
]);
A('esp', 8, [
[`Brusone: agente e sintomas`,
 `*Pyricularia oryzae*. Lesões **elípticas com centro cinza e bordas marrons**; no **pescoço da panícula** → panícula **branca e chocha**.`],
[`O que favorece a brusone?`,
 `**Excesso de N**, molhamento foliar prolongado (orvalho), temperaturas amenas, **falta de lâmina de água** e cultivar suscetível.`],
[`Queima-das-bainhas`,
 `*Rhizoctonia solani*: lesões ovais acinzentadas nas **bainhas, perto da lâmina de água**; **escleródios** que flutuam e se espalham com a água.`],
[`Mancha-parda`,
 `*Bipolaris oryzae*: manchas ovais marrons em folhas e grãos; ligada a **solos pobres e desequilíbrio nutricional (K)**; transmitida pela **semente**.`],
[`Falso-carvão e escaldadura`,
 `- **Falso-carvão** (*Ustilaginoidea virens*): grãos viram "bolas" alaranjadas a verde-escuras
 - **Escaldadura** (*Microdochium oryzae*): pontas das folhas com **faixas concêntricas**`],
]);
A('esp', 9, [
[`Bicheira-da-raiz`,
 `*Oryzophagus oryzae* (gorgulho-aquático): adultos chegam **após a inundação**; **larvas comem as raízes**. Controle preventivo pelo **tratamento de sementes**.`],
[`"Coração morto" e "panícula branca"`,
 `**Percevejo-do-colmo** (*Tibraca limbativentris*), sugando a base do colmo: coração morto na fase vegetativa; panícula branca na reprodutiva.`],
[`Percevejo-do-grão`,
 `*Oebalus* spp.: suga os grãos leitosos e pastosos → grãos **chochos e manchados**, menos inteiros. Monitoramento com **rede entomológica**.`],
[`Lagarta-da-folha antes da irrigação: controle cultural`,
 `A **entrada da água** na lavoura.`],
[`Antibiose × antixenose × tolerância`,
 `- **Antibiose**: a planta prejudica a biologia do inseto
 - **Antixenose** (não preferência): o inseto evita a planta
 - **Tolerância**: a planta suporta o ataque sem perda significativa`],
]);
A('esp', 10, [
[`Umidade de colheita e de armazenagem do arroz`,
 `Colher com **18–23%**; secar até **~13%** para armazenar.`],
[`Secagem intermitente`,
 `O grão alterna **câmara de secagem** e **câmara de equalização** (descanso), redistribuindo a umidade: menos **fissuras** e mais **inteiros**.`],
[`Parboilização`,
 `Arroz em casca → **encharcamento em água quente** → **vapor** (gelatiniza o amido) → secagem → beneficiamento. Vitaminas migram para o grão; mais inteiros.`],
[`Classe × tipo (IN MAPA 6/2009)`,
 `- **Classe**: formato do grão (longo fino, longo, médio, curto, misturado)
 - **Tipo** (1 a 5): limites de **defeitos** (quebrados, manchados, gessados, **vermelhos e pretos**, matérias estranhas...)`],
[`Rendimento de engenho × rendimento de inteiros`,
 `- **Engenho**: inteiros + quebrados
 - **Inteiros**: só os grãos inteiros (define o preço)`],
]);
A('esp', 11, [
[`Categorias de sementes (Lei 10.711/2003)`,
 `**Genética → básica → C1 → C2** (certificadas) e **S1, S2** (produzidas fora da certificação).`],
[`Prazo de proteção de cultivares (Lei 9.456/1997)`,
 `**15 anos** em geral; **18 anos** para videiras, frutíferas, florestais e ornamentais.`],
[`Requisitos para proteger uma cultivar`,
 `**Novidade** + **DHE** (distinguibilidade, homogeneidade e estabilidade). O **VCU** é exigido para o **registro** (RNC), não para a proteção.`],
[`O que não fere o direito do obtentor (art. 10)`,
 `- Reservar e plantar para **uso próprio**
 - Vender a colheita como **alimento ou matéria-prima**
 - Usar a cultivar na **pesquisa e no melhoramento**
 - Pequeno produtor multiplicar para **doação ou troca** com outros pequenos, em programas oficiais`],
[`Germinação × vigor`,
 `**Germinação**: % de plântulas normais em condições **ótimas**. **Vigor**: desempenho em condições **adversas** (envelhecimento acelerado, frio, condutividade).`],
]);
A('esp', 12, [
[`Benefícios da soja em rotação com o arroz`,
 `Herbicidas de **outros mecanismos** contra o arroz-vermelho, quebra de ciclos de pragas e doenças, **fixação biológica de N**, renda e arroz mais produtivo depois.`],
[`Sulco-camalhão`,
 `Plantas sobre **camalhões** elevados; os **sulcos drenam** o excesso de água e servem para **irrigar** na seca. Solução para soja e milho em várzea.`],
[`Maior limitação da soja em Planossolos`,
 `**Drenagem deficiente** (encharcamento): prejudica germinação, nodulação e raízes.`],
]);
A('esp', 13, [
[`Paulo Freire, "Extensão ou comunicação?"`,
 `Critica a extensão como **"invasão cultural"** e transferência de saber; propõe a **comunicação dialógica** entre técnico e agricultor.`],
[`Categorias de adotantes (Rogers)`,
 `**Inovadores → adotantes iniciais → maioria inicial → maioria tardia → retardatários.**`],
[`Agricultor familiar (Lei 11.326/2006)`,
 `- Até **4 módulos fiscais**
 - Mão de obra predominantemente **da família**
 - Percentual mínimo da renda do estabelecimento
 - Gestão pela família
 Cadastro: **CAF** (substituiu a DAP).`],
[`Métodos de extensão: individuais, grupais e massivos`,
 `- **Individuais**: visita à propriedade, atendimento no escritório
 - **Grupais**: reunião, **dia de campo**, demonstração de método e de resultado, curso, excursão
 - **Massivos**: rádio, TV, internet, folhetos, feiras`],
[`Cooperativas (Lei 5.764/1971): números`,
 `- Singular: mínimo de **20 pessoas físicas**
 - **Um associado, um voto**; quórum pelo número de associados
 - Fundo de **Reserva ≥ 10%** e **FATES ≥ 5%** das sobras`],
[`PNATER (Lei 12.188/2010): o que é ATER`,
 `Serviço de **educação não formal**, de caráter **continuado**, no meio rural; princípios: desenvolvimento sustentável, **gratuidade**, metodologia **participativa**, agricultura de **base ecológica**, equidade de gênero, geração, raça e etnia.`],
]);
A('esp', 14, [
[`Princípios da experimentação`,
 `- **Repetição**: estima o erro
 - **Casualização**: evita viés
 - **Controle local** (blocos): reduz o erro`],
[`Graus de liberdade do resíduo: DIC × DBC`,
 `- **DIC**: t(r − 1)
 - **DBC**: (t − 1)(b − 1)
 Ex.: 5 tratamentos e 4 blocos → **12**.`],
[`Quando usar DIC, DBC e quadrado latino`,
 `- **DIC**: condições homogêneas (laboratório)
 - **DBC**: heterogeneidade numa direção (campo)
 - **Quadrado latino**: duas fontes de variação (linhas e colunas)`],
[`Coeficiente de variação`,
 `**CV = desvio-padrão ÷ média × 100**. Quanto menor, mais preciso o experimento.`],
[`Retrocruzamento`,
 `Transfere **um gene** (ex.: resistência) de um doador para uma **cultivar elite** (pai recorrente), cruzando repetidamente com ela.`],
]);
A('esp', 15, [
[`Fórmula da taxa de aplicação`,
 `**Q (L/ha) = 600 × q (L/min) ÷ [v (km/h) × e (m)]**. Ex.: 600 × 0,6 ÷ (6 × 0,5) = **120 L/ha**.`],
[`Pressão × vazão × gotas`,
 `A vazão varia com a **raiz quadrada da pressão** (dobrar a vazão = **4×** a pressão). Mais pressão → **gotas menores** → mais deriva.`],
[`Condições para pulverizar`,
 `Vento de **3 a 10 km/h**; temperatura abaixo de ~30 °C; umidade relativa acima de ~55%; evitar ar parado (inversão térmica).`],
[`Calibração: quando trocar a ponta?`,
 `Quando a vazão difere **mais de 10%** da nominal.`],
[`Aviação agrícola: distâncias (IN MAPA 2/2008)`,
 `- **500 m**: povoações, cidades, vilas, bairros e mananciais de abastecimento
 - **250 m**: mananciais de água, moradias isoladas e agrupamentos de animais`],
[`NDVI`,
 `**(IVP − V) ÷ (IVP + V)**: vegetação sadia reflete muito o **infravermelho próximo** e absorve o **vermelho**.`],
]);
A('esp', 16, [
[`Lei atual de agrotóxicos`,
 `**Lei 14.785/2023** (revogou a Lei 7.802/1989). Registro centrado no **MAPA**; Anvisa e Ibama avaliam riscos.`],
[`Faixas de cor da classificação toxicológica (RDC 294/2019)`,
 `|Categoria|Cor
 |1 extremamente e 2 altamente tóxico|Vermelha
 |3 moderadamente tóxico|Amarela
 |4 pouco tóxico e 5 improvável|Azul
 |Não classificado|Verde`],
[`Embalagens vazias de agrotóxicos: quem faz o quê`,
 `- **Usuário**: tríplice lavagem (rígidas laváveis) e devolução em até **1 ano**, no local indicado na **nota fiscal**
 - **Revenda**: indica e mantém o local de recebimento
 - **Fabricante**: recolhe e dá a destinação final
 - **Flexíveis** e **pronto uso/UBV**: não são lavadas`],
[`Carência × reentrada × LMR`,
 `- **Carência**: última aplicação → colheita
 - **Reentrada**: aplicação → volta à área sem EPI
 - **LMR**: resíduo máximo permitido no alimento`],
[`APP de rios (Código Florestal)`,
 `|Largura do rio|APP
 |< 10 m|30 m
 |10–50 m|50 m
 |50–200 m|100 m
 |200–600 m|200 m
 |> 600 m|500 m`],
[`Código Estadual do Meio Ambiente do RS`,
 `**Lei 15.434/2020** (substituiu a 11.520/2000); criou a **LAC** (Licença Ambiental por Compromisso). Órgão estadual: **FEPAM**.`],
]);
A('esp', 17, [
[`Garantia da qualidade orgânica: três caminhos`,
 `- **Certificação por auditoria** (certificadora) — selo SisOrg
 - **SPG** (via OPAC, ex.: rede Ecovida) — selo SisOrg
 - **OCS**: só **agricultor familiar em venda direta**, sem selo`],
[`Níveis de transição agroecológica (Gliessman)`,
 `1. **Eficiência** (menos insumos)
 2. **Substituição** de insumos
 3. **Redesenho** do agroecossistema
 4. Reconexão produtor–consumidor
 5. Transformação do sistema alimentar`],
[`Controle de daninhas no arroz orgânico`,
 `**Pré-germinado** com manejo da lâmina, **marrecos-de-pequim**, **rizipiscicultura**, rotação e arranquio manual.`],
[`Aspecto × impacto ambiental (ISO 14001)`,
 `- **Aspecto**: elemento da atividade que interage com o ambiente (aplicar agrotóxico, captar água)
 - **Impacto**: a alteração resultante (contaminação, menor vazão)
 A norma segue o ciclo **PDCA**.`],
]);

/* ===================== Legislação ===================== */
A('leg', 1, [
[`Posse × exercício (LC 10.098)`,
 `- **Posse**: **15 dias** da nomeação, prorrogáveis por igual período a pedido
 - **Exercício**: **30 dias** da posse
 Nos dois casos, sem cumprimento → **nomeação tornada sem efeito**.`],
[`Formas de provimento (art. 10)`,
 `Nomeação, readaptação, reintegração, reversão, aproveitamento e recondução. **Promoção não é** forma de provimento.`],
[`Estágio probatório (LC 10.098)`,
 `**3 anos**; 5 requisitos: **disciplina, eficiência, responsabilidade, produtividade e assiduidade**; aferição em até **32 meses**; **5 dias** para defesa; afastamentos **suspendem** a contagem.`],
[`Vacância (art. 55)`,
 `Exoneração, demissão, **readaptação**, aposentadoria, **recondução** e falecimento.`],
[`Concurso na LC 10.098: validade e títulos`,
 `- Validade: até **2 anos**, prorrogável **uma vez** por igual período
 - Títulos: no máximo **25%** dos pontos`],
[`Serviço extraordinário × noturno`,
 `- Extra: autorizado pelo **Governador**, até **25%** da carga diária
 - Noturno: **22h às 5h**, hora de **52 min 30 s**`],
]);
A('leg', 2, [
[`Afastamentos do art. 64: prazos`,
 `- Casamento: até **8 dias**
 - Falecimento (nojo): até **8 dias**
 - Doação de sangue: **1 dia por mês**`],
[`Férias na LC 10.098`,
 `**30 dias**; 12 meses para o primeiro período; até **3 períodos** (a pedido); adicional de **1/3**.`],
[`Gratificação natalina`,
 `1/12 da remuneração por mês (15 dias ou mais contam como mês), paga até **20 de dezembro**.`],
[`Direito de petição: prazos`,
 `- Reconsideração e recurso: **30 dias** da ciência
 - Prescrição do direito de requerer: **5 anos** (demissão, cassação, interesse patrimonial) × **120 dias** (demais casos)`],
]);
A('leg', 3, [
[`Penalidades do art. 187`,
 `Repreensão, suspensão, multa, demissão, cassação de disponibilidade, cassação de aposentadoria e destituição de cargo em comissão ou função gratificada.`],
[`Suspensão e multa`,
 `Suspensão de até **90 dias**; pode ser convertida em **multa de 50%** por dia de remuneração, com o servidor em serviço.`],
[`Abandono × ausências (demissão)`,
 `- **Abandono**: mais de **30 faltas consecutivas**
 - **Ausências**: mais de **60 dias intercalados** em um ano`],
[`Prescrição disciplinar (art. 197)`,
 `- **12 meses**: repreensão
 - **24 meses**: suspensão, multa e demissão por abandono ou ausências
 - **5 anos**: demissão, cassações e destituição`],
[`Sindicância × PAD`,
 `- **Sindicância**: até repreensão, suspensão de até 30 dias ou multa; **30 dias**
 - **PAD**: suspensão > 30 dias, demissão, cassação; comissão de **3** estáveis; **60 + 60** dias; defesa em **10 dias**; julgamento em **30 dias**`],
[`Acumulação ilegal verificada`,
 `O servidor tem **30 dias** para optar.`],
]);
A('leg', 4, [
[`Finalidade do IRGA (Lei 13.697/2011, art. 3º)`,
 `Promover o **desenvolvimento sustentável do setor orizícola** do RS pela geração e difusão de conhecimentos, informações e tecnologias, e propor políticas de interesse setorial e do consumidor.`],
[`Diretoria Executiva do IRGA`,
 `Presidente, Diretor-Administrativo, Diretor-Técnico e Diretor-Comercial — **livre nomeação pelo Governador**. O Presidente dá **posse aos servidores** e pode **vetar** resoluções (efeito suspensivo, recurso ao Governador).`],
[`Conselho Deliberativo do IRGA: números`,
 `- Município com **200 mil sacos/ano** elege 1 representante (**2 suplentes**, quórum de **20%**)
 - **4** representantes do comércio e da indústria e **2** da FEARROZ (cooperativas)
 - Mandato de **3 anos**, com reeleição
 - Perde o mandato com **3 faltas** seguidas sem justificativa`],
[`Comissão de Controle do IRGA`,
 `Um representante de cada Secretaria — **Planejamento, Fazenda e Agricultura**; renovada anualmente em **1/3**.`],
[`Taxa CDO`,
 `Taxa de **Cooperação e Defesa da Orizicultura**: por saco de 50 kg de arroz em casca, recolhida pelas **indústrias** (substituição tributária). Financia o IRGA.`],
[`Lei 13.930/2012: cargo, carreira, grau e nível`,
 `- **Cargo**: atribuições e responsabilidades de **um servidor**
 - **Carreira**: cargos da **mesma denominação**, pela natureza e grau de conhecimento
 - **Grau**: posição na categoria (1º por concurso; os demais por **promoção**)
 - **Nível**: estágio alcançado por **progressão**`],
[`Carreiras do IRGA (Lei 16.165/2024)`,
 `**Especialista em Orizicultura** e **Analista Administrativo** (superior); **Técnico em Orizicultura** (médio técnico); **Assistente Administrativo** (médio). **6 graus (A–F) × 3 níveis (I–III)**.`],
[`Promoção × progressão no IRGA: interstícios`,
 `- **Promoção** (grau → grau): **4 anos** em A e B; **5 anos** em C, D e E; antiguidade e merecimento alternados
 - **Progressão** (nível → nível): **2 anos** em A e B; **3 anos** em C a F; avaliação anual de desempenho`],
[`Jornada no IRGA (Lei 13.930, art. 12)`,
 `**40 h semanais**; a pedido e com anuência da **Diretoria Executiva**, **30 ou 20 h**, com redução proporcional dos vencimentos.`],
[`Gratificação de Acompanhamento da Taxa CDO`,
 `**R$ 1.122,00** por mês, para até **4 servidores**; incorpora-se à aposentadoria após **5 anos consecutivos ou 10 intercalados**.`],
]);
A('leg', 5, [
[`Decreto 45.746/2008: o que institui`,
 `Código de Conduta da **Alta Administração** (Anexo I), Código de Ética dos **Servidores** do Executivo (Anexo II) e a **Comissão de Ética Pública**, vinculada ao Gabinete do Governador.`],
[`Conflito de interesses`,
 `Situação em que um **interesse privado** pode influenciar indevidamente o desempenho da **função pública**.`],
[`Comissão de Ética Pública (Decreto 45.746): composição`,
 `**5 cidadãos** designados pelo **Governador**; mandato de **2 anos**, **uma recondução**; sem remuneração; Presidente eleito entre os membros, com **voto de qualidade**.`],
[`Princípios da Comissão de Ética Pública (art. 6º)`,
 `Legalidade, impessoalidade, moralidade e probidade + proteção da **honra e imagem** do investigado + **preservação da identidade do denunciante** + **autonomia e imparcialidade**.`],
[`Processo na Comissão de Ética: prazos`,
 `Instaurado pelo **Presidente da Comissão**; defesa escrita em **15 dias**; **10 dias** sobre documentos novos; decisão pela **maioria**.`],
[`Sanções do Código de Conduta da Alta Administração`,
 `**Advertência** (agente no cargo) e **censura ética** (quem já deixou o cargo).`],
[`Quarentena da alta administração`,
 `**12 meses** após deixar o cargo: não atua em processo que decidiu, não presta consultoria com informação interna, não representa interesse privado no órgão que dirigiu.`],
[`Presentes na alta administração: exceções`,
 `Vedados presentes de interessados, **salvo** de outras autoridades (cortesia, propaganda ou promoção) ou de **pequeno valor**.`],
]);
A('leg', 6, [
[`Formas de violência (Lei Maria da Penha, art. 7º)`,
 `**Física, psicológica, sexual, patrimonial e moral** (moral = calúnia, difamação ou injúria).`],
[`Medida protetiva: prazos`,
 `Juiz decide em **48 h**; afastamento do lar pelo delegado ou policial → juiz comunicado em **24 h** e decide em **24 h**.`],
[`Descumprir medida protetiva`,
 `Crime do **art. 24-A**: reclusão de **2 a 5 anos** e multa (Lei 14.994/2024).`],
[`O que não se aplica na Lei Maria da Penha`,
 `- **Lei 9.099/1995** (sem transação penal nem suspensão condicional) — art. 41
 - **Cesta básica**, prestação pecuniária ou **multa isolada** — art. 17`],
[`Lesão corporal na Lei Maria da Penha: tipo de ação`,
 `**Pública incondicionada** (STF, ADI 4.424; Súmula 542 do STJ).`],
]);
A('leg', 7, [
[`População negra (Lei 12.288/2010)`,
 `Pessoas que se autodeclaram **pretas e pardas**, conforme o quesito cor ou raça do IBGE.`],
[`Capoeira no Estatuto da Igualdade Racial`,
 `Reconhecida como **desporto de criação nacional**.`],
[`SINAPIR`,
 `**Sistema Nacional de Promoção da Igualdade Racial**: organiza as políticas dos três entes.`],
[`Cotas raciais nos concursos do RS`,
 `**Lei 14.147/2012**: reserva para negros e pardos em percentual equivalente à representação na população do Estado; autodeclaração verificada antes da posse.`],
[`Negro no Estatuto Estadual (Lei RS 13.694/2011)`,
 `Quem se declare **expressamente** negro, **pardo**, mestiço de ascendência africana ou por expressão equivalente.`],
[`Quesito raça nos registros (Lei RS 13.694, art. 18)`,
 `**Obrigatório**, por **autoclassificação**, em todos os registros administrativos de empregadores e trabalhadores, públicos e privados.`],
[`Lei RS 13.694/2011: nome e vigência`,
 `Estatuto Estadual da Igualdade Racial **e de Combate à Intolerância Religiosa**; vigência **120 dias** após a publicação.`],
]);

/* ===================== Informática ===================== */
A('inf', 1, [
[`Arrastar arquivo no Windows: copia ou move?`,
 `- **Mesma unidade**: **move**
 - **Outra unidade**: **copia**
 - **Ctrl** força copiar; **Shift** força mover; **Alt** cria atalho`],
[`Shift + Delete`,
 `Exclui **definitivamente**, sem passar pela Lixeira.`],
[`Caracteres proibidos em nomes de arquivo (Windows)`,
 `Barra invertida, barra, dois-pontos, asterisco, ponto de interrogação, aspas, sinal de menor, sinal de maior e barra vertical.`],
[`Atalhos do Windows mais cobrados`,
 `- **Win + E**: Explorador de Arquivos
 - **Win + D**: área de trabalho
 - **Win + L**: bloquear
 - **Alt + Tab**: alternar janelas
 - **F2**: renomear`],
]);
A('inf', 2, [
[`Word em português: negrito, itálico, sublinhado e salvar`,
 `**Ctrl+N** negrito · **Ctrl+I** itálico · **Ctrl+S** sublinhado · **Ctrl+B** salvar`],
[`Writer: negrito, itálico, sublinhado e salvar`,
 `**Ctrl+B** negrito · **Ctrl+I** itálico · **Ctrl+U** sublinhado · **Ctrl+S** salvar`],
]);
A('inf', 3, [
[`Referência absoluta × relativa × mista`,
 `- **A1**: relativa (muda ao copiar)
 - **$A$1**: absoluta
 - **$A1** / **A$1**: mista (trava só a coluna / só a linha)`],
[`Outra planilha: Excel × Calc`,
 `- Excel: **Plan2!A1**
 - Calc: **Planilha2.A1** (ou $Planilha2.A1)`],
[`Erros comuns de fórmula`,
 `- **#DIV/0!**: divisão por zero
 - **#NOME?**: nome de função errado
 - **#REF!**: referência inválida
 - **#VALOR!**: tipo de dado errado`],
]);
A('inf', 4, [
[`Cc × Cco`,
 `- **Cc**: cópia visível a todos
 - **Cco**: cópia **oculta** — os demais não veem esse destinatário`],
[`SMTP × POP3 × IMAP`,
 `- **SMTP**: **envio**
 - **POP3**: recebe e normalmente **baixa** as mensagens
 - **IMAP**: mantém **sincronizado** no servidor`],
]);
A('inf', 5, [
[`Phishing × pharming`,
 `- **Phishing**: mensagem falsa que induz a vítima a entregar dados
 - **Pharming**: redireciona o endereço verdadeiro para um site falso (envenenamento de DNS)`],
[`Backup completo × incremental × diferencial`,
 `- **Completo**: tudo
 - **Incremental**: o que mudou desde o **último backup de qualquer tipo**
 - **Diferencial**: o que mudou desde o **último completo**`],
[`Regra 3-2-1 de backup`,
 `**3** cópias, em **2** mídias diferentes, **1** fora do local.`],
[`SaaS × PaaS × IaaS`,
 `- **SaaS**: software pronto (webmail, Office online)
 - **PaaS**: plataforma para desenvolver e hospedar aplicações
 - **IaaS**: infraestrutura (máquinas virtuais, armazenamento)`],
]);

  /* ===================== método: prioridades, quadros e fichas ===================== */
  var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
  M.prioTxt = {
    'muito alta': 'Maior investimento: a planta e o manejo da lavoura de arroz irrigado — fenologia, adubação, sistemas de cultivo, água, plantas daninhas, doenças e pragas.',
    'alta': 'Solos de várzea, pós-colheita, sementes, rotação, extensão rural e experimentação.',
    'intermediária': 'IRGA e setor, engenharia rural, agrotóxicos e ambiente, orgânicos. Não é para ignorar: é a ordem de aprofundamento.'
  };
  [[2, 4, 5, 6, 7, 8, 9], 'muito alta', [3, 10, 11, 12, 13, 14], 'alta', [1, 15, 16, 17], 'intermediária'].forEach(function (x, i, a) {
    if (i % 2) return; x.forEach(function (n) { M.prio['esp:' + n] = a[i + 1]; });
  });
  M.prioNota = 'Na prova de 2013 eram 35 questões de Específicos: dentro de cada tópico, comece pelas recomendações da SOSBAI.';

  M.cmp = {
    'esp:2': [
      ['R0 × R2 × R4', '**R0** = iniciação da panícula (hora do último N); **R2** = colar da folha bandeira, emborrachamento (microsporogênese, sensível ao **frio**); **R4** = **antese**.'],
      ['Fase vegetativa × reprodutiva × maturação', 'A **vegetativa** é a que varia entre cultivares (define o ciclo precoce, médio ou tardio); a **reprodutiva** (~30–35 dias) e a de **maturação** (~30–40 dias) variam pouco.']],
    'esp:3': [
      ['Planossolo × Gleissolo', '**Planossolo**: B plânico, com **mudança textural abrupta** e lençol suspenso. **Gleissolo**: horizonte **glei** (cores de redução) por saturação com água.'],
      ['Nitrificação × desnitrificação', '**Nitrificação**: NH₄⁺ → NO₃⁻, na camada **oxidada** (com O₂). **Desnitrificação**: NO₃⁻ → N₂/N₂O, na camada **reduzida** (sem O₂) — perda de N.'],
      ['Toxidez por ferro × toxidez por alumínio', 'No solo **alagado**, o problema é o **Fe²⁺** (sobe com a redução); o **Al** precipita porque o pH sobe. Ao drenar o solo ácido para soja e milho, o **Al** volta a ser o problema.']],
    'esp:4': [
      ['PN × RE × PRNT', '**PN**: poder de neutralização (químico, equivalente CaCO₃). **RE**: reatividade (física, pela granulometria). **PRNT = PN × RE ÷ 100**.'],
      ['Calcário × gesso', 'O **calcário corrige a acidez** (eleva o pH, neutraliza o Al). O **gesso não corrige o pH**: fornece Ca e S e reduz a atividade do Al em subsuperfície.'],
      ['N em solo seco × N na lâmina de água', '**Solo seco + entrada da água logo depois**: a água incorpora a ureia, que fica como amônio. **Na lâmina** ou em solo úmido sem inundação: perdas por **volatilização** (e, se nitrificar antes do alagamento, por **desnitrificação**).']],
    'esp:5': [
      ['Cultivo mínimo × plantio direto', '**Cultivo mínimo**: o solo **é preparado**, mas com antecedência; a cobertura que se forma é dessecada e a semeadura é feita sem novo preparo. **Plantio direto**: **não há preparo** do solo.'],
      ['Pré-germinado × transplante', '**Pré-germinado**: sementes pré-germinadas lançadas sobre a lâmina em solo preparado com água. **Transplante**: mudas produzidas em bandejas e transplantadas.'],
      ['Convencional × Clearfield × híbrida', '**Convencional**: linha pura; pode reservar semente. **Clearfield**: tolerante às imidazolinonas por **mutação** (não é transgênica). **Híbrida**: heterose; semente comprada a cada safra.']],
    'esp:6': [
      ['Início × supressão da irrigação', '**Início**: **V3–V4**, depois do N em solo seco e dos herbicidas de pós. **Supressão**: na **maturação** (a partir de R7), nunca na floração.'],
      ['Outorga × licenciamento', '**Outorga**: direito de **uso da água** (órgão de recursos hídricos; SIOUT; ANA nos rios da União). **Licenciamento**: autorização **ambiental** da atividade ou da barragem (FEPAM ou município).']],
    'esp:7': [
      ['Resistência × tolerância', '**Resistência**: população que **era controlada** e passou a sobreviver à dose recomendada (herdável, selecionada pelo uso repetido). **Tolerância**: característica **natural** da espécie.'],
      ['Resistência cruzada × múltipla', '**Cruzada**: a vários herbicidas do **mesmo mecanismo**. **Múltipla**: a herbicidas de **mecanismos diferentes**.'],
      ['Contato × sistêmico', '**Contato**: age onde atinge (FSI, PROTOX) — exige boa cobertura, gotas finas. **Sistêmico**: translocado até os meristemas (ALS, ACCase, EPSPS, auxinas).']],
    'esp:8': [
      ['Sinal × sintoma', '**Sinal**: estrutura do **patógeno** visível (esporos, micélio, escleródios). **Sintoma**: **reação da planta** (mancha, necrose, murcha).'],
      ['Necrose × podridão', '**Necrose**: escurecimento por **morte de células**. **Podridão**: **desintegração de tecidos** pela ação enzimática do patógeno.'],
      ['Brusone × mancha-parda', '**Brusone**: lesões elípticas com centro cinza; favorecida por **excesso de N** e falta de água; ataca o pescoço. **Mancha-parda**: manchas ovais marrons; ligada a **solo pobre** e falta de K.']],
    'esp:9': [
      ['Nível de dano econômico × nível de controle', '**NDE**: densidade em que o prejuízo **iguala o custo** do controle. **NC**: densidade **menor**, em que se age para a praga não chegar ao NDE.'],
      ['Percevejo-do-colmo × percevejo-do-grão', '**Colmo** (*Tibraca*): coração morto e panícula branca. **Grão** (*Oebalus*): grãos chochos e manchados.'],
      ['Antibiose × antixenose', '**Antibiose**: a planta **prejudica a biologia** do inseto. **Antixenose**: o inseto **evita** a planta.']],
    'esp:10': [
      ['Classe × tipo', '**Classe**: **formato** do grão (longo fino, longo, médio, curto, misturado). **Tipo** (1 a 5): **defeitos**.'],
      ['Arroz integral × polido × parboilizado', '**Integral**: só descascado. **Polido**: descascado e polido (sem farelo). **Parboilizado**: tratado com água quente e vapor **antes** do descascamento.']],
    'esp:11': [
      ['Proteção × registro de cultivar', '**Proteção** (Lei 9.456; SNPC): direito do obtentor; exige **novidade + DHE**; 15 ou 18 anos. **Registro** (RNC): habilita produção e comércio; exige **VCU**.'],
      ['Semente certificada × S1/S2', '**C1 e C2**: produzidas **sob certificação**. **S1 e S2**: produzidas **fora** do processo de certificação, sob responsabilidade do produtor inscrito no RENASEM.']],
    'esp:13': [
      ['Difusionismo × comunicação dialógica', '**Difusionismo**: o técnico **transfere** a tecnologia pronta (Rogers). **Freire**: técnico e agricultor **constroem juntos** o conhecimento (diálogo).'],
      ['Demonstração de método × de resultado', '**Método**: ensina **como fazer** (ex.: regular o pulverizador). **Resultado**: mostra o **efeito** de uma prática comparada à tradicional.']],
    'esp:14': [
      ['DIC × DBC', '**DIC**: condições **homogêneas**; resíduo t(r − 1). **DBC**: heterogeneidade controlada por **blocos**; resíduo (t − 1)(b − 1).'],
      ['Erro tipo I × tipo II', '**Tipo I**: rejeitar H₀ **verdadeira** (ver diferença que não existe; α). **Tipo II**: **não** rejeitar H₀ **falsa**.']],
    'esp:15': [
      ['Gota fina × gota grossa', '**Fina**: melhor cobertura (contato), mas **deriva** e evapora. **Grossa**: menos deriva (sistêmicos); pontas com **indução de ar**.'],
      ['Ângulo da ponta × altura da barra', 'Ângulo **maior** (110°) → barra **mais baixa**; ângulo **menor** (80°) → barra mais alta.']],
    'esp:16': [
      ['Carência × reentrada', '**Carência**: última aplicação → **colheita**. **Reentrada**: aplicação → **volta de pessoas** à área sem EPI.'],
      ['Classificação toxicológica × ambiental', '**Toxicológica** (Anvisa): categorias 1 a 5, cores no rótulo. **Ambiental** (Ibama): classes I a IV de periculosidade ambiental.']],
    'esp:17': [
      ['Certificação × SPG × OCS', '**Certificação** (auditoria) e **SPG** (OPAC) dão o **selo SisOrg**. **OCS**: só agricultor familiar em **venda direta**, sem selo.'],
      ['Aspecto × impacto ambiental', '**Aspecto**: o que a atividade **faz** que interage com o ambiente. **Impacto**: a **alteração** ambiental resultante.']],
    'leg:1': [
      ['Posse × exercício', '**Posse**: 15 dias da nomeação (+15 a pedido). **Exercício**: 30 dias da posse. Em ambos, sem cumprimento: **nomeação tornada sem efeito** (não é exoneração).'],
      ['Reintegração × reversão × recondução', '**Reintegração**: volta do **demitido** (demissão invalidada). **Reversão**: volta do **aposentado** por invalidez. **Recondução**: volta do **estável** ao cargo anterior (estágio insatisfatório no novo cargo ou reintegração do antigo ocupante).'],
      ['Remoção × redistribuição', '**Remoção**: desloca o **servidor**, com ou sem mudança de sede. **Redistribuição**: desloca **o cargo** para outro quadro do mesmo Poder.']],
    'leg:3': [
      ['Exoneração × demissão', '**Exoneração**: a pedido ou de ofício (comissão, estágio insatisfatório) — **não é pena**. **Demissão**: **pena** disciplinar.'],
      ['Abandono × ausências', '**Abandono**: mais de **30 faltas consecutivas**. **Ausências**: mais de **60 dias intercalados** em um ano.'],
      ['Sindicância × PAD', '**Sindicância**: faltas leves (até suspensão de 30 dias); 30 dias. **PAD**: suspensão > 30 dias, demissão e cassação; comissão de 3; 60 + 60 dias.']],
    'leg:4': [
      ['Promoção × progressão (Lei 13.930)', '**Promoção**: de um **grau** para o seguinte, por antiguidade e merecimento alternados; 4 anos (A, B) ou 5 anos (C a E). **Progressão**: de um **nível** para o seguinte, no mesmo grau, por avaliação anual; 2 anos (A, B) ou 3 anos (C a F).']],
    'leg:5': [
      ['Código de Conduta × Código de Ética', '**Conduta** (Anexo I): **alta administração** (Secretários, Adjuntos, dirigentes); sanções **advertência** e **censura ética**; quarentena de 12 meses. **Ética** (Anexo II): **todos os servidores** do Executivo; deveres e vedações, avaliados pela Comissão.'],
      ['Advertência × censura ética', '**Advertência**: agente **no exercício** do cargo. **Censura ética**: agente que **já deixou** o cargo.']],
    'leg:6': [
      ['Violência moral × patrimonial', '**Moral**: calúnia, difamação ou injúria. **Patrimonial**: reter, subtrair ou destruir objetos, documentos, bens e recursos.']],
    'leg:7': [
      ['Negro: lei federal × lei estadual', '**Lei 12.288/2010**: população negra = **pretos e pardos**, pelo quesito do IBGE. **Lei RS 13.694/2011**: quem se declare **expressamente** negro, pardo ou mestiço de ascendência africana.']]
  };

  var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
  M.ficha = {
    'leg:1': Fi('LC 10.098/1994 — ingresso e vida funcional',
      'A **chefia imediata** dá exercício; o **Governador** autoriza o serviço extraordinário; no IRGA, o **Presidente dá posse** aos nomeados. Comissão de avaliação do estágio: **3** servidores estáveis.',
      'Posse **15 + 15** dias; exercício **30** dias; estágio **3 anos**, aferição em **32 meses**, defesa em **5 dias**; validade do concurso **2 + 2** anos; títulos **≤ 25%**; extra **≤ 25%** da carga diária; redução de jornada **25% a 50%**; hora noturna **52′30″** (22h–5h); readaptação com estágio experimental de **90 dias**; aproveitamento: exercício em **30 dias**.',
      'Promoção **não** é provimento. Afastamentos **suspendem** o estágio. Reversão vedada acima de **70 anos**. Teletrabalho só com controle de produtividade, metas e atribuições que não exijam presença.',
      'Sem posse ou sem exercício no prazo: **nomeação tornada sem efeito**. Estágio insatisfatório: **exoneração** (ou recondução, se já estável).',
      'Posse (15) × exercício (30); "tornada sem efeito" × "exoneração"; 32 meses × 3 anos; promoção (não é provimento) × readaptação (é).'),
    'leg:2': Fi('LC 10.098/1994 — direitos e vantagens',
      'Diárias para deslocamento **eventual**; ajuda de custo para mudança **permanente** de sede. Licença para interesses particulares só para o **estável**.',
      'Casamento e nojo: **8 dias**; doação de sangue: **1 dia/mês**; férias: **30 dias**, até **3 períodos**, **+1/3**; 13º até **20/12**; gestante e adotante **180 dias**; paternidade **30 dias**; interesses particulares até **2 anos**; recurso **30 dias**; direito de requerer: **5 anos** × **120 dias**.',
      'Avanços e adicionais foram alterados pela **LC 15.450/2020**: confira o texto compilado.',
      'Diárias recebidas sem a viagem são **devolvidas**.',
      '8 dias (casamento) × 1 dia/mês (sangue); 5 anos (demissão, patrimonial) × 120 dias (demais).'),
    'leg:3': Fi('LC 10.098/1994 — regime disciplinar',
      'Governador: qualquer pena. Secretários e **dirigentes de autarquias** (o Presidente do IRGA): suspensão ou multa até **30 dias**. Titulares de órgãos subordinados: até **10 dias**. Supervisão: até **5 dias**. Demais chefias: **repreensão**.',
      'Suspensão até **90 dias**; multa de **50%**; abandono > **30** faltas consecutivas; ausências > **60** intercaladas/ano; prescrição **12 meses / 24 meses / 5 anos**; sindicância **30 dias**; PAD **60 + 60**; afastamento preventivo **60 + 60**; defesa **10 dias**; relatório **10 dias**; julgamento **30 dias**; revisão: comissão em **60 dias**; acumulação: **30 dias** para optar.',
      'Gerir empresa é proibido, **exceto** como acionista, cotista ou comanditário; dirigir **cooperativa** e entidade de classe é permitido. Procurador junto a repartição: só para benefícios de parentes até o 2º grau e do cônjuge.',
      'Repreensão, suspensão, multa, demissão, cassação de disponibilidade e de aposentadoria, destituição de cargo em comissão ou FG.',
      'Repreensão prescreve em **12 meses** (o texto antigo dizia 6); abandono (**consecutivas**) × ausências (**intercaladas**); instauração do processo **interrompe** a prescrição.'),
    'leg:4': Fi('Lei 13.697/2011 e Lei 13.930/2012 — IRGA e quadro de pessoal',
      'Autarquia vinculada à **Secretaria da Agricultura**; sede em Porto Alegre. Diretoria (4 membros, nomeados pelo **Governador**); Conselho Deliberativo; Comissão de Controle (**Planejamento, Fazenda e Agricultura**). Servidores regidos pela **LC 10.098** (art. 19).',
      'Conselho: **200 mil sacos/ano** por município, **2 suplentes**, quórum de **20%**, **4** do comércio e da indústria + **2** da FEARROZ, mandato de **3 anos**, perde o mandato com **3 faltas** seguidas; Comissão de Controle renovada em **1/3** ao ano. Quadro de pessoal: **6 graus × 3 níveis**; promoção **4/5 anos**; progressão **2/3 anos**; **40 h** (redutível a 30 ou 20 h); gratificação da CDO **R$ 1.122** para até **4** servidores.',
      'O veto do Presidente tem **efeito suspensivo** e cabe **recurso ao Governador**.',
      '—',
      'Taxa **CDO** (cooperação e defesa) — por saco de 50 kg, recolhida pelas **indústrias**. Cargo × carreira × grau × nível (art. 3º da Lei 13.930). Promoção (grau) × progressão (nível). Autarquia **estadual** com quadro **próprio**, representada pelo **Presidente**.'),
    'leg:5': Fi('Decreto 45.746/2008 — Códigos de Conduta e de Ética',
      'Comissão de Ética Pública no **Gabinete do Governador**: responde a consultas do Governador e dos Secretários, sugere aperfeiçoamentos, **interpreta** os códigos e decide **casos omissos**, apura condutas da **alta administração**.',
      '**5** membros, mandato de **2 anos** (uma recondução); defesa em **15 dias**; **10 dias** para documentos novos; quarentena de **12 meses**; dar publicidade a participação de **5%** ou mais em empresa com interesse no Estado.',
      'Presentes permitidos: de outras autoridades (cortesia, propaganda, promoção) ou de **pequeno valor**. Procedimentos **podem ser sigilosos**, mas o investigado tem **acesso** ao expediente.',
      '**Advertência** (no cargo) e **censura ética** (fora do cargo); a Comissão pode **sugerir** exoneração ad nutum e enviar ao TCE e ao MP. Sanções disciplinares continuam na LC 10.098.',
      'Preservação (não publicidade) da identidade do **denunciante**; "Gabinete do Governador" (não Casa Civil); número correto **45.746** (a prova de 2013 escreveu 45.476).'),
    'leg:6': Fi('Lei 11.340/2006 — Maria da Penha',
      'Juiz (medidas protetivas); delegado (afastamento do lar, se o município não é sede de comarca); policial (se não há delegado disponível). Juizados de Violência Doméstica: competência **cível e criminal**.',
      'Decisão sobre medida protetiva em **48 h**; comunicação e decisão do juiz em **24 h** (art. 12-C); descumprimento: **2 a 5 anos** (art. 24-A).',
      'Medidas protetivas **independem** de tipificação penal, inquérito, ação ou boletim de ocorrência. Aplica-se **independentemente da orientação sexual** e da motivação.',
      'Sem Lei 9.099 (art. 41); sem cesta básica ou multa isolada (art. 17); cabe **prisão preventiva** em qualquer fase.',
      'Renúncia à representação: só **perante o juiz**, em audiência, **antes do recebimento** da denúncia. Lesão corporal: **pública incondicionada**.'),
    'leg:7': Fi('Lei 12.288/2010, Lei RS 13.694/2011 e Lei RS 14.147/2012',
      'SINAPIR organiza as políticas dos três entes. Escolas de ensino fundamental e médio, públicas e privadas: história da África e da população negra.',
      'Cotas nos concursos do RS: percentual **equivalente à representação** de negros e pardos na população do Estado. Lei 13.694: cargos públicos **proporcionais** à parcela negra da população; publicidade oficial com artistas negros na proporção do **censo do IBGE**; vigência em **120 dias**.',
      'Autodeclaração verificada **antes da posse**.',
      'Falsidade na autodeclaração: **anulação** da inscrição e dos atos seguintes.',
      'População negra = **pretos + pardos** (autodeclaração, critério do IBGE). Capoeira = **desporto de criação nacional**. Quesito raça nos registros (Lei 13.694, art. 18): **obrigatório**, não facultativo.')
  };

  Object.keys(M.cmp).forEach(function (k) {
    var p = k.split(':');
    M.cmp[k].forEach(function (c) { F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
  });
})();
