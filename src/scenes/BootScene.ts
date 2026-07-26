import Phaser from 'phaser';

/**
 * Config/loader registration → jump to Preload (GDD §21.3).
 * Brief title flash so the boot isn't an invisible black frame.
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#1E2233');
    this.add
      .text(this.scale.width / 2, this.scale.height / 2, 'SCAM ESCAPE', {
        fontFamily: 'sans-serif',
        fontSize: '40px',
        color: '#19B5A3',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    this.time.delayedCall(300, () => this.scene.start('Preload'));
  }
}
