/**
 * Main Menu (GDD §17.2) — minimal: Continue/Play + Library. Achievements,
 * Statistics, Settings land at M6 with the full UI shell.
 */

import { showScreen } from '@/ui/router';
import { showLevelSelect } from '@/ui/screens/LevelSelect';
import { showLibrary } from '@/ui/components/Library';
import { store } from '@/core/services';

export function showMainMenu(): void {
  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--menu';

    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = 'Scam Escape';
    wrap.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'screen-subtitle';
    subtitle.textContent = 'Learn to spot scams — one maze at a time.';
    wrap.appendChild(subtitle);

    const state = store.getState();
    const hasProgress = state.save.progress.tutorialDone || Object.keys(state.save.progress.levels).length > 0;

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'modal-button';
    playBtn.textContent = hasProgress ? 'Continue' : 'Play';
    playBtn.addEventListener('click', () => showLevelSelect());
    wrap.appendChild(playBtn);

    const libraryBtn = document.createElement('button');
    libraryBtn.type = 'button';
    libraryBtn.className = 'modal-button';
    libraryBtn.textContent = 'Knowledge Library';
    libraryBtn.addEventListener('click', () => showLibrary(() => {}));
    wrap.appendChild(libraryBtn);

    root.appendChild(wrap);
  });
}
