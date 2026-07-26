/**
 * Global game constants (GDD §21.10). Frozen — tuning lives here, never inline.
 */

export const gameConfig = Object.freeze({
  /** Logical resolution; Scale.FIT letterboxes on device (GDD §27). */
  width: 960,
  height: 540,
  tileSize: 32,
  /** Storage keys — `se_` prefix (Scam Escape rebrand; see docs/DECISIONS.md). */
  storage: Object.freeze({
    save: 'se_save_v1',
    saveBackup: 'se_save_backup',
    analytics: 'se_analytics',
  }),
  /** Debounce for autosave writes (GDD §26). */
  saveDebounceMs: 250,
});
