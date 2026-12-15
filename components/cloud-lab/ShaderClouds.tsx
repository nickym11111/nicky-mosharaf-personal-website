"use client";

import { useEffect, useRef } from "react";
import { hexToRgb, type Palette } from "./palette";

/**
 * Technique 2: a WebGL fragment shader, no packages.
 * Sky, sun and clouds are drawn per pixel. Clouds come from fractal Brownian motion (several
 * layers of smooth noise added together), warped by more noise so they billow. Each pixel also
 * samples the cloud density a little towards the sun: where that is thinner, the edge faces the
 * sun and is lit, which gives the bright "silver lining". Colours come from the palette, so the
 * same code paints morning, golden hour or dusk.
 */
const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_sky, u_light, u_shade, u_sunCore, u_sunGlow;
uniform vec2 u_sun;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p; a *= 0.5; }
  return v;
}
float density(vec2 p, float t) {
  // gentle warp so shapes billow without turning into streaks
  vec2 q = vec2(fbm(p * 0.7 + vec2(t * 0.01, 0.0)), fbm(p * 0.7 + vec2(3.1, 7.4)));
  float d = fbm(p + 0.6 * q + vec2(t * 0.025, 0.0));
  return smoothstep(0.52, 0.72, d);
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  uv.y = 1.0 - uv.y;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 sun = vec2(u_sun.x * aspect, u_sun.y);
  float dist = length(p - sun);

  // sky: a touch brighter towards the sun, plus the sun's glow and disc
  vec3 col = u_sky;
  col = mix(col, u_sunGlow, 0.55 * exp(-dist * 3.2));
  col = mix(col, u_sunCore, smoothstep(0.085, 0.075, dist));

  // clouds
  // cumulus are wider than tall: stretch the noise vertically
  vec2 cp = vec2(p.x * 1.5, p.y * 2.6);
  float d = density(cp, u_time);
  // lit from above and from the sun: thinner cloud in that direction means a lit edge
  vec2 toSun = normalize(sun - p);
  float dSun = density(cp + vec2(toSun.x * 0.09, toSun.y * 0.16), u_time);
  float dUp = density(cp + vec2(0.0, -0.12), u_time);
  float lit = clamp(0.35 + (d - dSun) * 1.8 + (d - dUp) * 1.4, 0.0, 1.0);
  vec3 cloud = mix(u_shade, u_light, lit);
  cloud += u_sunGlow * 0.55 * exp(-dist * 2.4) * lit; // rim light near the sun
  col = mix(col, cloud, d * 0.96);

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function ShaderClouds({ palette }: { palette: Palette }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paletteRef = useRef(palette);
  useEffect(() => {
    paletteRef.current = palette; // the draw loop reads the latest colours each frame
  }, [palette]);

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl", { antialias: false });
    if (!el || !gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // one triangle that covers the whole canvas
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(el.clientWidth * dpr);
      const h = Math.floor(el.clientHeight * dpr);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      gl.viewport(0, 0, w, h);
      const pal = paletteRef.current;
      gl.uniform2f(u("u_res"), w, h);
      gl.uniform1f(u("u_time"), still ? 12 : (now - start) / 1000);
      gl.uniform3fv(u("u_sky"), hexToRgb(pal.sky));
      gl.uniform3fv(u("u_light"), hexToRgb(pal.light));
      gl.uniform3fv(u("u_shade"), hexToRgb(pal.shade));
      gl.uniform3fv(u("u_sunCore"), hexToRgb(pal.sunCore));
      gl.uniform3fv(u("u_sunGlow"), hexToRgb(pal.sunGlow));
      gl.uniform2f(u("u_sun"), pal.sun.x, pal.sun.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="block h-full w-full" />;
}
