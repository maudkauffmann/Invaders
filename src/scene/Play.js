import Phaser from "phaser";
import Player from "../object/Player.js";
import LaserGroup from "../object/LaserGroup.js";
import EnemiesGroup from "../object/EnemiesGroup.js";
import BonusGroup from "../object/BonusGroup.js";

class Play extends Phaser.Scene {
  player = null;
  keys = null;
  lasers = null;
  enemies = null;
  bonusGroup = null;

  create() {
    this.player = new Player(this);
    this.lasers = new LaserGroup(this, 5);
    this.enemies = new EnemiesGroup(this, 60, 20);
    //score
    this.score = 0;
    this.scoreText = this.add.text(10, 10, "Score : 0", {
      fontSize: "20px",
      fill: "#ffffff",
    });
    //vies
    this.lives = 10;
    this.livesText = this.add.text(10, 40, "Vies : 10", {
      fontSize: "20px",
      fill: "#ffffff",
    });

    this.events.on("enemy:bottomReached", () => {
      this.lives--;
      this.livesText.setText(`Vies : ${this.lives}`);
      if (this.lives <= 0) {
        this.lives = 0;
        this.livesText.setText("Vies : 0");
        this.add.text(200, 200, "Fin du jeu", {
          fontSize: "40px",
          fill: "#ff0000",
        });
        this.scene.pause();
      }
    });

    //bonus
    this.bonusGroup = new BonusGroup(this);
    this.bonusGroup.start();
    this.physics.add.overlap(this.player, this.bonusGroup, (_, bonus) => {
      bonus.setActive(false);
      bonus.setVisible(false);
      this.bonusGroup.remove(bonus, true);
      this.score += 50;
      this.scoreText.setText(`Score : ${this.score}`);
    });

    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      shoot: Phaser.Input.Keyboard.KeyCodes.SPACE,
    });

    this.input.keyboard.on("keydown-SPACE", () => {
      this.cameras.main.flash(100, 255, 255, 255);
      const x = this.player.x;
      const y = this.player.y - this.player.height / 2;
      this.lasers.fire(x, y);
    });

    this.enemies.start();

    this.physics.add.overlap(this.lasers, this.enemies, (laser, enemy) => {
      this.lasers.remove(laser, true);
      laser.setActive(false);
      laser.setVisible(false);
      this.enemies.remove(enemy, true);
      enemy.setActive(false);
      enemy.setVisible(false);
      this.score++;
      this.scoreText.setText(`Score : ${this.score}`);
    });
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
