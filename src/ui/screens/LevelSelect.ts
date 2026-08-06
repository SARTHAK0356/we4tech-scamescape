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
import type { LevelProgress, Mode } from '@/types/save';
import { currentLocale, t } from '@/core/i18n';
import { localize } from '@/types/content';

/** Order matters — this is the linear unlock chain, not just a display order. */
const CAMPAIGN_LEVEL_IDS = ['tutorial', 'level1', 'level2', 'level3'];

/** Each level opens once its predecessor is cleared in either mode (GDD §14). */
const UNLOCKED_BY: Record<string, string> = {
  level2: 'level1',
  level3: 'level2',
};

function isUnlocked(levelId: string, state: State): boolean {
  if (levelId === 'tutorial') return true;
  if (levelId === 'level1') return state.save.progress.tutorialDone;
  const prerequisite = UNLOCKED_BY[levelId];
  if (!prerequisite) return false;
  const previous = state.save.progress.levels[prerequisite];
  return Boolean(previous?.guided.completed || previous?.explorer.completed);
}

function ratingText(progress: LevelProgress | undefined, mode: Mode): string {
  const result = progress?.[mode];
  const modeLabel = t(mode === 'guided' ? 'mode.guided' : 'mode.explorer');
  if (!result?.completed) return t('levelSelect.notRated', { mode: modeLabel });
  return t('levelSelect.rating', { mode: modeLabel, stars: `${'★'.repeat(result.stars)}${'☆'.repeat(3 - result.stars)}` });
}

export function showLevelSelect(): void {
  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--level-select';

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'screen-back';
    back.textContent = t('action.back');
    back.addEventListener('click', () => showMainMenu());
    wrap.appendChild(back);

    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = t('levelSelect.title');
    wrap.appendChild(title);

    const state = store.getState();
    const list = document.createElement('div');
    list.className = 'level-list';

    for (const levelId of CAMPAIGN_LEVEL_IDS) {
      const meta = contentService.getLevelMeta(levelId);
      const name = meta ? localize(meta.name, currentLocale()) : levelId;
      const unlocked = isUnlocked(levelId, state);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = unlocked ? 'level-list-item' : 'level-list-item level-list-item--locked';
      item.disabled = !unlocked;

      const label = document.createElement('span');
      label.className = 'level-list-item-name';
      label.textContent = unlocked ? name : `🔒 ${name}`;
      item.appendChild(label);

      if (unlocked) {
        const ratings = document.createElement('span');
        ratings.className = 'level-list-item-ratings';
        ratings.setAttribute('aria-label', `Ratings for ${name}`);

        for (const mode of ['guided', 'explorer'] as Mode[]) {
          const result = state.save.progress.levels[levelId]?.[mode];
          const rating = document.createElement('span');
          rating.className = result?.completed
            ? 'level-list-item-rating level-list-item-rating--rated'
            : 'level-list-item-rating';
          rating.textContent = ratingText(state.save.progress.levels[levelId], mode);
          ratings.appendChild(rating);
        }
        item.appendChild(ratings);
      }

      if (unlocked) item.addEventListener('click', () => showPreLevel(levelId));
      list.appendChild(item);
    }
    wrap.appendChild(list);

    root.appendChild(wrap);
  });
}
