/**
 * Level Select (GDD §17.2) — linear unlock chain (GDD §14): tutorial always
 * open, each campaign level unlocks the next on completion (either mode).
 * The GDD's "metro-line map" visual treatment is a full design pass for M6
 * (see docs/REVIEW-LATER.md) — this is a plain list, functionally complete.
 */

import { showScreen } from '@/ui/router';
import { showMainMenu } from '@/ui/screens/MainMenu';
import { showPreLevel } from '@/ui/screens/PreLevel';
import { contentService } from '@/core/ContentService';
import { store } from '@/core/services';
import type { State } from '@/core/GameState';

/** Order matters — this is the linear unlock chain, not just a display order. */
const CAMPAIGN_LEVEL_IDS = ['tutorial', 'level1', 'level2'];

function isUnlocked(levelId: string, state: State): boolean {
  if (levelId === 'tutorial') return true;
  if (levelId === 'level1') return state.save.progress.tutorialDone;
  if (levelId === 'level2') {
    const l1 = state.save.progress.levels.level1;
    return Boolean(l1?.guided.completed || l1?.explorer.completed);
  }
  return false;
}

function bestStars(levelId: string, state: State): number {
  const entry = state.save.progress.levels[levelId];
  if (!entry) return 0;
  return Math.max(entry.guided.stars, entry.explorer.stars);
}

export function showLevelSelect(): void {
  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--level-select';

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'screen-back';
    back.textContent = '← Back';
    back.addEventListener('click', () => showMainMenu());
    wrap.appendChild(back);

    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = 'Select a Level';
    wrap.appendChild(title);

    const state = store.getState();
    const list = document.createElement('div');
    list.className = 'level-list';

    for (const levelId of CAMPAIGN_LEVEL_IDS) {
      const meta = contentService.getLevelMeta(levelId);
      const name = meta?.name.en ?? levelId;
      const unlocked = isUnlocked(levelId, state);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = unlocked ? 'level-list-item' : 'level-list-item level-list-item--locked';
      item.disabled = !unlocked;

      const stars = bestStars(levelId, state);
      const label = document.createElement('span');
      label.className = 'level-list-item-name';
      label.textContent = unlocked ? name : `🔒 ${name}`;
      item.appendChild(label);

      if (unlocked && stars > 0) {
        const starsEl = document.createElement('span');
        starsEl.className = 'level-list-item-stars';
        starsEl.textContent = '★'.repeat(stars);
        item.appendChild(starsEl);
      }

      if (unlocked) item.addEventListener('click', () => showPreLevel(levelId));
      list.appendChild(item);
    }
    wrap.appendChild(list);

    root.appendChild(wrap);
  });
}
