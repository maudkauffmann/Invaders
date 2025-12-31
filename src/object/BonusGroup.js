import Phaser from "phaser";
import Bonus from "./Bonus.js";

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

class BonusGroup extends Phaser.GameObjects.Group {
  constructor(scene) {
    super(scene, { classType: Bonus });
    this.scene = scene;
  }

  #setTimeout() {
    const delay = rand(2000, 4000);

    this.scene.time.addEvent({
      delay,
      callback: () => {
        const canvas = this.scene.game.canvas;
        const x = rand(0, canvas.width);
        const y = -20;

        const bonus = this.getFirstDead(true, x, y);
        bonus.setActive(true);
        bonus.setVisible(true);

        this.scene.tweens.add({
          targets: bonus,
          y: canvas.height + 20,
          duration: 1000,
          ease: "Linear",
          onComplete: () => {
            bonus.setActive(false);
            bonus.setVisible(false);
            this.remove(bonus, true);
            this.#setTimeout();
          },
        });
      },
    });
  }

  start() {
    this.#setTimeout();
  }
}

export default BonusGroup;
