/**
 * Daily Threat Brief — one real-world scam warning, rotating by calendar day.
 *
 * It greets the player once per app load and is then available on demand from
 * the Main Menu, rather than sitting permanently in the middle of the menu:
 * a briefing you dismiss reads as part of the fiction, while a block of text
 * wedged between the title and the Play button is just an obstacle in front of
 * the thing the player came to press.
 *
 * Text nodes only (no innerHTML), same as `KnowledgeCardModal`.
 */

import { t, type UiKey } from '@/core/i18n';

/**
 * Brief ids, in rotation order. The prose lives in `data/i18n/*.json` under
 * `brief.<id>.{title,body,action}` so it translates with everything else —
 * these are the longest player-facing strings in the game, and leaving them
 * hardcoded meant the brief stayed English while the menu around it changed.
 */
const BRIEF_IDS = ['otp', 'urgency', 'links', 'upi', 'callerid', 'remote', 'returns'] as const;


/** Rotates by calendar day so the brief is stable for everyone on the same date. */
export function todaysBrief(): { title: string; body: string; action: string } {
  const id = BRIEF_IDS[Math.floor(Date.now() / 86_400_000) % BRIEF_IDS.length]!;
  return {
    title: t(`brief.${id}.title` as UiKey),
    body: t(`brief.${id}.body` as UiKey),
    action: t(`brief.${id}.action` as UiKey),
  };
}

let autoShownThisLoad = false;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function showDailyBrief(onClose?: () => void): void {
  const root = document.getElementById('ui-root');
  if (!root || root.querySelector('.brief-panel')) return;

  const brief = todaysBrief();
  const overlay = el('div', 'modal-overlay');
  const panel = el('div', 'card-panel brief-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'brief-title');

  const heading = el('h2', 'brief-title', brief.title);
  heading.id = 'brief-title';

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'modal-button';
  dismiss.textContent = t('action.understood');

  panel.append(
    el('span', 'brief-eyebrow', t('brief.eyebrow')),
    heading,
    el('p', 'brief-body', brief.body),
    el('p', 'brief-action', `→ ${brief.action}`),
    dismiss,
  );
  overlay.appendChild(panel);

  const previouslyFocused = document.activeElement as HTMLElement | null;
  function close(): void {
    document.removeEventListener('keydown', onKeydown);
    overlay.remove();
    previouslyFocused?.focus?.();
    onClose?.();
  }
  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') close();
  }

  dismiss.addEventListener('click', close);
  // Clicking the dimmed backdrop dismisses too; clicks inside the panel must not.
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener('keydown', onKeydown);

  root.appendChild(overlay);
  dismiss.focus();
}

/**
 * Shows the brief the first time the menu appears after the app loads, and
 * never again for that load — returning to the menu between levels shouldn't
 * re-interrupt the player.
 */
export function showDailyBriefOnFirstLoad(): void {
  if (autoShownThisLoad) return;
  autoShownThisLoad = true;
  showDailyBrief();
}

/** Test seam — lets a case re-run the first-load path. */
export function resetDailyBriefForTests(): void {
  autoShownThisLoad = false;
}
