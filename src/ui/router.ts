/**
 * Minimal DOM screen router (GDD §17.1) — just enough state-machine to make
 * Main Menu → Level Select → Pre-Level → Game reachable for the M5.5
 * vertical slice. The full router (all M6 screens: Pause/Results polish,
 * Settings, Achievements, Statistics, back-stack, transitions) lands at M6;
 * this only owns screen mounting + handing off to Phaser.
 */

import type { Mode } from '@/types/save';
import { startMatrixRain, stopMatrixRain } from '@/ui/components/MatrixRain';
import { startMenuMusic, stopMenuMusic } from '@/audio/MenuMusic';

type StartLevelFn = (levelId: string, mode: Mode) => void;
let startLevelImpl: StartLevelFn | null = null;

/** Wires the router to the one thing outside the DOM it needs to trigger: starting the Phaser Game scene. */
export function initRouter(fn: StartLevelFn): void {
  startLevelImpl = fn;
}

function getScreenRoot(): HTMLDivElement {
  let root = document.getElementById('screen-root') as HTMLDivElement | null;
  if (!root) {
    root = document.createElement('div');
    root.id = 'screen-root';
    document.getElementById('ui-root')?.appendChild(root);
  }
  return root;
}

/**
 * The currently-mounted screen's render function, kept so the screen can be
 * rebuilt in place when something global changes underneath it — today that's
 * the language. Screens are pure `(root) => void` builders that read state at
 * render time, so re-invoking one is all a re-translation needs.
 */
let currentRender: ((root: HTMLDivElement) => void) | null = null;

/** Mounts a screen's content into the router's dedicated root, clearing whatever was there before. */
export function showScreen(render: (root: HTMLDivElement) => void): void {
  currentRender = render;
  const root = getScreenRoot();
  root.replaceChildren();
  root.style.display = '';
  startMatrixRain(); // menu screens show the digital-rain backdrop
  startMenuMusic();
  render(root);
}

/** Rebuilds the mounted screen without navigating. No-op if gameplay owns the view. */
export function refreshScreen(): void {
  if (!currentRender) return;
  const root = getScreenRoot();
  if (root.style.display === 'none') return;
  root.replaceChildren();
  currentRender(root);
}

/** Clears the screen root (used when handing off to Phaser gameplay, so nothing blocks the canvas/HUD). */
export function hideScreens(): void {
  const root = getScreenRoot();
  currentRender = null;
  root.replaceChildren();
  root.style.display = 'none';
  stopMenuMusic();
  stopMatrixRain(); // gameplay owns the canvas — no rain over the maze
}

export function startLevel(levelId: string, mode: Mode): void {
  hideScreens();
  startLevelImpl?.(levelId, mode);
}
