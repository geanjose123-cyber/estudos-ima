# Estudos IMA/SC — Engenheiro Agrônomo

Aplicativo web (PWA) de estudos para o concurso do Instituto do Meio Ambiente de Santa Catarina (Edital 001/2026, banca FURB): plano semanal, teoria por área, questões com gabarito comentado, simulado e revisão de erros.

- Banco com cerca de 2.000 questões: as do material original (com 64 reais da FURB), 68 questões reais de provas de Engenheiro Agrônomo de outras bancas (gabaritos revisados) e 1.702 questões inéditas no estilo FURB (`data/banco.js`), com filtros por origem e por tema.
- Anotações: marca-texto por seleção, anotação escrita em cada tópico e questão, ⭐ para marcar questões, caneta/marca-texto/borracha para escrever por cima do conteúdo (com S Pen, o dedo continua rolando a tela), folha de rascunho e a aba "📝 Anotações" reunindo tudo. Os desenhos ficam no IndexedDB do aparelho e entram no backup.
- Painel "Hoje": contagem regressiva, próximos passos do plano, sequência de dias de estudo, retrato por disciplina e mapa do edital (tópicos concluídos com o botão "Concluí este tópico").
- Cronômetro de foco (Pomodoro de 25/50/90 min ou livre) sempre à mão na barra superior, com sons ambiente gerados no próprio aparelho; as sessões ficam registradas.
- Menu lateral (recolhível; gaveta no celular) e tema claro, escuro ou automático. Fonte Manrope embutida (SIL Open Font License 1.1, ver `LICENSE-Manrope.txt`).
- Plano numerado: cada tarefa de conteúdo mostra o **Tópico N** da disciplina e um botão **🎲 10 questões**, que sorteia 10 questões daquele assunto (primeiro as ainda não respondidas). Nessas rodadas o gabarito comentado só aparece quando você toca em **Finalizar** (até lá dá para trocar a resposta). O mesmo botão aparece no painel Hoje e em cada tópico das áreas.
- Progresso ligado: concluir um tópico marca a tarefa do plano e vice-versa; acertar pelo menos 5 das 10 questões sorteadas conclui o tópico; terminar um simulado de 60 questões marca a tarefa do simulado.
- 🃏 Flashcards (aba em Prática): 642 cartões cobrindo os 58 tópicos do edital (`data/flash.js`), 15 deles transcritos do caderno de Solos I. Vira o cartão com toque ou Espaço e responde Errei/Difícil/Bom/Fácil (teclas 1 a 4): a repetição espaçada calcula quando cada cartão volta (até 30 dias). Baralhos por disciplina e tópico, limite de novos por dia (10/20/40), revisão livre, botão "🃏 flashcards deste tópico" em cada tópico, aviso no painel Hoje e criação dos próprios cartões. Tudo entra no backup e na sincronização.
- ☁️ Sincronizar (menu lateral): deixa o progresso igual no tablet, celular e computador, guardando tudo num gist secreto da conta do GitHub do usuário (chave de acesso só com a permissão `gist`, que fica apenas no aparelho). Sincroniza sozinho ao abrir, alguns segundos depois de cada mudança e a cada 3 minutos. O site aberto dentro do Claude não consegue falar com o GitHub (o navegador bloqueia), então lá o painel leva ao app e permite copiar o progresso para colar no app em **Trazer progresso do site**. Qualquer chave da mesma conta do GitHub encontra o mesmo progresso.
- Funciona offline depois de instalado (service worker).
- Android (Chrome): menu ⋮ → **Instalar app**.
- iPad (Safari): Compartilhar → **Adicionar à Tela de Início**.

Publicado com GitHub Pages a partir da branch `main`, pasta raiz.
