
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export class NGRenderer {
    constructor() {
        this.name = "NG Renderer";

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87b9df);

        this.camera = new THREE.PerspectiveCamera(
            70,
            innerWidth / innerHeight,
            0.1,
            1000
        );

        this.camera.position.set(5, 5, 10);

        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setSize(innerWidth, innerHeight);
        this.renderer.setPixelRatio(
            Math.min(devicePixelRatio, 2)
        );

        this.scene.add(
            new THREE.HemisphereLight(0xffffff, 0x444444, 2)
        );

        const sun = new THREE.DirectionalLight(0xffffff, 2);
        sun.position.set(10, 20, 10);
        this.scene.add(sun);
    }

    update() {
        this.renderer.render(this.scene, this.camera);
    }

    resize() {
        this.camera.aspect = innerWidth / innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(innerWidth, innerHeight);
    }
}
