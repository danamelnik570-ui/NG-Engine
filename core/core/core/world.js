
import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export class NGWorld {
    constructor(renderer) {
        this.name = "NG World";
        this.renderer = renderer;
        this.objects = [];
    }

    add(object) {
        this.objects.push(object);
        this.renderer.scene.add(object);
    }

    remove(object) {
        this.objects = this.objects.filter(
            item => item !== object
        );

        this.renderer.scene.remove(object);
    }

    update(delta) {
        for (const object of this.objects) {
            if (object.update) {
                object.update(delta);
            }
        }
    }

    clear() {
        for (const object of this.objects) {
            this.renderer.scene.remove(object);
        }

        this.objects = [];
    }
}
