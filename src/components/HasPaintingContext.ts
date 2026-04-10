import type { PaintingContext } from "./painting_context"

export abstract class HasPaintingContext {

    get Cursor() {
        return this.context.Cursor
    }

    get Containers() {
        return this.context.Containers
    }

    get camera() {
        return this.context.Camera
    }

    constructor(public x: number, public y: number, public context: PaintingContext) {}


    on_resize(cb: () => void) {
        this.context.on_resize(cb)
    }

    on_cleanup(cb: () => void) {
        this.context.on_cleanup(cb)
    }

    _init() {

    }


    _update(_delta: number) {
    }
}