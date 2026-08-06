/**
 * HUD (GDD §17.2 excerpt): top-left key counter, top-right pause button.
 * Deliberately DOM, not a Phaser UIScene — GDD §21.2's "DOM owns everything
 * textual" rationale applies cleanly here; a canvas UIScene is reserved for
 * genuinely canvas-native overlays (minimap, vision cones) at M3/M7.
 */

import { t } from '@/core/i18n';

export class Hud {
  private root: HTMLDivElement;
  private counter: HTMLSpanElement;

  constructor(onPause: () => void) {
    this.root = document.createElement('div');
    this.root.className = 'hud';

    this.counter = document.createElement('span');
    this.counter.className = 'hud-key-counter';
    this.counter.textContent = t('hud.keys', { collected: 0, total: 0 });

    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'hud-pause-button';
    pauseBtn.textContent = t('hud.pause');
    pauseBtn.setAttribute('aria-label', 'Pause');
    pauseBtn.addEventListener('click', onPause);

    this.root.append(this.counter, pauseBtn);
    document.getElementById('ui-root')?.appendChild(this.root);
  }

  update(collected: number, total: number): void {
    this.counter.textContent = t('hud.keys', { collected, total });
  }

  destroy(): void {
    this.root.remove();
  }
}
