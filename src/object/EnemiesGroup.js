import Phaser from "phaser";
import Enemy from "./Enemy.js";

class EnemiesGroup extends Phaser.GameObjects.Group {
  constructor(scene, maxSize = 60, radius = 20) {
    super(scene, {
      classType: Enemy,
      maxSize,
      runChildUpdate: true,
    });

    this.scene = scene;
    this.radius = radius;

    for (let i = 0; i < maxSize; i++) {
      const enemy = new Enemy(scene, 0, 0, radius);
      enemy.active = false;
      enemy.visible = false;
      this.add(enemy);
    }
  }

  start() {
    this.scene.time.addEvent({
      delay: 2000,
      loop: true,
      callback: () => {
        const count = Math.floor(2 + Math.random() * 4);

        for (let i = 0; i < count; i++) {
          const enemy = this.getFirstDead(true);
          if (enemy) {
            const x =
              this.radius +
              Math.random() * (this.scene.game.canvas.width - this.radius * 2);
            enemy.setPosition(x, 50);
            enemy.active = true;
            enemy.visible = true;

            const color = new Phaser.Display.Color();
            color.random();
            enemy.fillColor = color.color;
          }
        }

        const enemies = [...this.getChildren()];

        this.scene.tweens.add({
          targets: enemies,
          y: `+=${this.radius * 3}`,
          duration: 1000,
          ease: "Quadratic.InOut",
          onComplete: () => {
            // Désactiver les ennemis hors écran
            enemies.forEach((e) => {
              if (e.y > this.scene.game.canvas.height) {
                e.active = false;
                e.visible = false;
              }
            });
          },
        });
      },
    });
  }
}

export default EnemiesGroup;
