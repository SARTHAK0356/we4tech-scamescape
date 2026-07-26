/**
 * Fixed enemy-AI constants that don't vary by difficulty mode (GDD §13.2).
 * Per-mode tuning (speeds, vision, spot/search time) lives in `config/difficulty.ts`.
 */

export const enemyConfig = Object.freeze({
  /** px — proximity in CHASE that triggers a catch (GDD §13.2). */
  catchRadiusPx: 24,
  /** ms of grace after losing line-of-sight before CHASE drops to SEARCH. */
  loseSightGraceMs: 500,
  /** ms between A* re-path calls while chasing. */
  chaseRepathMs: 300,
  /** tiles — radius within which a CHASE alert recruits other enemies (Explorer only, §13.2). */
  alertBroadcastRadiusTiles: 8,
  /** max enemies a single alert can recruit into CHASE. */
  maxAlertResponders: 2,
  /** tiles — radius within which trap/noise events ping enemies with hearing enabled. */
  hearingRadiusTiles: 5,
  /** max vision raycasts performed per enemy per frame (cone resolution), staggered across frames if needed. */
  visionRaysPerCone: 9,
  /** tiles — how far around the last-known position SEARCH looks for junctions to check. */
  searchJunctionRadiusTiles: 3,
});
