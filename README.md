# Paper Tessera Assembly

An original tangram-inspired virtual paper study: seven distinct convex pieces, a real placement board, overlap receipts and an exact square reference. This is not the canonical tangram set or a general puzzle solver.

![Original colored virtual paper study](site/art/cover.svg)

## Interaction

Choose a piece A–G. Edit its integer horizontal/vertical origin and quarter-turn rotation. Apply commits only if the transformed piece lies entirely in the 12×12 board. Interior overlap is allowed for visual exploration and explicitly reported. Undo restores one of 20 past arrangements; Spread restores the initial state; Reference square shows the independently specified exact 6×6 arrangement.

## Model

One square (area9), four triangular half-squares (area4.5 each), one rectangle (area3) and one rectangle (area6) total 36 square graphic units. Rotate vertices by integer quarter turns, normalize minima and translate. Interior overlaps are detected by separating axes of all edges for each convex pair: if any projected intervals are separated or touch, there is no interior overlap. All values are integer; touching is permitted.

The dashed target spans3…9 on both axes. If all seven pieces are within target and no interior overlaps exist, their fixed total area equals that square's area. Only then the receipt reports exact fill; no arbitrary solution claims.

```mermaid
flowchart LR
 A[Native draft] --> B[Quarter rotate and translate]
 B --> C[Bounds check]
 C --> D[Applied polygons]
 D --> E[Exact overlap pairs]
 D --> F[Target containment]
 E --> G[Exact fill receipt]
 F --> G
```

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent convex clipping and quarter-turn oracle verifies 63,504 pair states including translated, rotated, touching and overlapping polygons. Checks fixed total area, reference coverage and invalid movement. Eight hosted Chromium journeys inspect actual SVG point lists, positive displayed geometry, native keyboard/touch, draft, out-of-board rejection, overlap/inside/filled receipts, undo/reset, archive readiness, local GET-only and overflow. The actual [Pages workflow 53182731521](https://github.com/brajesh31-dev/paper-tessera-assembly/actions/runs/53182731521) passed both model suites and all eight browser journeys on source commit `b9a3d3e47d57d6bbff307e6f374be78da513eb3d`. [CodeQL](https://github.com/brajesh31-dev/paper-tessera-assembly/actions/runs/53182731787) successfully analyzed JavaScript/TypeScript and Actions. See [verification evidence](docs/TESTING.md).

## Scope

Virtual graphic paper only, no real cutting, fabrication, construction, dimensional advice or arbitrary puzzle solving. Original artwork and source, fictional studio. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Try the paper board

[Open the interactive assembly](https://brajesh31-dev.github.io/paper-tessera-assembly/bench.html) or browse the [original specimen archive](https://brajesh31-dev.github.io/paper-tessera-assembly/work.html).

The opening Spread arrangement places the seven colorful shapes separately in the large cream graph-paper board. Each identified piece is a real SVG polygon, and the square target is distinguished by its dashed outline. Above, a single mustard control strip spans the page; its native inputs let you choose an identified piece and specify an integer origin and quarter turn.

1. Choose **Reference square**. All seven polygons are inside the target, no interior-overlap pairs remain, and the receipt says Exact square filled.
2. Choose piece B and change its origin to 3,3. Before Apply, the current square and filled receipt stay intact. Apply the move to see B overlap A. The receipt names A–B and switches to Not filled even though all seven pieces are inside the target.
3. Undo restores the exact reference fill. Try a horizontal origin of 12 for a piece with positive width: Apply rejects the out-of-board placement, reports the reason, and preserves the previous valid arrangement.
4. Use **Spread** to restore the separate pieces. Select piece B, choose 90° and apply. The SVG triangle changes its actual point list; the receipt still reports whether it is inside the target or overlapping another.

## Why the coverage receipt is meaningful

All seven original polygons have a fixed sum of 36 virtual square units. The target has the same area. The receipt does not infer success simply from the pieces being near the square; it requires both full containment and no interior overlaps. Shared boundary lines are allowed; positive-area intersection is not. An overlapping or out-of-target composition is a valid visual exploration but cannot claim the reference fill. The app does not enumerate or promise solutions to arbitrary puzzles.

## Design and accessibility

Warm cream paper, coral, teal, violet and lime give each original shape a distinct printed appearance. Letter identifiers make piece selection possible without relying on color. Native spinbuttons and the quarter-turn select preserve keyboard interaction. The control strip is integrated above a centered board, rather than using a separate narrow side rail. The graphic uses no physical paper measurements and no fabrication or construction process; all dimensions are fictional virtual cells. There are no uploads, account, network service, persistence or external submissions.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Pure virtual polygons, bounded placement, overlap and coverage receipt |
| `site/app.mjs` | Native form, SVG rendering, draft, Undo and presets |
| `site/bench.html` | Integrated controls, assembly board and receipt |
| `site/work.html` | Original illustrated study archive |
| `site/art/` | Seven original vector assets including the mark |
| `tests/model.test.mjs` | Independent convex clipping and rotation oracle |
| `tests/browser.cjs` | Actual SVG geometry and interaction verification |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
