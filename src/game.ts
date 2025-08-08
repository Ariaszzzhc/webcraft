import type { RenderContext } from "./types";

export class Game {
  #ctx: RenderContext;

  constructor(ctx: RenderContext) {
    this.#ctx = ctx;
  }

  run() {
    requestAnimationFrame(this.draw.bind(this));
  }

  draw(deltaTime: number) {
    const texture = this.#ctx.surface.getCurrentTexture();

    const view = texture.createView();

    const cmd = this.#ctx.device.createCommandEncoder({
      label: "webcraft::gfx::cmd"
    });

    const pass = cmd.beginRenderPass({
      colorAttachments: [
        {
          view,
          loadOp: "clear",
          storeOp: "store",
          clearValue: { r: 1.0, g: 0.847, b: 0.851, a: 1.0 }
        }
      ]
    });

    pass.end();
    this.#ctx.device.queue.submit([cmd.finish()]);

    requestAnimationFrame(this.draw.bind(this));
  }
}

export async function initializeGame(canvas: HTMLCanvasElement) {
  if (!navigator.gpu) {
    throw Error("WebGPU not supported.");
  }

  const adapter = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });

  if (!adapter) {
    throw Error("Couldn't request WebGPU adapter.");
  }

  const device = await adapter.requestDevice({
    defaultQueue: {
      label: "webcraft::gfx::default_queue"
    }
  });

  device.onuncapturederror = ev => {
    console.error(ev.error.message);
  };

  const surface = canvas.getContext("webgpu");

  if (!surface) {
    throw Error("Couldn't create surface.");
  }

  surface.configure({
    device,
    format: navigator.gpu.getPreferredCanvasFormat(),
    alphaMode: "premultiplied"
  });

  window.addEventListener("resize", () => {
    surface.configure({
      device,
      format: navigator.gpu.getPreferredCanvasFormat(),
      alphaMode: "premultiplied"
    });
  });

  return new Game({
    canvas,
    adapter,
    device,
    surface
  });
}
