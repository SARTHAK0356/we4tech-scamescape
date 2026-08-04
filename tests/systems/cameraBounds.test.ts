import { describe, expect, it } from 'vitest';
import { centeredBounds } from '@/utils/cameraBounds';
import { gameConfig } from '@/config/gameConfig';

const VIEW_W = gameConfig.width; // 960
const VIEW_H = gameConfig.height; // 540
const TILE = gameConfig.tileSize; // 32

/** Where the map's left/top edge lands on screen once the camera has clamped. */
function mapEdgeOnScreen(mapPx: number, viewportPx: number): number {
  const { origin } = centeredBounds(mapPx, viewportPx);
  // With bounds this size the scroll range collapses to `origin`, so the map's
  // 0 coordinate renders at -origin on screen.
  return -origin;
}

describe('camera bounds', () => {
  it('leaves a scrollable axis untouched', () => {
    // 19 tiles = 608px, taller than the 540px viewport → normal scrolling.
    expect(centeredBounds(19 * TILE, VIEW_H)).toEqual({ origin: 0, size: 608 });
  });

  it('centres an axis where the map is narrower than the viewport', () => {
    // 25 tiles = 800px in a 960px viewport: 160px spare, so 80px each side.
    expect(centeredBounds(25 * TILE, VIEW_W)).toEqual({ origin: -80, size: VIEW_W });
    expect(mapEdgeOnScreen(25 * TILE, VIEW_W)).toBe(80);
  });

  it('splits the slack evenly rather than pinning the map to one edge', () => {
    // The bug: a 20-tile (640px) map sat flush left with 320px dead on the right.
    const mapPx = 20 * TILE;
    const left = mapEdgeOnScreen(mapPx, VIEW_W);
    const right = VIEW_W - (left + mapPx);
    expect(left).toBe(right);
    expect(left).toBe(160);
  });

  it('is a no-op when the map exactly fills the viewport', () => {
    expect(centeredBounds(VIEW_W, VIEW_W)).toEqual({ origin: 0, size: VIEW_W });
  });

  it('centres both axes for a map smaller than the viewport in both directions', () => {
    // Tutorial / test-room: 20x15 tiles = 640x480.
    expect(centeredBounds(20 * TILE, VIEW_W).origin).toBe(-160);
    expect(centeredBounds(15 * TILE, VIEW_H).origin).toBe(-30);
  });
});
