# Test strategy

Independent convex polygon clipping computes intersection area for 63,504 pair states and checks independent quarter rotation coordinates. Explicit touching, overlap, reference area and invalid pose tests. Eight hosted Chromium journeys check actual SVG points, positive geometry, keyboard arrow movement, touch Apply, invalid bounds rejection, undo/reference/reset, archive readiness, local GET-only and responsive overflow. 

## Verified evidence — 2027-01-01 UTC

Source tested: `b9a3d3e47d57d6bbff307e6f374be78da513eb3d`.

| Gate | Observed result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/paper-tessera-assembly/actions/runs/53182731521) | Passed; verify job 164689941268, deploy job 164690229948 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × two motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/paper-tessera-assembly/actions/runs/53182731787) | JavaScript/TypeScript and Actions analyses passed and uploaded |
| Additional independent coverage oracle | 448 quarter-turn poses, 100,576 pose-pair comparisons; exact reference coverage by 144 target subdivision samples |

The independent point-coverage oracle subdivided the bounded virtual unit cells to test interiors of the supplied axis/diagonal polygons. It verified that the intersection test agreed for each specified pair and that the reference set covered the complete target with no shared interior sample. This limited oracle validates the original virtual test shapes, not arbitrary polygons or real-world dimensions.

## Actual deployed browser journey

The live board rendered seven real colored SVG polygons. Spread reported zero overlap and one of seven pieces inside the target. Reference square reported zero overlap, seven of seven inside and Exact square filled. Moving B's draft left the applied image intact; applying B at 3,3 produced the A–B overlap and Not filled. Undo restored the reference. An origin beyond the board was rejected without changing the prior polygon list or receipt. Spread restored the separate arrangement, and a 90° rotation of B changed its actual points to 7,0 7,3 4,0. The bright paper palette, full integrated controls and central board were inspected. No root horizontal overflow or application-origin console errors occurred.

GitHub showed zero open dependency vulnerability, malware, code scanning and secret scanning alerts, only main, no open issues or pull requests. These are observed counts and not a security certification.

## Reproduce the checks

Run `npm test` for the model oracle. Install the pinned development-only browser test runner as documented in README and set `CHROMIUM_PATH` to an available executable before `npm run test:browser`. The harness exercises actual SVG polygon attributes, native spinbutton movement and touch, draft/apply, bounds rejection, overlap/coverage, Undo and preset restoration, archive navigation readiness and root fit on locally served fictitious data. No physical fabrication, measurements or real user data are part of the test.
