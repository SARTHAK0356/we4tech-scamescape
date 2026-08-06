/**
 * Save-file data model — mirrors GDD §25.4.
 * Persisted to LocalStorage under `se_save_v1` (see config/gameConfig.ts).
 * Transient maze state (positions, alerts, in-level key pickups) is NEVER saved (§26).
 */

export type Mode = 'guided' | 'explorer';

/**
 * Supported locales (GDD §21.13). Hindi and Marathi are separate languages that
 * happen to share the Devanagari script — never treat one as a variant of the
 * other. Any locale may be partially translated: missing strings fall back to
 * `en` (see `localize()` in types/content.ts and `t()` in core/i18n.ts), so a
 * half-translated build is always playable rather than broken.
 */
export type Locale = 'en' | 'hi' | 'mr';

export const LOCALES: readonly Locale[] = ['en', 'hi', 'mr'];

/** Shown in the language picker — each in its own language, as convention requires. */
export const LOCALE_LABELS: Readonly<Record<Locale, string>> = Object.freeze({
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
});

export interface LevelModeResult {
  completed: boolean;
  stars: 0 | 1 | 2 | 3;
  bestQuizPct: number;
  catches: number;
  timeMs: number;
  attempts: number;
}

export interface LevelProgress {
  guided: LevelModeResult;
  explorer: LevelModeResult;
}

export interface CollectedCard {
  /** epoch ms of first collection */
  at: number;
  views: number;
  accuracy: { right: number; wrong: number };
  lastReviewedAt: number | null;
}

export interface Settings {
  textScale: 1 | 1.25 | 1.5;
  highContrast: boolean;
  palette: 'default' | 'protan' | 'deutan' | 'tritan';
  musicVol: number;
  sfxVol: number;
  extraAudioCues: boolean;
  reducedMotion: boolean;
  quizTimer: boolean;
  locale: Locale;
  joystickSide: 'left' | 'right';
  joystickScale: number;
  tapToMove: boolean;
}

export interface SaveData {
  schemaVersion: 1;
  createdAt: number;
  updatedAt: number;
  profile: {
    xp: number;
    title: string;
    lastMode: Mode;
  };
  progress: {
    tutorialDone: boolean;
    levels: Record<string, LevelProgress>;
    artifacts: string[];
    /** achievementId → unlocked-at epoch ms */
    achievements: Record<string, number>;
  };
  knowledge: {
    /** keyId → collection record */
    collected: Record<string, CollectedCard>;
  };
  settings: Settings;
  review: {
    streakDays: number;
    lastReviewDate: string | null;
  };
}

export function createEmptyLevelModeResult(): LevelModeResult {
  return { completed: false, stars: 0, bestQuizPct: 0, catches: 0, timeMs: 0, attempts: 0 };
}

export function createDefaultSettings(): Settings {
  return {
    textScale: 1,
    highContrast: false,
    palette: 'default',
    musicVol: 0.8,
    sfxVol: 1,
    extraAudioCues: false,
    reducedMotion: false,
    quizTimer: true,
    locale: 'en',
    joystickSide: 'left',
    joystickScale: 1,
    tapToMove: false,
  };
}

export function createDefaultSave(now: number = Date.now()): SaveData {
  return {
    schemaVersion: 1,
    createdAt: now,
    updatedAt: now,
    profile: { xp: 0, title: 'Rookie', lastMode: 'guided' },
    progress: { tutorialDone: false, levels: {}, artifacts: [], achievements: {} },
    knowledge: { collected: {} },
    settings: createDefaultSettings(),
    review: { streakDays: 0, lastReviewDate: null },
  };
}
