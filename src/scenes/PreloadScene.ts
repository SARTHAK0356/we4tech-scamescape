import Phaser from 'phaser';
import { gameConfig } from '@/config/gameConfig';
import { generateAllPlaceholderTextures } from '@/utils/placeholderArt';
import { bus } from '@/core/EventBus';
import { store } from '@/core/services';
import { registerMenuMusic } from '@/audio/MenuMusic';
import { SFX_ASSETS, registerSfxManager } from '@/audio/Sfx';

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
    this.load.audio('scam-escape-bgm', 'audio/scam-escape-bgm.mp3');
    for (const { key, url } of Object.values(SFX_ASSETS)) this.load.audio(key, url);
  }

  create(): void {
    registerSfxManager(this.sound);

    // SoundManager belongs to the Phaser game, not an individual scene, so this
    // single looping track continues naturally from the menu into every level.
    const music = this.sound.add('scam-escape-bgm', {
      loop: true,
      volume: store.getState().save.settings.musicVol,
    });
    registerMenuMusic(music);
    music.play();
    store.subscribe((state, action) => {
      if (action.type === 'SETTING_CHANGED') music.setVolume(state.save.settings.musicVol);
    });
    bus.emit('ui:navigate', { screen: 'main-menu' });
  }
}
