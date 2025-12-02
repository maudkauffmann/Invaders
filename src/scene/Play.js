import Phaser from "phaser";
import Player from "../object/Player.js";
import LaserGroup from "../object/LaserGroup.js";
import EnemiesGroup from "../object/EnemiesGroup.js";

class Play extends Phaser.Scene {
  player = null;
  keys = null;
  lasers = null;
  enemiesGroup = null;

  create() {
    this.player = new Player(this);
    this.lasers = new LaserGroup(this, 5);

    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      shoot: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });

    this.input.keyboard.on("keydown-SPACE", () => {
      this.cameras.main.flash(100, 255, 255, 255);

      const laserY = this.player.y - this.player.height / 2;
      this.lasers.fire(this.player.x, laserY);
    });

    this.enemiesGroup = new EnemiesGroup(this, 60, 20);
    this.enemiesGroup.start();

    this.physics.add.overlap(
      this.lasers,
      this.enemiesGroup.getChildren(),
      (laser, enemy) => {
        laser.setActive(false);
        laser.setVisible(false);
        enemy.setActive(false);
        enemy.setVisible(false);
      },
      null,
      this,
    );
  }

  update() {
    if (this.keys.left.isDown && !this.keys.right.isDown) {
      this.player.moveLeft();
    } else if (this.keys.right.isDown && !this.keys.left.isDown) {
      this.player.moveRight();
    }
  }
}

export default Play;
