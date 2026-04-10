import { Container, Graphics } from 'pixi.js'
import { HasPaintingContext } from './HasPaintingContext'

export class Cursor extends HasPaintingContext {

    _add_world() {

        let bg = 
        new Graphics()
        .rect(0, 0, 1920, 1080)
        .fill(0x1c1c1c)

        let { Containers, camera } = this
        Containers.bg.addChild(bg)

        bg.eventMode = 'static'
        bg.on('globalpointermove', (ev) => {
            let v = camera.screenToWorld({ x: ev.globalX, y: ev.globalY })

            this.x = v.x
            this.y = v.y
            this.cursor.x = v.x
            this.cursor.y = v.y
        })

        return this
    }

    cursor: Container = new Container()

    set_cursor(cursor: Container, scale: number) {
        this.cursor.removeFromParent()
        this.cursor = cursor
        this.cursor.x = this.x
        this.cursor.y = this.y
        this.scale = scale
        this.cursor.scale = scale

        let { Containers } = this

        Containers.fg.addChild(this.cursor)
    }

    scale = 1

    set_scale(scale: number) {
        this.scale = scale
        this.cursor.scale = scale
    }
}