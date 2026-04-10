import type { Camera2D } from "./camera2d";
import { PaintingContext } from "./components/painting_context";
import { Empty_Scene } from "./scenes/Empty_Scene";
import type { Scene } from "./scenes/Scene";

export class SomeScene {

    painting_context: PaintingContext
    scenes: Map<string, Scene>

    current_scene!: Scene

    get Camera() {
        return this.painting_context.Camera
    }

    get Containers() {
        return this.painting_context.Containers
    }

    get Cursor() {
        return this.painting_context.Cursor
    }

    on_resize(cb: () => void) {
        this.painting_context.on_resize(cb)
    }

    on_cleanup(cb: () => void) {
        this.painting_context.on_cleanup(cb)
    }

    constructor() {
        this.painting_context = new PaintingContext()
        this.scenes = new Map()
        this.current_scene = new Empty_Scene(0, 0, this)
    }

    add_scene(scene: Scene) {
        this.scenes.set(scene.name, scene)
    }

    set_scene(name: string) {
        this.current_scene._remove_world()
        this.current_scene = this.scenes.get(name)!

        this.current_scene._init()
        this.current_scene._add_world()
    }

    _update = (delta: number) => {
        this.painting_context._update(delta)
    }

    _init = () => {
        this.painting_context._init()
    }

    _set_ctx = (camera: Camera2D) => {
        this.painting_context._add_world(camera)
    }

    _resize = () => {
        this.painting_context._resize()
    }

    _cleanup = () => {
        this.painting_context._cleanup()
    }
}