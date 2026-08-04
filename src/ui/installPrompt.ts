/**
 * "Add to home screen" support — how the game becomes an app on Android and
 * iOS without ever touching a store.
 *
 * Android/Chrome fires `beforeinstallprompt`, which must be captured and
 * re-fired later from inside a user gesture; the browser only lets it be used
 * once. iOS Safari has no such event — installing is a manual Share ▸ "Add to
 * Home Screen", so there the UI shows instructions instead of a button that
 * cannot work.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notify(): void {
  for (const fn of [...listeners]) fn();
}

/** Called once at boot, before any menu renders, so the event isn't missed. */
export function initInstallPrompt(): void {
  window.addEventListener('beforeinstallprompt', (event) => {
    // Suppress Chrome's own mini-infobar; we surface it in the menu instead.
    event.preventDefault();
    deferred = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    notify();
  });
}

/** True when Chrome has offered an installable prompt we can replay. */
export function canPromptInstall(): boolean {
  return deferred !== null;
}

/** iOS has no install event — the UI must explain the Share-sheet route. */
export function isIosSafari(): boolean {
  const ua = navigator.userAgent;
  const iOS = /iPad|iPhone|iPod/.test(ua) ||
    // iPadOS 13+ reports as Mac; touch points disambiguate.
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return iOS && /WebKit/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
}

/** Fires the stored prompt. Must be called from a user gesture. */
export async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferred) return 'unavailable';
  const event = deferred;
  deferred = null; // single-use
  notify();
  await event.prompt();
  const { outcome } = await event.userChoice;
  return outcome;
}

export function onInstallAvailabilityChange(handler: () => void): () => void {
  listeners.add(handler);
  return () => listeners.delete(handler);
}
