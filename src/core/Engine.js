import * as THREE from "three";
import World from "../world/World.js";
import Player from "../player/Player.js";

export default class Engine {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);

    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
    });

    this.renderer.setPixelRatio(
      window.devicePixelRatio
    );

    this.renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    document.body.style.margin = "0";
    document.body.style.overflow = "hidden";

    document.body.appendChild(
      this.renderer.domElement
    );

    this.world = new World(this.scene);
    this.player = new Player(this.camera);

    this.clock = new THREE.Clock();

    window.addEventListener(
      "resize",
      () => this.onResize()
    );
  }

  start() {
    this.world.init();
    this.player.init();

    this.animate();
  }

  animate = () => {
    requestAnimationFrame(this.animate);

    const delta = this.clock.getDelta();

    this.player.update(delta);

    this.renderer.render(
      this.scene,
      this.camera
    );
  };

  onResize() {
    this.camera.aspect =
      window.innerWidth / window.innerHeight;

    this.camera.updateProjectionMatrix();

    this.renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  }
}