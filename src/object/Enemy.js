import Phaser from "phaser";

class Enemy extends Phaser.GameObjects.Arc {
  constructor(scene, x, y, radius = 20, color = 0xff0000) {
    super(scene, x, y, radius, 0, 360, false, color);
    this.setOrigin(0.5, 1);

    scene.add.existing(this);
    scene.physics.add.existing(this);
  }
}

export default Enemy;
