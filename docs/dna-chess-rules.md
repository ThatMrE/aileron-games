# DNA Chess: current rules (v1.2)

This page is the current ruleset. `dna-chess-design.md`, `dna-chess-playtest-01.md`
and `dna-chess-vs-chess.md` record earlier versions.

**Goal.** The board is 9×9. Your back row is your genome: 9 genes. Mutate 5 of
your opponent's genes before they mutate 5 of yours. That is more than half, and
a cell with 5 mutated genes has cancer and loses.

**Start.** Each side has 9 genes and a full row of 9 RNA in front of them. Blue goes first.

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
| Helicase | 3 RNA | any distance in a straight line | nothing; it hunts and guards |

- **Capture.** Move onto an enemy molecule to capture it, as in chess. Any
  molecule can capture any other molecule. Nobody can capture a gene.
- **Build.** The RNA that you tap becomes the enzyme. The rest of the cost comes
  from your nearest other RNA.
- If you have no legal action, your turn passes.

## The clock

The clock is 36 turns for each player. After that, genes make no more RNA.

- The cell with more mutated genes has cancer and loses.
- If the two are level, play continues, and the first lead wins.
- If they are still level after 18 more turns each, the game is a draw.

## Why the numbers are what they are

The rules were tuned with games of the AI against itself.

- **Why a clock.** With captures and no clock, careful play never ended. New
  molecules replaced captured ones faster than either side could win.
- **Why RNA is scarce.** With one new RNA each turn, the two sides together
  built about 29 enzymes in a careful game, and a lost enzyme cost little.
  The start row and one RNA in three turns make each enzyme matter.
- **Why the Helicase costs 3.** At 4 RNA, a game had about one Helicase.

## Balance check

These are results from the final rules, with the AI on both sides. "First" is
Blue, the side that moves first.

| Test | Games | First won | Second won | Draws |
|---|---|---|---|---|
| Normal, the 100-game run | 100 | 50 | 50 | 0 |
| Normal, large run | 1263 | 638 | 621 | 4 |
| Hard | 137 | 72 | 64 | 1 |

In the 100-game run:

- 66 games ended with 5 mutated genes, 25 on the clock and 9 in overtime.
- A game had about 57 moves, 8 mutations, 2 repairs and 11 captures.
- In 56 games, the winner had more mutated genes than the loser at some point.
- The side with more material at move 15 won 70% of the games.

Skill decides most games. In mixed pairs, Normal beat Easy 98 to 2, and Hard beat
Normal 93 to 5. The Hard tests gave the AI less time to think than the real game does.
