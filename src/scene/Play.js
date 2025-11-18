import Phaser from "phaser";
import Player from "../object/Player.js";


class Play extends Phaser.Scene {
  player = null;

  create() {
    this.player = new Player(this);
  }
}

export default Play;
