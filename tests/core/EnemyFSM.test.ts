import { describe, expect, it } from 'vitest';
import {
  createInitialFSMState,
  tickEnemyFSM,
  type EnemyFSMConfig,
  type EnemyFSMInput,
  type EnemyFSMState,
} from '@/core/EnemyFSM';

const config: EnemyFSMConfig = {
  spotTimeMs: 1000,
  searchDurationMs: 3000,
  loseSightGraceMs: 500,
};

const P = { x: 10, y: 10 };

function baseInput(overrides: Partial<EnemyFSMInput> = {}): EnemyFSMInput {
  return {
    deltaMs: 100,
    canSeePlayer: false,
    playerPos: null,
    reachedPatrolAnchor: false,
    alerted: false,
    alertPos: null,
    forceReset: false,
    ...overrides,
  };
}

describe('EnemyFSM — PATROL', () => {
  it('stays PATROL with no sight and no alert', () => {
    const state = createInitialFSMState();
    const next = tickEnemyFSM(state, baseInput(), config);
    expect(next.mode).toBe('PATROL');
  });

  it('transitions to SUSPICIOUS when the player is seen', () => {
    const state = createInitialFSMState();
    const next = tickEnemyFSM(state, baseInput({ canSeePlayer: true, playerPos: P }), config);
    expect(next.mode).toBe('SUSPICIOUS');
    expect(next.suspicionMs).toBe(0);
    expect(next.lastKnownPlayer).toEqual(P);
  });

  it('transitions straight to CHASE on an external alert', () => {
    const state = createInitialFSMState();
    const next = tickEnemyFSM(state, baseInput({ alerted: true, alertPos: P }), config);
    expect(next.mode).toBe('CHASE');
    expect(next.lastKnownPlayer).toEqual(P);
  });
});

describe('EnemyFSM — SUSPICIOUS', () => {
  const suspicious: EnemyFSMState = { mode: 'SUSPICIOUS', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: P };

  it('accumulates suspicion while sight is maintained', () => {
    const next = tickEnemyFSM(suspicious, baseInput({ canSeePlayer: true, playerPos: P, deltaMs: 400 }), config);
    expect(next.mode).toBe('SUSPICIOUS');
    expect(next.suspicionMs).toBe(400);
  });

  it('escalates to CHASE once spotTimeMs is reached', () => {
    const almostSpotted: EnemyFSMState = { ...suspicious, suspicionMs: 950 };
    const next = tickEnemyFSM(almostSpotted, baseInput({ canSeePlayer: true, playerPos: P, deltaMs: 100 }), config);
    expect(next.mode).toBe('CHASE');
    expect(next.lastKnownPlayer).toEqual(P);
  });

  it('escalates to CHASE immediately on alert, regardless of suspicion progress', () => {
    const next = tickEnemyFSM(suspicious, baseInput({ alerted: true, alertPos: P }), config);
    expect(next.mode).toBe('CHASE');
  });

  it('decays back to PATROL after losing sight beyond the grace period', () => {
    const losing: EnemyFSMState = { ...suspicious, sinceLastSeenMs: 450 };
    const next = tickEnemyFSM(losing, baseInput({ canSeePlayer: false, deltaMs: 100 }), config);
    expect(next.mode).toBe('PATROL');
  });

  it('keeps accumulating lost-sight time without dropping mode before the grace period', () => {
    const losing: EnemyFSMState = { ...suspicious, sinceLastSeenMs: 100 };
    const next = tickEnemyFSM(losing, baseInput({ canSeePlayer: false, deltaMs: 100 }), config);
    expect(next.mode).toBe('SUSPICIOUS');
    expect(next.sinceLastSeenMs).toBe(200);
  });

  it('resets sinceLastSeenMs while re-sighted', () => {
    const partial: EnemyFSMState = { ...suspicious, suspicionMs: 200, sinceLastSeenMs: 300 };
    const next = tickEnemyFSM(partial, baseInput({ canSeePlayer: true, playerPos: P, deltaMs: 100 }), config);
    expect(next.sinceLastSeenMs).toBe(0);
  });
});

describe('EnemyFSM — CHASE', () => {
  const chasing: EnemyFSMState = { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: P };

  it('updates lastKnownPlayer and resets timer while sight is maintained', () => {
    const moved = { x: 20, y: 20 };
    const next = tickEnemyFSM(chasing, baseInput({ canSeePlayer: true, playerPos: moved }), config);
    expect(next.mode).toBe('CHASE');
    expect(next.lastKnownPlayer).toEqual(moved);
    expect(next.sinceLastSeenMs).toBe(0);
  });

  it('drops to SEARCH after losing sight beyond the grace period', () => {
    const losing: EnemyFSMState = { ...chasing, sinceLastSeenMs: 450 };
    const next = tickEnemyFSM(losing, baseInput({ canSeePlayer: false, deltaMs: 100 }), config);
    expect(next.mode).toBe('SEARCH');
    expect(next.lastKnownPlayer).toEqual(P); // last known position carried into SEARCH
  });

  it('stays CHASE while within the grace period', () => {
    const losing: EnemyFSMState = { ...chasing, sinceLastSeenMs: 100 };
    const next = tickEnemyFSM(losing, baseInput({ canSeePlayer: false, deltaMs: 100 }), config);
    expect(next.mode).toBe('CHASE');
  });
});

describe('EnemyFSM — SEARCH', () => {
  const searching: EnemyFSMState = { mode: 'SEARCH', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: P };

  it('re-acquires CHASE immediately if the player is seen', () => {
    const next = tickEnemyFSM(searching, baseInput({ canSeePlayer: true, playerPos: P }), config);
    expect(next.mode).toBe('CHASE');
  });

  it('gives up to RETURN after searchDurationMs elapses', () => {
    const almostDone: EnemyFSMState = { ...searching, sinceLastSeenMs: 2950 };
    const next = tickEnemyFSM(almostDone, baseInput({ deltaMs: 100 }), config);
    expect(next.mode).toBe('RETURN');
  });

  it('keeps searching before the duration elapses', () => {
    const partial: EnemyFSMState = { ...searching, sinceLastSeenMs: 1000 };
    const next = tickEnemyFSM(partial, baseInput({ deltaMs: 100 }), config);
    expect(next.mode).toBe('SEARCH');
    expect(next.sinceLastSeenMs).toBe(1100);
  });
});

describe('EnemyFSM — RETURN', () => {
  const returning: EnemyFSMState = { mode: 'RETURN', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: P };

  it('goes back to PATROL once the patrol anchor is reached', () => {
    const next = tickEnemyFSM(returning, baseInput({ reachedPatrolAnchor: true }), config);
    expect(next.mode).toBe('PATROL');
    expect(next.lastKnownPlayer).toBeNull();
  });

  it('stays RETURN until the anchor is reached', () => {
    const next = tickEnemyFSM(returning, baseInput({ reachedPatrolAnchor: false }), config);
    expect(next.mode).toBe('RETURN');
  });

  it('re-escalates to SUSPICIOUS if the player is spotted mid-return', () => {
    const next = tickEnemyFSM(returning, baseInput({ canSeePlayer: true, playerPos: P }), config);
    expect(next.mode).toBe('SUSPICIOUS');
  });
});

describe('EnemyFSM — forceReset', () => {
  it('snaps any state back to PATROL', () => {
    const chasing: EnemyFSMState = { mode: 'CHASE', suspicionMs: 0, sinceLastSeenMs: 0, lastKnownPlayer: P };
    const next = tickEnemyFSM(chasing, baseInput({ forceReset: true }), config);
    expect(next).toEqual(createInitialFSMState());
  });
});
