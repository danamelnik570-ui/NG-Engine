
export class NGScene {
    constructor(name = "Untitled Scene") {
        this.name = "NG Scene";
        this.sceneName = name;
        this.objects = [];
    }

    add(object) {
        this.objects.push(object);
        return object;
    }

    remove(object) {
        const index = this.objects.indexOf(object);

        if (index !== -1) {
            this.objects.splice(index, 1);
        }
    }

    update(delta) {
        for (const object of this.objects) {
            if (object.update) {
                object.update(delta);
            }
        }
    }

    clear() {
        this.objects.length = 0;
    }
}
