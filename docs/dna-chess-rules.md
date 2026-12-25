# DNA Chess: current rules (v1.3)

This page is the current ruleset. `dna-chess-design.md`, `dna-chess-playtest-01.md`
and `dna-chess-vs-chess.md` record earlier versions.

**Goal.** The board is 9×9. Your back row is your genome: 9 genes. Mutate 5 of
your opponent's genes before they mutate 5 of yours. That is more than half, and
a cell with 5 mutated genes has cancer and loses.

**Start.** Each side has 9 genes, a row of 9 RNA, and one of each enzyme. The
enzymes stand between the genes and the RNA, in random columns. The other side
gets the same setup, turned around. Blue goes first.

## A turn

1. **Transcribe.** On every third turn, one of your genes makes one RNA by itself,
   in the square in front of it. A polymerase reads the genome from left to right. It uses the
   next healthy gene that has an empty square in front. An arrow marks
   that gene one turn before.
2. **Take one action.** Build an enzyme, move, capture, or use an enzyme.

## Molecules

| Molecule | Cost | Moves and captures | Acts on genes it touches (8 directions) |
|---|---|---|---|
| RNA | made by genes | 1 square straight | nothing; it blocks squares and pays for enzymes |
| Ligase | 2 RNA | 1 square, any direction | repairs one of your genes, and is used up |
| Nuclease | 2 RNA | any distance on diagonals | mutates one enemy gene |
| Transposase | 2 RNA | jumps in an L, over other molecules | mutates one enemy gene that is one jump away |
| Cas9 | cannot be built | any distance, any direction | mutates one enemy gene |
| Helicase | 3 RNA | any distance in a straight line | nothing; it hunts and guards |

- **Chess pieces.** RNA is the pawn, Nuclease the bishop, Helicase the rook,
  Transposase the knight and Cas9 the queen. Ligase moves like a king.
- **Capture.** Move onto an enemy molecule to capture it, as in chess. Any
  molecule can capture any other molecule. Nobody can capture a gene.
- **Build.** The RNA that you tap becomes the enzyme. The rest of the cost comes
  from your nearest other RNA.
- If you have no legal action, your turn passes.

## Gene states

| State | Look | Effect |
|---|---|---|
| Healthy | whole strand in the color of the side | makes RNA |
| Under attack | orange glow | an enemy enzyme can mutate it next turn |
| Mutated | broken gray strand with an orange tumor | makes no RNA, and counts toward 5 |
| Repaired | healthy strand with a green patch | makes RNA, and does not count |

Enzymes and RNA have no states. A capture removes them from the board, and they
appear in the tray of the side that captured them.

## The clock

The clock is 45 turns for each player. After that, genes make no more RNA.

- The cell with more mutated genes has cancer and loses.
- If the two are level, play continues, and the first lead wins.
- If they are still level after 18 more turns each, the game is a draw.

## Why the rules are what they are

The rules were tuned with games of the AI against itself.

- **Why a clock.** With captures and no clock, careful play never ended. New
  molecules replaced captured ones faster than either side could win.
- **Why RNA is scarce.** With one new RNA each turn, the two sides together
  built about 29 enzymes in a careful game, and a lost enzyme cost little.
- **Why the enzymes start in random columns.** With a row of RNA and nothing
  else, 87% of games opened with three Nucleases in a row. There were about 2
  common opening lines. The random setup gives about 14, from 15,120 possible
  starts.
- **Why RNA stands in front.** Without it, many games opened with captures on the
  first turn.
- **Why Cas9 cannot be built.** When a side could buy it for 5 RNA, almost every
  game opened with it.
- **Why the Transposase stays on the board.** When a mutation used it up, the AI
  built about one in two games.
- **Why not 10×10.** Openings were not more varied, games were longer, and the
  squares were too small on a phone.

## Balance check

These are results from the final rules, with the AI on both sides. "First" is
Blue, the side that moves first.

| Test | Games | First won | Second won | Draws |
|---|---|---|---|---|
| Normal | 1393 | 657 | 733 | 3 |
| Hard | 345 | 162 | 183 | 0 |

The second side has a small advantage: it won about 53% of the games.

In a run of 450 Normal games:

- 284 games ended with 5 mutated genes, 141 on the clock and 24 in overtime.
- A game had about 74 moves, 8 mutations, 1 repair and 22 captures.
- In 254 games, the winner had more mutated genes than the loser at some point.
- The side with more material at move 15 won 64% of the games.

In mixed pairs, Normal beat Easy 98 to 2, and Hard beat Normal 86 to 3. The Hard
tests gave the AI less time to think than the real game does.
