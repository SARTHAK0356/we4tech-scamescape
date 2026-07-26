/**
 * Pure enemy state-transition reducer (GDD §13.2), mirroring the `GameState`
 * reducer pattern: `tickEnemyFSM(state, input, config) -> state`. Zero Phaser
 * imports, zero side effects — this is the part of M3 that's fully
 * unit-testable without a browser. Movement/pathing/rendering glue lives in
 * `entities/Enemy.ts` and calls this every frame.
 */

export type EnemyMode = 'PATROL' | 'SUSPICIOUS' | 'CHASE' | 'SEARCH' | 'RETURN';

export interface Vec2 {
  x: number;
  y: number;
}

export interface EnemyFSMState {
  mode: EnemyMode;
  /** ms of continuous sight accumulated while SUSPICIOUS. */
  suspicionMs: number;
  /** ms since the player was last seen (meaning varies by mode: grace timer in CHASE, search timer in SEARCH/SUSPICIOUS-decay). */
  sinceLastSeenMs: number;
  /** last position the player was confirmed at; drives CHASE pathing / SEARCH target. */
  lastKnownPlayer: Vec2 | null;
}

export interface EnemyFSMInput {
  deltaMs: number;
  canSeePlayer: boolean;
  playerPos: Vec2 | null;
  /** True once the enemy has physically arrived back at its patrol route after RETURN. */
  reachedPatrolAnchor: boolean;
  /** True when another enemy's alert broadcast (Explorer mode) recruits this one into CHASE immediately. */
  alerted: boolean;
  alertPos: Vec2 | null;
  /** True the frame after a catch/respawn — snaps the enemy back to PATROL regardless of current mode. */
  forceReset: boolean;
}

export interface EnemyFSMConfig {
  /** ms of continuous sight required for SUSPICIOUS→CHASE (difficulty.enemy.spotTimeSec * 1000). */
  spotTimeMs: number;
  /** ms allowed to search after losing the player before giving up (difficulty.enemy.searchDurationSec * 1000). */
  searchDurationMs: number;
  /** ms of lost sight tolerated in CHASE/SUSPICIOUS before downgrading (enemyConfig.loseSightGraceMs). */
  loseSightGraceMs: number;
}

export function createInitialFSMState(): EnemyFSMState {
  return { mode: 'PATROL', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: null };
}

export function tickEnemyFSM(state: EnemyFSMState, input: EnemyFSMInput, config: EnemyFSMConfig): EnemyFSMState {
  if (input.forceReset) return createInitialFSMState();

  switch (state.mode) {
    case 'PATROL':
      return tickPatrol(state, input);
    case 'SUSPICIOUS':
      return tickSuspicious(state, input, config);
    case 'CHASE':
      return tickChase(state, input, config);
    case 'SEARCH':
      return tickSearch(state, input, config);
    case 'RETURN':
      return tickReturn(state, input);
  }
}

function tickPatrol(state: EnemyFSMState, input: EnemyFSMInput): EnemyFSMState {
  if (input.alerted && input.alertPos) {
    return { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.alertPos };
  }
  if (input.canSeePlayer && input.playerPos) {
    return { mode: 'SUSPICIOUS', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
  }
  return state;
}

function tickSuspicious(state: EnemyFSMState, input: EnemyFSMInput, config: EnemyFSMConfig): EnemyFSMState {
  if (input.alerted && input.alertPos) {
    return { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.alertPos };
  }
  if (input.canSeePlayer && input.playerPos) {
    const suspicionMs = state.suspicionMs + input.deltaMs;
    if (suspicionMs >= config.spotTimeMs) {
      return { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
    }
    return { ...state, suspicionMs, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
  }
  const sinceLastSeenMs = state.sinceLastSeenMs + input.deltaMs;
  if (sinceLastSeenMs >= config.loseSightGraceMs) {
    return createInitialFSMState();
  }
  return { ...state, sinceLastSeenMs };
}

function tickChase(state: EnemyFSMState, input: EnemyFSMInput, config: EnemyFSMConfig): EnemyFSMState {
  if (input.canSeePlayer && input.playerPos) {
    return { ...state, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
  }
  const sinceLastSeenMs = state.sinceLastSeenMs + input.deltaMs;
  if (sinceLastSeenMs >= config.loseSightGraceMs) {
    return { mode: 'SEARCH', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: state.lastKnownPlayer };
  }
  return { ...state, sinceLastSeenMs };
}

function tickSearch(state: EnemyFSMState, input: EnemyFSMInput, config: EnemyFSMConfig): EnemyFSMState {
  if (input.canSeePlayer && input.playerPos) {
    return { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
  }
  const sinceLastSeenMs = state.sinceLastSeenMs + input.deltaMs;
  if (sinceLastSeenMs >= config.searchDurationMs) {
    return { mode: 'RETURN', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: state.lastKnownPlayer };
  }
  return { ...state, sinceLastSeenMs };
}

function tickReturn(state: EnemyFSMState, input: EnemyFSMInput): EnemyFSMState {
  if (input.canSeePlayer && input.playerPos) {
    return { mode: 'SUSPICIOUS', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: input.playerPos };
  }
  if (input.reachedPatrolAnchor) {
    return createInitialFSMState();
  }
  return state;
}
