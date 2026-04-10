import { Container, Graphics } from "pixi.js";
import type { SomeScene } from "../scenes";
import { Scene } from "./Scene";

export class PlayScene extends Scene {
    static name: string = 'play'
    name: string = PlayScene.name

    background: Container
    cursor: Container

    constructor(context: SomeScene) {
        super(0, 0, context)
        this.background = new Container()
        this.cursor = new Container()

    }

    _init() {

        let g = new Graphics()
        g.circle(0, 0, 50).fill('red')

        this.cursor = g
    }

    _add_world() {
        this.Containers.bg.addChild(this.background)
        this.Cursor.set_cursor(this.cursor, 1)
    }

    _remove_world(): void {
        this.background.removeFromParent()
        this.cursor.removeFromParent()
    }
}