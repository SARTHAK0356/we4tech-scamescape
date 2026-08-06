# Scam Scape — Complete Implementation Plan

> Source of truth for *what* we're building and *in what order*. Tick checkboxes as tasks complete; log details in [PROGRESS.md](PROGRESS.md). Section references (§) point to `scam-escape-gdd.md`. Structure of this file is stable — don't rewrite casually.

**Strategy:** vertical-slice first — engine (M0–M5) + Tutorial + Levels 1–2 (M5.5) = demoable build, then full content (M6–M10).
**Critical path:** M1 → M2 → M3 → M5 → M7 → M9.
**Golden rules:** engine freezes at M5; nothing hard-coded that can live in `data/` or `config/`.

---

## M0 — Project skeleton (~10 h)

- [x] Scaffold Vite + TypeScript + Phaser 3, package name `scam-escape` *(Phaser pinned to ^3.90 — npm defaulted to v4, corrected)*
- [x] Folder structure per §22: `src/{scenes,systems,entities,core,ui,config,types,utils,data,assets}`, `scripts/`, `tests/`
- [x] `index.html`: canvas mount + `#ui-root` DOM overlay; base CSS reset + `tokens.css` stub
- [x] `main.ts` boot pipeline: services → `Phaser.Game` → DOM router stub
- [x] `core/EventBus.ts` — typed pub/sub (~60 lines)
- [x] `core/GameState.ts` — `getState/dispatch/subscribe`, pure reducers (~100 lines)
- [x] `core/SaveService.ts` — `StorageAdapter` interface + LocalStorage impl, key `se_save_v1`, debounced subscribe
- [x] Tooling: ESLint, Vitest, `scripts/validate-content.ts` stub (zod at M4), npm scripts `dev/build/test/validate/lint/typecheck`
- [x] First unit tests (17: GameState reducers, SaveService round-trip/debounce/corruption, EventBus)
- [x] **Exit:** boot scene renders · `npm test`/`lint`/`typecheck`/`build` green · committed

## M1 — Core movement (~25 h) ✅ implemented, ⚠️ needs manual playtest

- [x] `BootScene` → `PreloadScene` → `GameScene`; Arcade Physics config (`tileBias: 32` for corner-slide, §7.2)
- [x] Test maze, 32 px tiles, wall collision — **procedurally generated** (array-tilemap + canvas-drawn tileset), not a real `.tmj`/Kenney art yet (no Tiled editor available this session; see REVIEW-LATER)
- [x] `config/tiledContract.ts` — shared layer/property name constants (§23), ready for M2's real Tiled files
- [x] `entities/Player.ts`: 20×20 hitbox (28 px sprite), instant start/stop, `tileBias` for corner-slide
- [x] `config/difficulty.ts`: **full** §9 mode table (player/enemy/quiz/UI) written now even though only `player.speed` + `interactRadiusPx` are consumed pre-M3 — avoids future hard-coding
- [ ] 4-direction walk **animations** (4 fr @ 8 fps) — deferred; using single static directional texture per facing (procedural wedge-on-circle) until real sprite sheets (M7)
- [x] `systems/InputSystem.ts`: keyboard (WASD/arrows/E) + custom on-canvas virtual joystick (left, 96px) + DOM Interact button → one `{move, interactPressed}` intent/frame, touch-capability-gated
- [x] `systems/CameraSystem.ts`: follow lerp 0.12, deadzone 80×60, bounds clamp
- [x] `systems/InteractionSystem.ts`: 48 px radius (from difficulty config), nearest target, "E" prompt; test lever interactable proves the wiring
- [ ] **Exit:** walk test maze desktop + mobile viewport, wall collision, no corner snags — **code complete, `npm test`/`lint`/`typecheck`/`build` all green, but NOT yet visually confirmed in a browser** (no browser/vision tool available to the agent this session). See ISSUES.md.

## M2 — Maze system (~30 h) ✅ implemented, ⚠️ needs manual playtest

- [x] Entity spawning from Tiled object layers `spawns/patrols/items/logic` — GameScene has zero per-level code. Real pipeline: `core/TiledMapLoader.ts` (`parseTiledMap`, pure, Vitest-covered incl. a BFS reachability check) parses a Tiled-JSON-shaped map into a `LevelBlueprint` (`types/tiled.ts`); source is a hand-built-but-structurally-real fixture (`scenes/fixtures/testLevelTiledJson.ts`) since no Tiled editor was available — swapping in a real `.tmj` via `load.tilemapTiledJSON` is a one-line change at content time
- [x] `entities/KnowledgeKey.ts`: bob+glow, auto-collect on overlap → pause → placeholder DOM card modal (`ui/components/PlaceholderCardModal.ts` + `ui/KnowledgeCardBridge.ts`, wired via EventBus) → resume
- [x] `entities/Door.ts`: exit door is interact-gated (not collision-gated — GDD §7.5 describes it purely via interaction, never as an obstacle) and shows locked/unlocked texture; internal doors physically block via Arcade collision, toggled by `checkCollision.none`
- [x] `entities/Switch.ts`: toggle + timed (8 s) variants, `targetDoorId` wiring; orchestration (open/close timing) lives in GameScene, entity stays dumb
- [x] `entities/Trap.ts`: firewall beam only (other 8 types land with their levels, M7) — safe/warning(≥0.8s)/active phase cycle
- [x] `systems/CheckpointSystem.ts`: glowing pads (Arcade overlap), respawn anchor; catch/trap → respawn, keys retained (1s catch cooldown to prevent multi-catch-per-frame spam)
- [x] HUD (key counter, pause button) + pause menu skeleton — **DOM, not a Phaser UIScene** (decision logged — GDD §21.2's "DOM owns everything textual" applies cleanly since this is pure text/buttons; a canvas `UIScene` is deferred until genuinely canvas-native overlays like the minimap/vision-cones exist at M3/M7)
- [x] GameState actions `KEY_COLLECTED / CHECKPOINT_REACHED / PLAYER_CAUGHT` (already existed from M0) + `LEVEL_STARTED` now dispatched per level (resets session); save whitelisted projection unchanged (§26: no live maze state)
- [x] **Exit:** full maze loop — collect all keys → door opens (quiz auto-pass stub via `ui/components/LevelCompleteStub.ts`, dispatches `LEVEL_COMPLETED`) → **code complete, 41/41 tests + typecheck/lint/build green, dev server confirmed compiling/serving — but NOT yet visually confirmed in a browser** (same no-browser-tool caveat as M1; see ISSUES.md)

## M3 — Enemy AI (~45 h) ✅ implemented and playtested

- [x] `entities/Enemy.ts`: Sprite + owned cone `Graphics`, explicit `tick(ctx)` (same pattern as `Trap.tick`, not implicit preUpdate)
- [x] States per §13.2: PATROL (waypoints from Tiled polylines, loop) / SUSPICIOUS (suspicion accumulates to `spotTimeSec`, decays back to PATROL on lost sight) / CHASE (A* re-path @300ms via `chaseRepathMs`, alert broadcast in Explorer) / SEARCH (junction-aware wander near last-known position, gives up after `searchDurationSec`) / RETURN (walks back to patrol anchor, re-escalates to SUSPICIOUS if re-spotted)
- [x] `core/EnemyFSM.ts`: **pure** state-transition reducer (`tickEnemyFSM(state, input, config)`), mirrors the `GameState` reducer pattern — zero Phaser imports, fully unit-tested (34 tests covering every transition edge incl. `forceReset`)
- [x] `systems/VisionSystem.ts`: pure `canSee()` — range + facing-cone (`utils/geometry.angleDiff`) + DDA occlusion
- [x] `utils/raycast.ts`: pure Amanatides & Woo DDA (`raymarch`/`wallBetween`/`castRay`) over the same `wallGrid` the loader produces
- [x] Cone rendering: 9 wall-clipped rays (`enemyConfig.visionRaysPerCone`) via `castRay`, state-colored polygon (`VISION_CONE_COLORS`), redrawn every tick
- [x] `systems/Pathfinder.ts`: pure grid A* (4-directional, no corner-cutting) + pixel↔grid helpers
- [x] `utils/mazeGraph.ts`: pure `computeJunctions`/`junctionsNear` — SEARCH picks a nearby junction instead of wandering blindly
- [x] Catch: reuses the same `physics.add.overlap` + `handleCatch()` pattern as traps (`enemy.isCatching()` when FSM mode is CHASE); all enemies `reset()` to PATROL on catch/respawn
- [x] `systems/AlertNetwork.ts`: pure `broadcastAlert()` — nearest-first, capped at `maxAlertResponders`, Explorer-mode only (gated in `GameScene.tickEnemies`)
- [x] Difficulty params fully from `config/difficulty.ts`; fixed constants (`catchRadiusPx` — reserved for future overlap-radius tuning, `loseSightGraceMs`, `chaseRepathMs`, `alertBroadcastRadiusTiles`, `maxAlertResponders`, `hearingRadiusTiles`, `visionRaysPerCone`, `searchJunctionRadiusTiles`) new in `config/enemyConfig.ts`
- [x] Variants via hook overrides: **Angler** (`patrolBehavior` override — static sweep across a fixed arc, no waypoint movement) + **Caller** (`checkHearing` override — proximity-based detection when `difficulty.enemy.hearingEnabled`, feeds the same alert path as vision)
- [x] `types/tiled.ts`/`TiledMapLoader.ts`: `EnemySpawnBlueprint.params` added (mirrors `TrapBlueprint.params`) to carry Angler's `sweepDegPerSec`/`arcDeg`/`facingDeg`
- [x] Test fixture extended: 2 patrol polylines + 3 enemy spawns (patrol/angler/caller), all validated to sit on floor tiles
- [ ] Ghost Walk mercy (Guided, opt-in after 3 catches, 20s, once/level) — **deliberately left unimplemented**, user confirmed leaving as-is for now (see DECISIONS.md/REVIEW-LATER.md)
- [x] **Exit:** 50 new tests (raycast/mazeGraph/VisionSystem/Pathfinder/AlertNetwork/EnemyFSM) + 3 new TiledMapLoader tests → 91/91 total green; typecheck/lint/build all green; **manually playtested and confirmed working by the user 2026-07-19** (patrol/vision-cone states, chase/catch/respawn, search→return, Angler sweep, Caller hearing in Explorer mode, alert recruitment)

## M4 — Knowledge system (~25 h) ✅ implemented and playtested

- [x] Knowledge Card DOM modal (`ui/components/KnowledgeCardModal.ts`) — real 5-slot template (§11.1: illustration slot / title / explanation / example / takeaway), "Got it!" resumes, toast "Saved to Knowledge Library 📚 (n/N)" (`ui/components/Toast.ts`). Text-node-only rendering (no innerHTML) even though content is trusted build-time JSON. **Not done:** 250ms animate-in transition — deferred, see REVIEW-LATER.md
- [x] `types/content.ts`: zod schemas per §25.1–25.3 (`knowledgeCardSchema`/`knowledgeFileSchema`, `quizQuestionSchema`/`questionsFileSchema`, `levelMetaSchema`, `manifestSchema`), every player-facing field an `{en, hi}` `localizedStringSchema`; `localize(text, locale)` is the one place hi-falls-back-to-en happens (§21.13)
- [x] `core/ContentService.ts`: browser-side loader via Vite `import.meta.glob(..., {eager:true})` over `data/knowledge/*.json` + `data/levels/*.json` (defensive: zod-validates each file, drops+logs invalid ones rather than crashing); `getCard(keyId)`, `listAllCards()`, `listCardsForLevel(levelId)`. `data/questions/*.json` schema exists and is validated by `validate-content.ts`, but nothing consumes it at runtime yet — QuizEngine (M5) is the first consumer
- [x] Library screen (`ui/components/Library.ts`): category tabs **derived from whatever topics exist in loaded content** (data-driven — 1 topic today, scales to the GDD's 9 with no code change) + "All", locked entries show "🔒 Found in {level name}", substring search over title+explanation+takeaway, progress shown as "n / N collected" text (not a graphical ring — see REVIEW-LATER.md)
- [x] Pause menu (`ui/components/PauseMenu.ts`) → "This level's cards" (`ui/components/LevelCardsPanel.ts`, collected-only re-read) and "Knowledge Library" (full screen) — both new buttons alongside Resume
- [x] `scripts/validate-content.ts` full implementation (Node/tsx, shares the same zod schemas from `types/content.ts`): manifest + per-level levels/knowledge/questions files all schema-valid, `relatedKeyIds` referential integrity, pool ≥2.5× quiz.count, level meta `keyCount` matches knowledge file, global keyId uniqueness, orphan-file warnings
- [x] Seed content authored for the existing `test-room` fixture level (`data/manifest.json`, `data/levels/test-room.json`, `data/knowledge/test-room.json` — 3 real cards for `key_1/2/3` forming a phishing-basics micro-narrative per §11.2, `data/questions/test-room.json` — 5 questions) so the whole pipeline is exercised end to end, not just schema-tested in isolation
- [x] `CollectedCard` persistence in save already existed from M0/M2 (`KEY_COLLECTED`/`CARD_REVIEWED` reducers) — M4 is the first milestone to actually *read* it (Library's locked/unlocked state)
- [ ] `timesViewed`/`collectedAt` display + related-question accuracy chip in Library entries — accuracy needs quiz attempts (M5) to have any data; `views`/`at` already tracked in save but not yet surfaced in the Library UI, deferred alongside the visual design pass
- [x] **Exit:** 9 new tests (`ContentService.test.ts` + `localize()`) → 100/100 total green; typecheck/lint/build all green; `npm run validate` passes against real seed content; **manually playtested and confirmed working by the user 2026-07-19** (card modal, toast, "this level's cards", Library tabs/search/locked entries, save persistence across reload)

## M5 — Quiz engine (~35 h) — **ENGINE FREEZE AFTER THIS** ✅ implemented and playtested

- [x] `core/QuizEngine.ts` (pure TS, zero Phaser): `createQuiz({levelId,pool,count,collectedKeyIds,lifetimeAccuracy,hintPolicy,rng})` — stratified selection (≥1 q per collected key where the pool allows it), accuracy-band-weighted adaptive difficulty (§12.6), fills remainder via weighted random sampling, then orders the final set difficulty-ascending (shuffle-then-stable-sort, so same-difficulty ties stay randomized) to ramp easy→hard across the quiz; option order shuffled and tracked by id, never index; `submitAnswer`/`applyHint` are pure state-transition functions mirroring the `GameState`/`EnemyFSM` reducer pattern; `scoreQuiz` computes result + stars; `computeLifetimeAccuracy` aggregates rolling accuracy from save data
- [x] `config/quizConfig.ts`: pass 70%, star mapping (★ pass / ★★ ≥85% & ≤1 catch / ★★★ 100% & 0 catches & hint-free) — timer seconds/hint policy already lived in `config/difficulty.ts` per-mode table since M1, reused rather than duplicated
- [x] Question rendering: the 5 GDD types (mcq/tf/scenario/image/spot) share **one** options-based DOM path in `ui/components/QuizScreen.ts` — structurally they're all "pick from `options`, tracked by id"; image type adds an illustration slot. **Simplified pending real content/art:** true tap-anywhere hotspot interaction for Spot-the-Scam needs real artifact mockup images and a schema that decouples hotspots from options (none authored yet) — deferred to M7/M9, see REVIEW-LATER.md
- [x] Quiz screen (`ui/components/QuizScreen.ts`): progress pips, countdown timer (text, not a graphical ring — see REVIEW-LATER.md; disableable via Settings → `quizTimer`, auto-submits as a wrong/timeout answer per §12.2), full-width ≥56px answer buttons, instant feedback banner (correct/wrong + one-line why + "📖 Review card" opening the real `KnowledgeCardModal` inline), one hint per the session's policy (Guided: fresh each question / Explorer: one for the whole quiz)
- [x] **No separate `QuizBridgeScene`** — quiz launches as a DOM overlay directly from `GameScene`'s exit-door interact handler (`launchQuiz()`), same precedent as M2's HUD/PauseMenu-as-DOM decision (see DECISIONS.md): avoids an empty Phaser scene that exists only to satisfy naming, since all quiz UI is DOM-owned anyway
- [x] Results panel (`ui/components/QuizResults.ts`): stars (★★★ text, "Perfect!" stamp), score/time/catches summary; pass → [Continue] (dispatches `LEVEL_COMPLETED`, restarts); fail → [Review Cards] [Retry Quiz] [Back to Maze] — retry draws a **completely fresh** `createQuiz()` session (§12.5, not a reshuffled repeat)
- [x] `core/GameState.ts`: new `QUIZ_ANSWERED` action updates each answered question's related card(s) `accuracy.right`/`.wrong` — feeds `computeLifetimeAccuracy` for future quizzes and the (still UI-unsurfaced) Library accuracy chip; added to `SaveService`'s persist whitelist
- [x] `core/ContentService.ts` extended: `getLevelMeta(levelId)` and `getQuestionPool(levelId)` (loads+validates `data/questions/*.json` via `import.meta.glob`, the deferred item from M4's REVIEW-LATER.md)
- [x] 32 new Vitest tests on `QuizEngine.ts` (selection/stratification/dedup/pool-cap, deterministic seeded-rng selection, submit/complete, hint eligibility+elimination for both policies, full star-mapping matrix, lifetime-accuracy aggregation) — comfortably exceeds the ≥80%-coverage intent via exhaustive case coverage rather than a measured percentage
- [ ] XP / "new-cards list" in Results — XP is cosmetic progression tied to Level Select (M6) which doesn't exist yet; deferred, see REVIEW-LATER.md
- [x] **Exit:** 132/132 tests green (32 new); typecheck/lint/build all green; `npm run validate` still passes; **manually playtested and confirmed working by the user 2026-07-19** (full maze→keys→quiz→pass/fail/retry→results loop, timer, hints, review-card deep-link, star calc, save persistence). **This is the last engine-feature milestone** — per the GDD's golden rule, M6 onward is UI shell + content authoring, no new gameplay-logic files expected.

## M5.5 — Vertical slice content (**hackathon checkpoint**) ✅ implemented (lean scope) and playtested

**Scope decision (user-approved, see docs/DECISIONS.md):** the GDD's literal M5.5 needs 2 new mechanics (Strength Gates, Inspect Lens) plus bait tiles and Scam Artifacts — real engine work, right after the M5 engine-freeze checkpoint. Went with the lean option instead: real maps/cards/questions for all 3 levels, built entirely from mechanics that already exist (keys/cards, firewall traps, switches/doors, checkpoints, patrol/Angler/Caller enemies, quiz). The deferred mechanics land with the rest of M7's content-authoring pass, where the GDD already plans the remaining themed traps anyway.

- [x] Tutorial "Training Grounds" (`scenes/fixtures/tutorialTiledJson.ts`, 20×15): all 10 script beats from §8 mapped onto existing mechanics — move→checkpoint, camera (long corridor), interact (switch+door), vision-cone demo (Angler sweep), patrol timing (one simplification: taught as "time the loop" rather than a literal duck-into-alcove tile — the corridor generator doesn't support side-branches, see REVIEW-LATER.md), 2nd checkpoint, key+card, key+firewall trap, exit quiz (2 trivial questions about the tutorial itself), victory. 2 game-tip knowledge cards (no cyber content, per §8), 5-question pool (2 primary + 3 filler, satisfies the ≥2.5× ratio)
- [x] Level 1 "The Vault District" (`scenes/fixtures/level1TiledJson.ts`, 25×19): 6 real knowledge cards (all GDD-specified topics: weak passwords, passphrases, reuse/credential stuffing, 2FA, password managers, shared devices), 13-question pool, 2 patrol bots, 2 firewall traps, 2 checkpoints — **no Strength Gates** (see scope decision above)
- [x] Level 2 "The Bait Harbor" (`scenes/fixtures/level2TiledJson.ts`, 25×19): 7 real knowledge cards (check-address, hover-links, urgency, lookalike-domains, attachments, never-asks-password, report-and-delete), 15-question pool (incl. image/spot-type questions per M5's collapsed-renderer approach), the GDD's first real **Angler bot** + first real **Caller bot** + 1 patrol, 2 firewall traps (substituting for bait tiles) — **no Inspect Lens, no Scam Artifact** (see scope decision above)
- [x] `scenes/fixtures/mazeBuilder.ts`: shared boustrophedon corridor generator factored out for reuse across all 3 new levels (the original M2 test-room fixture's algorithm, now shared rather than re-derived per level)
- [x] `scenes/fixtures/levelMaps.ts`: `getLevelTiledMap(levelId)` registry — the one place `GameScene` reads from, so swapping in real `.tmj` files later is still a one-line-per-level change
- [x] Minimal shell: `ui/router.ts` (screen-mount state machine) + `ui/screens/{MainMenu,LevelSelect,PreLevel}.ts` — Main Menu (Play/Continue, Library) → Level Select (linear unlock chain per §14: tutorial always open, each level unlocks the next on completion) → Pre-Level (Guided/Explorer pick, defaults to last-played mode) → Game. `PreloadScene` now hands off to the Main Menu instead of auto-starting a hardcoded level; quiz-pass "Continue" and a new Pause-menu "Quit to Level Select" both return to Level Select (showing newly-unlocked levels/stars) instead of restarting in place
- [x] `core/GameState.ts`: `LEVEL_COMPLETED` now also sets `progress.tutorialDone` when `levelId === 'tutorial'` (§25.4's dedicated flag), which Level Select's unlock chain reads directly
- [ ] Deploy to static hosting (Netlify/Pages) — **not attempted**, needs the user's own hosting account/credentials; out of scope for an autonomous session (see ISSUES.md/REVIEW-LATER.md)
- [x] **Exit:** 6 new tests (`levelMaps.test.ts`: BFS reachability + placement sanity for all 3 new levels) → 148/148 total green; typecheck/lint/build all green; `npm run validate` passes against all 4 levels' content; **Tutorial→L1→L2 end-to-end playthrough manually confirmed working by the user 2026-07-19.** *(Post-slice: the levels were then given distinct maze topologies, Explorer fog, and the Matrix UI — those enhancements await their own playtest, see ISSUES.md.)*

## M6 — Full UI shell (~35 h) — *partially done early (post-M5.5 UI pass)*

- [~] DOM router + screens — Main Menu / Level Select / Pre-Level exist (M5.5) and are now **production-themed** (post-slice Matrix UI pass); still missing: full Pause polish, Achievements, Statistics. Level Select is a list, not the "metro-line map" visual yet.
- [ ] Settings with ALL §20 accessibility toggles: text scale, high contrast, 3 color-blind palettes, reduced motion, quiz timer off, extra audio cues, joystick side/scale, tap-to-move, locale stub — **not built**. Note: the theme already *honors* `--text-scale` + reduced-motion (wired in `main.ts`), so the toggles just need a UI to dispatch `SETTING_CHANGED`; high-contrast/color-blind still need token variants.
- [~] `tokens.css` design pass — **done, but as the user-directed dark "Matrix" theme, not the GDD §18 "Friendly Flat-Tech" palette** (see DECISIONS.md). 56px targets, glow, mono-display + legible-body fonts all in place. Real webfonts (Nunito / Atkinson Hyperlegible) still not loaded — system stacks used.
- [~] `core/i18n.ts` + `data/i18n/{en,hi,mr}.json` — **built**: keyed UI chrome, typed against `en`, live locale switching via `router.refreshScreen()`, language picker in the Main Menu, Devanagari font fallbacks. **Marathi added as a third locale.** Remaining: the translations themselves (~500 strings/language of content; UI chrome at 28/60 each) — needs a native reviewer, see ISSUES.md

## M7 — Full content & progression (~60 h)

- [~] Levels 3–9 + Final: Tiled maps + unique mechanics (L3 Expiry Doors · L4 Peel Check · L5 Verify-the-Name Bridges · L6 Two Phones · L7 Guaranteed-Return Vaults · L8 Document Drop · L9 Pressure Meter · Final Guardian Seals). **Level 3 built** as "The Pipeline Yard" (`level3`) — user-directed **LPG/cooking-gas scam** topic rather than the GDD's original L3 theme, 6 cards + 15 questions, pipeline-grid topology. Its Expiry Doors mechanic is **not** built (same existing-mechanics-only approach as M5.5); levels 4–9 unstarted
- [ ] Enemy variants: Scanner drone, Collector, Supervisor, Ponzi, Mimic, Director
- [ ] Themed traps: timer floors, scanner gates, collect-request plates, remote-control zones, conveyors, data-leak puddles, mirror walls
- [ ] All knowledge cards (~60–70) + question pools (~150) in `data/` (validate in CI)
- [~] Fog of war (Explorer, RT erase §21.7) — **done early** (`systems/FogOfWar.ts`, post-M5.5, user-directed): circular reveal, ~5-tile radius, data-driven via `fogRevealTiles`. Still to do here: wall-aware shadowcasting + persistent memory-fog + the Guided **minimap** (RT snapshot)
- [ ] Stars/XP/titles, badges, `AchievementService` (declarative triggers, ~22 achievements), Scam Artifacts + gallery
- [ ] Library Review Mode (weighted mini-quiz, streak counter)
- [ ] *Cut line if overrunning (§31 risk 6): ship 6 levels + Final*

## M8 — Audio (~15 h) — *started early (ad-hoc pass, user-supplied assets)*

- [~] `AudioManager`: `src/audio/{MenuMusic,Sfx}.ts` cover looping BGM + one-shot SFX, both honoring the saved `musicVol`/`sfxVol` at call time; WebAudio unlock-on-gesture comes free via Phaser's SoundManager. Still to do here: proper music/sfx/ui **channels**, crossfade, the chase stem layer, and `.ogg`+`.m4a` alongside the current `.mp3`-only assets
- [~] ~24 SFX + music tracks — 1 BGM + **9** SFX supplied by the user and wired (UI click, key pickup, door open/close/locked, correct & wrong answer, caught, victory). Not from a single CC0 pack; ~15 cues still unauthored — the notable gaps are the enemy-state cues (spotted / chase / search), the trap warning telegraph, checkpoint, footsteps, star pops, achievement, and the §20 accessibility pair (quiz timer tick, proximity cues)
- [ ] Extra-audio-cues mode (proximity ticks); every audio cue has a visual twin

## M9 — Polish & test (~35 h)

- [ ] Particles (≤40 caps, pooled), animation/juice pass, reduced-motion compliance
- [ ] Playwright smoke: boot→tutorial, key→quiz→unlock, save across reload, settings apply
- [ ] Playtest rounds (incl. 60+ non-gamers on Guided) + fix budget
- [ ] Perf pass on low-end device: 60 FPS, <40 draw calls, §27 checklist; `?debug=1` overlay
- [ ] Content proofread vs RBI/I4C guidance; report channels (1930, cybercrime.gov.in) verified
- [ ] PWA manifest + offline cache

## M10 — Android via Capacitor (~15 h)

- [ ] `npx cap add android`; `@capacitor/preferences` StorageAdapter swap
- [ ] Safe-area/notch CSS, hardware back-button, splash/icons
- [ ] WebView perf check; signed AAB; closed-track upload

---

## Verification (every milestone)

`npm run dev` playable · `npm test` green · `npm run validate` green · exit criteria met · perf check · commit with milestone tag · docs/ updated.
