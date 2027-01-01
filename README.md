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

Independent convex clipping and quarter-turn oracle verifies 63,504 pair states including translated, rotated, touching and overlapping polygons. Checks fixed total area, reference coverage and invalid movement. Eight hosted Chromium journeys inspect actual SVG point lists, positive displayed geometry, native keyboard/touch, draft, out-of-board rejection, overlap/inside/filled receipts, undo/reset, archive readiness, local GET-only and overflow. Hosted pending.

## Scope

Virtual graphic paper only, no real cutting, fabrication, construction, dimensional advice or arbitrary puzzle solving. Original artwork and source, fictional studio. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
