import type Phaser from 'phaser';

let music: Phaser.Sound.BaseSound | null = null;

export function registerMenuMusic(track: Phaser.Sound.BaseSound): void { music = track; }

export function startMenuMusic(): void {
  if (!music) return;
  if (music.isPaused) music.resume();
  else if (!music.isPlaying) music.play();
}

export function stopMenuMusic(): void {
  if (music?.isPlaying) music.pause();
}
