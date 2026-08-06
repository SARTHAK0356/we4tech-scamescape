/**
 * Per-mode tuning (GDD §9) — the single table every system reads from.
 * Only `player.speed` and `interactRadius` are consumed before M3; the rest
 * (enemy/vision/search/quiz fields) is populated now so content never needs
 * engine changes later (GDD's "never hard-code what can live in config/" rule).
 */

import type { Mode } from '@/types/save';

export interface DifficultyConfig {
  player: {
    /** px/s */
    speed: number;
  };
  enemy: {
    /** px/s */
    patrolSpeed: number;
    /** px/s */
    chaseSpeed: number;
    /** degrees, full arc */
    visionAngleDeg: number;
    /** tiles */
    visionRangeTiles: number;
    /** seconds of continuous sight before cone→chase */
    spotTimeSec: number;
    /** seconds spent searching after losing the player */
    searchDurationSec: number;
    /** whether traps/noise tiles ping nearby enemies */
    hearingEnabled: boolean;
  };
  quiz: {
    /** seconds per question, or null to disable the timer */
    timerSec: number | null;
    /** free hints: 'perQuestion' (Guided) or 'perQuiz' (Explorer) */
    hintPolicy: 'perQuestion' | 'perQuiz';
  };
  ui: {
    /** UI/font scale multiplier on top of the player's textScale setting */
    scale: number;
    joystickScale: number;
  };
  ghostWalkAvailable: boolean;
  /**
   * Whether the level's checkpoint pads are spawned at all (GDD §7.3). Guided
   * keeps them — respawning mid-maze is what makes a catch cost time and
   * position rather than the whole run. Explorer drops them, so the only
   * respawn anchor is the level entrance: getting caught costs the full
   * traversal back, which is the mode's whole point. See `keysLostOnCatch`
   * for what a catch costs beyond position.
   */
  checkpointsEnabled: boolean;
  /**
   * Whether a catch costs the keys collected so far *in this run*. Guided keeps
   * them (GDD §7.3 "keys retained"); Explorer drops them, so being caught means
   * re-walking the maze rather than just re-walking the distance. Cards already
   * read stay in the Knowledge Library either way — the lesson is never lost,
   * only the progress.
   */
  keysLostOnCatch: boolean;
  interactRadiusPx: number;
  /**
   * Player's fog-of-war reveal radius in tiles (GDD §7.6, §9). `null` = no fog,
   * full map visible (Guided). Explorer sees only a small radius around the
   * player, so the maze must be navigated by memory + caution.
   */
  fogRevealTiles: number | null;
}

const guided: DifficultyConfig = {
  player: { speed: 140 },
  enemy: {
    patrolSpeed: 55,
    chaseSpeed: 80,
    visionAngleDeg: 60,
    visionRangeTiles: 4,
    spotTimeSec: 1.0,
    searchDurationSec: 3,
    hearingEnabled: false,
  },
  quiz: { timerSec: 45, hintPolicy: 'perQuestion' },
  ui: { scale: 1.25, joystickScale: 1.2 },
  ghostWalkAvailable: true,
  checkpointsEnabled: true,
  keysLostOnCatch: false,
  interactRadiusPx: 48,
  fogRevealTiles: null, // Guided: entire maze visible (GDD §9)
};

const explorer: DifficultyConfig = {
  player: { speed: 160 },
  enemy: {
    patrolSpeed: 75,
    chaseSpeed: 115,
    visionAngleDeg: 80,
    visionRangeTiles: 6,
    spotTimeSec: 0.4,
    searchDurationSec: 8,
    hearingEnabled: true,
  },
  quiz: { timerSec: 20, hintPolicy: 'perQuiz' },
  ui: { scale: 1.0, joystickScale: 1.0 },
  ghostWalkAvailable: false,
  checkpointsEnabled: false, // Explorer: respawn at the level entrance only
  keysLostOnCatch: true,
  interactRadiusPx: 48,
  fogRevealTiles: 5, // Explorer: ~5-tile reveal around the player (GDD §7.6)
};

export const difficultyConfig: Readonly<Record<Mode, DifficultyConfig>> = Object.freeze({
  guided,
  explorer,
});
