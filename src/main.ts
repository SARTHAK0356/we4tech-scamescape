/**
 * Boot pipeline (GDD §21.2): core services → Phaser.Game → DOM router.
 */

import Phaser from 'phaser';
import { gameConfig } from '@/config/gameConfig';
import { initServices, store, saveService } from '@/core/services';
import { bus } from '@/core/EventBus';
import { initKnowledgeCardBridge } from '@/ui/KnowledgeCardBridge';
import { initUiClickSfx } from '@/audio/Sfx';
import { initInstallPrompt } from '@/ui/installPrompt';
import { initRouter, refreshScreen } from '@/ui/router';
import { t } from '@/core/i18n';
import { showMainMenu } from '@/ui/screens/MainMenu';
import { BootScene } from '@/scenes/BootScene';
import { PreloadScene } from '@/scenes/PreloadScene';
import { GameScene } from '@/scenes/GameScene';

// ---- Core services (framework-agnostic) ----
initServices();
initKnowledgeCardBridge();
initUiClickSfx();
// Must run before the first menu renders — `beforeinstallprompt` fires early
// and is only offered once.
initInstallPrompt();

/**
 * Service worker: offline play + installability. Registered only for real
 * builds — in dev it would serve stale modules and fight Vite's HMR.
 */
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Offline support is an enhancement; a failed registration must never
      // block the game from starting.
    });
  });
}

// Apply accessibility settings to the document (text scale drives the --text-scale
// token; reduced-motion is also honored via CSS media query + MatrixRain). Kept in
// sync so the M6 Settings screen only has to dispatch SETTING_CHANGED.
function applyAccessibilitySettings(): void {
  const { settings } = store.getState().save;
  document.documentElement.style.setProperty('--text-scale', String(settings.textScale));
  document.documentElement.dataset.reducedMotion = String(settings.reducedMotion);
  // Screen readers pick pronunciation from this; it must track the UI language.
  document.documentElement.lang = settings.locale;

  // The rotate gate is static markup in index.html (CSS-only, no JS lifecycle),
  // so it's the one piece of UI that has to be translated imperatively.
  const rotateTitle = document.getElementById('rotate-gate-title');
  if (rotateTitle) rotateTitle.textContent = t('rotate.title');
  const rotateBody = document.querySelector('#rotate-gate p');
  if (rotateBody) rotateBody.textContent = t('rotate.body');
}
applyAccessibilitySettings();

let lastLocale = store.getState().save.settings.locale;
store.subscribe((state, action) => {
  if (action.type !== 'SETTING_CHANGED') return;
  applyAccessibilitySettings();
  // Screens read their strings at render time, so re-mounting the current one
  // is what makes a language switch take effect everywhere at once.
  if (state.save.settings.locale !== lastLocale) {
    lastLocale = state.save.settings.locale;
    refreshScreen();
  }
});

// ---- Phaser game (canvas layer) ----
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game-root',
  width: gameConfig.width,
  height: gameConfig.height,
  // Matches `--bg` in tokens.css, so letterbox bars and any gap around the maze
  // read as the same surface as the menus rather than the old navy.
  backgroundColor: '#050A07',
  roundPixels: true,
  physics: {
    default: 'arcade',
    // tileBias: reduces corner-snag against tilemap AABBs at higher speeds (GDD §7.2).
    arcade: { debug: false, tileBias: 32 },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, PreloadScene, GameScene],
});

// ---- DOM router (M5.5 minimal shell; full M6 screens land later) ----
initRouter((levelId, mode) => game.scene.start('Game', { levelId, mode }));
bus.on('ui:navigate', ({ screen }) => {
  if (screen === 'main-menu') showMainMenu();
});

// Expose for debugging in dev only (`window.__scamEscape.store.getState()`).
if (import.meta.env.DEV) {
  (window as unknown as Record<string, unknown>).__scamEscape = { store, saveService };
}
