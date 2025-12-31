import Phaser from "phaser";

class Enemy extends Phaser.GameObjects.Arc {
  constructor(scene, x, y, radius = 10, color = 0xff0000) {
    super(scene, 0, 0, radius, 0, 360, true, color);

    this.setStrokeStyle(2, 0xffffff);
    this.setOrigin(0.5, 1);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setActive(false);
    this.setVisible(false);
  }
}

export default Enemy;
