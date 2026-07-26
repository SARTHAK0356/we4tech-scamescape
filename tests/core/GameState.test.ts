import { describe, expect, it } from 'vitest';
import { createInitialState, createStore, reduce, type State } from '@/core/GameState';

const T0 = 1_752_900_000_000;

function started(state: State = createInitialState(T0)): State {
  return reduce(state, { type: 'LEVEL_STARTED', levelId: 'level1', mode: 'guided', at: T0 });
}

describe('GameState reducers', () => {
  it('KEY_COLLECTED adds the card to knowledge and the session', () => {
    const s = reduce(started(), { type: 'KEY_COLLECTED', keyId: 'pw_passphrase', at: T0 + 1000 });
    expect(s.save.knowledge.collected['pw_passphrase']).toMatchObject({ views: 1 });
    expect(s.session.keysCollected).toEqual(['pw_passphrase']);
    expect(s.save.updatedAt).toBe(T0 + 1000);
  });

  it('KEY_COLLECTED twice increments views but not session list', () => {
    let s = started();
    s = reduce(s, { type: 'KEY_COLLECTED', keyId: 'k1', at: T0 + 1 });
    s = reduce(s, { type: 'KEY_COLLECTED', keyId: 'k1', at: T0 + 2 });
    expect(s.save.knowledge.collected['k1']?.views).toBe(2);
    expect(s.session.keysCollected).toEqual(['k1']);
  });

  it('PLAYER_CAUGHT increments catchCount, keeps collected keys (GDD §7.3)', () => {
    let s = started();
    s = reduce(s, { type: 'KEY_COLLECTED', keyId: 'k1', at: T0 + 1 });
    s = reduce(s, { type: 'PLAYER_CAUGHT' });
    expect(s.session.catchCount).toBe(1);
    expect(s.session.keysCollected).toEqual(['k1']);
    expect(s.save.knowledge.collected['k1']).toBeDefined();
  });

  it('LEVEL_COMPLETED records best result per mode and resets session', () => {
    let s = started();
    s = reduce(s, { type: 'PLAYER_CAUGHT' });
    s = reduce(s, {
      type: 'LEVEL_COMPLETED',
      levelId: 'level1',
      mode: 'guided',
      stars: 2,
      quizPct: 85,
      timeMs: 300_000,
      at: T0 + 5000,
    });
    const lvl = s.save.progress.levels['level1'];
    expect(lvl?.guided).toMatchObject({ completed: true, stars: 2, bestQuizPct: 85, catches: 1, attempts: 1 });
    expect(lvl?.explorer.completed).toBe(false);
    expect(s.session.levelId).toBeNull();
    expect(s.session.catchCount).toBe(0);
  });

  it('LEVEL_COMPLETED keeps the higher stars/quizPct on replay', () => {
    let s = started();
    const complete = (stars: 0 | 1 | 2 | 3, quizPct: number): void => {
      s = reduce(s, {
        type: 'LEVEL_COMPLETED', levelId: 'level1', mode: 'guided', stars, quizPct, timeMs: 1, at: T0,
      });
    };
    complete(3, 100);
    complete(1, 70);
    expect(s.save.progress.levels['level1']?.guided).toMatchObject({ stars: 3, bestQuizPct: 100, attempts: 2 });
  });

  it('LEVEL_COMPLETED stores ratings independently for each difficulty', () => {
    let s = started();
    s = reduce(s, {
      type: 'LEVEL_COMPLETED', levelId: 'level1', mode: 'guided', stars: 3, quizPct: 100, timeMs: 1, at: T0,
    });
    s = reduce(s, {
      type: 'LEVEL_COMPLETED', levelId: 'level1', mode: 'explorer', stars: 1, quizPct: 70, timeMs: 1, at: T0 + 1,
    });

    const level = s.save.progress.levels.level1;
    expect(level?.guided).toMatchObject({ completed: true, stars: 3, bestQuizPct: 100, attempts: 1 });
    expect(level?.explorer).toMatchObject({ completed: true, stars: 1, bestQuizPct: 70, attempts: 1 });
  });

  it('SETTING_CHANGED patches settings only', () => {
    const s = reduce(createInitialState(T0), {
      type: 'SETTING_CHANGED', patch: { textScale: 1.25, reducedMotion: true }, at: T0 + 1,
    });
    expect(s.save.settings.textScale).toBe(1.25);
    expect(s.save.settings.reducedMotion).toBe(true);
    expect(s.save.settings.musicVol).toBe(0.8); // untouched default
  });
});

describe('createStore', () => {
  it('notifies subscribers with state and action; unsubscribe works', () => {
    const store = createStore(createInitialState(T0));
    const seen: string[] = [];
    const unsub = store.subscribe((_s, a) => seen.push(a.type));
    store.dispatch({ type: 'PLAYER_CAUGHT' });
    unsub();
    store.dispatch({ type: 'PLAYER_CAUGHT' });
    expect(seen).toEqual(['PLAYER_CAUGHT']);
    expect(store.getState().session.catchCount).toBe(2);
  });
});
