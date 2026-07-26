import Phaser from 'phaser';
import { gameConfig } from '@/config/gameConfig';
import { generateAllPlaceholderTextures } from '@/utils/placeholderArt';
import { bus } from '@/core/EventBus';

/**
 * GDD §21.3: load global atlas/audio/data with a progress bar; per-level
 * assets lazy-load in GameScene.init. M1 has no external files yet — real
 * `AssetManager.loadLevelBundle` wiring lands with content at M2/M7.
 *
 * Since M5.5, this hands off to the DOM Main Menu instead of auto-starting a
 * level — GameScene only starts once the player picks a level + mode via the
 * router (main.ts wires `ui:navigate` → `showMainMenu()`).
 */
export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('Preload');
  }

  preload(): void {
    // TODO(M2+): this.load.tilemapTiledJSON / this.load.atlas for real level bundles.
    generateAllPlaceholderTextures(this, gameConfig.tileSize);
  }

  create(): void {
    bus.emit('ui:navigate', { screen: 'main-menu' });
  }
}
