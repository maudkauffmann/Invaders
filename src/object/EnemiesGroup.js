import Phaser from "phaser";
import Enemy from "./Enemy.js";

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

class EnemiesGroup extends Phaser.GameObjects.Group {
  constructor(scene, maxSize = 60, radius = 20) {
    super(scene, {
      classType: Enemy,
      maxSize,
      runChildUpdate: true,
    });

    this.scene = scene;
    this.radius = radius;
  }

  start() {
    this.scene.time.addEvent({
      delay: 2000,
      loop: true,
      callback: () => this.spawnWave(),
    });
  }
  spawnWave() {
    const count = rand(2, 6);

    for (let i = 0; i < count; i++) {
      const enemy = this.getFirstDead(true);
      if (!enemy) continue;

      const canvas = this.scene.game.canvas;
      const x = rand(0, canvas.width);
      const color = rand(0, 0xffffff);

      enemy.setRadius(this.radius);
      enemy.setFillStyle(color);
      enemy.setStrokeStyle(2, color);

      enemy.setPosition(x, 50);
      enemy.setActive(true);
      enemy.setVisible(true);

      const left = x - rand(30, 80);
      const right = x + rand(30, 80);
      this.scene.tweens.add({
        targets: enemy,
        x: { from: left, to: right },
        duration: 2000,
        ease: "Quadratic.InOut",
        yoyo: true,
        repeat: -1,
      });
    }
    const enemiesSnapshot = [...this.getChildren()];
    this.scene.tweens.add({
      targets: enemiesSnapshot,
      y: `+=${this.radius * 3}`,
      duration: 1000,
      ease: "Quadratic.InOut",
      onComplete: () => {
        const canvasHeight = this.scene.game.canvas.height;

        enemiesSnapshot.forEach((enemy) => {
          if (enemy.active && enemy.y > canvasHeight) {
            enemy.setActive(false);
            enemy.setVisible(false);
            this.remove(enemy, true);
            this.scene.events.emit("enemy:bottomReached");
          }
        });
      },
    });
  }
}
export default EnemiesGroup;
