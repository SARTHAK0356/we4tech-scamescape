/**
 * Fullscreen helpers.
 *
 * Fullscreen is requested on `#app`, not on the Phaser canvas: the canvas and
 * the DOM UI layer (`#ui-root`) are siblings, so taking only the canvas
 * fullscreen would leave every menu, card and quiz stranded behind it.
 *
 * iPhone Safari implements no Fullscreen API at all (iPad does). Rather than
 * failing at the click, `isFullscreenSupported()` reports it up front so the UI
 * can offer "install to home screen" instead — installing is what gets an
 * iPhone a fullscreen game, via the manifest's `display` mode.
 */

interface FullscreenCapableElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
}
interface FullscreenCapableDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenEnabled?: boolean;
}

function doc(): FullscreenCapableDocument {
  return document as FullscreenCapableDocument;
}

function target(): FullscreenCapableElement | null {
  return document.getElementById('app') as FullscreenCapableElement | null;
}

/** True when the browser exposes a usable Fullscreen API (false on iPhone Safari). */
export function isFullscreenSupported(): boolean {
  const d = doc();
  const el = target();
  if (!el) return false;
  return Boolean(d.fullscreenEnabled || d.webkitFullscreenEnabled) &&
    Boolean(el.requestFullscreen || el.webkitRequestFullscreen);
}

export function isFullscreen(): boolean {
  const d = doc();
  return Boolean(d.fullscreenElement || d.webkitFullscreenElement);
}

/**
 * True when already running as an installed app, where the OS gives the game
 * the whole screen and a fullscreen button would be meaningless.
 */
export function isStandaloneApp(): boolean {
  const iosStandalone = (window.navigator as Navigator & { standalone?: boolean }).standalone;
  return window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    Boolean(iosStandalone);
}

export async function enterFullscreen(): Promise<void> {
  const el = target();
  if (!el) return;
  try {
    if (el.requestFullscreen) await el.requestFullscreen({ navigationUI: 'hide' });
    else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
  } catch {
    // Denied (not a user gesture, or blocked by policy) — leave windowed.
  }
}

export async function exitFullscreen(): Promise<void> {
  const d = doc();
  try {
    if (d.exitFullscreen) await d.exitFullscreen();
    else if (d.webkitExitFullscreen) await d.webkitExitFullscreen();
  } catch {
    // Already exited.
  }
}

export async function toggleFullscreen(): Promise<void> {
  if (isFullscreen()) await exitFullscreen();
  else await enterFullscreen();
}

/** Touch-first device — where fullscreen is worth taking automatically. */
export function isTouchDevice(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

/**
 * Set once the player leaves fullscreen. Fullscreen can only be exited
 * deliberately (our button, Esc, or a system gesture), so treating any exit as
 * "they don't want this" stops the game re-grabbing the screen every time they
 * start a level.
 */
let autoFullscreenDeclined = false;
let exitWatcherInstalled = false;

function installExitWatcher(): void {
  if (exitWatcherInstalled) return;
  exitWatcherInstalled = true;
  onFullscreenChange(() => {
    if (!isFullscreen()) autoFullscreenDeclined = true;
  });
}

/**
 * Requests fullscreen from inside an existing user gesture — call this straight
 * from a click handler (e.g. "Start").
 *
 * There is no way to do this on rotation instead: the Fullscreen API requires
 * user activation, and `orientationchange` does not provide it, so browsers
 * reject the request. Riding the tap that starts the level is the closest
 * legitimate equivalent, and it fires at exactly the right moment.
 *
 * Only on touch devices: on desktop the player already chose their window size.
 */
export async function requestFullscreenOnGesture(): Promise<void> {
  if (autoFullscreenDeclined) return;
  if (!isTouchDevice() || isStandaloneApp() || isFullscreen() || !isFullscreenSupported()) return;
  installExitWatcher();
  await enterFullscreen();
}

/** Subscribe to fullscreen changes (so buttons can relabel). Returns an unsubscribe. */
export function onFullscreenChange(handler: () => void): () => void {
  document.addEventListener('fullscreenchange', handler);
  document.addEventListener('webkitfullscreenchange', handler);
  return () => {
    document.removeEventListener('fullscreenchange', handler);
    document.removeEventListener('webkitfullscreenchange', handler);
  };
}
