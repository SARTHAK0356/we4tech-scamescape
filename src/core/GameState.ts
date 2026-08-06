/**
 * Single source of truth for game state (GDD §21.4).
 * Redux-shaped — getState / dispatch(action) / subscribe — with pure reducers,
 * no library, zero Phaser imports. SaveService persists the `save` slice.
 */

import {
  createDefaultSave,
  createEmptyLevelModeResult,
  type Mode,
  type SaveData,
  type Settings,
} from '@/types/save';

/** Transient per-level session state — never persisted (§26). */
export interface SessionState {
  levelId: string | null;
  mode: Mode;
  keysCollected: string[];
  catchCount: number;
  startedAt: number;
}

export interface State {
  save: SaveData;
  session: SessionState;
}

export type Action =
  | { type: 'SAVE_LOADED'; save: SaveData }
  | { type: 'LEVEL_STARTED'; levelId: string; mode: Mode; at: number }
  | { type: 'KEY_COLLECTED'; keyId: string; at: number }
  | { type: 'CHECKPOINT_REACHED'; checkpointId: string }
  | { type: 'PLAYER_CAUGHT'; dropKeys?: boolean }
  | { type: 'CARD_REVIEWED'; keyId: string; at: number }
  | { type: 'QUIZ_ANSWERED'; keyIds: string[]; correct: boolean; at: number }
  | {
      type: 'LEVEL_COMPLETED';
      levelId: string;
      mode: Mode;
      stars: 0 | 1 | 2 | 3;
      quizPct: number;
      timeMs: number;
      at: number;
    }
  | { type: 'SETTING_CHANGED'; patch: Partial<Settings>; at: number };

export function createInitialState(now: number = Date.now()): State {
  return {
    save: createDefaultSave(now),
    session: emptySession(),
  };
}

function emptySession(): SessionState {
  return { levelId: null, mode: 'guided', keysCollected: [], catchCount: 0, startedAt: 0 };
}

/**
 * The player's security rank, as an i18n key rather than display text.
 *
 * `save.profile.title` still stores the English string for schema compatibility
 * and analytics, but nothing should *render* it: display text written into a
 * save can't be re-translated when the player switches language, and older
 * saves would keep whatever language they were created in forever. The UI
 * derives the rank from XP through this instead, so it always matches the
 * current locale.
 */
export function securityRankKey(xp: number): 'rank.sentinel' | 'rank.hunter' | 'rank.analyst' | 'rank.rookie' {
  if (xp >= 1000) return 'rank.sentinel';
  if (xp >= 500) return 'rank.hunter';
  if (xp >= 200) return 'rank.analyst';
  return 'rank.rookie';
}

function securityTitle(xp: number): string {
  if (xp >= 1000) return 'Network Sentinel';
  if (xp >= 500) return 'Threat Hunter';
  if (xp >= 200) return 'Scam Analyst';
  return 'Rookie Analyst';
}

function isoDate(at: number): string {
  return new Date(at).toISOString().slice(0, 10);
}

// ---------- Reducers (pure) ----------

export function reduce(state: State, action: Action): State {
  switch (action.type) {
    case 'SAVE_LOADED':
      return { ...state, save: action.save };

    case 'LEVEL_STARTED':
      return {
        ...state,
        session: {
          levelId: action.levelId,
          mode: action.mode,
          keysCollected: [],
          catchCount: 0,
          startedAt: action.at,
        },
      };

    case 'KEY_COLLECTED': {
      const already = state.save.knowledge.collected[action.keyId];
      const collected = {
        ...state.save.knowledge.collected,
        [action.keyId]: already
          ? { ...already, views: already.views + 1 }
          : { at: action.at, views: 1, accuracy: { right: 0, wrong: 0 }, lastReviewedAt: null },
      };
      const firstCollection = !already;
      const achievements = { ...state.save.progress.achievements };
      if (firstCollection && Object.keys(collected).length >= 3 && !achievements.intel_collector) {
        achievements.intel_collector = action.at;
      }
      return {
        ...state,
        save: { ...state.save, updatedAt: action.at, knowledge: { collected }, progress: { ...state.save.progress, achievements } },
        session: state.session.keysCollected.includes(action.keyId)
          ? state.session
          : { ...state.session, keysCollected: [...state.session.keysCollected, action.keyId] },
      };
    }

    case 'CHECKPOINT_REACHED':
      // Position anchor is handled by CheckpointSystem in-scene; nothing persistent changes.
      return state;

    case 'PLAYER_CAUGHT':
      return {
        ...state,
        session: {
          ...state.session,
          catchCount: state.session.catchCount + 1,
          // Explorer drops this run's keys (`difficulty.keysLostOnCatch`). Only
          // the *session* list is cleared — anything already read stays in
          // `save.knowledge.collected`, so a catch costs progress through the
          // maze, never a lesson the player has already learned.
          keysCollected: action.dropKeys ? [] : state.session.keysCollected,
        },
      };

    case 'CARD_REVIEWED': {
      const card = state.save.knowledge.collected[action.keyId];
      if (!card) return state;
      return {
        ...state,
        save: {
          ...state.save,
          updatedAt: action.at,
          knowledge: {
            collected: {
              ...state.save.knowledge.collected,
              [action.keyId]: { ...card, views: card.views + 1, lastReviewedAt: action.at },
            },
          },
        },
      };
    }

    case 'QUIZ_ANSWERED': {
      const collected = { ...state.save.knowledge.collected };
      for (const keyId of action.keyIds) {
        const card = collected[keyId];
        if (!card) continue; // a question can reference a key the player hasn't collected in a replay scenario
        const accuracy = action.correct
          ? { ...card.accuracy, right: card.accuracy.right + 1 }
          : { ...card.accuracy, wrong: card.accuracy.wrong + 1 };
        collected[keyId] = { ...card, accuracy };
      }
      return { ...state, save: { ...state.save, updatedAt: action.at, knowledge: { collected } } };
    }

    case 'LEVEL_COMPLETED': {
      const prev = state.save.progress.levels[action.levelId] ?? {
        guided: createEmptyLevelModeResult(),
        explorer: createEmptyLevelModeResult(),
      };
      const prevMode = prev[action.mode];
      const next = {
        completed: true,
        stars: Math.max(prevMode.stars, action.stars) as 0 | 1 | 2 | 3,
        bestQuizPct: Math.max(prevMode.bestQuizPct, action.quizPct),
        catches: state.session.catchCount,
        timeMs: action.timeMs,
        attempts: prevMode.attempts + 1,
      };
      const firstCompletion = !prevMode.completed;
      const starGain = Math.max(0, action.stars - prevMode.stars) * 25;
      const xp = state.save.profile.xp + (firstCompletion ? 100 : 0) + starGain + (action.quizPct === 100 && prevMode.bestQuizPct < 100 ? 50 : 0);
      const achievements = { ...state.save.progress.achievements };
      if (firstCompletion && !achievements.first_case) achievements.first_case = action.at;
      if (action.quizPct === 100 && !achievements.perfect_protocol) achievements.perfect_protocol = action.at;
      if (state.session.catchCount === 0 && !achievements.clean_escape) achievements.clean_escape = action.at;
      const today = isoDate(action.at);
      const yesterday = isoDate(action.at - 86_400_000);
      const review = state.save.review.lastReviewDate === today
        ? state.save.review
        : { lastReviewDate: today, streakDays: state.save.review.lastReviewDate === yesterday ? state.save.review.streakDays + 1 : 1 };
      return {
        ...state,
        save: {
          ...state.save,
          updatedAt: action.at,
          profile: { ...state.save.profile, xp, title: securityTitle(xp), lastMode: action.mode },
          progress: {
            ...state.save.progress,
            // Tutorial completion is tracked as its own flag (§25.4), not just another `levels` entry,
            // since Level Select's unlock chain and the Settings "replay tutorial" toggle both key off it directly.
            tutorialDone: state.save.progress.tutorialDone || action.levelId === 'tutorial',
            achievements,
            levels: {
              ...state.save.progress.levels,
              [action.levelId]: { ...prev, [action.mode]: next },
            },
          },
          review,
        },
        session: emptySession(),
      };
    }

    case 'SETTING_CHANGED':
      return {
        ...state,
        save: {
          ...state.save,
          updatedAt: action.at,
          settings: { ...state.save.settings, ...action.patch },
        },
      };
  }
}

// ---------- Store ----------

export type Listener = (state: State, action: Action) => void;

export interface Store {
  getState(): State;
  dispatch(action: Action): void;
  subscribe(listener: Listener): () => void;
}

export function createStore(initial: State = createInitialState()): Store {
  let state = initial;
  const listeners = new Set<Listener>();

  return {
    getState: () => state,
    dispatch(action) {
      state = reduce(state, action);
      for (const listener of [...listeners]) listener(state, action);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
