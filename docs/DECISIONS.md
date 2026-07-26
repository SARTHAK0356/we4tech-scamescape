# Scam Escape — Decision Log

> Every architecture/scope/naming decision, newest first. Format: date · decision · rationale.

## 2026-07-19 — Engine freeze intentionally relaxed for fog-of-war + the maze builder (user-directed)
The M5 engine freeze said "content/UI only from here." The user then directed two enhancements that are genuinely engine work: Explorer fog-of-war (`systems/FogOfWar.ts`) and a new rooms-and-corridors maze builder. Both were already scheduled for M7 in the GDD/PLAN (fog = §7.6 / PLAN M7 "Fog of war"; real level design = M7), so this pulls planned work forward rather than adding unplanned scope. Logged explicitly so the freeze's intent (no *casual* engine growth) stays clear — these were deliberate, user-requested exceptions, not drift.

## 2026-07-19 — UI theme overrides the GDD §18 "Friendly Flat-Tech" palette → dark "Matrix" cyber theme
The GDD §18 specifies a warm, light "Friendly Flat-Tech" look (teal/coral/amber on paper, Nunito + Atkinson Hyperlegible). The user asked for a production Matrix aesthetic instead. Confirmed via AskUserQuestion that accessibility (a §20 launch requirement, non-negotiable per CLAUDE.md) must be preserved — chose "Matrix look, stay accessible." Reconciliation: dark phosphor-green theme with cinematic glow/rain on *decorative* surfaces, but functional text stays high-contrast and legible, a legible sans (not mono) is used for body/buttons, tap targets stay 56px, `--text-scale` is honored, and reduced-motion (OS media query + in-game setting) disables animation/rain. The §18 palette tokens are superseded; the accessibility mandate is not.

## 2026-07-19 — Fog of war: per-frame RenderTexture fill + radial erase, circular reveal only (v1)
`FogOfWar` fills a world-space RenderTexture near-black each frame and erases a soft radial brush at the player — the GDD §21.7 "RT erase" approach. Per GDD §7.6, v1 uses a plain circular reveal; wall-aware shadowcasting (reusing the enemy vision rays) and persistent "memory fog" of visited tiles are both explicitly deferred (REVIEW-LATER.md). Reveal radius lives in `config/difficulty.ts` (`fogRevealTiles`, null = Guided full-visibility) so it's a tuning value, not hard-coded.

## 2026-07-19 — Varied mazes via a rooms-and-corridors builder, not Tiled (still no editor)
To fix the "every level is the same snake corridor" sameness without a Tiled editor, added `buildRoomsMap` (rectangular rooms + L-shaped corridors, connectivity guaranteed by construction) rather than hand-drawing ASCII (error-prone) or blocking on Tiled. Each level defines its own rooms/corridors → genuinely distinct topology (linked rooms / concentric vault / hub-and-spoke). The GDD's exact per-level layouts (spiral, 4-jetty hub) are approximated, not reproduced — faithful geometry is still a Tiled-editor job for M7. Object coordinates are hand-placed and validated by the BFS reachability + floor-placement tests.

## 2026-07-19 — M5.5 lean scope: no new mechanics, real content on existing systems (user-approved)
The GDD's literal M5.5 needs Strength Gates (L1), Inspect Lens (L2), bait tiles, and the first Scam Artifact — all new engine/gameplay code, arriving immediately after the M5 engine-freeze checkpoint. Presented the tension to the user directly (3 options: full spec / lean / one-mechanic-middle-ground); **user chose the lean option**. All 3 M5.5 levels are built entirely from mechanics that already existed at end of M5 (keys/cards, firewall traps, switches/doors, checkpoints, patrol/Angler/Caller enemies, quiz), with real per-level content (knowledge cards, question pools) matching the GDD's specified topics. Deferred mechanics land with M7's themed-trap/mechanic content pass, which the GDD already scheduled them for.

## 2026-07-19 — Level maps stay hand-built fixtures; boustrophedon generator factored into a shared helper
No Tiled editor became available this session, so M5.5's 3 new levels continue M2's "Tiled-JSON-shaped but hand-built" fixture pattern rather than blocking on real `.tmj` authoring. To avoid tripling the ~30-line wall/floor generation algorithm, it was factored out of the original test-room fixture into `scenes/fixtures/mazeBuilder.ts` (`buildBoustrophedonMap`), used by all 3 new levels; the original test-room fixture itself was left untouched (works, has 15 passing tests, no reason to risk it for a pure DRY refactor). Trade-off: all 3 new levels share the same "snake corridor" shape rather than the GDD's specified spiral/hub-and-spoke layouts (see REVIEW-LATER.md) — real branching-maze authoring is a Tiled-editor job, deferred to M7.

## 2026-07-19 — Minimal router is a plain function-based state machine, not a class/library
`ui/router.ts` is ~40 lines: a screen-mount function (`showScreen`) plus a way to hand off to Phaser (`initRouter`/`startLevel`). No history stack, no URL sync, no framework. This is deliberately the smallest thing that makes Main Menu → Level Select → Pre-Level → Game navigable for M5.5; GDD's full router (all M6 screens, back-stack, transitions) is explicitly a separate, later milestone (PLAN.md M6 already budgets for it as "~40-line state machine" — this session's version is that same scale, just scoped to 3 screens instead of the full set).

## 2026-07-19 — No `QuizBridgeScene`; quiz launches as a DOM overlay directly from GameScene
The GDD (§12.2, §32) names a `QuizBridgeScene` as the door→pause→quiz→result bridge. Since every quiz screen (questions, feedback, results) is DOM-owned per the project's hybrid-rendering rule, an actual Phaser `Scene` subclass would exist only to hold a name — no canvas rendering, no Phaser lifecycle needed. Extends the exact same reasoning already logged for M2's HUD/PauseMenu-as-DOM decision: `GameScene.launchQuiz()` pauses itself and calls `ui/components/QuizScreen.ts` directly, identical in shape to how the Knowledge Card modal and pause menu already work.

## 2026-07-19 — The 5 GDD question "types" share one DOM renderer
`mcq`/`tf`/`scenario`/`image`/`spot` all resolve to "pick from `options`, tracked by id" in `QuizScreen.ts` — the schema (mirrored from the GDD's own §25.2 example) only really differentiates `image` (adds an `imageId` illustration slot) structurally; `tf`/`scenario` are the same shape as `mcq` with different prompt framing. True hotspot-based Spot-the-Scam interaction is deferred until real content exists to design against (see REVIEW-LATER.md) — building bespoke click-geometry code for a mechanic with zero authored questions would be speculative, untestable work.

## 2026-07-19 — `QUIZ_ANSWERED` added as a new GameState action, not folded into `CARD_REVIEWED`
Quiz answers update a card's `accuracy.right`/`.wrong` (already-existing save fields, unused until now), which is semantically distinct from `CARD_REVIEWED`'s `views`/`lastReviewedAt` (re-reading a card from the Library/pause menu). Keeping them separate actions matches the existing GameState pattern of one action per distinct user action, and means `computeLifetimeAccuracy` (QuizEngine's adaptive-difficulty input) only ever reflects real quiz attempts, not card views.

## 2026-07-19 — ContentService loads content via Vite `import.meta.glob`, not fetch
`core/ContentService.ts` bundles `data/knowledge/*.json` and `data/levels/*.json` at build time via `import.meta.glob(..., {eager:true})` instead of runtime `fetch()`. No loading state to manage, no network round-trip for offline-first play, and — because Vitest shares Vite's transform pipeline — the exact same code path is testable in Node without mocking `fetch`. Trade-off: all content ships in the main JS bundle rather than being lazy-loaded per level; acceptable for now (content is tiny — 1 test level) but worth revisiting once M7 adds ~70 real cards (candidate for `import.meta.glob`'s lazy/non-eager mode, loaded per-level on demand, at that point).

## 2026-07-19 — Zod schemas shared verbatim between runtime (`ContentService`) and build-time (`validate-content.ts`)
Both import the same `src/types/content.ts` schemas rather than each maintaining its own shape-checking. `ContentService` runs them defensively (bad file → dropped + logged, game keeps running); `validate-content.ts` runs them authoritatively (bad file → CI fails). One schema, two enforcement levels, matching the SaveService's existing "never crash, warn" pattern extended to content.

## 2026-07-19 — `data/levels/*.json`'s enemy-params field left unpopulated
GDD §25.3 describes level JSON carrying enemy *behavior* params (patrol wait, sweep speed) separately from Tiled's patrol *geometry*. M3 already put all of that tuning directly into Tiled object custom properties instead (`EnemySpawnBlueprint.params`), so duplicating it into level JSON would create two sources of truth for the same numbers. The schema field stays (for GDD fidelity / in case a future authoring workflow wants it) but is left `[]` in seed content — see REVIEW-LATER.md.

## 2026-07-19 — Enemy AI split into a pure FSM reducer + Phaser glue
`core/EnemyFSM.ts` (`tickEnemyFSM(state, input, config)`) mirrors `GameState`'s pure-reducer pattern exactly — no Phaser imports, every transition edge unit-tested (34 cases). Vision (`systems/VisionSystem.ts`), pathfinding (`systems/Pathfinder.ts`), raycasting (`utils/raycast.ts`), junction-finding (`utils/mazeGraph.ts`), and alert broadcast (`systems/AlertNetwork.ts`) are all pure too. Only `entities/Enemy.ts` (movement application, cone rendering, sprite state) is Phaser-coupled and thus unverified without a browser. Same reasoning as M1/M2's untested-glue pattern, deliberately extended here because M3 is the milestone where getting the logic *right* matters most and a browser tool still isn't available.

## 2026-07-19 — Enemy catch reuses the trap catch pattern exactly
`GameScene.spawnEnemies()` registers `physics.add.overlap(player, enemy, ...)` and calls the same `handleCatch()` used for `FirewallBeamTrap`, gated on `enemy.isCatching()` (FSM mode === CHASE) instead of `trap.isDangerous()`. Avoids a second respawn/cooldown/analytics pathway; `enemyConfig.catchRadiusPx` exists in config per the GDD but is currently unused since overlap-based detection (matching existing entities) was simpler and consistent — worth revisiting only if hitbox-based catch proves too generous/strict in playtesting.

## 2026-07-19 — Alert broadcast gated to Explorer mode only, not a difficulty-table field
`GameScene.tickEnemies()` checks `this.mode === 'explorer'` directly rather than adding an `alertBroadcastEnabled` field to `config/difficulty.ts`. The GDD's own M3 checklist item says "alert broadcast in Explorer mode" as a mode-level (not tunable) behavior, so a boolean config field would just be an alias for the mode check. Revisit if Guided ever needs a scaled-down broadcast instead of none.

## 2026-07-19 — Ghost Walk mercy mechanic deferred out of M3
GDD §13.2's Guided-mode "3 catches → 20s Ghost Walk, once/level" mechanic was cut from the M3 pass — it's a catch-count-triggered player ability layered on top of the FSM, not part of FSM/vision/pathfinding itself, and the state it needs (`session.catchCount`) already exists. Logged in REVIEW-LATER.md and ISSUES.md rather than blocking the milestone.

## 2026-07-19 — Vertical slice first
Drive to playable slice (M0–M5 engine + Tutorial + L1–L2 content) before authoring the remaining 8 levels. De-risks engine early; matches the GDD's "hackathon cut" (§32). Full campaign remains the goal.

## 2026-07-19 — Full rebrand to "Scam Escape"
Working title "Knowledge is the Key" replaced everywhere, including internals: package `scam-escape`, storage keys `se_save_v1` / `se_analytics` / `se_save_backup` (GDD's `kk_` prefixes are superseded).

## 2026-07-19 — Git from day one
Local git repo in `C:\Work\Personal\scam-escape`; commit at every milestone exit. No remote unless requested.

## 2026-07-19 — Vanilla TS DOM layer (no React)
Per GDD §21.3: keeps bundle lean for low-end Android. Decision point revisited at M6 if warranted (logged in REVIEW-LATER.md).

## 2026-07-19 — HUD/PauseMenu as DOM, not a Phaser UIScene
GDD §21.3 lists `UIScene` as a parallel Phaser scene for canvas HUD bits. For M2's simple key-counter + pause button (pure text/buttons), built them as DOM components (`ui/components/Hud.ts`, `PauseMenu.ts`) instead — matches §21.2's "DOM owns everything textual" rationale more directly, and avoids canvas↔DOM coordinate-conversion complexity under `Scale.FIT`. Reserve an actual `UIScene` for genuinely canvas-native overlays (minimap, vision-cone rendering) once those exist at M3/M7.

## 2026-07-19 — Real TiledMapLoader built against a hand-crafted (not editor-authored) fixture
No Tiled editor available this session. Rather than continue with an ad hoc procedural test map (M1's approach), built the actual GDD §23 parsing contract (`core/TiledMapLoader.ts`: Tiled-JSON → `LevelBlueprint`) now, feeding it a programmatically-generated fixture that has the exact shape real Tiled JSON export produces. This is a pure data transform, fully unit-testable (including a BFS maze-reachability check) without needing the editor or real art — de-risks the M2–M7 content pipeline early, since every future level flows through this exact code path. Only the *source* JSON is fake; swapping in real `.tmj` files later is a one-line change.

## From the GDD (pre-decided, binding)
- Phaser 3 + Vite + TS over Unity/Godot (§21.1)
- Hybrid rendering: Phaser canvas for maze, DOM for all textual UI, typed EventBus bridge (§21.2)
- `core/` services are Phaser-free and Vitest-covered (§21.2)
- Checkpoint respawn + Alert Meter; **no lives, no game over** (§7.3)
- Arcade Physics AABB only (§7.2)
- All tuning in `config/`, all content in `data/` — engine freeze at M5 (§32 final note)
- LocalStorage single-profile autosave; `StorageAdapter` seam for Capacitor Preferences (§26)
- Accessibility (§20) is a v1 launch requirement
