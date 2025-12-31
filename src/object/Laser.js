// src/object/Laser.js
import Phaser from "phaser";

class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene) {
    super(scene, 0, 0, 10, 20, 0xffaa33);
    this.setOrigin(0.5, 1);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setActive(false);
    this.setVisible(false);
  }
}

export default Laser;
