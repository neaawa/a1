import * as THREE from "three";

export default class Player {
  constructor(camera) {
    this.camera = camera;

    this.keys = {};

    this.speed = 5;
    this.sensitivity = 0.002;

    this.yaw = 0;
    this.pitch = 0;

    this.position = new THREE.Vector3(
      0,
      2,
      5
    );

    this.moveDir = new THREE.Vector3();
    this.forward = new THREE.Vector3();
    this.right = new THREE.Vector3();
  }

  init() {
    this.camera.position.copy(this.position);

    document.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;
    });

    document.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });

    document.body.addEventListener("click", () => {
      document.body.requestPointerLock();
    });

    document.addEventListener("mousemove", (e) => {
      if (
        document.pointerLockElement !== document.body
      ) {
        return;
      }

      this.yaw -=
        e.movementX * this.sensitivity;

      this.pitch -=
        e.movementY * this.sensitivity;

      const limit = Math.PI / 2 - 0.01;

      this.pitch = Math.max(
        -limit,
        Math.min(limit, this.pitch)
      );
    });
  }

  update(delta) {
    this.camera.rotation.set(
      this.pitch,
      this.yaw,
      0,
      "YXZ"
    );

    this.forward.set(
      -Math.sin(this.yaw),
      0,
      -Math.cos(this.yaw)
    );

    this.right.set(
      Math.cos(this.yaw),
      0,
      -Math.sin(this.yaw)
    );

    this.moveDir.set(0, 0, 0);

    if (this.keys["KeyW"]) {
      this.moveDir.add(this.forward);
    }

    if (this.keys["KeyS"]) {
      this.moveDir.sub(this.forward);
    }

    if (this.keys["KeyD"]) {
      this.moveDir.add(this.right);
    }

    if (this.keys["KeyA"]) {
      this.moveDir.sub(this.right);
    }

    if (this.moveDir.lengthSq() > 0) {
      this.moveDir.normalize();
    }

    this.position.addScaledVector(
      this.moveDir,
      this.speed * delta
    );

    this.camera.position.copy(this.position);
  }
}