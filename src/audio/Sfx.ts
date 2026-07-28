/**
 * One-shot sound effects (GDD §19). Assets and their trigger points are
 * declared here so callers — Phaser scenes and DOM components alike — only
 * ever name an effect, never a file or a Phaser object.
 *
 * Playback goes through the game-wide SoundManager rather than per-scene
 * instances: `manager.play()` spins up a throwaway sound per call, so rapid
 * repeats (three keys in a row, a burst of menu clicks) overlap instead of
 * cutting each other off. Volume is read from the save at call time, so the
 * M6 Settings slider needs no wiring here.
 */

import type Phaser from 'phaser';
import { store } from '@/core/services';

export type SfxName =
  | 'uiClick'
  | 'keyCollected'
  | 'doorOpen'
  | 'doorClose'
  | 'doorLocked'
  | 'wrongAnswer'
  | 'correctAnswer'
  | 'caught'
  | 'victory';

export const SFX_ASSETS: Record<SfxName, { key: string; url: string }> = {
  /** Any button press in a menu, pause screen, or modal. */
  uiClick: { key: 'sfx-ui-click', url: 'audio/Scam-Escape-Interaction1.mp3' },
  /** A Knowledge Key picked up in the maze. */
  keyCollected: { key: 'sfx-key-collected', url: 'audio/Scam-Escape-Keys2.mp3' },
  /** A door actually opening — switch-driven internal doors and the exit gate. */
  doorOpen: { key: 'sfx-door-open', url: 'audio/Scam-Escape-DoorOpen1.mp3' },
  /** A switch-driven internal door swinging shut again. */
  doorClose: { key: 'sfx-door-close', url: 'audio/Scam-Escape-DoorClose.mp3' },
  /** Exit door refused because keys are still missing. */
  doorLocked: { key: 'sfx-door-locked', url: 'audio/Scam-Escape-CollectKeys.mp3' },
  /** A quiz question answered incorrectly (or timed out). */
  wrongAnswer: { key: 'sfx-wrong-answer', url: 'audio/Scam-Escape-WrongAnswers1.mp3' },
  /** A quiz question answered correctly. */
  correctAnswer: { key: 'sfx-correct-answer', url: 'audio/Scam-Escape-CorrectAnswer.mp3' },
  /** Caught by an enemy or a trap → respawn. */
  caught: { key: 'sfx-caught', url: 'audio/Scam-Escape-GameOver.mp3' },
  /** Level completed — the quiz was passed. */
  victory: { key: 'sfx-victory', url: 'audio/Scam-Escape-Victory.mp3' },
};

/** Buttons that own their own audio feedback, so the blanket click sound would double up. */
const CLICK_SFX_EXCLUDED = '.quiz-option, .interact-button';

let manager: Phaser.Sound.BaseSoundManager | null = null;

/** Called once from PreloadScene, after `load.audio` has every effect decoded. */
export function registerSfxManager(soundManager: Phaser.Sound.BaseSoundManager): void {
  manager = soundManager;
}

export function playSfx(name: SfxName): void {
  if (!manager) return;
  const volume = store.getState().save.settings.sfxVol;
  if (volume <= 0) return;
  manager.play(SFX_ASSETS[name].key, { volume });
}

/**
 * Delegated click sound for the whole DOM UI layer — every menu, pause screen,
 * and modal button at once, so individual components stay audio-unaware and
 * screens added later get the sound for free.
 */
export function initUiClickSfx(): void {
  document.getElementById('ui-root')?.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement | null)?.closest('button');
    if (!button || button.matches(CLICK_SFX_EXCLUDED)) return;
    playSfx('uiClick');
  });
}

/** Test seam — drops the registered manager so each case starts unregistered. */
export function resetSfxForTests(): void {
  manager = null;
}
