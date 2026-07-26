/**
 * App-wide core service singletons (GDD §21.2 "Core Services" box) — consumed
 * by both the Phaser canvas layer and the DOM UI layer. Framework-agnostic.
 */

import { createStore } from '@/core/GameState';
import { LocalStorageAdapter, SaveService } from '@/core/SaveService';

export const store = createStore();
export const saveService = new SaveService(new LocalStorageAdapter());

/** Call once at boot (main.ts) before creating the Phaser.Game instance. */
export function initServices(): void {
  const { save, recovered } = saveService.load();
  store.dispatch({ type: 'SAVE_LOADED', save });
  if (recovered) {
    // TODO(M6): apologetic toast via DOM UI (§26) instead of a console warning.
    console.warn('[ScamEscape] Save was corrupt; backed up and reset.');
  }
  saveService.attach(store);
}
