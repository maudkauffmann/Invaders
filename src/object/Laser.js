import Phaser from "phaser";

class Laser extends Phaser.GameObjects.Ellipse {
  constructor(scene, group, width = 10, height = 20, color = 0xffaa33) {
    super(scene, 0, 0, width, height, color);
    this.setOrigin(0.5, 1);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.group = group;
  }

  shoot(x, y) {
    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);

    this.scene.tweens.add({
      targets: this,
      y: 0,
      duration: 1000,
      ease: "Linear",
      onComplete: () => {
        if (this.group) {
          this.group.remove(this, true);
        }
      },
    });
  }
}

export default Laser;
