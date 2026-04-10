import { Container } from "pixi.js"
import type { PaintingContext } from "./painting_context"
import { HasPaintingContext } from "./HasPaintingContext"

export class RenderContainers extends HasPaintingContext {

    containers: Container

    bg: Container
    mg: Container
    fg: Container

    overlay: Container

    constructor(context: PaintingContext) {
        super(0, 0, context)
        this.containers = new Container()
        this.bg = new Container()
        this.mg = new Container()
        this.fg = new Container()
        this.overlay = new Container()
    }


    _add_world() {
        this.containers.addChild(this.bg)
        this.containers.addChild(this.mg)
        this.containers.addChild(this.overlay)
        this.containers.addChild(this.fg)
    }
}

