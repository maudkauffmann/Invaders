import Phaser from "phaser";

class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene, width = 50, height = 20, color = 0xffffff) {
    const canvas = scene.game.canvas;
    const x = canvas.width / 2;
    const y = canvas.height - height / 2;

    super(scene, x, y, width, height, color);

    scene.add.existing(this);

    scene.physics.add.existing(this);

    this.body.setCollideWorldBounds(true);
  }

  moveRight() {
    this.x += 10;
  }

  moveLeft() {
    this.x -= 10;
  }
}
export default Player;
