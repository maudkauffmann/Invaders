// src/object/LaserGroup.js
import Phaser from "phaser";
import Laser from "./Laser.js";

class LaserGroup extends Phaser.GameObjects.Group {
  constructor(scene, size = 5) {
    super(scene, {
      classType: Laser,
      maxSize: size,
      runChildUpdate: false
    });

    this.scene = scene;
  }

  fire(x, y) {
    const laser = this.getFirstDead(true);
    if (!laser) {
      return;
    }

    laser.setPosition(x, y);
    laser.setActive(true);
    laser.setVisible(true);

    this.scene.tweens.add({
      targets: laser,
      y: 0,
      duration: 1000,
      ease: "Linear",
      onComplete: () => {
        this.remove(laser, true);
        laser.setActive(false);
        laser.setVisible(false);
      }
    });
  }
}

export default LaserGroup;
