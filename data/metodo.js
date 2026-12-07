/* Método de estudo: prioridades de Agronomia, quadros comparativos ("pares de confusão"),
   fichas de legislação e a árvore de decisão da LC 140.
   Fica fora do texto dos tópicos para não deslocar o marca-texto e os desenhos já feitos.
   Os pares também viram flashcards (baralho "Pares de confusão"). Marcação: **negrito**. */
(function () {
  var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };

  /* ----- prioridade de aprofundamento (Agronomia) ----- */
  M.prioTxt = {
    'muito alta': 'Maior investimento: Ciência do Solo e conservação do solo e da água.',
    'alta': 'Licenciamento e AIA, recuperação de áreas degradadas, agrotóxicos, MIP e geoprocessamento.',
    'intermediária': 'Agroecologia e PSA, efluentes, perícias e viabilidade. Não é para ignorar: é a ordem de aprofundamento.'
  };
  [[2, 3, 4, 5, 6], 'muito alta', [1, 7, 9, 14, 10, 8], 'alta', [12, 11, 13], 'intermediária'].forEach(function (x, i, a) {
    if (i % 2) return; x.forEach(function (n) { M.prio['esp:' + n] = a[i + 1]; });
  });
  M.prioNota = 'Inventário florestal (dentro do Esp. 1) e fitogeografia (dentro do Esp. 7) ficam por último nesses tópicos.';

  /* ----- quadros comparativos: [par, diferença que precisa dominar] ----- */
  M.cmp = {
    'esp:2': [
      ['Fatores × processos × feições', 'Fatores (clima, organismos, relevo, material de origem e tempo) são as **condições**; processos (adição, perda, translocação e transformação) são **o que acontece** no perfil; feições (cor, estrutura, cerosidade, transição) são **o que se vê** no campo.'],
      ['Eluviação × iluviação', 'Eluviação é a **saída** de material de um horizonte (forma o E, claro e empobrecido); iluviação é a **chegada e o acúmulo** em outro (forma o B textural ou o B espódico).'],
      ['Argiluviação × podzolização', 'Argiluviação: migra **argila** do A/E para o B → **B textural** (Argissolos, Luvissolos). Podzolização: migram **complexos de MO com Al (e Fe)** → E álbico + **B espódico** (Espodossolos das restingas).'],
      ['Latolização × gleização', 'Latolização: intemperismo intenso, perda de sílica e bases, concentração de óxidos de Fe e Al e caulinita, em solo **bem drenado** (Latossolos). Gleização: **redução do ferro** em solo saturado, sem O₂ → cores cinzentas, azuladas ou esverdeadas (Gleissolos).'],
      ['Horizonte O × horizonte H', 'Os dois são orgânicos: **O** em ambiente de drenagem livre; **H** em ambiente saturado com água.'],
      ['Plintita × petroplintita', 'Plintita: mistura de argila rica em Fe e pobre em carbono que **ainda não endureceu**; petroplintita: plintita **endurecida irreversivelmente** por ciclos de umedecimento e secagem.']],
    'esp:3': [
      ['Argissolo × Nitossolo', '**B textural** (gradiente textural: o B é bem mais argiloso que o A) × **B nítico** (argila ≥ 350 g/kg já no A, pequeno ou nenhum gradiente, blocos com cerosidade e superfícies brilhantes; derivado de basalto).'],
      ['Latossolo × Cambissolo', '**B latossólico** (≥ 50 cm, muito intemperizado, CTC < 17 cmolc/kg de argila, quase sem minerais primários alteráveis) × **B incipiente** (pouco desenvolvido, ainda com minerais primários e fragmentos da rocha).'],
      ['A chernozêmico × A proeminente', 'Mesma cor escura, espessura e estrutura; muda a saturação por bases: **V ≥ 65%** (chernozêmico) × **V < 65%** (proeminente).'],
      ['Chernossolo × Luvissolo', 'Os dois têm argila de atividade alta e V alta. O **Chernossolo** tem **A chernozêmico**; o **Luvissolo** tem **B textural** sob um A que não é chernozêmico (ou sob E).'],
      ['Eutrófico × distrófico × alumínico', '**V ≥ 50%** (eutrófico) × **V < 50%** (distrófico) × **Al³⁺ ≥ 4 cmolc/kg com m ≥ 50% e/ou V < 50%** (caráter alumínico).'],
      ['Ta × Tb', 'Atividade da argila **≥ 27 cmolc/kg de argila** (alta) × **< 27** (baixa). Ta com V alta: Chernossolos, Luvissolos e muitos Vertissolos. Tb: Latossolos e a maioria dos Argissolos e Nitossolos.'],
      ['Gleissolo × Planossolo', '**Gleissolo**: horizonte **glei** (cores de redução por saturação) perto da superfície. **Planossolo**: **B plânico** — mudança textural abrupta, adensado, baixa permeabilidade.'],
      ['Neossolo Litólico × Regolítico', 'Os dois sem B diagnóstico: **Litólico** = A direto sobre a rocha (**A-R**), raso; **Regolítico** = A sobre C (**A-C**).']],
    'esp:4': [
      ['CTC efetiva (t) × CTC a pH 7 (T)', '**t = SB + Al³⁺** (cargas no pH atual do solo) × **T = SB + (H + Al)** (capacidade potencial, a pH 7).'],
      ['V% × m%', '**V = SB ÷ T × 100**: quanto da CTC a pH 7 está ocupado por bases. **m = Al ÷ (SB + Al) × 100**: quanto da CTC efetiva está ocupado por alumínio.'],
      ['Calagem × gessagem', 'O calcário **corrige a acidez** (eleva o pH e neutraliza o Al), mas é pouco móvel e age onde é incorporado. O gesso **não corrige o pH**: leva Ca e S em profundidade e reduz a atividade do Al em subsuperfície (AlSO₄⁺).'],
      ['Densidade do solo × densidade de partículas × porosidade', '**Ds** = massa seca ÷ volume total (inclui os poros; sobe com a compactação). **Dp** = massa ÷ volume só dos sólidos (≈ 2,65 g/cm³). **Porosidade** = 1 − Ds/Dp (fração de vazios).'],
      ['Umidade gravimétrica × volumétrica', '**Ug** = (massa úmida − massa seca) ÷ massa seca. **θ** = Ug × Ds (volume de água por volume de solo).'],
      ['Caulinita × esmectita', 'Caulinita: **1:1**, não expansiva, CTC baixa (1–15 cmolc/kg), típica de solos intemperizados. Esmectita: **2:1 expansiva**, CTC alta (80–150), contrai e expande (fendas dos Vertissolos).'],
      ['Acidez ativa × trocável × potencial', '**Ativa**: H⁺ na solução (é o pH). **Trocável**: Al³⁺. **Potencial**: H + Al.'],
      ['Nutriente móvel × imóvel na planta', '**Móvel** (N, P, K, Mg): sintoma nas folhas **velhas**. **Imóvel** (Ca, B, Fe, Zn, Cu, Mn): sintoma nas folhas **novas** e nos pontos de crescimento.']],
    'esp:5': [
      ['Aptidão agrícola × capacidade de uso', '**Aptidão** (Ramalho Filho e Beek): grupos 1 a 6, classes boa, regular, restrita e inapta, níveis de manejo A, B e C. **Capacidade de uso** (Lepsch): grupos A, B e C, classes I a VIII e subclasses pela limitação (e, s, a, c).'],
      ['Nível de manejo A × B × C', '**A**: primitivo, sem capital, trabalho braçal. **B**: pouco desenvolvido, modesta aplicação de capital, tração animal. **C**: desenvolvido, capital intensivo, motomecanização.'],
      ['Subclasses e × s × a × c', 'Natureza da limitação na capacidade de uso: **e** erosão, **s** solo, **a** excesso de água, **c** clima (ex.: IIIe).']],
    'esp:6': [
      ['Erosividade (R) × erodibilidade (K)', '**R**: capacidade da **chuva** de causar erosão (EI₃₀ — energia × intensidade máxima em 30 min). **K**: suscetibilidade do próprio **solo** (textura, MO, estrutura, permeabilidade).'],
      ['Fator C × fator P', '**C**: uso e manejo/cobertura (solo descoberto = 1; mata ≈ 0). **P**: práticas conservacionistas de suporte (plantio morro abaixo = 1).'],
      ['Terraço de infiltração × de drenagem', '**Infiltração**: em nível, extremidades fechadas, solos permeáveis. **Drenagem**: em desnível, leva o excesso a canais escoadouros vegetados, solos menos permeáveis.'],
      ['Erosão laminar × em sulcos × voçoroca', '**Laminar**: remoção uniforme, quase imperceptível — a mais danosa à fertilidade. **Sulcos**: pequenos canais. **Voçoroca**: grandes incisões que podem atingir o lençol freático.'],
      ['Poluição pontual × difusa', '**Pontual**: origem identificável (tubulação, lançamento de efluente). **Difusa**: origem espalhada pela bacia (escoamento de lavouras, pastagens e estradas) — controla-se com práticas de manejo na bacia.']],
    'esp:7': [
      ['Recuperação × restauração × reabilitação', '**Recuperação** (SNUC): condição não degradada, que pode ser diferente da original. **Restauração**: o mais próximo possível da original. **Reabilitação**: uso produtivo estável, não necessariamente o original.'],
      ['Sucessão primária × secundária', '**Primária**: onde nunca houve comunidade (rocha nua, dunas) — liquens e musgos iniciam o solo. **Secundária**: onde já houve (clareira, lavoura abandonada), com solo e banco de sementes — é mais rápida.'],
      ['Pioneiras × clímax', '**Pioneiras**: exigentes em luz, crescimento rápido, ciclo curto, sementes pequenas e numerosas (embaúba, bracatinga). **Clímax**: tolerantes à sombra, crescimento lento, sementes grandes (canelas, palmito-juçara, imbuia).'],
      ['Nucleação × plantio total', '**Nucleação**: núcleos de diversidade que irradiam a sucessão (poleiros, transposição de solo e de galharia, grupos de Anderson). **Plantio total**: área inteira com linhas de preenchimento (pioneiras) alternadas com linhas de diversidade.']],
    'esp:8': [
      ['Escala grande × escala pequena', '**Grande** = denominador pequeno = mais detalhe (1:2.000). **Pequena** = denominador grande = menos detalhe (1:100.000). Áreas variam com o quadrado da escala.'],
      ['Vetorial × matricial (raster)', '**Vetorial**: pontos, linhas e polígonos com tabela de atributos (limites precisos — APP, imóveis). **Raster**: grade de pixels com valores (imagens, MDE, declividade); resolução = tamanho do pixel.'],
      ['Azimute × rumo', '**Azimute**: 0° a 360° a partir do Norte, no sentido horário. **Rumo**: 0° a 90°, com o quadrante (ex.: N 45° E).'],
      ['PRODES × DETER', '**PRODES** (INPE): taxa **anual** de desmatamento por corte raso. **DETER** (INPE): **alertas quase diários** para a fiscalização.']],
    'esp:9': [
      ['Koc × Kow', '**Koc**: sorção ao carbono orgânico do solo — alto = fica retido e lixivia menos. **Kow**: partição octanol-água (lipofilicidade) — alto = tende à **bioacumulação**.'],
      ['Bioconcentração × bioacumulação × biomagnificação', '**Bioconcentração**: acúmulo a partir da **água** (BCF). **Bioacumulação**: por **todas as vias** (água, alimento, ar), acima da concentração do meio. **Biomagnificação**: aumento **ao longo da cadeia alimentar** (organoclorados).'],
      ['DT50 × GUS', '**DT₅₀**: meia-vida (persistência). **GUS** = log DT₅₀ × (4 − log Koc): > 2,8 provável lixiviador; < 1,8 não lixiviador; entre os dois, transição.'],
      ['Toxicidade aguda × crônica', '**Aguda**: exposição única ou curta — DL₅₀ e CL₅₀ (quanto **menor**, mais tóxico). **Crônica**: exposição prolongada a doses baixas — carcinogenicidade, mutagenicidade.'],
      ['Classificação toxicológica × ambiental', '**Toxicológica**: Anvisa, categorias 1 a 5 (GHS). **Ambiental**: Ibama, classes I a IV.']],
    'esp:10': [
      ['Nível de dano econômico × nível de controle', '**NDE**: menor densidade da praga que causa dano econômico (prejuízo = custo do controle). **NC** (nível de ação): densidade **abaixo do NDE** em que se deve agir para não chegar a ele.'],
      ['Liberação inoculativa × inundativa', '**Inoculativa**: poucos indivíduos, cedo, para o inimigo natural se **multiplicar** e controlar ao longo da safra. **Inundativa**: liberação **massal** para efeito rápido, como um "inseticida biológico", sem contar com o estabelecimento.'],
      ['Controle biológico clássico × aumentativo × conservativo', '**Clássico**: importar inimigo natural exótico contra praga exótica. **Aumentativo**: criação massal e liberações (inoculativas ou inundativas). **Conservativo**: proteger os inimigos naturais que já existem (refúgios, produtos seletivos).']],
    'esp:11': [
      ['DBO × DQO', '**DBO₅**: O₂ consumido por microrganismos para degradar a matéria orgânica **biodegradável** (5 dias, 20 °C). **DQO**: oxidação **química**, inclui o não biodegradável → **DQO ≥ DBO**.'],
      ['Tratamento primário × secundário × terciário', '**Primário**: sedimentação e flotação. **Secundário (biológico)**: lodos ativados, filtros biológicos, UASB, lagoas — remove a matéria orgânica dissolvida. **Terciário**: remoção de N e P e desinfecção.'],
      ['Nitrogênio × fósforo na eutrofização', 'Os dois enriquecem a água, mas o **P costuma ser o nutriente limitante em água doce** — controlar o P é a chave.']],
    'esp:1': [
      ['Medida mitigadora × compensatória', '**Mitigadora**: reduz a magnitude do impacto (drenagem e controle de erosão na obra, cortina vegetal, tratamento de efluentes). **Compensatória**: contrabalança o impacto **não mitigável** (compensação do art. 36 do SNUC, da Lei da Mata Atlântica).'],
      ['ADA × AID × AII', '**ADA**: onde a obra ocorre. **AID**: influência direta. **AII**: influência indireta — sempre considerando a bacia hidrográfica.'],
      ['EIA × RIMA', '**EIA**: estudo técnico completo, por equipe multidisciplinar, custeado pelo empreendedor. **RIMA**: reflete as conclusões do EIA em **linguagem acessível**, com mapas, quadros e gráficos.']],
    'esp:12': [
      ['Serviço ecossistêmico × serviço ambiental', '**Ecossistêmico**: benefício gerado pelo ecossistema. **Ambiental**: atividade humana, individual ou coletiva, que mantém, recupera ou melhora os serviços ecossistêmicos (Lei 14.119/2021).'],
      ['SAF × ILPF', '**SAF**: lenhosas perenes consorciadas com cultivos e/ou animais (silviagrícola, silvipastoril, agrossilvipastoril). **ILPF** (Lei 12.805/2013): integração lavoura-pecuária-floresta em consórcio, sucessão ou rotação (ILP, IPF, ILF, ILPF).'],
      ['Conversão para orgânico: anual × perene', 'Em regra, **12 meses** para culturas anuais e **18 meses** para perenes antes de vender o produto como orgânico.']],
    'esp:13': [
      ['Vistoria × perícia', '**Vistoria**: constata um fato e o descreve, **sem indagar causas**. **Perícia**: apura as **causas** de um evento ou a asserção de direitos.'],
      ['Laudo × parecer técnico', '**Laudo**: relata o que o profissional observou e apresenta conclusões fundamentadas. **Parecer**: opinião técnica fundamentada para subsidiar uma decisão.'],
      ['VPL × TIR × payback', '**VPL > 0** (descontado pela TMA) → viável. **TIR > TMA** → viável (a TIR é a taxa que zera o VPL). **Payback**: tempo para recuperar o investimento; não mede a rentabilidade depois disso.']],
    'leg:1': [
      ['Competência comum × concorrente', '**Comum** (art. 23, administrativa): União, Estados, DF e Municípios protegem o meio ambiente — regulamentada pela LC 140. **Concorrente** (art. 24, legislativa): União, Estados e DF; a União faz normas gerais e os Estados suplementam.']],
    'leg:2': [
      ['Atuação supletiva × subsidiária', '**Supletiva** (art. 15): **substitui** o ente que não tem órgão capacitado ou conselho. **Subsidiária** (art. 16): **auxilia**, a pedido do ente originário.']],
    'leg:3': [
      ['Poluidor-pagador × usuário-pagador', '**Poluidor-pagador**: quem polui ou degrada recupera e/ou indeniza. **Usuário-pagador**: quem usa recursos ambientais com fins econômicos contribui pelo uso (art. 4º, VII).']],
    'leg:5': [
      ['Responsabilidade civil × administrativa × penal', 'São **independentes** (CF, art. 225, § 3º). A civil é **objetiva** (independe de culpa — PNMA, art. 14, § 1º); a administrativa, para o STJ, exige **dolo ou culpa** do próprio infrator; a penal depende da conduta típica.'],
      ['Multa simples × multa diária', '**Simples**: quando o agente, advertido, não sana a irregularidade ou embaraça a fiscalização. **Diária**: quando a infração **se prolonga no tempo**.']],
    'leg:6': [
      ['APP × Reserva Legal', '**APP**: protege funções (água, estabilidade, biodiversidade) em locais definidos no art. 4º; intervenção só por utilidade pública, interesse social ou baixo impacto. **RL**: percentual do imóvel rural (20% em SC) que **admite manejo sustentável**.'],
      ['CAR × PRA × CRA', '**CAR**: registro eletrônico obrigatório — **não** é título de posse. **PRA**: programa estadual de regularização (adesão com termo de compromisso). **CRA**: título de 1 ha de vegetação para compensar déficit de RL no **mesmo bioma**.']],
    'leg:7': [
      ['Zona de amortecimento × APP', '**Zona de amortecimento** (SNUC): entorno da UC, com normas e restrições específicas. **APP** (Código Florestal): área protegida por lei em qualquer imóvel (margens, nascentes, encostas, topos).'],
      ['Proteção integral × uso sustentável', '**Integral**: só uso indireto — 5 categorias (Estação Ecológica, Reserva Biológica, Parque, Monumento Natural, Refúgio de Vida Silvestre). **Uso sustentável**: uso direto compatível — 7 categorias (APA, ARIE, Floresta, RESEX, Reserva de Fauna, RDS e RPPN).']],
    'leg:9': [
      ['Reutilização × reciclagem', '**Reutilização**: aproveitamento **sem transformação** biológica, física ou físico-química. **Reciclagem**: **com transformação**.'],
      ['Resíduo × rejeito', '**Resíduo**: ainda pode ser reaproveitado ou tratado. **Rejeito**: esgotadas as possibilidades viáveis, só admite **disposição final** ambientalmente adequada.']],
    'leg:10': [
      ['Outorga × cobrança', '**Outorga**: autorização do direito de uso (captação, lançamento de efluentes, hidrelétrica), por até 35 anos. **Cobrança**: preço pelos usos **sujeitos a outorga**, aplicado prioritariamente na própria bacia.']]
  };

  /* ----- fichas das leis: competências, prazos, exceções, penalidades, termos trocados ----- */
  var F = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
  M.ficha = {
    'leg:1': F('CF, art. 225 e repartição de competências',
      'Poder Público **e** coletividade têm o dever de defender e preservar o meio ambiente para as presentes e futuras gerações. **Comum** (art. 23, III, VI e VII): todos os entes protegem — LC 140. **Concorrente** (art. 24, VI a VIII): União (normas gerais), Estados e DF (suplementam). **Privativa da União** (art. 22): águas, energia, jazidas, atividades nucleares. **Municípios** (art. 30): interesse local e legislação suplementar.',
      'O art. 225 não tem prazos. Números: o § 4º lista **5** patrimônios nacionais; o EIA é exigido para obra ou atividade de **significativa** degradação (§ 1º, IV).',
      'Sem norma geral federal, o Estado exerce competência legislativa **plena** até que lei federal suspenda o que for contrário (art. 24, §§ 3º e 4º). § 7º (EC 96/2017): não são cruéis as práticas desportivas com animais registradas como patrimônio cultural imaterial e regulamentadas por lei.',
      '§ 3º: sanções **penais e administrativas**, independentemente da obrigação de **reparar** o dano — tríplice responsabilização, para pessoas físicas **e jurídicas**.',
      'Patrimônio nacional: Amazônia, Mata Atlântica, Serra do Mar, Pantanal Mato-Grossense e Zona Costeira — **Cerrado, Caatinga e Pampa não estão**. "Comum" (administrativa) × "concorrente" (legislativa). Espaços protegidos: alteração e supressão **só por lei**. Rios de mais de um Estado são **da União**; os demais, dos Estados.'),
    'leg:2': F('LC 140/2011',
      'Um **único ente** licencia (art. 13); os demais podem se manifestar, **sem vincular**. Quem licencia também autoriza a supressão de vegetação do empreendimento (art. 13, § 2º) e lavra o auto de infração (art. 17). Veja a árvore de decisão logo acima.',
      'Renovação pedida com **120 dias** de antecedência → licença **automaticamente prorrogada** até a decisão (art. 14, § 4º).',
      '**APA** não segue o ente que a criou: vale a regra geral (art. 12). Sem órgão capacitado ou conselho: atuação **supletiva** (Município → Estado; Estado → União; os dois → União). Decurso de prazo **não** gera licença tácita: instaura a competência supletiva (art. 14, § 3º).',
      'A LC 140 não cria penas. Na fiscalização (art. 17), qualquer ente age diante de dano iminente, mas **prevalece o auto de infração do órgão licenciador**.',
      'Supletiva (**substitui**) × subsidiária (**auxilia**, a pedido). "A União licencia toda UC federal": errado — **exceto APA**. Município licencia impacto **local** conforme a tipologia do **conselho estadual** (CONSEMA). Manifestação dos outros entes: **não vinculante**.'),
    'leg:3': F('Lei 6.938/1981 (PNMA)',
      'SISNAMA: superior — Conselho de Governo; consultivo e deliberativo — **CONAMA**; central — **MMA**; executores — **IBAMA e ICMBio**; seccionais — órgãos estaduais (**IMA**); locais — órgãos municipais. O CONAMA fixa normas e padrões, mas **não fiscaliza** nem faz perícias.',
      'Servidão ambiental **temporária**: mínimo de **15 anos**. A perpétua equivale à RPPN só para fins creditícios, tributários e de acesso a fundos públicos (art. 9º-B, § 2º).',
      'A servidão ambiental **não se aplica** às APPs nem à Reserva Legal mínima.',
      'Responsabilidade civil **objetiva** (art. 14, § 1º): reparar independentemente de culpa; o MP tem legitimidade para as ações civil e criminal. O art. 14 prevê ainda multa simples ou diária, perda ou restrição de incentivos fiscais, perda ou suspensão de financiamento oficial e suspensão da atividade.',
      'Poluidor-pagador × usuário-pagador. Executores = IBAMA e ICMBio (não o MMA). Licenciamento **prévio** (art. 10). A TCFA é devida ao **IBAMA**. A reparação civil do dano é **imprescritível** (STF, Tema 999).'),
    'leg:4': F('Lei 15.190/2025, CONAMA 01/1986 e 237/1997, CONSEMA 250/2024',
      'A **autoridade licenciadora** (definida pela LC 140) decide; as **autoridades envolvidas** (terras indígenas e quilombolas, patrimônio, UCs) se manifestam **sem vincular**, e a falta de manifestação no prazo não trava o processo (art. 42). Em SC, o **CONSEMA** aprova a lista de atividades e os estudos (CONSEMA 250/2024).',
      'Validade: LP e LI **3 a 6 anos**; LO, LAU, LAC, LOC e LAE **5 a 10 anos**. Análise: LP **10 meses** com EIA (6 sem EIA), LI e LO **3 meses**, LAE **12 meses**, bifásico sem EIA **4 meses**. Complementação pedida **uma vez**; **4 meses** para atender. Renovação com **120 dias**. Consulta pública de **15 a 60 dias**; EIA/Rima disponível **45 dias** antes da audiência. CONSEMA 250: LAP até 5 anos, LAI até 6, LAO 4 a 10, LAC 3 a 5, AuA 4 a 10; recurso em **20 dias úteis**.',
      'Não sujeitos (arts. 8º e 9º): atividades militares, obras emergenciais (relatório em 30 dias), distribuição de energia até 138 kV e, no campo, cultivos e pecuária extensiva ou semi-intensiva em imóvel regular ou em regularização no CAR. A LAC **não** vale para mineração (salvo areia, cascalho, brita e diamante por faiscação) nem quando há supressão de vegetação que dependa de autorização. É vedada licença por prazo indeterminado.',
      'Crime do art. 60 da Lei 9.605: detenção de **6 meses a 2 anos** (até o dobro se houver EIA); a LOC pedida espontaneamente **extingue a punibilidade**. A licença pode ser suspensa ou cancelada por omissão ou falsa informação relevante, risco grave superveniente ou acidente com dano significativo. Art. 67 (servidor que concede licença irregular): só na forma **dolosa**.',
      'Ordem das condicionantes: **prevenção → mitigação → compensação**. Decurso de prazo **não** gera licença tácita. LAC = adesão e **compromisso**. Audiência pública (CONAMA 09/1987): a pedido de entidade civil, do MP ou de **50 ou mais cidadãos**. LP atesta viabilidade e localização; **LI** aprova planos e projetos; LO verifica as condicionantes.'),
    'leg:5': F('Lei 9.605/1998 e Decreto 6.514/2008',
      'Lavram auto de infração os servidores de órgãos do **SISNAMA** designados para a fiscalização e os agentes das **Capitanias dos Portos**; quem souber da infração deve apurá-la, sob pena de corresponsabilidade. A **pessoa jurídica** responde quando a infração é decidida por seu representante ou colegiado, no seu interesse ou benefício — sem excluir as pessoas físicas.',
      'Art. 71: defesa em **20 dias**; julgamento em **30 dias** (da lavratura); recurso em **20 dias**; pagamento em **5 dias**. Multa de **R$ 50 a R$ 50 milhões** (art. 75). Advertência: menor lesividade (multa até **R$ 1.000**). Reincidência em **5 anos** → triplo (mesma infração) ou dobro (distinta). Prescrição: **5 anos**; intercorrente: **3 anos** parado.',
      'Transação penal só com prévia **composição do dano** (art. 27). A LOC espontânea extingue a punibilidade do art. 60. Multa paga a Estado ou Município **substitui** a federal na mesma hipótese de incidência.',
      'Art. 72: advertência, multa simples, multa diária, apreensão, destruição, suspensão de venda, **embargo** (restrito ao local da infração), demolição, suspensão de atividades e restritivas de direitos; descumprir embargo é **infração autônoma**. Crimes-chave: art. 38 (APP, 1 a 3 anos), 40 (UC, reclusão de 1 a 5), 54 (poluição, reclusão de 1 a 4), 60 (sem licença), 69-A (estudo falso, reclusão de 3 a 6).',
      'Ação penal pública **incondicionada**. Civil objetiva × administrativa com dolo ou culpa (STJ). Multa **diária** quando a infração se prolonga. Atenuante: arrependimento com reparação espontânea; agravantes: à noite, em época de seca, em domingos ou feriados, atingindo UC.'),
    'leg:6': F('Lei 12.651/2012 (Código Florestal)',
      'O órgão **estadual** do SISNAMA autoriza a supressão para uso alternativo do solo (com CAR, art. 26) e o uso do fogo (art. 38). Os Estados implantam o **PRA**. A obrigação de recompor a APP é **real**: passa ao comprador do imóvel (art. 7º).',
      'APP de rio: **30/50/100/200/500 m** (< 10, 10–50, 50–200, 200–600, > 600 m); nascente **50 m**; lago rural **100 m** (50 m até 20 ha), urbano **30 m**. RL: **80/35/20%** (SC = 20%). Marco: **22/07/2008**. Pousio até **5 anos**. Pequena propriedade até **4 MF**. Consolidadas (art. 61-A): **5/8/15 m** (até 1, 1–2, 2–4 MF), acima de 4 MF de 20 a 100 m; nascente **15 m**. Teto: **10%** do imóvel (até 2 MF) e **20%** (2 a 4 MF). Recompor a RL em até **20 anos** (1/10 a cada 2 anos).',
      'Sem APP: reservatório que não vem de barramento de curso natural e acumulação **< 1 ha**. Sem RL: abastecimento de água e esgoto, energia hidráulica, linhas de transmissão, rodovias e ferrovias. Intervenção em APP só por **utilidade pública, interesse social ou baixo impacto** — em nascentes, dunas e restingas, só utilidade pública. Até 4 MF com déficit em 2008: a RL é a vegetação existente (art. 67).',
      'Desmatamento irregular: **embargo** da obra ou atividade (art. 51), só na área desmatada; crimes e multas pela Lei 9.605 e pelo Decreto 6.514 (APP: R$ 5 mil a R$ 50 mil por hectare). Com adesão ao **PRA**, não há autuação por infrações anteriores a 22/07/2008 e, cumprido o termo, as multas são convertidas em serviços ambientais.',
      'APP mede-se da **borda da calha do leito regular**. Topo de morro: altura ≥ **100 m** e inclinação > **25°**. Encosta > **45°** é APP; **25° a 45°** é uso **restrito**. O CAR **não** é título de posse. Nascente (perene) × olho d\'água (pode ser intermitente). Média propriedade: mais de 4 até **15 MF**.'),
    'leg:7': F('Lei 9.985/2000 (SNUC)',
      'Criação por **ato do Poder Público** (decreto ou lei), com estudos técnicos e consulta pública. **Desafetação ou redução** de limites: **só por lei** específica. Conselho **deliberativo** na RESEX e na RDS; consultivo nas demais. Compensação (art. 36): empreendimento com EIA apoia UC de **proteção integral**.',
      'Limitação administrativa provisória: até **7 meses**, improrrogáveis. Plano de manejo: em até **5 anos** da criação. Estação Ecológica: alterações em até **3%** da área (máximo **1.500 ha**) para pesquisa. Compensação: o piso de 0,5% foi afastado pelo STF (ADI 3.378) — valor proporcional ao impacto.',
      '**Estação Ecológica e Reserva Biológica** dispensam consulta pública. **APA e RPPN** não precisam de zona de amortecimento. Monumento Natural e Refúgio de Vida Silvestre admitem áreas **particulares**. Visitação proibida (salvo educacional) na Estação Ecológica e na Reserva Biológica.',
      'Art. 38: quem descumpre a lei ou causa dano à UC, à zona de amortecimento ou aos corredores sujeita-se às sanções legais. Na Lei 9.605, dano a UC é o crime do art. 40 (reclusão de 1 a 5 anos), e atingir UC é agravante.',
      'Proteção integral = **5** categorias ("Eu Respeito Parque, Monumento e Refúgio"); uso sustentável = **7**. A RPPN é de **uso sustentável**, gravada com **perpetuidade**. Recuperação (pode diferir da original) × restauração (o mais próximo da original). A zona de amortecimento não pode virar zona urbana.'),
    'leg:8': F('Lei 11.428/2006 (Mata Atlântica)',
      'Corte e supressão seguem o **estágio**: primária (só utilidade pública, pesquisa e práticas preservacionistas); secundária avançada (idem, com regras urbanas); média (também interesse social e subsistência do pequeno produtor); inicial (o órgão estadual autoriza). Quem autoriza segue a **LC 140** (os §§ 1º e 2º do art. 14 foram revogados pela Lei 15.190/2025). Estágios em SC: **Resolução CONAMA 4/1994**.',
      'Pequeno produtor: até **50 ha** e **80%** da renda de atividades rurais. Pousio: até **10 anos**. Remanescente do Estado **< 5%** → o estágio inicial segue o regime do médio. Área urbana: estágio avançado — preservar **50%** (perímetro anterior à lei) ou vedado (posterior); estágio médio — **30%** (anterior) ou **50%** (posterior).',
      'Supressão vedada (art. 11) quando a vegetação abriga espécie ameaçada (pondo-a em risco), protege mananciais ou controla erosão, forma corredores, protege o entorno de UC ou tem valor paisagístico excepcional. Vegetação primária em área urbana: **vedada** para loteamento ou edificação.',
      'Crime do art. 38-A da Lei 9.605 (incluído pela Lei da Mata Atlântica): destruir ou danificar vegetação primária ou secundária em estágio avançado ou médio — detenção de **1 a 3 anos**.',
      'Compensação (art. 17): área **equivalente**, com as mesmas características, na **mesma bacia** (de preferência na mesma microbacia). Todo o território de SC está no bioma. Floresta Ombrófila **Mista** = Mata de Araucárias. Supressão de primária e de secundária média ou avançada exige **inexistência de alternativa técnica e locacional** (art. 14).'),
    'leg:9': F('Lei 12.305/2010 (PNRS)',
      '**Responsabilidade compartilhada** pelo ciclo de vida: fabricantes, importadores, distribuidores, comerciantes, consumidores e titulares da limpeza urbana. Planos: nacional, estaduais, regionais, municipais e **PGRS** dos geradores. Logística reversa obrigatória (art. 33): **agrotóxicos** (resíduos e embalagens), pilhas e baterias, pneus, óleos lubrificantes, lâmpadas e eletroeletrônicos.',
      'Fim dos lixões: prazos escalonados até **2024** (Lei 14.026/2020). Embalagens de agrotóxico: devolução em até **1 ano** da compra (Lei 14.785/2023).',
      'Recuperação energética só com **viabilidade técnica e ambiental** comprovada e monitoramento de emissões. Lançamento in natura a céu aberto é proibido, **exceto resíduos de mineração**. Agrossilvopastoris: PGRS só **se exigido** pelo órgão competente.',
      'Art. 51: as infrações sujeitam às sanções da **Lei 9.605/1998**, sem prejuízo de reparar o dano — abandonar produtos perigosos ou dar destino irregular a resíduos perigosos entra no crime do art. 56.',
      'Ordem de prioridade (art. 9º): **não geração → redução → reutilização → reciclagem → tratamento → disposição final** dos rejeitos. Reutilização (**sem** transformação) × reciclagem (**com**). Resíduo × **rejeito**. Protetor-**recebedor** e poluidor-pagador. Responsabilidade **compartilhada**.'),
    'leg:10': F('Lei 9.433/1997 (PNRH) e Lei SC 9.748/1994',
      'SINGREH: CNRH, **ANA**, conselhos estaduais, **comitês de bacia** ("parlamento das águas"), órgãos públicos e **agências de água** (secretaria executiva dos comitês). O comitê aprova o Plano da bacia e **arbitra conflitos em primeira instância**; o Poder Executivo tem no máximo **metade** dos membros.',
      'Outorga: até **35 anos**, renovável. Cobrança: até **7,5%** para custeio administrativo; recursos aplicados prioritariamente na **bacia** de origem. Enquadramento: água doce em classe especial e 1 a 4 (a classe 4 só para navegação e harmonia paisagística).',
      'Independem de outorga: necessidades de pequenos núcleos populacionais rurais e derivações, captações, lançamentos e acumulações **insignificantes**. Na escassez, prioridade para o **consumo humano e a dessedentação de animais**. Agência de água só com comitê prévio e viabilidade financeira pela cobrança.',
      'Arts. 49 e 50: advertência por escrito, multa simples ou diária, embargo provisório e embargo definitivo (com revogação da outorga).',
      'Água: bem de domínio **público**, recurso **limitado**, com **valor econômico**. Unidade de gestão: **bacia hidrográfica**. Gestão **descentralizada e participativa**, com uso múltiplo. A Lei SC 9.748/1994 tem princípios equivalentes.'),
    'leg:11': F('Lei 14.675/2009 (Código Ambiental de SC) e Lei 17.354/2017 (IMA)',
      'SISEMA: **CONSEMA** (consultivo, deliberativo e recursal, paritário); Secretaria do meio ambiente (central); **IMA e Polícia Militar Ambiental** (executores); Juntas Administrativas Regionais de Infrações Ambientais (julgador intermediário). O IMA licencia na forma da LC 140, fiscaliza, lavra auto em **formulário único** e implanta o SEUC. A Lei 17.354/2017 criou o IMA (autarquia) e **extinguiu a FATMA**.',
      'Análise (art. 36): LAP em **3 meses** (salvo EIA/RIMA ou audiência), LAI em **3 meses**, LAO em **2 meses**; a contagem é suspensa durante as complementações. Processo infracional: defesa prévia em **20 dias**; decisão em **30 dias**.',
      'A LAP pode **dispensar a LAI** em certos casos. A LAC só vale para pequeno ou médio porte e potencial poluidor; com supressão de vegetação, outorga ou anuência de UC, ela só sai **em conjunto** com esses atos.',
      'Depois do auto, o autuado pode pedir **audiência de conciliação** (art. 72-A); há parcelamento de multas, termo de compromisso e **conversão em serviços ambientais**. Informação falsa na LAC gera **nulidade** da licença e penalidades.',
      'Executores: IMA **e PMA** (não só o IMA). O CONSEMA também julga recursos. Receitas do IMA incluem a **TFASC** (Lei 14.601/2008). Fundos: **FEPEMA** e **FCAD**. O Código de SC hoje reproduz as faixas de APP do Código Florestal.'),
    'esp:14': F('Lei 14.785/2023 (agrotóxicos)',
      'Registro **federal** prévio (art. 3º): o **MAPA** registra agrotóxicos, produtos técnicos e afins; o **Ibama**, os produtos de controle ambiental (art. 4º); a Anvisa faz as monografias e a avaliação toxicológica. A União legisla sobre produção, registro, comércio interestadual, importação, exportação, transporte e classificação; **Estados e DF** legislam supletivamente sobre uso, produção, consumo, comércio e armazenamento e fiscalizam; **Municípios** legislam supletivamente só sobre **uso e armazenamento**.',
      'Análise do registro: produto novo **24 meses**; formulado, genérico, técnico equivalente, atípico e pré-mistura **12 meses**; formulado idêntico **60 dias**; RET **30 dias**; demais alterações **180 dias**; reanálise em até **1 ano** (+6 meses). Devolução das embalagens vazias: até **1 ano** da compra.',
      'A receita agronômica pode ser **preventiva** (antes da praga) e recomendar mistura em tanque. Produtos à base de agentes biológicos saíram da lei (bioinsumos — **Lei 15.070/2024**). Proibido registrar produto de **risco inaceitável** mesmo com gestão de risco.',
      'Multas de **R$ 2 mil a R$ 2 milhões** (em dobro na reincidência; diárias na infração continuada). Crimes: agrotóxico não registrado ou não autorizado — reclusão de **3 a 9 anos** e multa (com aumentos se houver dano); resíduos e embalagens em desacordo — reclusão de **2 a 4 anos** e multa.',
      'Registro: **MAPA** (agrotóxico) × **Ibama** (controle ambiental). Município × Estado: o Município legisla só sobre **uso e armazenamento**. Classificação toxicológica 1 a 5 (Anvisa) × ambiental I a IV (Ibama). Venda só **mediante receita** de profissional habilitado.')
  };

  /* ----- estrutura de decisão: quem licencia (LC 140) ----- */
  M.extra['leg:2'] = '<div class="mt-arv"><div class="mt-h">🧭 Quem licencia? Pergunte nesta ordem</div>' +
    '<ol><li><b>Está no art. 7º, XIV?</b> País limítrofe; mar territorial, plataforma continental ou ZEE; terra indígena; UC instituída pela União (<b>exceto APA</b>); dois ou mais Estados; caráter militar; material radioativo ou energia nuclear; tipologias do Decreto 8.437/2015 → <b>União — IBAMA</b>.</li>' +
    '<li><b>É impacto ambiental de âmbito local</b>, na tipologia definida pelo conselho estadual (em SC, o CONSEMA), ou está em UC municipal (exceto APA)? → <b>Município</b>.</li>' +
    '<li><b>Nenhum dos dois?</b> Competência residual (art. 8º, XIV), além das UCs estaduais (exceto APA) → <b>Estado — IMA/SC</b>.</li></ol>' +
    '<div class="warn"><b>Atenção:</b> a APA não segue automaticamente o ente que a instituiu — aplica-se a regra acima (art. 12). Um único ente licencia; os demais se manifestam sem vincular (art. 13).</div></div>';

  /* ----- flashcards: cada par vira um cartão ----- */
  var FL = DB.flash = DB.flash || [];
  Object.keys(M.cmp).forEach(function (k) {
    var p = k.split(':');
    M.cmp[k].forEach(function (c) { FL.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
  });
})();
