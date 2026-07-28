/**
 * Matrix-style digital-rain backdrop for the DOM menu screens — the ambient
 * layer behind the menu panel, never a foreground element.
 *
 * Structure: three logical depth layers on one canvas. Each layer owns its own
 * glyph size, brightness band, fall speed and column spacing, so the parallax
 * comes from genuinely different motion rather than a single field drawn three
 * times. Columns inside a layer are individually jittered (position, speed,
 * step phase) so no grid or shared rhythm is visible.
 *
 * Trails come from a translucent wash over the whole canvas each frame rather
 * than redrawing every character in every trail. That is what keeps this cheap
 * enough for the low-end Android target (~1 fillRect + a few dozen glyphs per
 * frame instead of ~2000), and it produces correct depth for free: a faster
 * column outruns the wash and leaves a longer trail than a slow one.
 *
 * Accessibility: honours reduced motion (OS media query OR the in-game
 * setting) by rendering a single dim static frame and never starting the loop.
 * Kept at 5–12% alpha so the wordmark and buttons on top stay fully legible.
 *
 * Lifecycle is owned by the router: `startMatrixRain()` when a menu screen
 * mounts, `stopMatrixRain()` when gameplay takes over.
 */

import { store } from '@/core/services';

/** Binary, digits, uppercase, hex and symbols — the ambient noise of the field. */
const GLYPHS = '01234567890ABCDEFXYZKMNPQRSTUVW#$%&@<>/\\[]{}=+*'.split('');

/** Woven vertically into a stream one character per step, so they read as part of the rain. */
const TERMS = ['SCAM', 'OTP', 'BANK', 'VERIFY', 'PASSWORD', 'UPI', 'FRAUD', 'PHISHING', 'MALWARE'];

const BACKDROP = '5, 6, 8'; // #050608
const ACCENT = '34, 255, 136'; // #22FF88
const ACCENT_SOFT = '108, 255, 178';

/**
 * Depth layers, back to front. `alpha` is the base brightness (spec band
 * 5–12%), `rowsPerSec` the fall speed range, `spacing` the average gap between
 * columns — the furthest layer is the sparsest, faintest and slowest.
 */
const LAYERS = [
  { fontSize: 12, alpha: 0.05, rowsPerSec: [3.0, 4.5], spacing: 58 },
  { fontSize: 14, alpha: 0.085, rowsPerSec: [5.0, 7.5], spacing: 42 },
  { fontSize: 16, alpha: 0.12, rowsPerSec: [8.0, 11.0], spacing: 32 },
] as const;

/** Trail decay per frame. Low, because at 60fps this is applied ~60x/second. */
const WASH_ALPHA = 0.022;
/** Chance per stepped column of also re-drawing a glyph further up its trail. */
const MUTATE_CHANCE = 0.5;
/** Chance per step that an idle column starts spelling a term. */
const TERM_CHANCE = 0.0022;

interface Column {
  /** px from the left edge. */
  x: number;
  /** Current head position, in rows (fractional between steps). */
  row: number;
  rowsPerSec: number;
  fontSize: number;
  alpha: number;
  /** How far this column falls before recycling, in rows. */
  length: number;
  rowsFallen: number;
  /** Remaining characters of a term being spelled downward, or null. */
  term: string[] | null;
}

let canvas: HTMLCanvasElement | null = null;
let ctx: CanvasRenderingContext2D | null = null;
let columns: Column[] = [];
let rafId: number | null = null;
let lastTs = 0;
let resizeHandler: (() => void) | null = null;
let visibilityHandler: (() => void) | null = null;

function reducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || store.getState().save.settings.reducedMotion;
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]!;
}

function buildColumns(width: number, height: number): Column[] {
  const built: Column[] = [];
  for (const layer of LAYERS) {
    // Jittered spacing rather than a fixed grid, so columns never line up.
    let x = randomBetween(0, layer.spacing);
    while (x < width) {
      const rows = height / layer.fontSize;
      built.push({
        x,
        row: randomBetween(-rows, rows),
        rowsPerSec: randomBetween(layer.rowsPerSec[0], layer.rowsPerSec[1]),
        fontSize: layer.fontSize,
        alpha: layer.alpha,
        length: randomBetween(rows * 0.35, rows * 1.15),
        rowsFallen: 0,
        term: null,
      });
      x += layer.spacing * randomBetween(0.55, 1.6);
    }
  }
  return built;
}

function sizeCanvas(): void {
  if (!canvas || !ctx) return;
  // Capped at 1.5: this is a faint, blurred-behind-glass backdrop, so full
  // retina density would quadruple the fill cost for no visible gain.
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.textBaseline = 'top';
  // Opaque backdrop up front so the first frames don't flash pure black.
  ctx.fillStyle = `rgb(${BACKDROP})`;
  ctx.fillRect(0, 0, w, h);
  columns = buildColumns(w, h);
}

/** Advances every column by `dt` seconds and draws whatever stepped this frame. */
function drawFrame(dt: number, wash: number): void {
  if (!canvas || !ctx) return;
  const w = window.innerWidth;
  const h = window.innerHeight;

  // Translucent wash fades the existing trails; one fill covers all layers.
  ctx.fillStyle = `rgba(${BACKDROP}, ${wash})`;
  ctx.fillRect(0, 0, w, h);

  for (const column of columns) {
    const previousRow = Math.floor(column.row);
    column.row += column.rowsPerSec * dt;
    const currentRow = Math.floor(column.row);
    if (currentRow === previousRow) continue; // hasn't advanced a whole cell yet

    const steps = currentRow - previousRow;
    column.rowsFallen += steps;

    // Recycle above the top once it has fallen its assigned length.
    if (column.rowsFallen > column.length && column.row * column.fontSize > h) {
      column.row = randomBetween(-20, -2);
      column.rowsFallen = 0;
      column.rowsPerSec = randomBetween(3, 11);
      column.term = null;
      continue;
    }

    const y = currentRow * column.fontSize;
    if (y < -column.fontSize || y > h) continue;

    ctx.font = `${column.fontSize}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;

    // A term spells itself downward, one character per step, in the stream's
    // own colour — so it reads as part of the rain rather than a label on it.
    let glyph: string;
    if (column.term && column.term.length > 0) {
      glyph = column.term.shift()!;
      if (column.term.length === 0) column.term = null;
    } else {
      if (Math.random() < TERM_CHANCE) column.term = TERMS[Math.floor(Math.random() * TERMS.length)]!.split('');
      glyph = randomGlyph();
    }

    // Head is brighter with a faint bloom; the spec's "very subtle" glow.
    const headAlpha = Math.min(column.alpha * randomBetween(2.6, 3.4), 0.42);
    ctx.shadowColor = `rgba(${ACCENT}, 0.5)`;
    ctx.shadowBlur = 6;
    ctx.fillStyle = `rgba(${ACCENT_SOFT}, ${headAlpha})`;
    ctx.fillText(glyph, column.x, y);
    ctx.shadowBlur = 0;

    // Re-draw a character already in the trail so glyphs visibly change as
    // they fall, instead of being frozen the moment they're painted.
    if (Math.random() < MUTATE_CHANCE) {
      const back = 1 + Math.floor(Math.random() * 10);
      const mutateY = (currentRow - back) * column.fontSize;
      if (mutateY > 0) {
        ctx.fillStyle = `rgba(${ACCENT}, ${column.alpha * randomBetween(0.55, 1.25)})`;
        ctx.fillText(randomGlyph(), column.x, mutateY);
      }
    }
  }
}

function loop(ts: number): void {
  // Clamped so returning from a background tab doesn't teleport the field.
  const dt = lastTs === 0 ? 1 / 60 : Math.min((ts - lastTs) / 1000, 0.05);
  lastTs = ts;
  drawFrame(dt, WASH_ALPHA);
  rafId = requestAnimationFrame(loop);
}

function startLoop(): void {
  if (rafId !== null || reducedMotion() || document.hidden) return;
  lastTs = 0;
  rafId = requestAnimationFrame(loop);
}

function stopLoop(): void {
  if (rafId === null) return;
  cancelAnimationFrame(rafId);
  rafId = null;
}

/** Reduced motion: one dim, still frame — the texture without the movement. */
function drawStaticFrame(): void {
  for (let i = 0; i < 26; i++) drawFrame(1 / 12, i === 0 ? 1 : 0.12);
  drawFrame(0, 0.45);
}

export function startMatrixRain(): void {
  if (canvas) {
    canvas.style.display = 'block';
    startLoop();
    return;
  }

  canvas = document.createElement('canvas');
  canvas.className = 'matrix-rain';
  canvas.setAttribute('aria-hidden', 'true');
  // Inline wins over the `#ui-root > *` pointer-events rule — the rain must never capture input.
  canvas.style.pointerEvents = 'none';
  document.getElementById('ui-root')?.prepend(canvas);
  ctx = canvas.getContext('2d', { alpha: false });
  sizeCanvas();

  resizeHandler = () => {
    sizeCanvas();
    if (reducedMotion()) drawStaticFrame();
  };
  visibilityHandler = () => {
    if (document.hidden) stopLoop();
    else if (canvas?.style.display !== 'none') startLoop();
  };
  window.addEventListener('resize', resizeHandler);
  document.addEventListener('visibilitychange', visibilityHandler);

  if (reducedMotion()) drawStaticFrame();
  else startLoop();
}

export function stopMatrixRain(): void {
  stopLoop();
  if (canvas) canvas.style.display = 'none';
}
