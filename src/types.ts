export type RenderContext = {
  canvas: HTMLCanvasElement;
  adapter: GPUAdapter;
  device: GPUDevice;
  surface: GPUCanvasContext;
};
