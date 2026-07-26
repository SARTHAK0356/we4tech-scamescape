/**
 * Firewall beam trap (GDD §7.4): blinks on a fixed cycle with ≥0.8s of visual
 * warning before it becomes dangerous. Single trap type for M2 — the other 8
 * themed traps (GDD §7.4) arrive with their levels at M7; kept as one class
 * with a `trapType`-free implementation rather than a premature hierarchy.
 */

import Phaser from 'phaser';
import { FIREWALL_TEXTURE_KEY } from '@/utils/textureKeys';

export type TrapPhase = 'safe' | 'warning' | 'active';

const MIN_WARNING_MS = 800; // GDD §7.4 floor
const MIN_ACTIVE_MS = 200;

export class FirewallBeamTrap extends Phaser.Physics.Arcade.Sprite {
  readonly trapId: string;
  phase: TrapPhase = 'safe';

  private readonly cycleMs: number;
  private readonly safeMs: number;
  private readonly warningMs: number;
  private elapsedMs = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, trapId: string, cycleMs: number) {
    super(scene, x, y, FIREWALL_TEXTURE_KEY);
    this.trapId = trapId;
    this.cycleMs = cycleMs;
    this.warningMs = Math.min(MIN_WARNING_MS, cycleMs * 0.4);
    this.safeMs = Math.max(0, cycleMs - this.warningMs - Math.max(MIN_ACTIVE_MS, cycleMs * 0.2));

    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.moves = false;
    this.setDepth(55);
    this.applyPhaseVisual();
  }

  /** Advance the cycle by one frame's delta (ms). */
  tick(deltaMs: number): void {
    this.elapsedMs = (this.elapsedMs + deltaMs) % this.cycleMs;
    const next: TrapPhase =
      this.elapsedMs < this.safeMs ? 'safe' : this.elapsedMs < this.safeMs + this.warningMs ? 'warning' : 'active';
    if (next !== this.phase) {
      this.phase = next;
      this.applyPhaseVisual();
    }
  }

  isDangerous(): boolean {
    return this.phase === 'active';
  }

  private applyPhaseVisual(): void {
    if (this.phase === 'safe') this.setAlpha(0.25).clearTint();
    else if (this.phase === 'warning') this.setAlpha(0.6).setTint(0xffffff);
    else this.setAlpha(1).clearTint();
  }
}
