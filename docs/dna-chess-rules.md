# DNA Chess: current rules (v1.0)

This page is the current ruleset. `dna-chess-design.md`, `dna-chess-playtest-01.md`
and `dna-chess-vs-chess.md` record earlier versions.

**Goal.** The board is 8×8. Your back row is your genome: 8 genes. Mutate 5 of
your opponent's genes before they mutate 5 of yours. A cell with 5 mutated genes
has cancer and loses.

**Start.** Each side has 8 genes and 3 RNA. Blue goes first.

## A turn

1. **Transcribe.** One of your genes makes one RNA by itself, in the square in
   front of it. A polymerase reads the genome from left to right. It uses the
   next healthy gene that has an empty square in front. An arrow marks that gene.
2. **Take one action.** Build an enzyme, move one molecule, or use an enzyme.

## Molecules

| Molecule | Cost | Moves | Acts on what it touches (8 directions) |
|---|---|---|---|
| RNA | made by genes | up to 3 squares straight | nothing; it blocks squares and pays for enzymes |
| Nuclease | 3 RNA | any distance on diagonals | mutates one enemy gene |
| Ligase | 2 RNA | 1 square, any direction | repairs one of your genes, and is used up |
| Helicase | 1 RNA | up to 3 squares straight | pushes an enemy enzyme up to 3 squares back toward its own side |

- **Build.** The RNA that you tap becomes the enzyme. The rest of the cost comes
  from your nearest other RNA.
- **Destroy RNA.** Any molecule can move onto enemy RNA to destroy it.
- Nothing can destroy an enzyme.
- If you have no legal action, your turn passes.

## Why the numbers are what they are

The rules were tuned with games of the AI against itself. All results are from
the Normal level.

- **Ligase is used up.** When a Ligase could repair again and again, about 80%
  of test games had no winner.
- **Costs of 1, 2 and 3.** In 80 test games, every game ended with a winner. The
  first player won 42 and the second player won 38.
- **Length.** Of those 80 games, 11 passed 200 turns. The longest had 770. A turn
  is one action by one player.
