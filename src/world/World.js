import * as THREE from "three";

export default class World {
  constructor(scene) {
    this.scene = scene;
  }

  init() {
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({
        color: 0x444444,
      })
    );

    floor.rotation.x = -Math.PI / 2;

    this.scene.add(floor);

    const box = new THREE.Mesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshStandardMaterial({
        color: 0x00ff00,
      })
    );

    box.position.y = 0.5;

    this.scene.add(box);

    const mat = new THREE.MeshStandardMaterial({
      color: 0x222222,
    });

    const wall1 = new THREE.Mesh(
      new THREE.BoxGeometry(20, 5, 1),
      mat
    );

    wall1.position.set(0, 2.5, -10);

    const wall2 = wall1.clone();
    wall2.position.z = 10;

    const wall3 = new THREE.Mesh(
      new THREE.BoxGeometry(1, 5, 20),
      mat
    );

    wall3.position.set(-10, 2.5, 0);

    const wall4 = wall3.clone();
    wall4.position.x = 10;

    this.scene.add(
      wall1,
      wall2,
      wall3,
      wall4
    );

    const ambient = new THREE.AmbientLight(
      0xffffff,
      0.8
    );

    this.scene.add(ambient);

    const redLight = new THREE.PointLight(
      0xff0000,
      3,
      50
    );

    redLight.position.set(0, 3, 0);

    this.scene.add(redLight);
  }
}