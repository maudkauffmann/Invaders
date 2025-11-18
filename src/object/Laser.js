import Phaser from "phaser";

class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene, width = 10, height = 20, color = 0xffaa33) {
    const canvas = scene.game.canvas;
    const x = canvas.width / 2;
    const y = canvas.height - height / 2;

    super(scene, x, y, width, height, color);

    this.setOrigin(0.5, 1);

    scene.add.existing(this);

    scene.physics.add.existing(this);

    this.body.setCollideWorldBounds(true);
  }
}

export default Laser;
