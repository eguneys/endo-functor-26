import './style.css'
import { Application, Assets } from 'pixi.js'
import { Camera2D } from './camera2d'
import { SomeScene } from './scenes'
import { PlayScene } from './scenes/Play_Scene'


async function app(el: HTMLElement) {

  let scene = new SomeScene()

  let { _cleanup, _resize, _init, _set_ctx, _update } = scene

  scene.add_scene(new PlayScene(scene))
  scene.set_scene(PlayScene.name)

  const app = new Application()

  await app.init({ 
    background: '#1099bb', 
    resizeTo: el, 
    resolution: window.devicePixelRatio, 
    roundPixels: false,
    premultipliedAlpha: true,
    backgroundAlpha: 0
  })

  el.appendChild(app.canvas)

  let camera = new Camera2D(app, 1920, 1080)

  app.stage.addChild(camera.world)

  const on_resize = () => {
    camera.resize()
    _resize()
  }

  let resize = new ResizeObserver(on_resize)
  resize.observe(el)


  await Assets.load({ 
    src: './Bungee/Bungee-Regular.ttf',
    data: {
      family: 'Bungee'
    }
  })

  await _set_ctx(camera)

  _init()

  app.ticker.add((ticker) => {
    _update(ticker.deltaMS)
  })

  on_resize()


  return {
    cleanup: () => {
      _cleanup()
    }
  }
}


app(document.getElementById('app')!)