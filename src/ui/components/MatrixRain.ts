/**
 * Matrix-style digital-rain backdrop for the DOM menu screens. A single
 * full-screen canvas of falling green glyphs, kept subtle (low alpha, behind a
 * panel scrim) so screen text stays fully legible.
 *
 * Accessibility: honors reduced motion — if the OS `prefers-reduced-motion` is
 * set OR the in-game `reducedMotion` setting is on, the rain renders a single
 * static dim frame instead of animating (no flicker, no distraction). Throttled
 * to ~16 fps and low glyph density to stay cheap on low-end devices.
 *
 * Lifecycle is owned by the router: `startMatrixRain()` when a menu screen
 * mounts, `stopMatrixRain()` when gameplay takes over the canvas.
 */

import { store } from '@/core/services';

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂ0123456789$#%&@'.split('');
const FONT_SIZE = 16;
const FRAME_MS = 60; // ~16 fps — plenty for rain, easy on the battery

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let columns: number[] = [];
let rafId: number | null = null;
let lastFrame = 0;
let resizeHandler: (() => void) | null = null;

function reducedMotion(): boolean {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return media || store.getState().save.settings.reducedMotion;
}

function sizeCanvas(): void {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colCount = Math.ceil(w / FONT_SIZE);
  columns = Array.from({ length: colCount }, () => Math.floor((Math.random() * h) / FONT_SIZE));
}

function drawFrame(fade: number): void {
  if (!canvas || !ctx) return;
  const w = window.innerWidth;
  const h = window.innerHeight;

  // Translucent black wash creates the fading trails.
  ctx.fillStyle = `rgba(5, 10, 7, ${fade})`;
  ctx.fillRect(0, 0, w, h);
  ctx.font = `${FONT_SIZE}px monospace`;

  for (let i = 0; i < columns.length; i++) {
    const x = i * FONT_SIZE;
    const y = columns[i]! * FONT_SIZE;
    const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
    // Occasional brighter "head" glyph for depth.
    ctx.fillStyle = Math.random() < 0.02 ? 'rgba(120, 255, 170, 0.9)' : 'rgba(47, 224, 122, 0.55)';
    ctx.fillText(glyph, x, y);

    if (y > h && Math.random() > 0.975) columns[i] = 0;
    else columns[i] = columns[i]! + 1;
  }
}

function loop(ts: number): void {
  if (ts - lastFrame >= FRAME_MS) {
    lastFrame = ts;
    drawFrame(0.08);
  }
  rafId = requestAnimationFrame(loop);
}

export function startMatrixRain(): void {
  if (canvas) {
    canvas.style.display = 'block';
    if (rafId === null && !reducedMotion()) rafId = requestAnimationFrame(loop);
    return;
  }

  canvas = document.createElement('canvas');
  canvas.className = 'matrix-rain';
  canvas.setAttribute('aria-hidden', 'true');
  // Inline wins over the `#ui-root > *` pointer-events rule — the rain must never capture input.
  canvas.style.pointerEvents = 'none';
  document.getElementById('ui-root')?.prepend(canvas);
  ctx = canvas.getContext('2d');
  sizeCanvas();

  resizeHandler = () => {
    sizeCanvas();
    if (reducedMotion()) drawFrame(1);
  };
  window.addEventListener('resize', resizeHandler);

  if (reducedMotion()) {
    // Single static, dim frame — no animation.
    drawFrame(1);
    drawFrame(0.4);
  } else {
    lastFrame = 0;
    rafId = requestAnimationFrame(loop);
  }
}

export function stopMatrixRain(): void {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (canvas) canvas.style.display = 'none';
}
