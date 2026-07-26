# Scam Escape — Project Instructions

**Scam Escape** (formerly "Knowledge is the Key") is a top-down 2D stealth-maze game that teaches cyber-awareness. Player navigates mazes, evades Scam Bots, collects Knowledge Keys (cybersecurity lesson cards), and unlocks each level's exit door by passing a quiz on that level's cards.

**Stack:** Vite + TypeScript + Phaser 3 (canvas gameplay) + vanilla-TS DOM overlays (all textual UI). Capacitor → Android in Phase 2. No React, no backend — offline-first, LocalStorage saves.

## Start here (every session)

1. Read `docs/PROGRESS.md` — current status + **next recommended task** at the top.
2. Read `docs/PLAN.md` for the milestone you're in; check `docs/ISSUES.md` for open blockers.
3. The full design spec is `scam-escape-gdd.md` (GDD/PRD/TDD in one). Reference sections (§) cited in docs point there. Read only the sections relevant to the current task — it's ~1000 lines.

## Docs update protocol (mandatory after every implementation task)

- `docs/PROGRESS.md` — log what was completed (date + note), update "Next recommended task".
- `docs/ISSUES.md` — add newly found bugs/blockers; when fixed, remove and note in PROGRESS.md.
- `docs/REVIEW-LATER.md` — deliberate deferrals, stretch goals, "good enough for now" hacks.
- `docs/DECISIONS.md` — any architecture/scope/naming decision, with rationale.
- Tick checkboxes in `docs/PLAN.md` as tasks finish. PLAN.md structure is stable — don't rewrite it casually.

## Working conventions (non-negotiable, from the GDD)

- **Never hard-code content or tuning.** All curriculum/content lives in `src/data/` (JSON); all tunables in `src/config/` (typed frozen objects). Adding a level must require zero engine-code changes.
- **`src/core/` imports zero Phaser** — pure TS services (GameState, QuizEngine, SaveService, ContentService…), unit-tested with Vitest.
- **Engine freeze after M5** — after the quiz engine ships, work becomes content authoring, not engine features.
- **Hybrid rendering:** Phaser owns the maze canvas; DOM (`#ui-root`) owns menus, cards, quiz, library, settings. They talk via the typed `EventBus`.
- **Naming:** game title "Scam Escape"; package `scam-escape`; storage keys `se_save_v1`, `se_analytics`, `se_save_backup`.
- **Tiled authoring contract** (GDD §23): layers `floor`/`walls`(collides)/`decor`; object layers `spawns`/`patrols`/`items`/`logic`. Shared prop-name constants in one file.
- **Accessibility is a launch requirement** (GDD §20), not polish. Guided Mode is designed for 60+ non-gamers first.
- Verify before committing: `npm run test`, `npm run validate` (content), playable `npm run dev`. Commit at every milestone exit.
