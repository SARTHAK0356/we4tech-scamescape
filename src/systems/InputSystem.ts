/**
 * Normalizes keyboard, touch joystick, and the DOM Interact button into a single
 * per-frame intent (GDD §7.1): one verb move, one verb interact.
 */

import Phaser from 'phaser';
import { normalize, type Vec2 } from '@/utils/geometry';
import { VirtualJoystick } from '@/systems/VirtualJoystick';

export interface InputIntent {
  move: Vec2;
  /** Edge-triggered: true only on the frame Interact was pressed. */
  interactPressed: boolean;
}

function isTouchCapable(): boolean {
  return typeof window !== 'undefined' && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window);
}

export class InputSystem {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys | null = null;
  private keyW?: Phaser.Input.Keyboard.Key;
  private keyA?: Phaser.Input.Keyboard.Key;
  private keyS?: Phaser.Input.Keyboard.Key;
  private keyD?: Phaser.Input.Keyboard.Key;
  private keyE?: Phaser.Input.Keyboard.Key;

  private joystick: VirtualJoystick | null = null;
  private interactButton: HTMLButtonElement | null = null;
  private domInteractQueued = false;

  constructor(
    private scene: Phaser.Scene,
    opts: { joystickSide?: 'left' | 'right'; joystickScale?: number } = {},
  ) {
    const kb = scene.input.keyboard;
    if (kb) {
      this.cursors = kb.createCursorKeys();
      this.keyW = kb.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyA = kb.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyS = kb.addKey(Phaser.Input.Keyboard.KeyCodes.S);
      this.keyD = kb.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyE = kb.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    }

    if (isTouchCapable()) {
      // Support simultaneous joystick + interact-button touches.
      scene.input.addPointer(2);
      this.joystick = new VirtualJoystick(scene, opts.joystickSide ?? 'left', opts.joystickScale ?? 1);
      this.mountInteractButton();
    }
  }

  private mountInteractButton(): void {
    const root = document.getElementById('ui-root');
    if (!root) return;
    const btn = document.createElement('button');
    btn.className = 'interact-button';
    btn.type = 'button';
    btn.textContent = '👆';
    btn.setAttribute('aria-label', 'Interact');
    const trigger = (e: Event): void => {
      e.preventDefault();
      this.domInteractQueued = true;
    };
    btn.addEventListener('pointerdown', trigger);
    root.appendChild(btn);
    this.interactButton = btn;
  }

  private readKeyboardVector(): Vec2 {
    if (!this.cursors) return { x: 0, y: 0 };
    let x = 0;
    let y = 0;
    if (this.cursors.left.isDown || this.keyA?.isDown) x -= 1;
    if (this.cursors.right.isDown || this.keyD?.isDown) x += 1;
    if (this.cursors.up.isDown || this.keyW?.isDown) y -= 1;
    if (this.cursors.down.isDown || this.keyS?.isDown) y += 1;
    return { x, y };
  }

  /**
   * Clears any held input. Call around anything that suspends the update loop
   * (card modal, pause menu) so a direction held at pause-time doesn't keep the
   * player walking after resume.
   */
  reset(): void {
    this.joystick?.reset();
    this.domInteractQueued = false;
  }

  /** Read this once per frame (GameScene.update). */
  getIntent(): InputIntent {
    const kbVec = this.readKeyboardVector();
    const raw = kbVec.x !== 0 || kbVec.y !== 0 ? kbVec : (this.joystick?.getVector() ?? { x: 0, y: 0 });
    const move = normalize(raw.x, raw.y);

    const keyboardInteract = this.keyE ? Phaser.Input.Keyboard.JustDown(this.keyE) : false;
    const interactPressed = keyboardInteract || this.domInteractQueued;
    this.domInteractQueued = false;

    return { move, interactPressed };
  }

  destroy(): void {
    this.joystick?.destroy();
    this.interactButton?.remove();
  }
}
