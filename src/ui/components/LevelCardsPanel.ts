/**
 * Pause menu → "This level's cards" (GDD §11.3 / §7.10) — a quick re-read of
 * cards already collected in the *current* level. Distinct from the full
 * Library (browses every card across every level, incl. locked ones).
 */

import { store } from '@/core/services';
import { contentService } from '@/core/ContentService';
import { localize } from '@/types/content';
import { showKnowledgeCardModal } from '@/ui/components/KnowledgeCardModal';
import { t } from '@/core/i18n';

export function showLevelCardsPanel(levelId: string, onClose: () => void): void {
  const root = document.getElementById('ui-root');
  if (!root) return;

  const state = store.getState();
  const locale = state.save.settings.locale;
  const collected = state.save.knowledge.collected;
  const cards = contentService.listCardsForLevel(levelId).filter((c) => collected[c.keyId]);

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  const panel = document.createElement('div');
  panel.className = 'modal-panel library-panel';

  const heading = document.createElement('h2');
  heading.textContent = t('levelCards.title');
  panel.appendChild(heading);

  if (cards.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'modal-note';
    empty.textContent = t('levelCards.empty');
    panel.appendChild(empty);
  } else {
    const list = document.createElement('div');
    list.className = 'card-list';
    for (const entry of cards) {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'card-list-item';
      item.textContent = localize(entry.card.title, locale);
      item.addEventListener('click', () => {
        showKnowledgeCardModal(entry, locale, () => {
          store.dispatch({ type: 'CARD_REVIEWED', keyId: entry.keyId, at: Date.now() });
        });
      });
      list.appendChild(item);
    }
    panel.appendChild(list);
  }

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
