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

const BRIEFS: { title: string; body: string; action: string }[] = [
  {
    title: 'OTP Harvesting',
    body: 'Callers posing as bank staff ask you to "confirm" a one-time password to stop a fraudulent transaction. The OTP is the transaction — reading it out authorises the payment.',
    action: 'No real bank, wallet, or delivery service ever needs your OTP. Not once.',
  },
  {
    title: 'Manufactured Urgency',
    body: 'Your account will be blocked in 30 minutes. Your parcel is being returned. Your electricity is cut tonight. The deadline is the weapon — panic stops people from checking.',
    action: 'Hang up and call the official number yourself. A genuine problem survives the wait.',
  },
  {
    title: 'Lookalike Links',
    body: 'A message links to a page that looks exactly like your bank. The address is a near-miss — an extra hyphen, a swapped letter, a different ending.',
    action: 'Never sign in through a link someone sent you. Open the app or type the address yourself.',
  },
  {
    title: 'UPI Collect Requests',
    body: 'A "buyer" sends a request to complete your refund or payment. Approving it with your PIN sends money out of your account — it never brings money in.',
    action: 'Receiving money never needs your UPI PIN. If it asks for the PIN, it is taking, not giving.',
  },
  {
    title: 'Spoofed Caller ID',
    body: 'Numbers are trivially faked. A call that displays your bank name, a government helpline, or a local police station proves nothing about who is actually speaking.',
    action: 'Treat the caller as unverified until you call back on a number you looked up.',
  },
  {
    title: 'Remote Access Traps',
    body: '"Support" asks you to install an app so they can fix your phone or process a refund. That app hands them your screen, your keystrokes, and your banking session.',
    action: 'Never install screen-sharing software because an incoming caller asked you to.',
  },
  {
    title: 'Too-Good Returns',
    body: 'Guaranteed daily profits, a task-based earning scheme, a job that pays upfront. Small early payouts exist only to justify a much larger deposit later.',
    action: 'Guaranteed high returns do not exist. The first payout is the bait, not the proof.',
  },
];

/** Rotates by calendar day so the brief is stable for everyone on the same date. */
export function todaysBrief(): { title: string; body: string; action: string } {
  return BRIEFS[Math.floor(Date.now() / 86_400_000) % BRIEFS.length]!;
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
  dismiss.textContent = 'Understood';

  panel.append(
    el('span', 'brief-eyebrow', 'DAILY THREAT BRIEF'),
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
