import Phaser from "phaser";
import Enemy from "./Enemy.js";
import enemy from "./Enemy.js";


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

    for (let i = 0; i < maxSize; i++) {
      const laser = new Enemy(scene, 0, 0, radius);
      laser.setActive(false);
      laser.setVisible(false);
      this.add(enemy);
    }
  }

  spawnEnemy() {
    const enemy = this.getFirstDead(true);
    if (enemy) {
      // Positionne l'ennemi en haut de l'écran à une position aléatoire horizontale
      enemy.setPosition(
        Phaser.Math.Between(
          this.radius,
          this.scene.game.canvas.width - this.radius,
        ),
        this.radius
      );
      enemy.setActive(true);
      enemy.setVisible(true);
    }
  }
}
export default EnemiesGroup;
