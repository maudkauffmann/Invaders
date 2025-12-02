import Phaser from "phaser";
import Enemy from "./Enemy.js";

class EnemiesGroup extends Phaser.GameObjects.Group {
  constructor(scene, maxSize = 5, radius = 20) {
    super(scene, {
      classType: Enemy,
      maxSize,
      radius,
      runChildUpdate: true,
    });

    this.scene = scene;
    this.radius = radius;
  }

  start() {
    this.scene.time.addEvent({
      delay: 2000,
      loop: true,
      callback: () => {
        const count = 2 + Math.random() * 4; // 2 à 6 ennemis
        for (let i = 0; i < count; i++) {
          const x =
            this.radius +
            Math.random() * (this.scene.game.canvas.width - this.radius * 2);
          const enemy = new Enemy(this.scene, x, 50, this.radius);

          const color = new Phaser.Display.Color();
          color.random();
          enemy.fillColor = color.color;

          this.add(enemy);
        }
      },
    });
  }
}
export default EnemiesGroup;
