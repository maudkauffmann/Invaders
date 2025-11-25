import Phaser from "phaser";
import Laser from "./Laser.js";

class LaserGroup extends Phaser.GameObjects.Group {
  constructor(scene, maxSize = 5) {
    super(scene, {
      classType: Laser,
      maxSize,
      runChildUpdate: true,
    });

    this.scene = scene;

    for (let i = 0; i < maxSize; i++) {
      const laser = new Laser(scene, this);
      laser.setActive(false);
      laser.setVisible(false);
      this.add(laser);
    }
  }

  fire(x, y) {
    const laser = this.getFirstDead(true);
    if (laser) {
      laser.shoot(x, y);
    }
  }
}

export default LaserGroup;
