
/*
 * NG ENGINE CORE 0.1
 * Custom Game Engine
 */

export class NGEngine {
    constructor() {
        this.name = "NG Engine";
        this.version = "0.1.0";
        this.running = false;

        this.systems = [];
        this.lastTime = 0;

        console.log("NG Engine Core initialized");
    }

    addSystem(system) {
        this.systems.push(system);
        console.log("System added:", system.name);
    }

    start() {
        if (this.running) return;

        this.running = true;
        this.lastTime = performance.now();

        console.log("NG Engine started");
        requestAnimationFrame(this.loop.bind(this));
    }

    loop(time) {
        if (!this.running) return;

        const delta = Math.min((time - this.lastTime) / 1000, 0.05);
        this.lastTime = time;

        for (const system of this.systems) {
            if (system.update) {
                system.update(delta);
            }
        }

        requestAnimationFrame(this.loop.bind(this));
    }

    stop() {
        this.running = false;
        console.log("NG Engine stopped");
    }
}
