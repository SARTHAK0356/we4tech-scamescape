import { describe, expect, it } from 'vitest';
import { parseTiledMap } from '@/core/TiledMapLoader';
import { buildTestTiledMap } from '@/scenes/fixtures/testLevelTiledJson';
import { TILE_INDEX } from '@/utils/textureKeys';
import type { TiledMapJSON } from '@/types/tiled';

function tileToCell(px: number, tile: number): number {
  return Math.floor(px / tile);
}

/** BFS over the collision mask — proves the fixture maze is actually navigable, not just parseable. */
function isReachable(wallGrid: boolean[][], from: { col: number; row: number }, to: { col: number; row: number }): boolean {
  const rows = wallGrid.length;
  const cols = wallGrid[0]!.length;
  const seen = new Set<string>();
  const queue: [number, number][] = [[from.col, from.row]];
  seen.add(`${from.col},${from.row}`);

  while (queue.length > 0) {
    const [c, r] = queue.shift()!;
    if (c === to.col && r === to.row) return true;
    const directions: [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dc, dr] of directions) {
      const nc = c + dc;
      const nr = r + dr;
      const key = `${nc},${nr}`;
      if (nc < 0 || nc >= cols || nr < 0 || nr >= rows || seen.has(key)) continue;
      if (wallGrid[nr]![nc]) continue;
      seen.add(key);
      queue.push([nc, nr]);
    }
  }
  return false;
}

describe('parseTiledMap (against the real-shaped test fixture)', () => {
  const blueprint = parseTiledMap(buildTestTiledMap());

  it('produces a grid matching the map dimensions', () => {
    expect(blueprint.cols).toBe(20);
    expect(blueprint.rows).toBe(15);
    expect(blueprint.wallGrid).toHaveLength(15);
    expect(blueprint.wallGrid[0]).toHaveLength(20);
  });

  it('marks the outer border as walls, derived from the collides tile property', () => {
    for (let c = 0; c < blueprint.cols; c++) {
      expect(blueprint.wallGrid[0]![c]).toBe(true);
      expect(blueprint.wallGrid[blueprint.rows - 1]![c]).toBe(true);
    }
  });

  it('renderGrid mirrors wallGrid using the placeholder tile indices', () => {
    for (let r = 0; r < blueprint.rows; r++) {
      for (let c = 0; c < blueprint.cols; c++) {
        const expected = blueprint.wallGrid[r]![c] ? TILE_INDEX.WALL : TILE_INDEX.FLOOR;
        expect(blueprint.renderGrid[r]![c]).toBe(expected);
      }
    }
  });

  it('extracts the player spawn', () => {
    expect(blueprint.playerSpawn).toEqual({ x: 1 * 32 + 16, y: 1 * 32 + 16 });
  });

  it('extracts all 3 keys with stable ids', () => {
    expect(blueprint.keys.map((k) => k.id).sort()).toEqual(['key_1', 'key_2', 'key_3']);
  });

  it('extracts both checkpoints', () => {
    expect(blueprint.checkpoints).toHaveLength(2);
  });

  it('extracts the switch with kind + targetDoorId', () => {
    expect(blueprint.switches).toEqual([
      expect.objectContaining({ id: 'switch_1', kind: 'toggle', targetDoorId: 'door_internal_1' }),
    ]);
  });

  it('extracts both doors with correct kinds', () => {
    const byId = Object.fromEntries(blueprint.doors.map((d) => [d.id, d.kind]));
    expect(byId).toEqual({ door_internal_1: 'internal', door_exit: 'exit' });
  });

  it('extracts the trap with its type and params (kind/targetDoorId excluded from params)', () => {
    expect(blueprint.traps).toHaveLength(1);
    const trap = blueprint.traps[0]!;
    expect(trap.trapType).toBe('firewallBeam');
    expect(trap.params).toEqual({ cycleMs: 2000 });
  });

  it('the fixture maze is fully navigable from player spawn to the exit door (BFS sanity check)', () => {
    const from = { col: tileToCell(blueprint.playerSpawn.x, 32), row: tileToCell(blueprint.playerSpawn.y, 32) };
    const exitDoor = blueprint.doors.find((d) => d.kind === 'exit')!;
    const to = { col: tileToCell(exitDoor.x, 32), row: tileToCell(exitDoor.y, 32) };
    expect(isReachable(blueprint.wallGrid, from, to)).toBe(true);
  });

  it('every key, checkpoint, switch, and the internal door sit on floor tiles', () => {
    const points = [
      ...blueprint.keys,
      ...blueprint.checkpoints,
      ...blueprint.switches,
      ...blueprint.doors.filter((d) => d.kind === 'internal'),
    ];
    for (const p of points) {
      const col = tileToCell(p.x, 32);
      const row = tileToCell(p.y, 32);
      expect(blueprint.wallGrid[row]![col]).toBe(false);
    }
  });

  it('extracts all 3 enemy spawns with type/patrolId/params', () => {
    expect(blueprint.enemySpawns).toHaveLength(3);
    const byId = Object.fromEntries(blueprint.enemySpawns.map((e) => [e.id, e]));
    expect(byId.enemy_patrol_1).toMatchObject({ enemyType: 'patrol', patrolId: 'patrol_1' });
    expect(byId.enemy_angler_1).toMatchObject({
      enemyType: 'angler',
      params: { sweepDegPerSec: 25, arcDeg: 100, facingDeg: 90 },
    });
    expect(byId.enemy_caller_1).toMatchObject({ enemyType: 'caller', patrolId: 'patrol_2' });
  });

  it('extracts both patrol polylines with absolute points', () => {
    expect(blueprint.patrols).toHaveLength(2);
    const patrol1 = blueprint.patrols.find((p) => p.id === 'patrol_1')!;
    expect(patrol1.loop).toBe(true);
    expect(patrol1.points).toEqual([
      { x: 3 * 32 + 16, y: 9 * 32 + 16 },
      { x: 9 * 32 + 16, y: 9 * 32 + 16 },
    ]);
  });

  it('every enemy spawn and patrol waypoint sits on a floor tile', () => {
    const points = [...blueprint.enemySpawns, ...blueprint.patrols.flatMap((p) => p.points)];
    for (const p of points) {
      const col = tileToCell(p.x, 32);
      const row = tileToCell(p.y, 32);
      expect(blueprint.wallGrid[row]![col]).toBe(false);
    }
  });

  it('throws a clear error when the walls layer is missing', () => {
    const broken: TiledMapJSON = { ...buildTestTiledMap(), layers: [] };
    expect(() => parseTiledMap(broken)).toThrow(/walls/);
  });

  it('ignores unknown logic object types instead of throwing (forward-compatible)', () => {
    const map = buildTestTiledMap();
    const logicLayer = map.layers.find((l) => l.name === 'logic' && l.type === 'objectgroup');
    if (logicLayer && logicLayer.type === 'objectgroup') {
      logicLayer.objects.push({ id: 999, name: 'mystery', type: 'future_thing', x: 0, y: 0 });
    }
    expect(() => parseTiledMap(map)).not.toThrow();
  });
});
