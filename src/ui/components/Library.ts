/**
 * Knowledge Library (GDD §16) — the collectible-album/revision-tool screen.
 * Category tabs are derived from whatever `topic`s exist in loaded content
 * (data-driven, not hard-coded — scales from today's 1 test topic to the
 * GDD's 9 real topics with zero code changes). Progress is shown as a plain
 * "n / N collected" count rather than a real ring graphic — see
 * docs/REVIEW-LATER.md; the visual design pass lands at M6, same as every
 * other DOM screen so far. Review Mode (§16 "Quick Revision") is a quiz-pool
 * feature and lands with QuizEngine at M5.
 */

import { store } from '@/core/services';
import { contentService, type CardEntry } from '@/core/ContentService';
import { localize } from '@/types/content';
import type { Settings } from '@/types/save';
import { showKnowledgeCardModal } from '@/ui/components/KnowledgeCardModal';
import { t, tOptional } from '@/core/i18n';

function matchesSearch(entry: CardEntry, term: string, locale: Settings['locale']): boolean {
  if (!term) return true;
  const needle = term.toLowerCase();
  const haystack = [
    localize(entry.card.title, locale),
    localize(entry.card.explanation, locale),
    localize(entry.card.takeaway, locale),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(needle);
}

export function showLibrary(onClose: () => void): void {
  const root = document.getElementById('ui-root');
  if (!root) return;

  const state = store.getState();
  const locale = state.save.settings.locale;
  const collected = state.save.knowledge.collected;
  const allCards = contentService.listAllCards();
  const topics = Array.from(new Set(allCards.map((c) => c.topic)));

  let activeTopic = 'all';
  let searchTerm = '';

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  const panel = document.createElement('div');
  panel.className = 'modal-panel library-panel library-panel--full';

  const header = document.createElement('div');
  header.className = 'library-header';
  const heading = document.createElement('h2');
  heading.textContent = t('library.title');
  const collectedCount = allCards.filter((c) => collected[c.keyId]).length;
  const progress = document.createElement('span');
  progress.className = 'library-progress';
  progress.textContent = t('library.progress', { collected: collectedCount, total: allCards.length });
  header.append(heading, progress);
  panel.appendChild(header);

  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = t('library.search');
  search.className = 'library-search';
  panel.appendChild(search);

  const tabs = document.createElement('div');
  tabs.className = 'library-tabs';
  panel.appendChild(tabs);

  const grid = document.createElement('div');
  grid.className = 'library-grid';
  panel.appendChild(grid);

  function renderGrid(): void {
    grid.replaceChildren();
    const filtered = allCards.filter(
      (c) => (activeTopic === 'all' || c.topic === activeTopic) && matchesSearch(c, searchTerm, locale),
    );
    for (const entry of filtered) {
      const isUnlocked = Boolean(collected[entry.keyId]);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = isUnlocked ? 'library-card' : 'library-card library-card--locked';
      if (isUnlocked) {
        card.textContent = localize(entry.card.title, locale);
        card.addEventListener('click', () => {
          showKnowledgeCardModal(entry, locale, () => {
            store.dispatch({ type: 'CARD_REVIEWED', keyId: entry.keyId, at: Date.now() });
          });
        });
      } else {
        card.textContent = t('library.locked', { level: entry.levelName });
        card.disabled = true;
      }
      grid.appendChild(card);
    }
  }

  function renderTabs(): void {
    tabs.replaceChildren();
    for (const topic of ['all', ...topics]) {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = topic === activeTopic ? 'library-tab library-tab--active' : 'library-tab';
      tab.textContent = topic === 'all' ? t('library.all') : tOptional('topic.' + topic, topic);
      tab.addEventListener('click', () => {
        activeTopic = topic;
        renderTabs();
        renderGrid();
      });
      tabs.appendChild(tab);
    }
  }

  search.addEventListener('input', () => {
    searchTerm = search.value;
    renderGrid();
  });

  renderTabs();
  renderGrid();

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'modal-button';
  closeBtn.textContent = t('action.close');
  closeBtn.addEventListener('click', () => {
    overlay.remove();
    onClose();
  });
  panel.appendChild(closeBtn);

  overlay.appendChild(panel);
  root.appendChild(overlay);
}
