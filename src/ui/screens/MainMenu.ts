import { showScreen } from '@/ui/router';
import { showLevelSelect } from '@/ui/screens/LevelSelect';
import { showLibrary } from '@/ui/components/Library';
import { store } from '@/core/services';
import { contentService } from '@/core/ContentService';
import { showDailyBrief, showDailyBriefOnFirstLoad } from '@/ui/components/DailyBriefModal';
import { isFullscreen, isFullscreenSupported, isStandaloneApp, onFullscreenChange, toggleFullscreen } from '@/ui/fullscreen';
import { canPromptInstall, isIosSafari, onInstallAvailabilityChange, promptInstall } from '@/ui/installPrompt';
import { showToast } from '@/ui/components/Toast';
import { showHelpModal } from '@/ui/components/HelpModal';
import { t } from '@/core/i18n';
import { securityRankKey } from '@/core/GameState';
import { LOCALES, LOCALE_LABELS, type Locale } from '@/types/save';

/**
 * Language picker. Each option is labelled in its own language (हिन्दी, not
 * "Hindi") — someone who needs the switch may not read the current one.
 * Switching dispatches `SETTING_CHANGED`; `main.ts` re-mounts the screen, so
 * the menu redraws around the picker and the change is immediately visible.
 */
function buildLanguagePicker(): HTMLDivElement {
  const wrap = document.createElement('div');
  wrap.className = 'menu-lang';
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', t('menu.language'));

  const active = store.getState().save.settings.locale;
  for (const locale of LOCALES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = locale === active ? 'menu-lang__btn menu-lang__btn--active' : 'menu-lang__btn';
    btn.textContent = LOCALE_LABELS[locale];
    btn.lang = locale;
    btn.setAttribute('aria-pressed', String(locale === active));
    if (locale !== active) {
      btn.addEventListener('click', () => {
        store.dispatch({ type: 'SETTING_CHANGED', patch: { locale: locale as Locale }, at: Date.now() });
      });
    }
    wrap.appendChild(btn);
  }
  return wrap;
}

/**
 * Device-control button (fullscreen / install). Styled as a real outlined
 * button rather than a ghost link — as a faint link the fullscreen option went
 * unnoticed, which on a phone is the one control that most changes how the game
 * feels.
 */
function utilityButton(icon: string, label: string, onClick: () => void): HTMLButtonElement {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-device-btn';
  const i = document.createElement('span');
  i.setAttribute('aria-hidden', 'true');
  i.textContent = icon;
  const text = document.createElement('span');
  text.textContent = label;
  btn.append(i, text);
  btn.addEventListener('click', onClick);
  return btn;
}

/**
 * Fullscreen + install controls. Both are device-dependent, so each is only
 * rendered where it can actually do something:
 *   - Fullscreen is hidden when already installed (the OS gives full screen
 *     anyway) and on iPhone Safari, which has no Fullscreen API.
 *   - Install shows a real button on Chrome/Android once `beforeinstallprompt`
 *     has fired, and Share-sheet instructions on iOS, which has no such event.
 */
function buildDeviceControls(row: HTMLDivElement): void {
  row.replaceChildren();
  const installed = isStandaloneApp();

  if (!installed && isFullscreenSupported()) {
    const label = isFullscreen() ? t('menu.exitFullscreen') : t('menu.fullscreen');
    row.appendChild(utilityButton('⛶', label, () => void toggleFullscreen()));
  }

  if (!installed && canPromptInstall()) {
    row.appendChild(
      utilityButton('⬇', t('menu.install'), () => {
        void promptInstall();
      }),
    );
  } else if (!installed && isIosSafari()) {
    row.appendChild(
      utilityButton('⬇', t('menu.install'), () => {
        showToast(t('menu.installIosHint'));
      }),
    );
  }
}

export function showMainMenu(): void {
  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--menu';

    const network = document.createElement('div');
    network.className = 'network-map';
    network.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 12; i++) network.appendChild(document.createElement('i'));
    wrap.appendChild(network);

    /**
     * Two column groups, in the same DOM order as the flat layout they replace.
     * On normal screens `.menu-col` is `display: contents`, so these wrappers
     * vanish and the panel stacks exactly as before — they only become real
     * columns on short (phone-landscape) viewports, where a single stack
     * overflowed by ~265px and forced scrolling.
     */
    const infoCol = document.createElement('div');
    infoCol.className = 'menu-col menu-col--info';
    const actionCol = document.createElement('div');
    actionCol.className = 'menu-col menu-col--actions';
    wrap.append(infoCol, actionCol);

    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = 'Scam Scape';
    infoCol.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'screen-subtitle';
    subtitle.textContent = t('app.tagline');
    infoCol.appendChild(subtitle);

    const state = store.getState();
    const hasProgress = state.save.progress.tutorialDone || Object.keys(state.save.progress.levels).length > 0;
    const allCards = contentService.listAllCards();
    const cardCount = allCards.filter((card) => state.save.knowledge.collected[card.keyId]).length;
    const xp = state.save.profile.xp;
    const level = Math.floor(xp / 200) + 1;
    const xpProgress = xp % 200;

    const operations = document.createElement('div');
    operations.className = 'menu-operations';
    operations.innerHTML = `<div class="rank-card"><span class="rank-card__eyebrow">${t('menu.rankEyebrow', { level })}</span><strong>${t(securityRankKey(xp))}</strong><div class="xp-track"><i style="width:${xpProgress / 2}%"></i></div><small>${t('menu.xpToNext', { current: xpProgress, max: 200 })}</small></div>`;
    infoCol.appendChild(operations);

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'modal-button menu-action';
    playBtn.innerHTML = `<span class="menu-action__icon" aria-hidden="true">▶</span><span>${hasProgress ? t('action.continue') : t('action.play')}</span>`;
    playBtn.addEventListener('click', () => {
      wrap.classList.add('menu--accepted');
      window.setTimeout(() => showLevelSelect(), 220);
    });
    actionCol.appendChild(playBtn);

    const libraryBtn = document.createElement('button');
    libraryBtn.type = 'button';
    libraryBtn.className = 'modal-button menu-action';
    libraryBtn.innerHTML = `<span class="menu-action__icon" aria-hidden="true">⌘</span><span>${t('menu.library')}</span>`;
    libraryBtn.addEventListener('click', () => {
      wrap.classList.add('menu--accepted');
      window.setTimeout(() => showLibrary(() => {}), 220);
    });
    actionCol.appendChild(libraryBtn);

    // Fullscreen / install. Rebuilt on change so the label follows the actual
    // state and the install button appears the moment Chrome offers it.
    const deviceRow = document.createElement('div');
    deviceRow.className = 'menu-device-row';
    buildDeviceControls(deviceRow);
    actionCol.appendChild(deviceRow);
    const rebuild = (): void => buildDeviceControls(deviceRow);
    const offFullscreen = onFullscreenChange(rebuild);
    const offInstall = onInstallAvailabilityChange(rebuild);

    // Secondary weight on purpose: the brief is available, not in the way.
    // The two advisory links share one row. Stacked they cost ~120px of height,
    // which pushed the panel past both a 720p desktop and a phone in landscape.
    const linkRow = document.createElement('div');
    linkRow.className = 'menu-links-row';
    actionCol.appendChild(linkRow);

    const briefBtn = document.createElement('button');
    briefBtn.type = 'button';
    briefBtn.className = 'menu-link';
    briefBtn.innerHTML = `<span aria-hidden="true">⚠</span><span>${t('menu.dailyBrief')}</span>`;
    briefBtn.addEventListener('click', () => showDailyBrief());
    linkRow.appendChild(briefBtn);

    // The one link that matters *after* someone has already been scammed.
    const helpBtn = document.createElement('button');
    helpBtn.type = 'button';
    helpBtn.className = 'menu-link menu-link--help';
    helpBtn.innerHTML = `<span aria-hidden="true">☎</span><span>${t('menu.help')}</span>`;
    helpBtn.addEventListener('click', () => showHelpModal());
    linkRow.appendChild(helpBtn);

    // Screens are torn down by `replaceChildren`, so drop the document-level
    // listeners when this menu leaves the DOM.
    new MutationObserver((_records, observer) => {
      if (!wrap.isConnected) {
        offFullscreen();
        offInstall();
        observer.disconnect();
      }
    }).observe(document.getElementById('ui-root')!, { childList: true, subtree: true });

    actionCol.appendChild(buildLanguagePicker());

    const summary = document.createElement('div');
    summary.className = 'menu-summary';
    summary.innerHTML = `<span class="library-orb" style="--progress:${allCards.length ? (cardCount / allCards.length) * 360 : 0}deg"><b>${cardCount}</b></span><span><strong>${t('menu.intelFiles')}</strong><small>${t('menu.intelCollected', { collected: cardCount, total: allCards.length })}</small></span><span class="streak"><b>${t('menu.streak', { days: state.save.review.streakDays })}</b><small>${t('menu.streakLabel')}</small></span>`;
    actionCol.appendChild(summary);
    root.appendChild(wrap);

    // After the menu is mounted, so the brief lands on top of a drawn screen
    // rather than an empty one — and only on the first menu visit per load.
    showDailyBriefOnFirstLoad();
  });
}
