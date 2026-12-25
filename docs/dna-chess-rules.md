# DNA Chess: current rules (v1.1)

This page is the current ruleset. `dna-chess-design.md`, `dna-chess-playtest-01.md`
and `dna-chess-vs-chess.md` record earlier versions.

**Goal.** The board is 9×9. Your back row is your genome: 9 genes. Mutate 5 of
your opponent's genes before they mutate 5 of yours. That is more than half, and
a cell with 5 mutated genes has cancer and loses.

**Start.** Each side has 9 genes and 3 RNA. Blue goes first.

## A turn

1. **Transcribe.** One of your genes makes one RNA by itself, in the square in
   front of it. A polymerase reads the genome from left to right. It uses the
   next healthy gene that has an empty square in front. An arrow marks that gene.
2. **Take one action.** Build an enzyme, move, capture, or use an enzyme.

## Molecules

| Molecule | Cost | Moves and captures | Acts on genes it touches (8 directions) |
|---|---|---|---|
| RNA | made by genes | 1 square straight | nothing; it blocks squares and pays for enzymes |
| Ligase | 2 RNA | 1 square, any direction | repairs one of your genes, and is used up |
| Nuclease | 2 RNA | any distance on diagonals | mutates one enemy gene |
| Helicase | 4 RNA | any distance in a straight line | nothing; it hunts and guards |

- **Capture.** Move onto an enemy molecule to capture it, as in chess. Any
  molecule can capture any other molecule. Nobody can capture a gene.
- **Build.** The RNA that you tap becomes the enzyme. The rest of the cost comes
  from your nearest other RNA.
- If you have no legal action, your turn passes.

## The clock

Each cell reads its 9 genes 4 times, so the clock is 36 turns for each player.
After that, genes make no more RNA.

- The cell with more mutated genes has cancer and loses.
- If the two are level, play continues, and the first lead wins.
- If they are still level after 18 more turns each, the game is a draw.

## Why the numbers are what they are

The rules were tuned with games of the AI against itself.

- **Why a clock.** With captures and no clock, careful play never ended. New
  molecules replaced captured ones faster than either side could win.
- **Costs of 2, 2 and 4.** When the Helicase was cheaper, both sides built little
  else, and few genes were mutated.
- **No push.** The Helicase used to push enzymes back. A capture is a stronger
  use of the same tap, so the push is gone.
- **What a game looks like.** In 70 test games at the Normal level, the first
  player won 28, the second player won 40, and 2 were draws. A game had about 7
  mutations, 4 repairs and 19 captures.
