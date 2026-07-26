/**
 * Persistence (GDD §26): LocalStorage-backed autosave of the `save` slice of GameState.
 * - `StorageAdapter` seam → Capacitor Preferences swap in Phase 2 is a one-file change.
 * - Debounced writes; corrupt JSON is backed up (never a crash, never silent data loss).
 * Zero Phaser imports.
 */

import { gameConfig } from '@/config/gameConfig';
import type { Store } from '@/core/GameState';
import { createDefaultSave, type SaveData } from '@/types/save';

export interface StorageAdapter {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export class LocalStorageAdapter implements StorageAdapter {
  get(key: string): string | null {
    return localStorage.getItem(key);
  }
  set(key: string, value: string): void {
    localStorage.setItem(key, value);
  }
  remove(key: string): void {
    localStorage.removeItem(key);
  }
}

/** Actions after which the save slice must be persisted (whitelist, §21.4). */
const PERSIST_ACTIONS = new Set([
  'KEY_COLLECTED',
  'CARD_REVIEWED',
  'QUIZ_ANSWERED',
  'LEVEL_COMPLETED',
  'SETTING_CHANGED',
]);

export class SaveService {
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private pending: SaveData | null = null;

  constructor(
    private storage: StorageAdapter,
    private debounceMs: number = gameConfig.saveDebounceMs,
  ) {}

  /**
   * Load the save, migrating/recovering as needed.
   * Corrupt data → backed up to `se_save_backup`, fresh save returned.
   */
  load(): { save: SaveData; recovered: boolean } {
    const raw = this.storage.get(gameConfig.storage.save);
    if (raw === null) return { save: createDefaultSave(), recovered: false };
    try {
      const parsed = JSON.parse(raw) as SaveData;
      if (parsed?.schemaVersion !== 1) throw new Error(`unknown schemaVersion`);
      // Future: ordered migration functions v1→v2→… run here (§26).
      return { save: parsed, recovered: false };
    } catch {
      this.storage.set(gameConfig.storage.saveBackup, raw);
      return { save: createDefaultSave(), recovered: true };
    }
  }

  /** Persist immediately (used on visibilitychange→hidden for mobile kill-safety). */
  flush(): void {
    if (this.debounceTimer !== null) {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = null;
    }
    if (this.pending) {
      this.write(this.pending);
      this.pending = null;
    }
  }

  /** Queue a debounced write of the save slice. */
  persist(save: SaveData): void {
    this.pending = save;
    if (this.debounceTimer !== null) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.debounceTimer = null;
      if (this.pending) {
        this.write(this.pending);
        this.pending = null;
      }
    }, this.debounceMs);
  }

  /**
   * Wire autosave to the store: persists after whitelisted actions, flushes
   * on tab-hide (mobile backgrounding) and on pagehide (reload/navigate/close
   * — the bfcache-safe successor to `beforeunload`, and the one that actually
   * guarantees the write for a same-tab reload, which `visibilitychange`
   * does not reliably fire for on every browser/OS). Returns an unsubscribe.
   */
  attach(store: Store): () => void {
    const unsubscribe = store.subscribe((state, action) => {
      if (PERSIST_ACTIONS.has(action.type)) this.persist(state.save);
    });

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') this.flush();
    };
    const onPageHide = () => this.flush();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      unsubscribe();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
    };
  }

  private write(save: SaveData): void {
    try {
      this.storage.set(gameConfig.storage.save, JSON.stringify(save));
    } catch {
      // Quota/security errors must never crash gameplay; save is re-earnable (§31 risk 9).
      console.warn('[SaveService] write failed');
    }
  }
}
