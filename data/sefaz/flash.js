/* Sefaz/RS — flashcards e método (prioridades, quadros comparativos e fichas de legislação).
   Português, RLM e Dir. Administrativo (tópicos 1 a 12) reaproveitam os cartões do IMA; o Estatuto do RS
   (tópico 16 de Dir. Administrativo) reaproveita os do IRGA. Marcação do verso: '- ' lista, '|' tabela, **negrito**. */
(function () {
  var F = DB.flash = [];
  function A(ar, t, l) { l.forEach(function (c) { F.push({ ar: ar, t: t, f: c[0], v: c[1], ex: 0 }); }); }
  var semBanca = function (c) { return !c.cmp && !/FURB|FUNDATEC/.test(c.f + c.v); };

  (DBS.ima.flash || []).forEach(function (c) {
    if ((c.ar === 'port' || c.ar === 'rlm') && c.t > 0 && semBanca(c)) F.push({ ar: c.ar, t: c.t, f: c.f, v: c.v, ex: 0 });
    if (c.ar === 'adm' && semBanca(c)) F.push({ ar: 'adm', t: c.t, f: c.f, v: c.v, ex: 0 });
  });
  (DBS.irga.flash || []).forEach(function (c) {
    if (c.ar === 'leg' && c.t >= 1 && c.t <= 3 && semBanca(c)) F.push({ ar: 'adm', t: 16, f: c.f, v: c.v, ex: 0 });
  });

A('port', 0, [
[`FCC: como é a prova de Português?`,
 `Textos longos (sem linhas numeradas), interpretação refinada e **gramática aplicada ao texto**:
 - reescrita que mantém sentido e correção
 - valor dos conectivos (concessão, causa, conclusão)
 - concordância, regência, crase, pontuação, pronomes e vozes verbais`],
[`FCC: voz passiva de "tinha adotado" e de "adotará"`,
 `O verbo **ser** assume o tempo do verbo da ativa: "tinha adotado" → **tinha sido adotado**; "adotará" → **será adotado**. O particípio concorda com o novo sujeito.`]
]);
A('rlm', 0, [
[`FCC: o que cai em RLM nas provas fiscais?`,
 `Lógica (negação, equivalências, quantificadores), problemas aritméticos (porcentagem, proporção, contagem), **matemática financeira** e **estatística descritiva**.`]
]);
A('rlm', 10, [
[`Juros simples × compostos: quando cada um rende mais?`,
 `n < 1 período: **simples** rende mais; n = 1: iguais; n > 1: **compostos** rendem mais.`],
[`Taxa nominal × efetiva`,
 `"24% a.a. capitalizados mensalmente" é **nominal** → 2% a.m. efetiva; efetiva anual = 1,02¹² − 1 ≈ **26,82%**.`],
[`SAC × Price`,
 `|SAC|Price
 Amortização|**constante**|crescente
 Prestação|decrescente|**constante**
 Total de juros|menor|maior`],
[`Desconto comercial × racional (simples)`,
 `- Comercial (por fora): D = **N**·i·n
 - Racional (por dentro): D = **A**·i·n, A = N ÷ (1 + i·n)
 Com a mesma taxa e prazo, o **comercial é maior**.`]
]);
A('rlm', 11, [
[`Somar k e multiplicar por k: o que acontece com média, desvio-padrão e variância?`,
 `|Média|Desvio-padrão|Variância
 Somar k|+ k|não muda|não muda
 Multiplicar por k|× k|× |k||× k²`],
[`Assimetria à direita: ordem de moda, mediana e média`,
 `**Moda < mediana < média** (a cauda de valores altos puxa a média).`]
]);

A('inf', 1, [
[`WHERE × HAVING`,
 `**WHERE** filtra **linhas** antes do agrupamento (não aceita função de agregação). **HAVING** filtra **grupos** depois do GROUP BY (aceita SUM, COUNT...).`],
[`INNER × LEFT JOIN`,
 `INNER: só as linhas que casam nas duas tabelas. LEFT: **todas** as da esquerda + as correspondentes da direita (NULL quando não houver).`],
[`1FN, 2FN e 3FN`,
 `- 1FN: atributos atômicos
 - 2FN: sem dependência **parcial** da chave composta
 - 3FN: sem dependência **transitiva** (não chave → não chave)`]
]);
A('inf', 2, [
[`Características do data warehouse (Inmon)`,
 `Orientado por **assunto**, **integrado**, **não volátil** e **variante no tempo**.`],
[`Drill down × roll up × slice × dice`,
 `- Drill down: mais detalhe (ano → mês)
 - Roll up: menos detalhe
 - Slice: fixa um valor de uma dimensão
 - Dice: subcubo com várias dimensões`],
[`Classificação × agrupamento (clustering)`,
 `Classificação é **supervisionada** (classes conhecidas, exemplos rotulados). Agrupamento é **não supervisionado** (forma grupos sem rótulos — k-means).`]
]);
A('inf', 3, [
[`Assinatura digital garante o quê?`,
 `**Autenticidade, integridade e não repúdio** — não garante confidencialidade. Cifra-se o **hash** com a **chave privada** do signatário.`],
[`Backup incremental × diferencial`,
 `Incremental: o que mudou desde o **último backup de qualquer tipo** (restaura com o completo + todos os incrementais). Diferencial: desde o **último completo** (restaura com o completo + o último diferencial).`]
]);
A('inf', 4, [
[`IaaS × PaaS × SaaS`,
 `- IaaS: infraestrutura (máquinas virtuais)
 - PaaS: plataforma para desenvolver
 - SaaS: software pronto`],
[`Formato e transmissão da NF-e`,
 `Arquivo **XML** validado por schema (XSD), assinado com certificado **ICP-Brasil** e transmitido por **web services** à Sefaz, que autoriza o uso.`]
]);
A('inf', 5, [
[`Python: o que devolve lista[1:3]?`,
 `Os índices **1 e 2** (o final é exclusivo). lista[-1] é o último elemento.`],
[`Pilha × fila`,
 `Pilha: **LIFO** (último a entrar, primeiro a sair). Fila: **FIFO**.`]
]);
A('inf', 6, [
[`LGPD: controlador × operador × encarregado`,
 `Controlador **decide** sobre o tratamento; operador **trata em nome** do controlador; encarregado é o **canal** com titulares e com a ANPD.`],
[`LGPD: dados sensíveis`,
 `Origem racial ou étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico.`]
]);

A('priv', 1, [
[`LINDB: vacatio legis padrão e repristinação`,
 `**45 dias** (no exterior, 3 meses). **Não há repristinação automática**: a lei revogada só volta se a nova lei disser expressamente.`],
[`Desconsideração da personalidade (art. 50 do CC)`,
 `Abuso: **desvio de finalidade** ou **confusão patrimonial**; a requerimento da parte ou do MP; alcança administradores ou sócios **beneficiados**. Grupo econômico sozinho não basta.`]
]);
A('priv', 2, [
[`Prazos de prescrição no Código Civil`,
 `- Geral: **10 anos**
 - Reparação civil: **3 anos**
 - Dívida líquida em instrumento: 5 anos
 Anulação por vício (erro, dolo, coação...): **decadência de 4 anos**.`]
]);
A('priv', 3, [
[`Transferência da propriedade: móvel × imóvel`,
 `Móvel: **tradição**. Imóvel: **registro** no Registro de Imóveis.`]
]);
A('priv', 4, [
[`Trespasse no Código Civil (art. 1.146)`,
 `Adquirente responde pelos débitos anteriores **regularmente contabilizados**; alienante fica **solidário por 1 ano**. Não concorrência: **5 anos**.`],
[`Quem não é empresário (art. 966, parágrafo único)`,
 `Quem exerce profissão **intelectual**, científica, literária ou artística, ainda que com auxiliares — **salvo** se for **elemento de empresa**.`]
]);
A('priv', 5, [
[`Responsabilidade: limitada × S.A.`,
 `Limitada: até o valor das quotas, mas **todos solidários pela integralização** do capital. S.A.: até o **preço de emissão** das ações subscritas.`]
]);
A('priv', 6, [
[`Ordem de pagamento na falência (Lei 11.101, art. 83)`,
 `1. Trabalhistas (até 150 SM) e acidentários
 2. Garantia real (até o valor do bem)
 3. **Tributários** (sem multas)
 4. Quirografários
 5. Multas (inclusive tributárias)
 6. Subordinados
 7. Juros posteriores à decretação`]
]);
A('priv', 7, [
[`Concussão × corrupção passiva × excesso de exação`,
 `- Concussão: **exigir** vantagem indevida
 - Corrupção passiva: **solicitar, receber ou aceitar promessa**
 - Excesso de exação: exigir **tributo** que sabe ou deveria saber indevido, ou cobrar por meio vexatório`]
]);
A('priv', 8, [
[`Súmula Vinculante 24`,
 `Crime **material** contra a ordem tributária (art. 1º, I a IV, da Lei 8.137) **não se tipifica antes do lançamento definitivo** do tributo.`],
[`ICMS declarado e não pago é crime?`,
 `Pode ser o do **art. 2º, II, da Lei 8.137** (apropriação indébita tributária), se houver **contumácia e dolo de apropriação** (STF, RHC 163.334). Inadimplemento eventual não é crime.`]
]);

A('adm', 13, [
[`Atributos do poder de polícia`,
 `**Discricionariedade, autoexecutoriedade e coercibilidade.** Fundamenta a cobrança de **taxa** (CTN, art. 78).`],
[`Responsabilidade civil do Estado (art. 37, § 6º)`,
 `**Objetiva** (risco administrativo); alcança as pessoas de direito público e as de direito privado **prestadoras de serviço público**; regresso contra o agente por **dolo ou culpa**.`]
]);
A('adm', 14, [
[`Modalidades da Lei 14.133/2021`,
 `**Pregão, concorrência, concurso, leilão e diálogo competitivo.** Tomada de preços e convite acabaram; é vedado combinar modalidades.`],
[`Fases da licitação (Lei 14.133)`,
 `Preparatória → edital → propostas e lances → **julgamento** → **habilitação** → recursal → homologação (o julgamento vem antes da habilitação, em regra).`]
]);
A('adm', 15, [
[`Quórum: lei complementar × ordinária × emenda`,
 `LC: **maioria absoluta**. Ordinária: maioria simples. Emenda: **3/5** em 2 turnos em cada Casa.`],
[`Direito tributário: competência legislativa`,
 `**Concorrente** (art. 24, I): a União faz normas gerais; os Estados suplementam; sem lei federal, competência plena (a superveniente suspende a eficácia da estadual no que for contrária).`]
]);

A('leg', 1, [
[`Exceções à anterioridade ANUAL`,
 `II, IE, IPI, IOF, imposto extraordinário de guerra, empréstimo compulsório de calamidade/guerra, contribuições da seguridade, restabelecimento da CIDE-combustíveis e do ICMS-combustíveis.`],
[`Exceções à anterioridade NONAGESIMAL`,
 `II, IE, **IR**, IOF, extraordinário de guerra, empréstimo compulsório de calamidade/guerra, **fixação da base de cálculo do IPVA e do IPTU**.`],
[`Competência tributária pode ser delegada?`,
 `**Não.** Delegável é a **capacidade tributária ativa** (arrecadar, fiscalizar, executar), a outra pessoa jurídica de direito público (CTN, art. 7º).`]
]);
A('leg', 2, [
[`Imunidade do contribuinte de fato`,
 `A imunidade subjetiva vale para o ente como **contribuinte de direito**, não quando ele só suporta o imposto embutido no preço (STF, Tema 342).`],
[`Imunidade cultural: alcança o quê?`,
 `Livros, jornais, periódicos e o papel — inclusive **livro eletrônico e leitores dedicados** (SV 57).`]
]);
A('leg', 3, [
[`Conceito de tributo (CTN, art. 3º)`,
 `Prestação **pecuniária compulsória**, em moeda ou cujo valor nela se possa exprimir, que **não constitua sanção de ato ilícito**, instituída em **lei** e cobrada por atividade administrativa **plenamente vinculada**.`],
[`Empréstimo compulsório`,
 `Só a **União**, por **lei complementar**: calamidade, guerra externa (sem anterioridade) ou investimento público urgente e relevante (respeita a anual). Recursos **vinculados**.`]
]);
A('leg', 4, [
[`Integração (art. 108): a ordem`,
 `**Analogia → princípios gerais de direito tributário → princípios gerais de direito público → equidade.** Analogia não cria tributo; equidade não dispensa tributo.`],
[`Retroatividade benigna (art. 106)`,
 `Lei expressamente interpretativa (sem penalidade) e, para ato **não definitivamente julgado**, lei que deixa de considerá-lo infração ou comina **penalidade menos severa**. Atinge a multa, não o tributo.`]
]);
A('leg', 5, [
[`Multa é obrigação principal ou acessória?`,
 `**Principal** (art. 113, § 1º: pagamento de tributo **ou penalidade pecuniária**). A acessória descumprida converte-se em principal quanto à multa.`],
[`Efeitos da solidariedade (art. 125)`,
 `Pagamento por um aproveita aos demais; isenção/remissão **pessoal** não aproveita; interrupção da prescrição atinge todos. **Sem benefício de ordem.**`]
]);
A('leg', 6, [
[`Denúncia espontânea (art. 138)`,
 `Exclui a multa se houver **pagamento do tributo + juros**. Não vale depois de **iniciado procedimento fiscal**; não se aplica a tributo **declarado e pago com atraso** (Súmula 360 do STJ).`],
[`Súmulas 430 e 435 do STJ`,
 `430: o simples **inadimplemento** não responsabiliza o sócio-gerente. 435: **dissolução irregular** presumida (fechou sem comunicar) autoriza o redirecionamento.`]
]);
A('leg', 7, [
[`Lei aplicável ao lançamento (art. 144)`,
 `A **vigente no fato gerador**. Exceção: lei posterior sobre **critérios de apuração, fiscalização, poderes de investigação e garantias** do crédito (salvo para responsabilizar terceiros).`],
[`Súmula 436 do STJ`,
 `A declaração do contribuinte reconhecendo o débito **constitui o crédito** — dispensa lançamento; corre a **prescrição**.`]
]);
A('leg', 8, [
[`Causas de suspensão (MODERE CCPA)`,
 `**MO**ratória, **DE**pósito integral, **RE**clamações e recursos, **C**oncessão de liminar em MS, **C**oncessão de liminar/tutela em outras ações, **PA**rcelamento.`],
[`Prazos da restituição`,
 `**5 anos** do pagamento (homologação: do pagamento antecipado). Anulatória da decisão que nega a restituição: **2 anos**.`]
]);
A('leg', 9, [
[`Termo inicial da decadência`,
 `- Regra (173, I): **1º dia do exercício seguinte**
 - Homologação com pagamento (150, § 4º): **fato gerador** (salvo dolo, fraude, simulação)
 - Anulação por vício formal (173, II): data da decisão definitiva`],
[`O que interrompe a prescrição (art. 174)`,
 `**Despacho do juiz que ordena a citação** na execução fiscal, protesto judicial, ato judicial que constitua em mora, ato inequívoco de **reconhecimento do débito** (parcelamento).`]
]);
A('leg', 10, [
[`Fraude à execução fiscal (art. 185)`,
 `Presume-se fraudulenta a alienação por devedor com crédito **inscrito em dívida ativa** (não precisa citação nem má-fé), salvo reserva de bens suficientes.`],
[`Certidão positiva com efeitos de negativa (art. 206)`,
 `Créditos **não vencidos**, em execução com **penhora efetivada** ou com exigibilidade **suspensa**. Prazo de expedição da certidão: **10 dias**.`]
]);
A('leg', 11, [
[`Quem substitui quem na reforma tributária`,
 `- **CBS** (União) → PIS e Cofins
 - **IBS** (Estados, DF e Municípios) → **ICMS** e ISS
 - **Imposto Seletivo** (União) → bens prejudiciais à saúde e ao meio ambiente`],
[`Calendário do ICMS na transição`,
 `2029: **90%** · 2030: **80%** · 2031: **70%** · 2032: **60%** · 2033: **extinto**.`]
]);

A('esp', 1, [
[`Transferência entre estabelecimentos do mesmo titular`,
 `**Não é fato gerador** do ICMS (LC 204/2023; ADC 49; Súmula 166 do STJ); o crédito das entradas é **mantido**.`],
[`Momento do fato gerador na importação`,
 `**Desembaraço aduaneiro** (SV 48). Incide mesmo para pessoa física e sem habitualidade (EC 33/2001).`]
]);
A('esp', 2, [
[`Alíquotas interestaduais a partir do RS`,
 `- **12%**: MG, RJ, SP, PR e SC
 - **7%**: Norte, Nordeste, Centro-Oeste e ES
 - **4%**: importados (Res. Senado 13/2012)`],
[`Alíquotas internas do RS (Lei 8.820, art. 12)`,
 `- **17%**: demais operações (modal)
 - **25%**: armas, bebidas alcoólicas, cigarros, perfumaria e cosméticos...
 - **12%**: cesta básica, insumos e máquinas agrícolas, transporte, veículos novos (desde 2026)`],
[`IPI integra a base do ICMS?`,
 `**Não**, se a operação é entre contribuintes, com produto para industrialização ou comercialização e fato gerador dos dois impostos. **Sim**, na venda a consumidor final (ou para uso e consumo).`]
]);
A('esp', 3, [
[`Crédito do ativo imobilizado`,
 `**1/48 por mês**, × proporção das saídas tributadas; saldo cancelado ao fim de 48 meses ou se o bem sair antes.`],
[`Quando estornar o crédito (LC 87, art. 21)`,
 `Saída **isenta ou não tributada**; uso em fim **alheio**; mercadoria que **perecer, deteriorar ou extraviar**; integração em produto com saída não tributada. Na **exportação**, o crédito é **mantido**.`]
]);
A('esp', 4, [
[`Fórmula do ICMS-ST`,
 `**ICMS-ST = (base ST × alíquota interna) − ICMS próprio**, sendo base ST = (valor + IPI + frete + encargos) × (1 + MVA).`],
[`DIFAL: quem recolhe?`,
 `Destinatário **contribuinte** → o destinatário. Destinatário **não contribuinte** → o **remetente**. O DIFAL vai para o Estado de **destino**.`]
]);
A('esp', 5, [
[`Simples Nacional: ICMS fora do DAS`,
 `**Substituição tributária**, **importação**, **DIFAL** e outras hipóteses do art. 13, § 1º, da LC 123. Sublimite estadual: **R$ 3,6 milhões**.`],
[`Carta de correção da NF-e NÃO corrige`,
 `Valores que definem o imposto (base, alíquota, quantidade, valor), dados que mudem **remetente ou destinatário** e a **data** de emissão ou saída.`]
]);
A('esp', 6, [
[`Alíquotas do ITCD no RS`,
 `**Causa mortis** (UPF-RS por quinhão): até 2.000 → 0%; até 10.000 → 3%; até 30.000 → 4%; até 50.000 → 5%; acima → **6%**.
 **Doação**: até 10.000 → **3%**; acima → **4%**. A alíquota incide sobre o **valor total**.`],
[`Contribuinte do ITCD`,
 `Causa mortis: o **beneficiário**. Doação: o **doador** domiciliado no país; se não for, o **donatário**.`]
]);
A('esp', 7, [
[`Alíquotas do IPVA no RS`,
 `- **3%**: automóveis e camionetas (e aeronaves/embarcações de lazer)
 - **2%**: motos, triciclos e quadriciclos
 - **1%**: caminhões, ônibus, micro-ônibus e veículos de locadoras
 Isento: veículo com **mais de 20 anos**.`],
[`Fato gerador do IPVA`,
 `Usado: **1º de janeiro**. Novo: **aquisição**. Importado pelo consumidor: **desembaraço**. Novo em leilão: **arrematação**.`]
]);
A('esp', 8, [
[`Impugnação no processo tributário do RS`,
 `Prazo de **30 dias** da notificação do Auto de Lançamento; instaura o litígio e **suspende a exigibilidade** (CTN, art. 151, III). Segunda instância: **TARF**.`]
]);
A('esp', 9, [
[`O que continua com os Estados depois de 2033?`,
 `**ITCD e IPVA** (com as mudanças da EC 132) e a participação no **IBS**, administrado pelo **Comitê Gestor**.`]
]);

A('cont', 1, [
[`Características qualitativas (CPC 00)`,
 `Fundamentais: **relevância** e **representação fidedigna**. De melhoria: **comparabilidade, verificabilidade, tempestividade, compreensibilidade**. Restrição: **custo**.`]
]);
A('cont', 2, [
[`Fórmula do CMV`,
 `**CMV = EI + Compras líquidas − EF**. Compras líquidas = compras + frete/seguro − devoluções − descontos incondicionais − **tributos recuperáveis**.`],
[`Estoque final superavaliado: efeito`,
 `CMV **menor** → lucro **maior** no ano; no ano seguinte, lucro **menor**.`]
]);
A('cont', 3, [
[`Reserva legal`,
 `**5% do lucro líquido**, até **20% do capital**; pode parar quando ela + reservas de capital > 30% do capital.`]
]);
A('cont', 4, [
[`DFC indireta: variações do capital de giro`,
 `Aumento de **ativo** operacional → **subtrai**. Aumento de **passivo** operacional → **soma**. Depreciação → **soma**.`]
]);
A('cont', 5, [
[`Mensuração dos estoques (CPC 16)`,
 `**Menor** entre custo e **valor realizável líquido**. UEPS **vedado**.`]
]);
A('cont', 6, [
[`Valor recuperável (CPC 01)`,
 `O **MAIOR** entre o valor justo líquido de despesas de venda e o **valor em uso**. Perda = valor contábil − recuperável.`],
[`Pesquisa × desenvolvimento (CPC 04)`,
 `Pesquisa: **sempre despesa**. Desenvolvimento: **ativo** se cumpridos os critérios.`]
]);
A('cont', 8, [
[`Equivalência: lucro e dividendos da investida`,
 `Lucro → **D** Investimento / **C** Receita de equivalência. Dividendos → **D** Caixa / **C** Investimento (reduz, não é receita).`],
[`Influência significativa presumida`,
 `**20% ou mais** do capital votante → coligada → equivalência patrimonial.`]
]);
A('cont', 9, [
[`Ciclo operacional e financeiro`,
 `Operacional = **PMRE + PMRV**. Financeiro = operacional − **PMPC**.`]
]);
A('cont', 10, [
[`Ponto de equilíbrio contábil, econômico e financeiro`,
 `- Contábil: fixos ÷ MCu
 - Econômico: (fixos + lucro desejado) ÷ MCu
 - Financeiro: (fixos − depreciação) ÷ MCu`]
]);

A('aud', 1, [
[`Segurança razoável`,
 `Nível **alto, mas não absoluto**, por causa das limitações inerentes (julgamento, amostragem, conluio, natureza da evidência).`]
]);
A('aud', 2, [
[`Fórmula do risco de auditoria`,
 `**RA = RDM (inerente × controle) × risco de detecção.** O auditor **controla** só o de detecção; relação **inversa** com o RDM.`]
]);
A('aud', 3, [
[`Componentes do COSO`,
 `**Ambiente de controle, avaliação de riscos, atividades de controle, informação e comunicação, monitoramento.**`],
[`Funções que devem ser segregadas`,
 `**Autorização, custódia, registro e conferência.**`]
]);
A('aud', 4, [
[`Procedimentos de auditoria (NBC TA 500)`,
 `Inspeção, **observação**, **confirmação externa**, recálculo, reexecução, **procedimentos analíticos** e indagação (sozinha não basta).`]
]);
A('aud', 5, [
[`Responsabilidade por prevenir fraudes`,
 `Primariamente da **administração e da governança**. O auditor presume risco de fraude na **receita** e trata a **burla de controles** pela administração como risco significativo.`]
]);
A('aud', 6, [
[`Principais assuntos de auditoria (NBC TA 701)`,
 `Obrigatórios para entidades **listadas**; **não substituem** opinião modificada.`]
]);
A('aud', 7, [
[`Saldo credor de caixa`,
 `Presunção (relativa) de **omissão de receitas**: pagamentos feitos com recursos não contabilizados.`]
]);
A('aud', 8, [
[`Blocos da EFD ICMS/IPI`,
 `**0** abertura · **C** mercadorias · **D** serviços · **E** apuração · **G** CIAP · **H** inventário · **K** produção e estoque · **1** outras · **9** encerramento.`]
]);

  /* ===================== método: prioridades, quadros e fichas ===================== */
  var M = DB.metodo = { prio: {}, cmp: {}, ficha: {}, extra: {} };
  M.prioTxt = {
    'muito alta': 'O núcleo do ICMS — regra-matriz, base de cálculo e alíquotas, créditos, substituição tributária — e o processo administrativo tributário.',
    'alta': 'ITCD, IPVA e a transição do ICMS para o IBS.',
    'intermediária': 'Obrigações acessórias, documentos fiscais e Simples Nacional. Não é para ignorar: é a ordem de aprofundamento.'
  };
  var P = function (id, l) { for (var i = 0; i < l.length; i += 2) l[i].forEach(function (n) { M.prio[id + ':' + n] = l[i + 1]; }); };
  P('esp', [[1, 2, 3, 4, 8], 'muito alta', [6, 7, 9], 'alta', [5], 'intermediária']);
  P('leg', [[5, 6, 7, 8, 9], 'muito alta', [1, 2, 3, 4, 11], 'alta', [10], 'intermediária']);
  P('cont', [[2, 3, 5, 6], 'muito alta', [4, 7, 8, 9], 'alta', [1, 10], 'intermediária']);
  P('aud', [[2, 4, 6, 7], 'muito alta', [1, 3, 5, 8], 'alta']);
  M.prioNota = 'Em 2018, a Legislação Tributária do RS teve 40 questões: comece pelo ICMS e volte a ele em toda revisão.';

  M.cmp = {
    'esp:1': [
      ['Transferência × venda entre estabelecimentos', '**Transferência** (mesmo titular): **não** é fato gerador, crédito mantido (LC 204/2023). **Venda** a estabelecimento de outro titular: fato gerador normal.'],
      ['Não incidência × isenção', '**Não incidência**: a operação está fora do campo do ICMS (exportação, livros, arrendamento mercantil). **Isenção**: o fato é tributável, mas a lei dispensa o pagamento (exclusão do crédito); só por **convênio** no ICMS.']],
    'esp:2': [
      ['Desconto incondicional × condicional', '**Incondicional** (no documento, sem depender de evento futuro): **sai** da base. **Condicional** (pagamento antecipado, por exemplo): **integra** a base.'],
      ['Base "por dentro" × "por fora"', 'ICMS: **por dentro** — o imposto integra a própria base (17% sobre o preço com imposto). IPI e o futuro IBS/CBS: **por fora**.'],
      ['12% × 7% × 4% (interestaduais)', '**12%**: Sul e Sudeste, exceto ES. **7%**: N, NE, CO e ES. **4%**: importados sem industrialização ou com conteúdo de importação acima de 40%.']],
    'esp:3': [
      ['Isenção × redução de base (crédito)', '**Isenção** na saída: anula o crédito da entrada (salvo previsão em contrário). **Redução de base**: isenção parcial — estorno **proporcional** (STF, Tema 299).'],
      ['Ativo imobilizado × uso e consumo', '**Imobilizado**: crédito em **1/48 por mês**, proporcional às saídas tributadas. **Uso e consumo**: crédito só a partir de **2033**.']],
    'esp:4': [
      ['ST para frente × diferimento', '**Para frente**: recolhe-se **antes**, sobre base presumida das operações seguintes (fabricante paga pelo varejista). **Diferimento** (para trás): o pagamento é **adiado** para etapa posterior.'],
      ['Convênio × protocolo', '**Convênio**: celebrado no CONFAZ por todos os Estados (benefícios exigem unanimidade). **Protocolo**: acordo entre dois ou mais Estados (comum em ST interestadual).']],
    'esp:6': [
      ['ITCD causa mortis × doação', '**Causa mortis**: contribuinte é o **beneficiário**; 5 faixas de 0% a **6%**. **Doação**: contribuinte é o **doador** (se domiciliado no país); **3% ou 4%**.']],
    'esp:8': [
      ['Infração material × formal', '**Material**: ligada ao **pagamento** do tributo (falta de pagamento, sonegação, fraude) — multa proporcional ao imposto. **Formal**: descumprimento de **obrigação acessória** — multa fixa ou sobre o valor da operação.']],
    'leg:1': [
      ['Anterioridade anual × nonagesimal', '**Anual**: só no exercício seguinte. **Nonagesimal**: 90 dias da publicação. Regra: as duas juntas. IR: só anual; IPI: só noventena; II, IE e IOF: nenhuma.'],
      ['Competência × capacidade tributária ativa', '**Competência**: criar o tributo por lei — **indelegável**. **Capacidade ativa**: arrecadar e fiscalizar — **delegável** a pessoa jurídica de direito público.']],
    'leg:3': [
      ['Taxa × preço público', '**Taxa**: tributo, compulsória, criada por **lei**. **Preço público (tarifa)**: contratual, facultativo (Súmula 545 do STF).'],
      ['Imposto × taxa', '**Imposto**: fato gerador **não vinculado** a atividade estatal. **Taxa**: vinculado (poder de polícia ou serviço específico e divisível); não pode ter base de imposto.']],
    'leg:5': [
      ['Contribuinte × responsável', '**Contribuinte**: relação **pessoal e direta** com o fato gerador. **Responsável**: sem ser contribuinte, a obrigação decorre de **lei expressa**.'],
      ['Obrigação principal × acessória', '**Principal**: pagar tributo **ou multa**; nasce com o fato gerador. **Acessória**: fazer ou não fazer (emitir nota, escriturar); pode vir da "legislação tributária".']],
    'leg:6': [
      ['Art. 134 × art. 135 do CTN', '**134**: terceiros (pais, tutores, inventariante, tabelião...) respondem quando **impossível exigir do contribuinte**; multas só moratórias. **135**: diretores, gerentes, mandatários respondem **pessoalmente** por atos com **excesso de poderes ou infração de lei, contrato ou estatuto**.'],
      ['Fundo de comércio: integral × subsidiária', '**Integral**: o alienante **cessa** a exploração. **Subsidiária**: o alienante **prossegue** ou inicia nova atividade em **6 meses** (art. 133).']],
    'leg:7': [
      ['Lançamento de ofício × declaração × homologação', '**De ofício**: o fisco lança sozinho (IPVA, IPTU, autuações). **Declaração**: o contribuinte informa, o fisco lança. **Homologação**: o contribuinte apura e **paga antes**; o fisco homologa (ICMS).']],
    'leg:8': [
      ['Suspensão × extinção × exclusão', '**Suspensão**: MODERE CCPA (impede a cobrança, não extingue). **Extinção**: pagamento, compensação, prescrição, decadência... **Exclusão**: **isenção e anistia** (impedem o lançamento).'],
      ['Isenção × anistia × remissão', '**Isenção**: dispensa o **tributo** antes do lançamento (exclusão). **Anistia**: perdoa a **infração** anterior à lei (exclusão). **Remissão**: perdoa o **crédito** já constituído (extinção).']],
    'leg:9': [
      ['Decadência × prescrição', '**Decadência**: perde-se o direito de **lançar** (5 anos; não se interrompe). **Prescrição**: perde-se o direito de **cobrar** o crédito constituído (5 anos da constituição definitiva; interrompe-se).'],
      ['Art. 150, § 4º × art. 173, I', '**150, § 4º**: homologação **com pagamento** (ainda que parcial) — 5 anos do **fato gerador**. **173, I**: sem pagamento, ou com dolo, fraude ou simulação — 5 anos do **1º dia do exercício seguinte**.']],
    'cont:5': [
      ['PEPS × custo médio (preços subindo)', '**PEPS**: CMV menor, estoque final maior, **lucro maior**. **Média**: valores intermediários. UEPS é vedado.']],
    'cont:6': [
      ['Valor justo líquido × valor em uso', '**Valor justo líquido**: quanto se obtém **vendendo** o ativo, menos despesas de venda. **Valor em uso**: valor presente dos fluxos de caixa de **usar** o ativo. O recuperável é o **maior** dos dois.'],
      ['Depreciação × amortização × exaustão', '**Depreciação**: bens tangíveis (máquinas, prédios). **Amortização**: intangíveis de vida definida. **Exaustão**: recursos naturais (minas, florestas).']],
    'cont:7': [
      ['Provisão × passivo contingente', '**Provisão**: saída **provável** e estimável → **reconhece**. **Passivo contingente**: saída **possível** → só **divulga**. Remota → nada.']],
    'cont:8': [
      ['Equivalência × método de custo', '**Equivalência**: lucro da investida é receita da investidora; **dividendo reduz o investimento**. **Custo**: só o **dividendo** é receita.']],
    'cont:10': [
      ['Custeio por absorção × variável', '**Absorção**: custos fixos e variáveis no produto; aceito pelas normas e pelo fisco. **Variável**: só variáveis no produto; fixos no resultado; uso gerencial.'],
      ['Custo × despesa × perda', '**Custo**: ligado à **produção**. **Despesa**: para obter receita, fora da produção. **Perda**: anormal e involuntária.']],
    'aud:2': [
      ['Risco inerente × de controle × de detecção', '**Inerente**: suscetibilidade antes dos controles. **Controle**: o controle não prevenir/detectar. **Detecção**: os procedimentos do auditor não detectarem — o único que o auditor **controla**.']],
    'aud:4': [
      ['Existência × integridade', '**Existência**: do **registro** para o documento/bem (superavaliação). **Integridade**: do **documento/fonte** para o registro (subavaliação, passivos omitidos).'],
      ['Confirmação positiva × negativa', '**Positiva**: o terceiro responde sempre. **Negativa**: só se discordar — **menos persuasiva**.']],
    'aud:5': [
      ['Evento subsequente que ajusta × que não ajusta', '**Ajusta**: evidencia condição que **já existia** na data do balanço (falência de cliente já em dificuldade). **Não ajusta** (só divulga): condição **surgida depois** (incêndio em janeiro).'],
      ['Erro × fraude', '**Erro**: não intencional. **Fraude**: intencional — informações fraudulentas ou apropriação indébita de ativos.']],
    'aud:6': [
      ['Ressalva × adversa × abstenção', '**Ressalva**: distorção (ou falta de evidência) relevante **não generalizada**. **Adversa**: distorção relevante e **generalizada**. **Abstenção**: **falta de evidência** com efeitos possíveis relevantes e **generalizados**.'],
      ['Ênfase × outros assuntos', '**Ênfase**: assunto **divulgado** nas demonstrações, fundamental para o entendimento. **Outros assuntos**: assunto **não divulgado** nas demonstrações. Nenhum modifica a opinião.']],
    'aud:7': [
      ['Omissão de saídas × omissão de entradas', '**Estoque real menor** que o calculado: mercadorias **saíram sem nota** (omissão de saídas). **Estoque real maior**: mercadorias **entraram sem nota** (omissão de entradas, pagas com receita omitida).']],
    'adm:13': [
      ['Excesso de poder × desvio de finalidade', '**Excesso**: o agente vai **além da competência**. **Desvio**: age dentro da competência, mas com **fim diverso** do previsto em lei.']],
    'adm:14': [
      ['Dispensa × inexigibilidade', '**Dispensa** (art. 75): competição **possível**, mas a lei dispensa — rol **taxativo**. **Inexigibilidade** (art. 74): competição **inviável** — rol **exemplificativo**.'],
      ['Impedimento × declaração de inidoneidade', '**Impedimento**: no âmbito do **ente** sancionador, até **3 anos**. **Inidoneidade**: **todos os entes**, de **3 a 6 anos**.']],
    'priv:2': [
      ['Nulidade × anulabilidade', '**Nulo**: não convalesce, qualquer interessado ou o MP alega, juiz reconhece de ofício (simulação, objeto ilícito). **Anulável**: vícios (erro, dolo, coação, lesão...) — **decadência de 4 anos**, só os interessados alegam.']],
    'priv:7': [
      ['Corrupção passiva × concussão', '**Concussão**: **exigir** (há constrangimento). **Corrupção passiva**: **solicitar, receber ou aceitar promessa**.']],
    'priv:8': [
      ['Art. 1º × art. 2º da Lei 8.137/1990', '**Art. 1º**: crime **material** (suprimir ou reduzir tributo; exige lançamento definitivo — SV 24); reclusão de 2 a 5 anos. **Art. 2º**: crime **formal** (ex.: deixar de recolher tributo cobrado ou descontado); detenção de 6 meses a 2 anos.']]
  };

  var Fi = function (lei, comp, prazos, exc, pen, termos) { return { lei: lei, l: [['Competências e responsabilidades', comp], ['Prazos e percentuais', prazos], ['Exceções', exc], ['Penalidades', pen], ['Termos que a banca pode trocar', termos]] }; };
  M.ficha = {
    'esp:2': Fi('Lei 8.820/1989 (ICMS do RS), art. 12, e LC 87/1996, art. 13',
      'O **Estado** fixa as alíquotas internas; o **Senado**, as interestaduais (Res. 22/1989 e 13/2012).',
      'Interestaduais: **12%** (MG, RJ, SP, PR, SC), **7%** (N, NE, CO, ES), **4%** (importados). Internas: **17%** modal, **25%** (armas, bebidas alcoólicas, cigarros, perfumaria), **12%** (cesta básica, insumos agrícolas, transporte, veículos novos desde 2026), **20%** (iluminação pública).',
      'IPI **fora** da base em operação entre contribuintes para industrialização ou comercialização. Energia, combustíveis e comunicações: **não** acima da modal (LC 194/2022). Combustíveis: ICMS **monofásico ad rem**.',
      'Erro de alíquota gera lançamento da diferença com multa da Lei 6.537/1973.',
      '"Desconto condicional" (integra) × "incondicional" (não integra); "frete cobrado pelo remetente" (integra); "por dentro" (o ICMS integra a própria base).'),
    'esp:6': Fi('Lei 8.821/1989 (ITCD do RS)',
      'Imóveis: Estado da **situação**. Móveis, títulos e créditos: Estado do **domicílio do falecido** ou do **doador** (EC 132/2023). Alíquota máxima fixada pelo **Senado** (8%).',
      'Causa mortis (UPF-RS): **0%** até 2.000; **3%** até 10.000; **4%** até 30.000; **5%** até 50.000; **6%** acima. Doação: **3%** até 10.000; **4%** acima. Doações entre as mesmas partes em **menos de 1 ano** se somam.',
      'Isenções do art. 7º. Avaliação contraditória na impugnação sobre o valor dos bens.',
      'Lançamento da diferença com multa; responsabilidade pessoal do sucessor, até o quinhão (CTN, art. 131).',
      'A alíquota incide sobre o **valor total** do quinhão (não por faixas). Contribuinte na doação: **doador** (não o donatário, salvo doador no exterior).'),
    'esp:7': Fi('Lei 8.115/1985 (IPVA do RS)',
      'Estado do **domicílio** do proprietário (STF, Tema 708). Base dos usados: valor médio de mercado divulgado pelo **Executivo**.',
      'Alíquotas: **3%** automóveis e camionetas; **2%** motos; **1%** caminhões, ônibus, micro-ônibus e locadoras. Fato gerador do usado: **1º de janeiro**.',
      'Isenção: veículos com **mais de 20 anos** de fabricação, entre outras. Fixação da base: **sem noventena**.',
      'Falta de pagamento: multa e juros; restrições ao licenciamento.',
      '"Aquisição" (novo) × "1º de janeiro" (usado); "locadora" tem alíquota de **1%**, não isenção.'),
    'leg:9': Fi('CTN, arts. 150, § 4º, 173 e 174',
      'Decadência: prazo para a Fazenda **lançar**. Prescrição: prazo para a Fazenda **executar**.',
      'Ambas: **5 anos**. Decadência: 1º dia do exercício seguinte (173, I) ou fato gerador (150, § 4º, com pagamento). Prescrição: da **constituição definitiva**.',
      'Vício formal reabre a decadência (173, II). Declaração sem pagamento: o crédito já está constituído (Súmula 436) e corre a prescrição.',
      'Crédito prescrito ou decaído está **extinto** (art. 156, V): o pagamento dá direito à restituição.',
      '"Despacho que ordena a citação" (interrompe a prescrição) × "citação"; "1º dia do exercício seguinte" × "data do fato gerador".'),
    'priv:8': Fi('Lei 8.137/1990 (crimes contra a ordem tributária)',
      'Ação penal **pública incondicionada**. Representação fiscal para fins penais depois da decisão administrativa final (Lei 9.430, art. 83).',
      'Art. 1º: reclusão de **2 a 5 anos**. Art. 2º: detenção de **6 meses a 2 anos**. Prazo para atender exigência da autoridade: **10 dias** (pode ser convertido em horas).',
      'Crime material só após o **lançamento definitivo** (SV 24). Pagamento integral **extingue** a punibilidade; parcelamento **suspende** a pretensão punitiva.',
      'Art. 3º: crimes **funcionais** (extraviar livro fiscal; exigir vantagem para deixar de lançar; advocacia administrativa fazendária).',
      '"Material" (art. 1º) × "formal" (art. 2º); "contumácia e dolo de apropriação" (ICMS declarado e não pago).')
  };
  var fi = (DBS.irga.metodo || {}).ficha || {}, rom = ['I', 'II', 'III'];
  if (fi['leg:1']) M.ficha['adm:16'] = { lei: 'LC 10.098/1994 — Estatuto dos Servidores Civis do RS', l: [].concat.apply([], [1, 2, 3].map(function (n) { return (fi['leg:' + n] ? fi['leg:' + n].l : []).map(function (r) { return [rom[n - 1] + ' · ' + r[0], r[1]]; }); })) };
  M.extra['esp:2'] = '<div class="mt-bloco"><div class="mt-h">🧮 Roteiro para questões de cálculo do ICMS</div><ol style="margin:.3em 0 0 1.2em"><li>A operação é interna ou interestadual? Para contribuinte ou consumidor final?</li><li>Monte a base: valor + frete do remetente + seguros + descontos condicionais − descontos incondicionais (+ IPI só se for para consumidor final ou uso e consumo).</li><li>Aplique a alíquota sobre a base "por dentro" (o ICMS já está no preço).</li><li>Se houver ST: base ST = (valor + IPI + frete) × (1 + MVA); ICMS-ST = base ST × alíquota interna − ICMS próprio.</li></ol></div>';

  Object.keys(M.cmp).forEach(function (k) {
    var p = k.split(':');
    M.cmp[k].forEach(function (c) { F.push({ ar: p[0], t: +p[1], f: c[0] + ': qual é a diferença?', v: c[1], ex: 0, cmp: 1 }); });
  });
})();
