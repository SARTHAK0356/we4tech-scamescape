import { showScreen } from '@/ui/router';
import { showLevelSelect } from '@/ui/screens/LevelSelect';
import { showLibrary } from '@/ui/components/Library';
import { store } from '@/core/services';
import { contentService } from '@/core/ContentService';
import { showDailyBrief, showDailyBriefOnFirstLoad } from '@/ui/components/DailyBriefModal';

export function showMainMenu(): void {
  showScreen((root) => {
    const wrap = document.createElement('div');
    wrap.className = 'screen screen--menu';

    const network = document.createElement('div');
    network.className = 'network-map';
    network.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 12; i++) network.appendChild(document.createElement('i'));
    wrap.appendChild(network);

    const title = document.createElement('h1');
    title.className = 'screen-title';
    title.textContent = 'Scam Scape';
    wrap.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'screen-subtitle';
    subtitle.textContent = 'Learn to spot scams — one maze at a time.';
    wrap.appendChild(subtitle);

    const state = store.getState();
    const hasProgress = state.save.progress.tutorialDone || Object.keys(state.save.progress.levels).length > 0;
    const allCards = contentService.listAllCards();
    const cardCount = allCards.filter((card) => state.save.knowledge.collected[card.keyId]).length;
    const xp = state.save.profile.xp;
    const level = Math.floor(xp / 200) + 1;
    const xpProgress = xp % 200;

    const operations = document.createElement('div');
    operations.className = 'menu-operations';
    operations.innerHTML = `<div class="rank-card"><span class="rank-card__eyebrow">SECURITY RANK // LVL ${level}</span><strong>${state.save.profile.title}</strong><div class="xp-track"><i style="width:${xpProgress / 2}%"></i></div><small>${xpProgress} / 200 XP to next clearance</small></div>`;
    wrap.appendChild(operations);

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'modal-button menu-action';
    playBtn.innerHTML = `<span class="menu-action__icon" aria-hidden="true">▶</span><span>${hasProgress ? 'Continue' : 'Play'}</span>`;
    playBtn.addEventListener('click', () => {
      wrap.classList.add('menu--accepted');
      window.setTimeout(() => showLevelSelect(), 220);
    });
    wrap.appendChild(playBtn);

    const libraryBtn = document.createElement('button');
    libraryBtn.type = 'button';
    libraryBtn.className = 'modal-button menu-action';
    libraryBtn.innerHTML = '<span class="menu-action__icon" aria-hidden="true">⌘</span><span>Knowledge Library</span>';
    libraryBtn.addEventListener('click', () => {
      wrap.classList.add('menu--accepted');
      window.setTimeout(() => showLibrary(() => {}), 220);
    });
    wrap.appendChild(libraryBtn);

    // Secondary weight on purpose: the brief is available, not in the way.
    const briefBtn = document.createElement('button');
    briefBtn.type = 'button';
    briefBtn.className = 'menu-link';
    briefBtn.innerHTML = '<span aria-hidden="true">⚠</span><span>Daily Threat Brief</span>';
    briefBtn.addEventListener('click', () => showDailyBrief());
    wrap.appendChild(briefBtn);

    const summary = document.createElement('div');
    summary.className = 'menu-summary';
    summary.innerHTML = `<span class="library-orb" style="--progress:${allCards.length ? (cardCount / allCards.length) * 360 : 0}deg"><b>${cardCount}</b></span><span><strong>INTEL FILES</strong><small>${cardCount}/${allCards.length} collected</small></span><span class="streak"><b>STREAK ${state.save.review.streakDays}</b><small>day mission streak</small></span>`;
    wrap.appendChild(summary);
    root.appendChild(wrap);

    // After the menu is mounted, so the brief lands on top of a drawn screen
    // rather than an empty one — and only on the first menu visit per load.
    showDailyBriefOnFirstLoad();
  });
}
