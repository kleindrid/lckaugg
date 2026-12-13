PASTA DE NOTAS POR CAPÍTULO (src/assets/notes/)
================================================

As notas funcionam como FICHAS DOS RESIDENTES DA REPÚBLICA (Dorm 304)
e ficam salvas acumulativamente no celular ao avançar os capítulos.

Como editar:
1. Arquivos na pasta (carregados automaticamente pelo jogo):
   - Qualquer arquivo .txt colocado em src/assets/notes/ (exceto este README.txt) é importado automaticamente pelo jogo, sem precisar mexer no código TypeScript!
   - Exemplos: chapter1.txt, chapter2.txt, ..., chapter9.txt, victims_2008.txt, victims_registry.txt

2. Cada nota é separada por uma linha com: ---
   Campos de cada nota:
   title: Título da nota (ex: Resident File #01 — Hyunjoon)
   updatedAt: Horário/data exibida (ex: Today, 03:45)
   body: Conteúdo completo da nota (aceita linhas em branco para espaçamento entre parágrafos e **texto em negrito** para títulos de cada dia/seção)

3. Tags opcionais para controlar quando a nota aparece no jogo:
   chapter: 3                  (aparece a partir do capítulo 3; aceita lista como "1, 2")
   exactChapter: 3             (aparece apenas no capítulo 3; aceita lista como "5, 6")
   if_dead: minhyung           (só aparece se o personagem "minhyung" morrer)
   if_alive: minhyung          (só aparece enquanto o personagem estiver vivo)
   trigger: dossiers_unlocked  (só aparece após o evento acontecer no capítulo)
   unless_trigger: evento_x    (aparece enquanto o evento ainda NÃO tiver acontecido)
