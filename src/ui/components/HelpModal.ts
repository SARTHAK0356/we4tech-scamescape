/**
 * "Report a Scam" — the real-world exit from the game (GDD §29).
 *
 * Everything else here teaches recognition; this is the one screen that matters
 * *after* someone has already been defrauded, so the numbers are live `tel:`
 * links rather than text to copy out, and the first line says to hurry — with
 * UPI and card fraud, a report inside the first few hours is the difference
 * between a freeze and a loss.
 *
 * Channels are official Government of India ones, kept in one place so they can
 * be checked against I4C guidance during the M9 content proofread.
 */

import { t } from '@/core/i18n';

const HELPLINE = '1930';
const PORTAL = 'cybercrime.gov.in';
const EMERGENCY = '112';
const WOMEN = '181';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** A dialable row: big number, what it's for, and a one-tap call action. */
function channel(number: string, label: string, note?: string): HTMLDivElement {
  const row = el('div', 'help-channel');
  row.append(el('span', 'help-channel__label', label));

  const link = document.createElement('a');
  link.className = 'help-channel__number';
  link.href = `tel:${number}`;
  link.textContent = number;
  // Digits stay Latin: this has to be dialable, and it is an identifier rather
  // than a quantity (see formatNumber in core/i18n.ts).
  link.setAttribute('aria-label', t('help.callAction', { number }));
  row.appendChild(link);

  if (note) row.append(el('small', 'help-channel__note', note));
  return row;
}

export function showHelpModal(onClose?: () => void): void {
  const root = document.getElementById('ui-root');
  if (!root || root.querySelector('.help-panel')) return;

  const overlay = el('div', 'modal-overlay');
  const panel = el('div', 'card-panel help-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'help-title');

  const heading = el('h2', 'brief-title', t('help.title'));
  heading.id = 'help-title';

  // Heading and Close stay pinned; only the channel list scrolls. On a short
  // phone the whole panel scrolling pushed the Close button off-screen, which
  // is a bad way to trap someone who has just been defrauded.
  const body = el('div', 'help-body');
  panel.append(heading, body);
  body.append(el('p', 'help-intro', t('help.intro')));

  body.append(channel(HELPLINE, t('help.helplineLabel'), t('help.helplineNote')));

  const portal = el('div', 'help-channel');
  portal.append(el('span', 'help-channel__label', t('help.portalLabel')));
  const portalLink = document.createElement('a');
  portalLink.className = 'help-channel__number';
  portalLink.href = `https://${PORTAL}`;
  portalLink.target = '_blank';
  portalLink.rel = 'noopener noreferrer';
  portalLink.textContent = PORTAL;
  portalLink.setAttribute('aria-label', t('help.openPortal', { domain: PORTAL }));
  portal.append(portalLink, el('small', 'help-channel__note', t('help.portalNote')));
  body.appendChild(portal);

  const secondary = el('div', 'help-secondary');
  secondary.append(channel(EMERGENCY, t('help.emergencyLabel')), channel(WOMEN, t('help.womenLabel')));
  body.appendChild(secondary);

  body.append(el('p', 'help-bank', t('help.bankNote')));

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'modal-button';
  close.textContent = t('action.close');

  const previouslyFocused = document.activeElement as HTMLElement | null;
  function dismiss(): void {
    document.removeEventListener('keydown', onKeydown);
    overlay.remove();
    previouslyFocused?.focus?.();
    onClose?.();
  }
  function onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') dismiss();
  }
  close.addEventListener('click', dismiss);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) dismiss();
  });
  document.addEventListener('keydown', onKeydown);

  panel.appendChild(close);
  overlay.appendChild(panel);
  root.appendChild(overlay);
  close.focus();
}
