import type { Camera2D } from '../camera2d'
import { Cursor } from './Cursor'
import { RenderContainers } from './RenderContainers'

export class PaintingContext {
    
    Cursor: Cursor
    Containers: RenderContainers
    Camera!: Camera2D

    constructor() {
        this.Cursor = new Cursor(0, 0, this)
        this.Containers = new RenderContainers(this)
    }

    _init() {
        this.Cursor._init()
        this.Containers._init()
    }

    _update(delta: number) {
        this.Cursor._update(delta)
        this.Containers._update(delta)
    }

    _add_world(Camera: Camera2D) {
        this.Camera = Camera

        this.Containers._add_world()
        this.Cursor._add_world()

        this.Camera.world.addChild(this.Containers.containers)
    }


    resize_listeners: (() => void)[] = []
    on_resize = (cb: () => void) => {
        this.resize_listeners.push(cb)
    }


    _resize = () => {
        this.resize_listeners.forEach(_ => _())
    }


    cleanup_listeners: (() => void)[] = []
    on_cleanup = (cb: () => void) => {
        this.cleanup_listeners.push(cb)
    }

    _cleanup = () => {
        this.cleanup_listeners.forEach(_ => _())
    }

}

