// Runs the background in its own thread: the page posts sizes, colours and the pointer,
// and this worker draws every frame by itself.
import { createAtmosphere } from './renderer';

let scene: ReturnType<typeof createAtmosphere> | null = null;

self.onmessage = (e: MessageEvent) => {
  const m = e.data;
  if (m.type === 'init') {
    scene = createAtmosphere(m.canvas as OffscreenCanvas, { narrow: m.narrow, onReady: () => self.postMessage({ type: 'ready' }) });
    scene.size(m.w, m.h, m.dpr);
    scene.colors(m.colors);
    scene.start();
    return;
  }
  if (m.type === 'stop') {
    scene?.stop();
    scene = null;
    self.close();
    return;
  }
  if (!scene) return;
  if (m.type === 'size') scene.size(m.w, m.h, m.dpr);
  else if (m.type === 'colors') scene.colors(m.colors);
  else if (m.type === 'input') scene.input(m.x, m.y, m.active, m.scroll);
};
