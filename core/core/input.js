
export class NGInput {
    constructor() {
        this.name = "NG Input";

        this.keys = {};
        this.pointer = {
            x: 0,
            y: 0,
            down: false
        };

        window.addEventListener("keydown", e => {
            this.keys[e.code] = true;
        });

        window.addEventListener("keyup", e => {
            this.keys[e.code] = false;
        });

        window.addEventListener("pointerdown", e => {
            this.pointer.down = true;
            this.pointer.x = e.clientX;
            this.pointer.y = e.clientY;
        });

        window.addEventListener("pointermove", e => {
            this.pointer.x = e.clientX;
            this.pointer.y = e.clientY;
        });

        window.addEventListener("pointerup", () => {
            this.pointer.down = false;
        });
    }

    isPressed(key) {
        return this.keys[key] === true;
    }

    update() {
        // Input state is updated by browser events.
    }
}
