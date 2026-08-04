/**
 * Pure camera-bounds maths (no Phaser import — Phaser touches `window` at module
 * load, which breaks Vitest's node environment for anything that transitively
 * imports it; same reason `geometry.ts` and `textureKeys.ts` stay pure).
 */

export interface AxisBounds {
  origin: number;
  size: number;
}

/**
 * Camera bounds for one axis.
 *
 * When the map is *smaller* than the viewport on an axis, Phaser's `clampX`/
 * `clampY` collapse the scroll range to a single value at the bounds origin,
 * which pins the map to the left/top edge and leaves all the slack as dead
 * space on the opposite side (a 25-tile map is 800px wide against a 960px
 * viewport, so 160px of it sat empty on the right).
 *
 * Widening the bounds to the full viewport, centred on the map, makes that
 * single clamped value the one that centres the map instead. Axes large enough
 * to scroll are returned unchanged, so normal follow behaviour is untouched.
 */
export function centeredBounds(mapPx: number, viewportPx: number): AxisBounds {
  if (mapPx >= viewportPx) return { origin: 0, size: mapPx };
  return { origin: (mapPx - viewportPx) / 2, size: viewportPx };
}
