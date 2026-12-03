# Estudos IMA/SC — Engenheiro Agrônomo

Aplicativo web (PWA) de estudos para o concurso do Instituto do Meio Ambiente de Santa Catarina (Edital 001/2026, banca FURB): plano semanal, teoria por área, questões com gabarito comentado, simulado e revisão de erros.

- Banco com cerca de 2.000 questões: as do material original (com 64 reais da FURB), 68 questões reais de provas de Engenheiro Agrônomo de outras bancas (gabaritos revisados) e 1.702 questões inéditas no estilo FURB (`data/banco.js`), com filtros por origem e por tema.
- Anotações: marca-texto por seleção, anotação escrita em cada tópico e questão, ⭐ para marcar questões, caneta/marca-texto/borracha para escrever por cima do conteúdo (com S Pen, o dedo continua rolando a tela), folha de rascunho e a aba "📝 Anotações" reunindo tudo. Os desenhos ficam no IndexedDB do aparelho e entram no backup.
- Painel "Hoje": contagem regressiva, próximos passos do plano, sequência de dias de estudo, retrato por disciplina e mapa do edital (tópicos concluídos com o botão "Concluí este tópico").
- Cronômetro de foco (Pomodoro de 25/50/90 min ou livre) sempre à mão na barra superior, com sons ambiente gerados no próprio aparelho; as sessões ficam registradas.
- Menu lateral (recolhível; gaveta no celular) e tema claro, escuro ou automático. Fonte Manrope embutida (SIL Open Font License 1.1, ver `LICENSE-Manrope.txt`).
- Funciona offline depois de instalado (service worker).
- Android (Chrome): menu ⋮ → **Instalar app**.
- iPad (Safari): Compartilhar → **Adicionar à Tela de Início**.

Publicado com GitHub Pages a partir da branch `main`, pasta raiz.
