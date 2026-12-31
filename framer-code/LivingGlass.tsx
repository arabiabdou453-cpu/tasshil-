// @ts-nocheck
import * as React from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Living glass for the Tasshil hero: drops of glass circle the Dentilo icon, one follows the pointer, and they melt together.
// Original code (WebGL2, no library). Starting idea: "Iridescent Raymarched Glass Metaballs" on 21st.dev.
// The four words of the hero list talk to it through the override in LivingGlassWords.tsx (window event "tasshil-glyph").

const icon = (path, attrs = 'fill-rule="evenodd"') => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 64 64"><path fill="#fff" ${attrs} d="${path}"/></svg>`
const GLYPHS = [
    // the letter of the real Dentilo icon
    icon("M53.0799 17.82C51.7999 17.82 50.5799 18.04 49.4199 18.48C48.2999 18.88 47.2799 19.46 46.3599 20.22C45.4399 20.94 44.6599 21.8 44.0199 22.8C43.3799 23.8 42.9199 24.88 42.6399 26.04C43.5599 26.56 44.7999 27.02 46.3599 27.42C47.9199 27.82 49.6199 28.02 51.4599 28.02C52.2999 28.02 53.1799 27.9 54.0999 27.66C55.0599 27.42 55.9399 27.08 56.7399 26.64C57.5799 26.16 58.2599 25.58 58.7799 24.9C59.3399 24.18 59.6199 23.34 59.6199 22.38C59.6199 21.54 59.3999 20.84 58.9599 20.28C58.5599 19.68 58.0399 19.2 57.3999 18.84C56.7599 18.48 56.0599 18.22 55.2999 18.06C54.5399 17.9 53.7999 17.82 53.0799 17.82ZM65.9799 38.16C64.1799 39.92 62.1399 41.3 59.8599 42.3C57.6199 43.26 55.0999 43.74 52.2999 43.74C50.1799 43.74 48.1599 43.42 46.2399 42.78C44.3199 42.1 42.6199 41.14 41.1399 39.9C39.6999 38.66 38.5399 37.14 37.6599 35.34C36.8199 33.5 36.3999 31.44 36.3999 29.16C36.3999 26.88 36.8199 24.76 37.6599 22.8C38.5399 20.84 39.6999 19.16 41.1399 17.76C42.6199 16.36 44.3399 15.26 46.2999 14.46C48.2999 13.66 50.4399 13.26 52.7199 13.26C54.1199 13.26 55.5599 13.44 57.0399 13.8C58.5199 14.12 59.8799 14.64 61.1199 15.36C62.3599 16.08 63.3599 17.02 64.1199 18.18C64.9199 19.34 65.3199 20.74 65.3199 22.38C65.3199 23.98 64.9199 25.4 64.1199 26.64C63.3599 27.84 62.3599 28.86 61.1199 29.7C59.9199 30.5 58.5399 31.12 56.9799 31.56C55.4599 31.96 53.9199 32.16 52.3599 32.16C51.3999 32.16 50.4199 32.1 49.4199 31.98C48.4599 31.86 47.5199 31.7 46.5999 31.5C45.7199 31.3 44.8999 31.08 44.1399 30.84C43.3799 30.6 42.6999 30.36 42.0999 30.12C42.2599 31.48 42.6199 32.7 43.1799 33.78C43.7799 34.86 44.5399 35.78 45.4599 36.54C46.4199 37.3 47.4799 37.88 48.6399 38.28C49.8399 38.68 51.1199 38.88 52.4799 38.88C54.7599 38.88 56.8199 38.48 58.6599 37.68C60.4999 36.88 62.3199 35.58 64.1199 33.78L65.9799 38.16ZM58.8999 0L48.8799 7.74H43.8399L51.8199 0H58.8999Z", "transform=\"translate(-14.81 12) scale(0.9145)\""),
    // Clients
    icon("M32 8a12 12 0 1 1 0 24a12 12 0 1 1 0-24zM10 56c0-12 9-19 22-19s22 7 22 19z"),
    // Rendez-vous
    icon("M18 6h6v6h16V6h6v6h4a6 6 0 0 1 6 6v34a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6h4zM14 26v26h36V26zM28.500 48.500l-9-9 4-4 5 5 11.500-11.500 4 4z"),
    // Stock
    icon("M32 5l25 13v28L32 59 7 46V18zM32 11.500L18 19l14 7.200L46 19zM13 23.500v19L29 51V31.500zM51 23.500L35 31.500V51l16-8.500z"),
    // Paiements
    icon("M10 12h44a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5zM11 26v20h42V26zM16 35h14v5H16z"),
]


/* ---------- glyph (SVG) -> signed distance field, n x n, the glyph fills BOX of the square ---------- */
const BOX = 0.75;
function edt1d(g, off, st, n, f, v, z) {
  v[0] = 0; z[0] = -1e20; z[1] = 1e20; f[0] = g[off];
  for (let q = 1, k = 0, s = 0; q < n; q++) {
    f[q] = g[off + q * st];
    do { const r = v[k]; s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
    k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
  }
  for (let q = 0, k = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; g[off + q * st] = f[r] + (q - r) * (q - r); }
}
const cache = new Map();
function glyphSdf(svg, n = 384) {
  const key = n + svg;
  if (!cache.has(key)) cache.set(key, new Promise((ok, no) => {
    const img = new Image();
    img.onerror = () => no(new Error("glyph"));
    img.onload = () => {
      const mk = () => { const c = document.createElement("canvas"); c.width = c.height = n; return c.getContext("2d", { willReadFrequently: true }); };
      const a = mk(); a.drawImage(img, 0, 0, n, n);
      const d = a.getImageData(0, 0, n, n).data;
      let x0 = n, y0 = n, x1 = 0, y1 = 0;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[(y * n + x) * 4 + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const s = (n * BOX) / Math.max(x1 - x0 + 1, y1 - y0 + 1), b = mk();
      b.imageSmoothingQuality = "high";
      b.drawImage(img, n / 2 - ((x0 + x1 + 1) / 2) * s, n / 2 - ((y0 + y1 + 1) / 2) * s, n * s, n * s);
      const e = b.getImageData(0, 0, n, n).data, N = n * n, out = new Float64Array(N), inn = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        const v = e[i * 4 + 3] / 255, q = 0.5 - v;
        if (v >= 1) inn[i] = 1e20; else if (v <= 0) out[i] = 1e20; else { out[i] = q > 0 ? q * q : 0; inn[i] = q < 0 ? q * q : 0; }
      }
      const f = new Float64Array(n), v = new Uint16Array(n), z = new Float64Array(n + 1), sdf = new Float32Array(N);
      for (const g of [out, inn]) { for (let x = 0; x < n; x++) edt1d(g, x, n, n, f, v, z); for (let y = 0; y < n; y++) edt1d(g, y * n, 1, n, f, v, z); }
      for (let i = 0; i < N; i++) sdf[i] = (Math.sqrt(out[i]) - Math.sqrt(inn[i])) / n;
      ok(sdf);
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }));
  return cache.get(key);
}

/* ---------- WebGL2 ---------- */
const QUAD = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;
function program(gl, vs, fs, feedback) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(sh));
    gl.attachShader(p, sh);
  }
  if (feedback) gl.transformFeedbackVaryings(p, feedback, gl.INTERLEAVED_ATTRIBS);
  gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
  const loc = {};
  return {
    p,
    use(values = {}) {
      gl.useProgram(p);
      for (const k in values) {
        const v = values[k], l = k in loc ? loc[k] : (loc[k] = gl.getUniformLocation(p, k));
        if (l === null) continue;
        if (typeof v === "number") gl.uniform1f(l, v);
        else if (v.int !== undefined) gl.uniform1i(l, v.int);
        else if (v.vec4s) gl.uniform4fv(l, v.vec4s);
        else if (v.length === 9) gl.uniformMatrix3fv(l, false, v);
        else gl[`uniform${v.length}fv`](l, v);
      }
    },
  };
}
function quad(gl) {
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  return () => { gl.bindVertexArray(vao); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); };
}
/** All glyph fields in one array texture, one layer each. */
function sdfTexture(gl, list, n = 384) {
  const t = gl.createTexture(), A = gl.TEXTURE_2D_ARRAY;
  gl.bindTexture(A, t); gl.texStorage3D(A, 1, gl.R16F, n, n, list.length);
  list.forEach((s, i) => gl.texSubImage3D(A, 0, 0, 0, i, n, n, 1, gl.RED, gl.FLOAT, s));
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(A, k, gl.LINEAR);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(A, k, gl.CLAMP_TO_EDGE);
  return t;
}

/* ---------- maths ---------- */
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ease = (dt, k) => 1 - Math.exp(-dt * k);
const COL = Object.fromEntries(Object.entries({ cool: "#D7E8FA", ink: "#292B3A", violet: "#3B1EFF", mint: "#5DF9C0" })
  .map(([k, h]) => [k, [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)]));

/* ---------- canvas, loop, pointer ----------
 * make(gl, sdfs) returns { step(s) } and may return { tap(s) }, { show(i) }, { replay() }.
 * s: t, dt, w, h (device px), unit (device px of half the short side), x, y (pointer, in units, y up), vx, vy, over, down, still.
 */
function mount(wrap, { glyphs, scale = 2, still = false, onLanded, onFail }, make) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  wrap.appendChild(canvas);
  const open = () => canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance" });
  const gl = open();
  if (!gl) { canvas.remove(); onFail?.(); return null; }
  let sdfs = null, scene = null, raf = 0, last = 0, on = false, dead = false, landed = false, q = 1, slow = 0, hold = null;
  const s = { t: 0, dt: 0, w: 1, h: 1, unit: 1, x: 0, y: 0, vx: 0, vy: 0, over: false, down: false, still, glyph: 0 };
  let nx = 0, ny = 0, dragX = 0, dragY = 0, moved = 0;

  const build = () => { try { scene = make(gl, sdfs, s); } catch (e) { console.warn("LivingGlass", e); canvas.remove(); onFail?.(); } };
  Promise.all(glyphs.map((g) => glyphSdf(g))).then((l) => { if (dead) return; sdfs = l; build(); kick(); });

  function size() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight, r = Math.min(scale, Math.max(scale > 1.6 ? 2 : 1, devicePixelRatio || 1)) * q;
    const w = Math.max(1, Math.round(cw * r)), h = Math.max(1, Math.round(ch * r));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    s.w = w; s.h = h; s.unit = Math.min(w, h) / 2;
  }
  function frame(now) {
    raf = 0;
    const real = (now - last) / 1000; last = now;
    if (scene && !gl.isContextLost()) {
      s.dt = Math.min(0.033, real); s.t = hold ?? s.t + s.dt;
      if (still) s.t = 99;
      const k = ease(s.dt, 14), ox = s.x, oy = s.y;
      s.x += (nx - s.x) * k; s.y += (ny - s.y) * k;
      s.vx = (s.x - ox) / Math.max(s.dt, 0.004); s.vy = (s.y - oy) / Math.max(s.dt, 0.004);
      s.dragX = dragX; s.dragY = dragY; dragX = dragY = 0;
      size(); gl.viewport(0, 0, s.w, s.h); scene.step(s);
      if (!landed && s.t > 1.05) { landed = true; onLanded?.(); }
      // A slow graphics chip gets fewer pixels instead of a jerky animation.
      { slow = real > 0.026 ? slow + 1 : Math.max(0, slow - 0.5); if (slow > 24 && q > 0.5) { q *= 0.8; slow = 0; } }
    }
    if (on && !still) raf = requestAnimationFrame(frame);
  }
  function kick() { if (raf || !on || dead) return; last = performance.now() - 16; raf = requestAnimationFrame(frame); }

  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick(); else { cancelAnimationFrame(raf); raf = 0; } });
  io.observe(wrap);
  const ro = new ResizeObserver(kick); ro.observe(wrap);
  const at = (e) => { const b = canvas.getBoundingClientRect(), u = Math.min(b.width, b.height) / 2; return [(e.clientX - b.left - b.width / 2) / u, -(e.clientY - b.top - b.height / 2) / u]; };
  const ac = new AbortController(), opt = { signal: ac.signal };
  window.addEventListener("pointermove", (e) => {
    const b = wrap.getBoundingClientRect();
    if (!s.down && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom || e.target.closest?.(".tlg-words"))) { s.over = false; return; }
    const [x, y] = at(e);
    if (!s.over) { s.x = x; s.y = y; }
    if (s.down) { dragX += x - nx; dragY += y - ny; moved += Math.abs(x - nx) + Math.abs(y - ny); }
    nx = x; ny = y; s.over = true;
  }, { ...opt, passive: true });
  document.documentElement.addEventListener("pointerleave", () => { if (!s.down) s.over = false; }, opt);
  wrap.addEventListener("pointerdown", (e) => { [nx, ny] = at(e); if (!s.over) { s.x = nx; s.y = ny; } s.over = s.down = true; moved = 0; }, opt);
  const up = (e) => { if (s.down && e.type === "pointerup" && moved < 0.06) scene?.tap?.(s); s.down = false; if (e.pointerType !== "mouse") s.over = false; if (still) kick(); };
  window.addEventListener("pointerup", up, opt); window.addEventListener("pointercancel", up, opt);
  canvas.addEventListener("webglcontextlost", (e) => e.preventDefault(), opt);
  canvas.addEventListener("webglcontextrestored", () => { build(); kick(); }, opt);

  return {
    show(i) { s.glyph = i; scene?.show?.(i, s); kick(); },
    replay() { if (still) return onLanded?.(); landed = false; s.t = 0; scene?.replay?.(s); kick(); },
    seek(t) { hold = t; kick(); },
    dispose() { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); ac.abort(); gl.getExtension("WEBGL_lose_context")?.loseContext(); canvas.remove(); },
  };
}

const DROPS = 6;
const FRAG = (steps) => `#version 300 es
precision highp float; precision highp sampler2DArray;
out vec4 o;
uniform vec2 uRes; uniform float uUnit, uT, uSize, uFrom, uTo, uMorph, uGoo, uFade; uniform vec4 uDrop[${DROPS}]; uniform mat3 uRot; uniform vec2 uKey; uniform float uTooth;
uniform sampler2DArray uSdf; uniform vec3 uCool, uViolet, uMint;
const float F = 3.7, CAM = 6.0, K = 0.5 * ${BOX} / 0.5;

float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * h * k / 6.0; }
float cone(vec2 p, vec2 a, vec2 b, float ra, float rb){ // a bar with round ends of two sizes: one root
  vec2 u = b - a; float l = length(u); u /= l; vec2 q = p - a; q = vec2(abs(q.x * u.y - q.y * u.x), dot(q, u));
  float s = (ra - rb) / l, c = sqrt(1.0 - s * s), k = dot(q, vec2(-s, c));
  return k < 0.0 ? length(q) - ra : k > c * l ? length(q - vec2(0.0, l)) - rb : dot(q, vec2(c, s)) - ra;
}
float tooth(vec2 p){ // a molar seen from the side: two cusps, a waist, two roots
  p.x = abs(p.x); vec2 c = abs(p - vec2(0.0, 0.2)) - vec2(0.44, 0.24);
  float crown = length(max(c, 0.0)) + min(max(c.x, c.y), 0.0) - 0.34;
  float d = smin(crown, length(p - vec2(0.42, 0.49)) - 0.39, 0.12);
  return smin(d, cone(p, vec2(0.41, -0.15), vec2(0.4, -0.76), 0.31, 0.17), 0.2);
}
float body(vec3 p){
  vec3 q = p * uRot; q /= uSize; float e = 0.0, f = 0.0; // the icon: a soft slab
  if (uTooth < 1.0) { vec2 c = abs(q.xy) - vec2(0.46); e = length(max(c, 0.0)) + min(max(c.x, c.y), 0.0) - 0.32; }
  if (uTooth > 0.0) { f = tooth(q.xy); }
  e = mix(e, f, uTooth); float b = mix(0.15, 0.24, uTooth);
  vec2 w = vec2(e + b, abs(q.z) - mix(0.1, 0.06, uTooth)); return (min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - b) * uSize;
}
float map(vec3 p){
  float d = body(p);
  for (int i = 0; i < ${DROPS}; i++) if (uDrop[i].w > 0.0) d = smin(d, length(p - uDrop[i].xyz) - uDrop[i].w, uGoo);
  return d;
}
vec3 nor(vec3 p){ const vec2 e = vec2(1.0, -1.0) * 0.004; return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }
float glyph(vec2 s){ vec2 uv = vec2(0.5 + s.x * K, 0.5 - s.y * K); float a = texture(uSdf, vec3(uv, uFrom)).r, b = texture(uSdf, vec3(uv, uTo)).r; return mix(a, b, uMorph) / K; }
vec3 room(vec3 d){
  float top = smoothstep(0.2, 0.9, d.y), l = smoothstep(0.16, 0.0, abs(d.x + 0.55) - 0.14) * smoothstep(-0.2, 0.3, d.y), s = smoothstep(0.05, 0.0, abs(d.x - 0.74) - 0.05) * smoothstep(-0.6, 0.0, d.y);
  return mix(uCool * 0.8, vec3(1.0), top) + l * 1.2 + s * mix(vec3(1.0), uMint, 0.7);
}
vec3 film(float c, float t){ return 0.5 + 0.5 * cos(6.2831 * (c * 1.3 + t + vec3(0.0, 0.33, 0.67))); }
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uUnit;
  vec3 ro = vec3(0.0, 0.0, CAM), rd = normalize(vec3(uv, -F)); float px = CAM / F / uUnit;
  vec2 sh = (uv - vec2(0.0, -0.74 * uSize)) / vec2(0.5, 0.07) / max(uSize, 0.05); float shade = 0.22 * exp(-dot(sh, sh)) * uFade;
  vec4 res = vec4(vec3(0.13, 0.09, 0.5) * shade, shade);
  float t = CAM - 2.0, m = 1e3, d = 0.0; bool hit = false;
  for (int i = 0; i < ${steps}; i++) { d = map(ro + rd * t); m = min(m, d / t * CAM); if (d < 0.0006 * t / 4.0) { hit = true; break; } t += d * 0.92; if (t > CAM + 2.0) break; }
  float cov = hit ? 1.0 : 1.0 - smoothstep(0.0, px * 1.5, m);
  if (cov > 0.0) {
    vec3 p = ro + rd * t, n = nor(p), v = -rd; float nv = clamp(dot(n, v), 0.0, 1.0), fr = 0.05 + 0.95 * pow(1.0 - nv, 2.6);
    vec3 col = vec3(0.0); float ink_ = 0.0; vec3 r = refract(rd, n, 1.0 / 1.32);
    // how much glass the light crosses: thin drops stay pale, the icon turns deep violet
    float th = 0.0, s = 0.05; for (int i = 0; i < 13; i++) { float e = -map(p + r * s); if (e < 0.0) { th = max(s + e, 0.02); break; } float g = max(e * 1.1, 0.035); s += g; th = s; }
    th = smin(th, 0.62, 0.14); // a drop passing behind must not leave a dark band
    vec3 sigma = -log(uViolet / uCool + vec3(0.03, 0.05, 0.0)) * vec3(2.0, 2.35, 1.0);
    vec3 bg = mix(uCool, vec3(1.0), 0.45 + 0.3 * clamp(p.y, -1.0, 1.0));
    vec3 exitN = nor(p + r * max(s - 0.03, 0.02)); // light gathered at the back of the drop
    bg += pow(max(dot(refract(r, -exitN, 1.32) + r * 0.2, normalize(vec3(0.35, -0.75, -0.5))), 0.0), 3.0) * mix(vec3(0.5), uMint, 0.6) * 0.7 * smoothstep(0.5, 0.25, th);
    vec3 thru = bg * exp(-sigma * th * 0.8) + uViolet * 0.12 * smoothstep(0.1, 0.5, th) * (0.6 + 0.5 * p.y);
    thru = mix(thru, thru * vec3(0.92, 0.9, 0.86), smoothstep(0.4, -0.9, p.y));
    // the symbol stands in the middle of the icon and is seen through the moving glass, each colour bent a little differently
    for (int k = 0; k < 3; k++) {
      vec3 rk = refract(rd, n, 1.0 / (1.25 + 0.05 * float(k))); vec3 a = p * uRot / uSize, b = rk * uRot; float h = -a.z / min(b.z, -0.05); vec2 g = (a.xy + b.xy * h - vec2(0.0, 0.22 * uTooth)) / mix(1.0, 0.9, uTooth);
      float gd = glyph(g), ink = smoothstep(px * 1.6, -px * 1.6, gd) * step(length(max(abs(g) - 0.52, 0.0)), 0.2) * uFade, soft_ = smoothstep(0.09, -0.02, glyph(g + vec2(0.02, 0.035))) * step(max(abs(g.x), abs(g.y)), 0.6);
      ink_ = ink; col[k] = mix(thru[k] * (1.0 - 0.3 * soft_), mix(uCool, vec3(1.0), 0.65)[k], ink * 0.97);
    }
    vec3 rf = room(reflect(rd, n)) ; vec3 f = film(nv, uT * 0.05 + p.y * 0.25);
    rf = mix(rf, rf * mix(vec3(0.75), f * 1.35, 0.75), 0.75);
    col = mix(col, rf, clamp(fr, 0.0, 0.88));
    // a wide soft light lies across the face and slides with the pointer
    float lay = dot(p.xy, normalize(vec2(0.75, 0.66))) - 0.42 - 0.5 * uKey.x - 0.35 * uKey.y;
    col += (1.0 - ink_) * smoothstep(0.75, 0.98, n.z) * (0.17 * smoothstep(-0.02, 0.05, lay) * smoothstep(0.62, 0.1, lay) + 0.07 * smoothstep(-0.16, -0.13, lay) * smoothstep(-0.05, -0.08, lay));
    col += smoothstep(0.93, 0.6, n.z) * smoothstep(0.2, 0.55, n.z) * vec3(0.16, 0.13, 0.2);
    float sp = pow(max(dot(n, normalize(vec3(-0.45, 0.7, 0.75))), 0.0), 220.0) + 0.5 * pow(max(dot(n, normalize(vec3(-0.3, 0.9, 0.4))), 0.0), 60.0);
    col += sp * 0.9 + pow(max(dot(n, normalize(vec3(0.85, -0.35, 0.35))), 0.0), 7.0) * uMint * 0.42;
    res = mix(res, vec4(min(col, 1.0), 1.0), cov * uFade);
  }
  o = res;
}`;
const rot = (a, b) => { const c = Math.cos(a), s = Math.sin(a), d = Math.cos(b), e = Math.sin(b); return [d, s * e, -c * e, 0, c, s, e, -s * d, c * d]; };

/** shape: "tile" is the real Dentilo icon, "tooth" is a tooth, "both" lands as the icon, then melts into the tooth; a click switches it. */
function mountLiving(wrap, { shape = "tile", ...options }) {
  const phone = !matchMedia("(pointer: fine)").matches;
  return mount(wrap, { ...options, scale: 2 }, (gl, sdfs) => {
    const prog = program(gl, QUAD, FRAG(phone ? 40 : 48)), draw = quad(gl);
    sdfTexture(gl, sdfs);
    const orbit = [[1.13, 0.17, 0.5, 0.2, 0.3], [1.02, 0.12, -0.7, 2.4, 1.1], [1.2, 0.1, 0.62, 4.1, -0.6], [0.96, 0.21, 0.36, 5.2, -0.25], [1.08, 0.08, -0.95, 1.2, 0.8]];
    let burst = 0, bv = 0, from = 0, to = 0, m = 1, kx = 0, ky = 0, cx = 0, cy = 0, cr = 0, cvx = 0, cvy = 0, gulp = 9, wob = 0, wv = 0, goal = shape === "tooth" ? 1 : 0, form = goal, turned = false;
    const turn = (g) => { goal = g; turned = true; gulp = 0; };
    return {
      tap() { if (shape === "both") turn(1 - goal); else { bv = 7; wv += 2.6; } },
      show(i, s) { if (i === to) return; from = to; to = i; m = s.still ? 1 : 0; gulp = 0; },
      replay() { burst = bv = 0; from = to = 0; m = 1; gulp = 9; turned = false; goal = form = shape === "tooth" ? 1 : 0; },
      step(s) {
        const dt = s.dt, inn = s.still ? 1 : smooth(0.15, 1.2, s.t);
        bv += (-burst * 34 - bv * 5.5) * dt; burst += bv * dt;
        wv += (-wob * 90 - wv * 5) * dt; wob += wv * dt;
        const was = gulp; gulp += dt; if (was < 0.42 && gulp >= 0.42) wv += 1.8;
        m = Math.min(1, m + dt / 0.75);
        if (shape === "both" && !turned && s.t > 2.6) turn(1);
        if (s.still) form = goal; else if (gulp > 0.2) form += Math.max(-dt / 0.6, Math.min(dt / 0.6, goal - form));
        const e = ease(dt, 5); kx += ((s.over ? s.x : 0) - kx) * e; ky += ((s.over ? s.y : 0) - ky) * e;
        // the pointer's drop hangs on a soft spring, so it swings and stretches the glass
        const z = 6 / 3.7, lx = (s.w / 2 / s.unit) * z * 0.86 - 0.24, ly = (s.h / 2 / s.unit) * z * 0.86 - 0.24, gx = Math.max(-lx, Math.min(lx, s.x * z)), gy = Math.max(-ly, Math.min(ly, s.y * z));
        cvx += ((gx - cx) * 60 - cvx * 9) * dt; cvy += ((gy - cy) * 60 - cvy * 9) * dt; cx += cvx * dt; cy += cvy * dt;
        cr += ((s.over && !s.still ? (s.down ? 0.34 : 0.24) : 0) - cr) * ease(dt, 6);
        if (cr < 0.01) { cx = gx; cy = gy; cvx = cvy = 0; }
        const near = wrap.clientWidth < 400 ? 0.66 : 1; // on a phone the word list sits close on the left
        const list = [], pull = gulp < 0.9 ? Math.sin(Math.min(1, gulp / 0.9) * Math.PI) : 0;
        orbit.forEach(([r, size, w, ph, tilt], i) => {
          const a = ph + s.t * w * (s.still ? 0 : 1) * 0.8, breathe = 1 + 0.16 * Math.sin((s.still ? 0 : s.t) * 0.7 + ph * 2);
          const R = Math.min(1.36, r * mix(1, 1.13, form) * breathe * (1 - 0.78 * pull) * mix(0.12, 1, inn) * (1 + Math.max(-0.7, burst * 0.75)));
          list.push(Math.cos(a) * R * (Math.cos(a) < 0 ? near : 1), Math.sin(a) * R * 0.86, Math.sin(a * 1.0 + tilt) * 0.42, size * (0.4 + 0.6 * inn) * (1 + 0.25 * Math.max(0, burst)));
        });
        list.push(cx, cy, 0.28, cr);
        const size = (s.still ? 1 : 1 - Math.exp(-5.5 * s.t) * Math.cos(7 * s.t)) * (1 + wob * 0.55), breathe = s.still ? 0 : 1;
        prog.use({ uRes: [s.w, s.h], uUnit: s.unit, uT: s.still ? 0 : s.t, uSize: Math.max(0.03, size), uKey: [kx, ky], uFrom: from, uTo: to, uMorph: smooth(0.25, 0.95, m), uGoo: mix(0.62, 0.4, form), uTooth: smooth(0, 1, form), uFade: s.still ? 1 : smooth(0, 0.15, s.t),
          uRot: rot(-ky * 0.3 + breathe * 0.05 * Math.sin(s.t * 0.8), kx * 0.38 + breathe * 0.09 * Math.sin(s.t * 0.55)), uDrop: { vec4s: list }, uCool: COL.cool, uViolet: COL.violet, uMint: COL.mint });
        draw();
      },
    };
  });
}

const CSS = `
.tlg-pill{opacity:0;transform:translate(-50%,14px);transition:opacity .5s,transform .7s cubic-bezier(.16,1,.3,1)}
.tlg-pill[data-on="true"]{opacity:1;transform:translate(-50%,0)}
.tlg-pill i{width:9px;height:9px;border-radius:50%;background:#5DF9C0;animation:tlgPing 2.2s infinite}
.tlg-pill svg{width:9px;height:14px;transition:transform .25s}
.tlg-pill:hover svg{transform:translateX(4px)}
.tlg-pill:focus-visible{outline:3px solid #3B1EFF;outline-offset:-6px}
@keyframes tlgPing{0%{box-shadow:0 0 0 0 rgba(93,249,192,.6)}70%,100%{box-shadow:0 0 0 7px rgba(93,249,192,0)}}
.tlg-words p{cursor:pointer}
.tlg-words p,.tlg-words p *{transition:color .2s}
.tlg-words p[data-on],.tlg-words p[data-on] *{color:#3B1EFF!important}
@media(prefers-reduced-motion:reduce){.tlg-pill i{animation:none}.tlg-pill,.tlg-pill svg{transition:none}}`

/**
 * Living glass
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth 574
 * @framerIntrinsicHeight 582
 */
export default function LivingGlass({ shape = "both", label = "Dentilo est disponible", link, still, alt = "Icône Dentilo en verre", style }) {
    const box = React.useRef(null)
    const target = RenderTarget.current()
    const isStatic = target === RenderTarget.canvas || target === RenderTarget.export || target === RenderTarget.thumbnail
    const [landed, setLanded] = React.useState(false)
    const [failed, setFailed] = React.useState(false)

    React.useEffect(() => {
        if (isStatic || !box.current) return
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const live = mountLiving(box.current, {
            shape,
            glyphs: GLYPHS,
            still: calm,
            onLanded: () => setLanded(true),
            onFail: () => { setFailed(true); setLanded(true) },
        })
        const pick = (e) => live?.show(e.detail || 0)
        window.addEventListener("tasshil-glyph", pick)
        return () => { window.removeEventListener("tasshil-glyph", pick); live?.dispose() }
    }, [isStatic, shape])

    const showStill = isStatic || failed
    return (
        <div style={{ position: "relative", width: "100%", height: "100%", ...style }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div ref={box} role="img" aria-label={alt} style={{ position: "absolute", inset: 0, touchAction: "pan-y", cursor: "pointer" }}>
                {showStill && still?.src && (
                    <img src={still.src} srcSet={still.srcSet} sizes="600px" alt="" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} />
                )}
            </div>
            {label && (
                <a className="tlg-pill" data-on={landed || isStatic} href={link || undefined}
                    style={{ position: "absolute", left: "50%", bottom: 0, height: 48, padding: "0 20px", display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", boxSizing: "border-box", background: "#292B3A", color: "#fff", textDecoration: "none", textTransform: "uppercase", font: '600 14px/1 "Geist", "Inter", sans-serif', letterSpacing: "-0.03em", clipPath: "polygon(0 0,100% 0,100% calc(100% - 13px),calc(100% - 13px) 100%,0 100%)" }}>
                    <i aria-hidden="true" />
                    {label}
                    <svg viewBox="0 0 9 14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m1.5 1.5 5.5 5.5-5.5 5.5" /></svg>
                </a>
            )}
        </div>
    )
}

addPropertyControls(LivingGlass, {
    shape: { type: ControlType.Enum, title: "Shape", options: ["both", "tooth", "tile"], optionTitles: ["Icon to tooth", "Tooth", "Icon"], defaultValue: "both" },
    label: { type: ControlType.String, title: "Label", defaultValue: "Dentilo est disponible" },
    link: { type: ControlType.Link, title: "Link" },
    still: { type: ControlType.ResponsiveImage, title: "Still image" },
    alt: { type: ControlType.String, title: "Alt text", defaultValue: "Icône Dentilo en verre" },
})
