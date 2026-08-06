/**
 * The real Knowledge Card modal (GDD §11.1 strict 5-slot template): title →
 * explanation → example → takeaway, illustration slot on top. Replaces the
 * M2 placeholder now that content JSON + `core/ContentService.ts` exist.
 * Text nodes only (no innerHTML) — content is trusted (build-time JSON) but
 * this keeps the modal free of any HTML-injection surface regardless.
 */

import { localize } from '@/types/content';
import type { CardEntry } from '@/core/ContentService';
import type { Settings } from '@/types/save';
import { t } from '@/core/i18n';

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function showKnowledgeCardModal(entry: CardEntry, locale: Settings['locale'], onDismiss: () => void): void {
  const root = document.getElementById('ui-root');
  if (!root) return;

  const { card } = entry;
  const overlay = el('div', 'modal-overlay');
  const panel = el('div', 'card-panel');

  const illustration = el('div', 'card-illustration', '🖼');
  illustration.setAttribute('aria-hidden', 'true');
  illustration.dataset.illustration = card.illustrationId;

  panel.append(
    illustration,
    el('h2', 'card-title', localize(card.title, locale)),
    el('p', 'card-explanation', localize(card.explanation, locale)),
    el('p', 'card-example', localize(card.example, locale)),
    el('p', 'card-takeaway', `⚠ ${localize(card.takeaway, locale)}`),
  );

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'modal-button';
  btn.textContent = t('action.gotIt');
  btn.addEventListener('click', () => {
    overlay.remove();
    onDismiss();
  });
  panel.appendChild(btn);
  overlay.appendChild(panel);
  root.appendChild(overlay);
}
