/**
 * Nearest-interactable detection + prompt (GDD §7.1): 48 px radius, always
 * targets the nearest interactable, glow + "E / 👆" prompt when in range.
 */

import Phaser from 'phaser';
import { findNearestInRange } from '@/utils/geometry';

export interface Interactable {
  id: string;
  x: number;
  y: number;
  onInteract(): void;
}

export class InteractionSystem {
  private items: Interactable[] = [];
  private nearest: Interactable | null = null;
  private prompts = new Map<string, Phaser.GameObjects.Text>();

  constructor(
    private scene: Phaser.Scene,
    private radiusPx: number,
  ) {}

  register(item: Interactable): void {
    this.items.push(item);
    const prompt = this.scene.add
      .text(item.x, item.y - 24, 'E', {
        fontFamily: 'sans-serif',
        fontSize: '16px',
        color: '#1E2233',
        backgroundColor: '#FFC145',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(500)
      .setVisible(false);
    this.prompts.set(item.id, prompt);
  }

  /** Call once per frame with the player position and this frame's interact intent. */
  update(px: number, py: number, interactPressed: boolean): void {
    const found = findNearestInRange(this.items, px, py, this.radiusPx);

    if (found?.id !== this.nearest?.id) {
      if (this.nearest) this.prompts.get(this.nearest.id)?.setVisible(false);
      if (found) this.prompts.get(found.id)?.setVisible(true);
      this.nearest = found;
    }

    if (interactPressed && this.nearest) this.nearest.onInteract();
  }

  destroy(): void {
    for (const prompt of this.prompts.values()) prompt.destroy();
    this.prompts.clear();
    this.items = [];
  }
}
