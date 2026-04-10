import * as PIXI from 'pixi.js';

export class Camera2D {
  public readonly world: PIXI.Container;

  private readonly app: PIXI.Application;
  private readonly worldWidth: number;
  private readonly worldHeight: number;

  private zoom = 1;
  private pan = new PIXI.Point(0, 0);

  get renderer() {
    return this.app.renderer
  }

  constructor(
    app: PIXI.Application,
    worldWidth: number,
    worldHeight: number
  ) {
    this.app = app;
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;

    this.world = new PIXI.Container();
    this.app.stage.addChild(this.world);

    this.resize();
  }

  /**
   * Call on resize or when zoom/pan changes
   */
  public resize(): void {
    const screenW = this.app.renderer.width;
    const screenH = this.app.renderer.height;

    const baseScale = Math.min(
      screenW / this.worldWidth,
      screenH / this.worldHeight
    );

    const scale = baseScale * this.zoom;

    this.world.scale.set(scale);

    this.world.x =
      (screenW - this.worldWidth * scale) * 0.5 + this.pan.x * scale;

    this.world.y =
      (screenH - this.worldHeight * scale) * 0.5 + this.pan.y * scale;
  }

  /* ---------------- Camera Controls ---------------- */

  public setZoom(value: number): void {
    this.zoom = Math.max(0.01, value);
    this.resize();
  }

  public addZoom(delta: number): void {
    this.setZoom(this.zoom + delta);
  }

  public setPan(x: number, y: number): void {
    this.pan.set(x, y);
    this.resize();
  }

  public movePan(dx: number, dy: number): void {
    this.pan.x += dx;
    this.pan.y += dy;
    this.resize();
  }

  /* ---------------- Coordinate Transforms ---------------- */

  /** Screen → World */
  public screenToWorld(point: PIXI.PointData): PIXI.Point {
    return this.world.toLocal(point);
  }

  /** World → Screen */
  public worldToScreen(point: PIXI.PointData): PIXI.Point {
    return this.world.toGlobal(point);
  }
}
