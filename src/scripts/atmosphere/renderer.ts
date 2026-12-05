// The background's renderer. It runs inside a Web Worker on an OffscreenCanvas, so its frames
// never wait for the page's main thread (page scripts, analytics, extensions reading the page
// when a tab is switched to). Where OffscreenCanvas WebGL is missing it runs on the main thread.

const HEAD = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

// full-screen paper with the pool of light
const GROUND_V = `attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;
const GROUND_F = `${HEAD}
uniform vec2 uView; // css px
uniform float uK;   // device px per css px
uniform vec2 uLight;
uniform vec3 uPaper;
uniform vec3 uTint;
uniform float uDark;
uniform float uFade;
void main() {
vec2 p = vec2(gl_FragCoord.x, uView.y * uK - gl_FragCoord.y) / uK;
vec2 d = (p - uLight) / 100.0; // in units of 100 px, so squares stay small on phones
float r2 = dot(d, d);
// a soft centre: wide gaussian falloff, no hard white peak
float core = exp(-r2 / 0.6);
float mid = exp(-r2 / 3.6);
float wide = 1.0 / (1.0 + r2 / 25.0);
vec3 col = uPaper;
if (uDark > 0.5) {
  col += (vec3(0.47, 0.6, 1.0) * 0.05 * wide + vec3(0.6, 0.72, 1.0) * 0.09 * mid + vec3(0.78, 0.85, 1.0) * 0.12 * core) * uFade;
} else {
  // a blue-violet pool with a pale, diffused centre, so the light reads on paper without glare
  col = mix(col, uTint, (0.1 * wide + 0.48 * mid) * uFade);
  col = mix(col, vec3(1.0), 0.4 * core * uFade);
}
gl_FragColor = vec4(col, 1.0);
}`;

const BEAD_V = `
attribute vec2 aCorner;
attribute vec4 aSeed;
uniform vec2 uView;
uniform float uTime;
uniform vec2 uLight;
uniform vec2 uVel;
uniform vec2 uPtr;
uniform float uScroll;
varying vec2 vUv;
varying vec2 vToL;
varying float vR;
varying float vZ;
void main() {
float z = fract(aSeed.w * 7.31);
float r2 = aSeed.z;
float r3 = fract(aSeed.w * 13.7 + r2 * 3.1);
float r4 = fract(r2 * 7.7 + aSeed.w * 1.9);
float ph = aSeed.w * 6.2831;
float t = uTime;
vec2 c = aSeed.xy * uView;
// every bead rises at its own pace (near ones faster) ...
c.y -= t * (5.0 + 24.0 * z + 10.0 * r3);
// ... and sways on two rhythms of its own, so no two move alike
float f1 = 0.3 + 0.75 * r2;
float f2 = 0.25 + 0.6 * r3;
float amp = (26.0 + 70.0 * r4) * (0.6 + 0.6 * z);
c += vec2(sin(t * f1 + ph) + 0.55 * sin(t * f2 * 2.3 + ph * 2.1),
          cos(t * f2 + ph * 1.3) + 0.55 * cos(t * f1 * 1.7 + ph * 0.7)) * amp;
// depth: near beads shift more with the pointer and the scroll
c -= uPtr * (6.0 + 38.0 * z);
c.y -= uScroll * (0.03 + 0.11 * z);
float span = uView.y + 240.0;
c.y = mod(c.y + 120.0, span) - 120.0;
// the lamp parts the beads and drags them along when it moves fast
vec2 d = (c - uLight) / 100.0;
float dist = length(d) + 0.00001;
float f = exp(-dist * dist / 4.5);
c += d / dist * f * (16.0 + 56.0 * z) + uVel * f * 0.05 * (0.3 + z);
float r = mix(2.4, 13.0, z * z);
float pad = r + 1.5;
vUv = aCorner * pad / r;
vToL = uLight - (c + aCorner * pad); // affine, so interpolating it is exact
vR = r;
vZ = z;
vec2 p = (c + aCorner * pad) / uView * 2.0 - 1.0;
gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
}`;

const BEAD_F = `${HEAD}
uniform float uDark;
uniform float uFade;
uniform vec3 uCobalt;
uniform vec3 uInk;
varying vec2 vUv;
varying vec2 vToL;
varying float vR;
varying float vZ;
void main() {
float r2 = dot(vUv, vUv);
if (r2 > 1.0) discard;
float aa = clamp((1.0 - sqrt(r2)) * vR, 0.0, 1.0);
vec3 n = vec3(vUv, sqrt(1.0 - r2));
vec2 toL = vToL / 100.0;
float q = length(toL) / 2.8;
vec3 L = normalize(vec3(toL, 1.5));
float diff = max(dot(n, L), 0.0);
float spec = pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 70.0);
float fres = pow(1.0 - n.z, 2.2);
float near = 1.0 / (1.0 + q * q);
// thin-film colours on the rim: sky, violet, peach (the same light the text catches)
vec3 irid = 0.5 + 0.5 * cos(6.2831 * (fres * 0.85 + near * 0.35 + vec3(0.0, 0.33, 0.67)));
irid = mix(vec3(1.0), irid, 0.55);
vec3 col;
float a;
if (uDark > 0.5) {
  col = uCobalt * (0.25 + 0.6 * fres) + irid * fres * (0.25 + 0.9 * near) + spec * (0.35 + 1.8 * near) + uCobalt * diff * near * 0.6;
  a = 0.08 + 0.6 * fres + spec * (0.35 + near) + diff * near * 0.25;
} else {
  col = mix(uCobalt, uInk, 0.35) * (0.5 + 0.4 * fres) + irid * fres * near * 0.5 + spec * (0.6 + 1.2 * near);
  a = 0.05 + 0.5 * fres + spec * (0.45 + near) + diff * near * 0.12;
}
a = clamp(a, 0.0, 1.0) * (0.35 + 0.65 * vZ) * aa * uFade;
gl_FragColor = vec4(min(col, vec3(1.0)) * a, a);
}`;

export type Colors = { dark: number; paper: number[]; cobalt: number[]; ink: number[]; tint: number[] };
type Uniforms = Record<string, WebGLUniformLocation | null>;
type AnyCanvas = HTMLCanvasElement | OffscreenCanvas;

export function createAtmosphere(canvas: AnyCanvas, opts: { narrow: boolean; onReady: () => void }) {
  const raf: (cb: FrameRequestCallback) => number =
    typeof requestAnimationFrame === 'function' ? requestAnimationFrame : (cb) => setTimeout(() => cb(performance.now()), 16) as unknown as number;
  const caf: (id: number) => void = typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout;

  const pointer = { x: -1, y: -1, t: -1e9 };
  const light = { x: 0, y: 0, vx: 0, vy: 0 };
  const tilt = { x: 0, y: 0 };
  let w = 1;
  let h = 1;
  let dpr = 1;
  let k = 1;
  let scroll = 0;
  let gl: WebGLRenderingContext | null = null;
  let ground: { p: WebGLProgram; buf: WebGLBuffer; u: Uniforms; aP: number } | null = null;
  let beads: { p: WebGLProgram; buf: WebGLBuffer; u: Uniforms; n: number; aC: number; aS: number } | null = null;
  let id = 0;
  let last = 0;
  let sim = 0;
  let fade = 0;
  const born = performance.now();
  let C: Colors = { dark: 0, paper: [0.97, 0.96, 0.93], cobalt: [0.12, 0.27, 0.84], ink: [0.09, 0.13, 0.23], tint: [0.8, 0.84, 0.98] };

  // same field on every device: seeded, denser on the right, a few strays elsewhere
  const seeds = (n: number, narrow: boolean) => {
    let s = 1204;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const g = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
    const out: number[][] = [];
    for (let i = 0; i < n; i++) {
      const cloud = rnd() < 0.7;
      const x = cloud ? (narrow ? 0.9 : 0.76) + g() * (narrow ? 0.22 : 0.18) : rnd();
      out.push([x, rnd(), rnd(), rnd()]);
    }
    // far beads first, so near ones are drawn over them
    return out.sort((a, b) => ((a[3] * 7.31) % 1) - ((b[3] * 7.31) % 1));
  };

  const compile = (g: WebGLRenderingContext, vs: string, fs: string) => {
    const p = g.createProgram()!;
    for (const [type, src] of [
      [g.VERTEX_SHADER, vs],
      [g.FRAGMENT_SHADER, fs],
    ] as const) {
      const sh = g.createShader(type)!;
      g.shaderSource(sh, src);
      g.compileShader(sh);
      g.attachShader(p, sh);
    }
    g.linkProgram(p);
    return p;
  };
  const uniforms = (g: WebGLRenderingContext, p: WebGLProgram, names: string[]) => {
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p) || 'link failed');
    const u: Uniforms = {};
    for (const name of names) u[name] = g.getUniformLocation(p, name);
    return u;
  };

  const setup = () => {
    const g = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
    }) as WebGLRenderingContext | null;
    if (!g) return; // no WebGL: the page keeps its plain paper
    // compile now, check when done: with this extension the driver compiles in the background
    const ext = g.getExtension('KHR_parallel_shader_compile');
    const gp = compile(g, GROUND_V, GROUND_F);
    const bp = compile(g, BEAD_V, BEAD_F);
    const finish = () => {
      if (g.isContextLost()) return;
      if (ext && !(g.getProgramParameter(gp, ext.COMPLETION_STATUS_KHR) && g.getProgramParameter(bp, ext.COMPLETION_STATUS_KHR))) {
        setTimeout(finish, 16);
        return;
      }
      try {
        const gbuf = g.createBuffer()!;
        g.bindBuffer(g.ARRAY_BUFFER, gbuf);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
        ground = {
          p: gp,
          u: uniforms(g, gp, ['uView', 'uK', 'uLight', 'uPaper', 'uTint', 'uDark', 'uFade']),
          buf: gbuf,
          aP: g.getAttribLocation(gp, 'aPos'),
        };
        const data = seeds(opts.narrow ? 44 : 160, opts.narrow); // phones: the text column is the whole width
        const corners = [-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1];
        const arr = new Float32Array(data.length * 36);
        let o = 0;
        for (const sd of data)
          for (let v = 0; v < 6; v++) arr.set([corners[v * 2], corners[v * 2 + 1], sd[0], sd[1], sd[2], sd[3]], (o += 6) - 6);
        const bbuf = g.createBuffer()!;
        g.bindBuffer(g.ARRAY_BUFFER, bbuf);
        g.bufferData(g.ARRAY_BUFFER, arr, g.STATIC_DRAW);
        beads = {
          p: bp,
          u: uniforms(g, bp, ['uView', 'uTime', 'uLight', 'uVel', 'uPtr', 'uScroll', 'uDark', 'uFade', 'uCobalt', 'uInk']),
          buf: bbuf,
          n: data.length * 6,
          aC: g.getAttribLocation(bp, 'aCorner'),
          aS: g.getAttribLocation(bp, 'aSeed'),
        };
      } catch (err) {
        console.warn(err);
        return;
      }
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      gl = g;
      applySize();
      resync();
      render();
      opts.onReady();
      loop();
    };
    setTimeout(finish, ext ? 16 : 50);
  };

  // a fixed resolution, capped at about 2.4 million pixels; it only changes with the window
  const applySize = () => {
    k = Math.min(Math.max(dpr, 1), 2, Math.sqrt(2.4e6 / Math.max(1, w * h)));
    const W = Math.max(1, Math.round(w * k));
    const H = Math.max(1, Math.round(h * k));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    k = W / Math.max(1, w);
    gl?.viewport(0, 0, W, H);
  };

  const wanderX = () => w * (0.55 + 0.33 * Math.sin(sim * 0.19));
  const wanderY = () => h * (0.42 + 0.28 * Math.sin(sim * 0.15 + 1.1));

  // everything runs on the wall clock: after any pause the scene is where it would have been
  const resync = () => {
    const now = performance.now();
    sim = (now - born) / 1000;
    if (now - pointer.t > 2500) {
      light.x = wanderX();
      light.y = wanderY();
      light.vx = light.vy = 0;
    }
    last = 0;
  };

  const step = (dt: number, now: number) => {
    sim = (now - born) / 1000;
    fade = Math.min(1, fade + dt / 0.6);
    // where the lamp is heading: the pointer while it is in use, otherwise a slow wander
    const active = now - pointer.t < 2500 && pointer.x >= 0;
    const tx = active ? pointer.x : wanderX();
    const ty = active ? pointer.y : wanderY();
    // a soft spring: it trails the hand by a beat and settles without bouncing
    const kk = active ? 38 : 6;
    const c = 2 * 0.9 * Math.sqrt(kk);
    light.vx += (kk * (tx - light.x) - c * light.vx) * dt;
    light.vy += (kk * (ty - light.y) - c * light.vy) * dt;
    light.x += light.vx * dt;
    light.y += light.vy * dt;
    const e = Math.min(1, dt * 3);
    tilt.x += ((active ? (pointer.x / w) * 2 - 1 : 0) - tilt.x) * e;
    tilt.y += ((active ? (pointer.y / h) * 2 - 1 : 0) - tilt.y) * e;
  };

  const render = () => {
    if (!gl || !ground || !beads) return;
    const g = gl;
    g.disable(g.BLEND);
    g.useProgram(ground.p);
    g.bindBuffer(g.ARRAY_BUFFER, ground.buf);
    g.disableVertexAttribArray(beads.aC);
    g.disableVertexAttribArray(beads.aS);
    g.enableVertexAttribArray(ground.aP);
    g.vertexAttribPointer(ground.aP, 2, g.FLOAT, false, 0, 0);
    const gu = ground.u;
    g.uniform2f(gu.uView, w, h);
    g.uniform1f(gu.uK, k);
    g.uniform2f(gu.uLight, light.x, light.y);
    g.uniform3fv(gu.uPaper, C.paper);
    g.uniform3fv(gu.uTint, C.tint);
    g.uniform1f(gu.uDark, C.dark);
    g.uniform1f(gu.uFade, fade);
    g.drawArrays(g.TRIANGLES, 0, 3);

    g.enable(g.BLEND);
    g.useProgram(beads.p);
    g.bindBuffer(g.ARRAY_BUFFER, beads.buf);
    const { aC, aS } = beads;
    g.disableVertexAttribArray(ground.aP);
    g.enableVertexAttribArray(aC);
    g.vertexAttribPointer(aC, 2, g.FLOAT, false, 24, 0);
    g.enableVertexAttribArray(aS);
    g.vertexAttribPointer(aS, 4, g.FLOAT, false, 24, 8);
    const sp = Math.hypot(light.vx, light.vy);
    const vk = sp > 1600 ? 1600 / sp : 1;
    const bu = beads.u;
    g.uniform2f(bu.uView, w, h);
    g.uniform1f(bu.uTime, sim);
    g.uniform2f(bu.uLight, light.x, light.y);
    g.uniform2f(bu.uVel, light.vx * vk, light.vy * vk);
    g.uniform2f(bu.uPtr, tilt.x, tilt.y);
    g.uniform1f(bu.uScroll, scroll);
    g.uniform1f(bu.uDark, C.dark);
    g.uniform1f(bu.uFade, fade);
    g.uniform3fv(bu.uCobalt, C.cobalt);
    g.uniform3fv(bu.uInk, C.ink);
    g.drawArrays(g.TRIANGLES, 0, beads.n);
  };

  // requestAnimationFrame stops by itself while the tab is hidden; a long gap means the tab just
  // came back, so catch up at once without waiting for the page to say so
  const frame = (now: number) => {
    id = 0;
    if (!gl) return;
    id = raf(frame);
    if (last && now - last > 250) resync();
    const dt = last ? Math.min(1 / 30, (now - last) / 1000) : 1 / 60;
    last = now;
    step(dt, now);
    render();
  };
  const loop = () => {
    if (!id && gl) id = raf(frame);
  };

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (id) caf(id);
    id = 0;
    gl = null;
  });
  canvas.addEventListener('webglcontextrestored', setup);

  return {
    start: setup,
    // stop for good: no more frames, and the GPU context is released
    stop() {
      if (id) caf(id);
      id = 0;
      const g = gl;
      gl = null;
      g?.getExtension('WEBGL_lose_context')?.loseContext();
    },
    size(width: number, height: number, ratio: number) {
      w = Math.max(1, width);
      h = Math.max(1, height);
      dpr = ratio;
      applySize();
      if (gl) render();
    },
    colors(c: Colors) {
      C = c;
      if (gl) render();
    },
    input(x: number, y: number, active: boolean, scrollY: number) {
      if (active) {
        pointer.x = x;
        pointer.y = y;
        pointer.t = performance.now();
      } else if (x < 0) pointer.t = -1e9;
      scroll = scrollY;
    },
  };
}
