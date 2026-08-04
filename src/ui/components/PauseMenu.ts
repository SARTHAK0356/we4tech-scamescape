/**
 * Pause menu (GDD §7.10): Resume, card re-reading, quit to Level Select.
 * Settings/Restart land at M6 alongside the full UI shell.
 */

import { showLevelCardsPanel } from '@/ui/components/LevelCardsPanel';
import { showLibrary } from '@/ui/components/Library';
import { isFullscreen, isFullscreenSupported, isStandaloneApp, toggleFullscreen } from '@/ui/fullscreen';

export class PauseMenu {
  private overlay: HTMLDivElement | null = null;

  constructor(
    private levelId: string,
    private onResume: () => void,
    private onQuit: () => void,
  ) {}

  show(): void {
    if (this.overlay) return;
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    const panel = document.createElement('div');
    panel.className = 'modal-panel';

    const heading = document.createElement('h2');
    heading.textContent = 'Paused';
    panel.appendChild(heading);

    panel.append(
      this.makeButton('Resume', () => this.hide()),
      this.makeButton("This level's cards", () => showLevelCardsPanel(this.levelId, () => {})),
      this.makeButton('Knowledge Library', () => showLibrary(() => {})),
    );

    // Reachable mid-level, so entering or leaving fullscreen doesn't mean
    // quitting back to the main menu. Hidden where it can't work (iPhone
    // Safari) or is meaningless (already installed as an app).
    if (isFullscreenSupported() && !isStandaloneApp()) {
      const label = (): string => (isFullscreen() ? 'Exit Fullscreen' : 'Fullscreen');
      const btn = this.makeButton(label(), () => {
        void toggleFullscreen().then(() => {
          btn.textContent = label();
        });
      });
      panel.appendChild(btn);
    }

    panel.appendChild(this.makeButton('Quit to Level Select', () => this.quit()));

    overlay.appendChild(panel);
    document.getElementById('ui-root')?.appendChild(overlay);
    this.overlay = overlay;
  }

  hide(): void {
    this.overlay?.remove();
    this.overlay = null;
    this.onResume();
  }

  quit(): void {
    this.overlay?.remove();
    this.overlay = null;
    this.onQuit();
  }

  destroy(): void {
    this.overlay?.remove();
    this.overlay = null;
  }

  private makeButton(label: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'modal-button';
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    return btn;
  }
}
