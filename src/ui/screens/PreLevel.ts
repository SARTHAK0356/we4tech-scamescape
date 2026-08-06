/**
 * Pre-Level panel (GDD §17.2) — mode pick (default: last mode played, or
 * Guided), then Start hands off to Phaser via router.startLevel().
 */

import { showScreen, startLevel } from '@/ui/router';
import { requestFullscreenOnGesture } from '@/ui/fullscreen';
import { showLevelSelect } from '@/ui/screens/LevelSelect';
import { contentService } from '@/core/ContentService';
import { store } from '@/core/services';
import type { LevelModeResult, Mode } from '@/types/save';
import { currentLocale, t } from '@/core/i18n';
import { localize } from '@/types/content';

function modeRatingText(result: LevelModeResult | undefined): string {
  if (!result?.completed) return t('preLevel.notRated');
  return t('preLevel.rating', { stars: `${'★'.repeat(result.stars)}${'☆'.repeat(3 - result.stars)}` });
}

export function showPreLevel(levelId: string): void {
  let mode: Mode = store.getState().save.profile.lastMode;

  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--pre-level';

    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'screen-back';
    back.textContent = t('action.back');
    back.addEventListener('click', () => showLevelSelect());
    wrap.appendChild(back);

    const meta = contentService.getLevelMeta(levelId);
    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = meta ? localize(meta.name, currentLocale()) : levelId;
    wrap.appendChild(title);

    const modeWrap = document.createElement('div');
    modeWrap.className = 'mode-toggle';
    wrap.appendChild(modeWrap);

    function renderModeButtons(): void {
      modeWrap.replaceChildren();
      for (const m of ['guided', 'explorer'] as Mode[]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = m === mode ? 'mode-button mode-button--active' : 'mode-button';
        const description = document.createElement('span');
        description.textContent = t(m === 'guided' ? 'mode.guidedDescription' : 'mode.explorerDescription');
        btn.appendChild(description);

        const rating = document.createElement('span');
        rating.className = 'mode-button-rating';
        rating.textContent = modeRatingText(store.getState().save.progress.levels[levelId]?.[m]);
        btn.appendChild(rating);
        btn.addEventListener('click', () => {
          mode = m;
          renderModeButtons();
        });
        modeWrap.appendChild(btn);
      }
    }
    renderModeButtons();

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'modal-button';
    startBtn.textContent = t('action.start');
    startBtn.addEventListener('click', () => {
      // Requested first, while this click still counts as user activation —
      // and deliberately not awaited, so a denied or slow request can never
      // delay the level starting.
      void requestFullscreenOnGesture();
      startLevel(levelId, mode);
    });
    wrap.appendChild(startBtn);

    root.appendChild(wrap);
  });
}
