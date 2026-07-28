import { describe, expect, it } from 'vitest';
import { parseTiledMap } from '@/core/TiledMapLoader';
import { getLevelTiledMap } from '@/scenes/fixtures/levelMaps';
import { wallBetween, type RaycastGrid } from '@/utils/raycast';
import { difficultyConfig } from '@/config/difficulty';
import { enemyConfig } from '@/config/enemyConfig';
import type { LevelBlueprint } from '@/types/tiled';

/** Shortest distance from a point to a line segment, in whatever unit is passed in. */
function distanceToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lengthSq = dx * dx + dy * dy;
  const t = lengthSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lengthSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/** Closest a patrol route ever comes to a point — a route that grazes the spawn is as bad as spawning on top of it. */
const MIN_PATROL_CLEARANCE_TILES = 2.5;

function tileToCell(px: number, tile: number): number {
  return Math.floor(px / tile);
}

/** Same BFS reachability check as tests/core/TiledMapLoader.test.ts, reused per new level. */
function isReachable(
  wallGrid: boolean[][],
  from: { col: number; row: number },
  to: { col: number; row: number },
): boolean {
  const rows = wallGrid.length;
  const cols = wallGrid[0]!.length;
  const seen = new Set<string>();
  const queue: [number, number][] = [[from.col, from.row]];
  seen.add(`${from.col},${from.row}`);
  const directions: [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length > 0) {
    const [c, r] = queue.shift()!;
    if (c === to.col && r === to.row) return true;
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

function assertLevelIsSound(levelId: string, expectedKeyCount: number): void {
  const blueprint: LevelBlueprint = parseTiledMap(getLevelTiledMap(levelId));

  it(`${levelId}: has exactly ${expectedKeyCount} keys`, () => {
    expect(blueprint.keys).toHaveLength(expectedKeyCount);
  });

  it(`${levelId}: has exactly one exit door`, () => {
    expect(blueprint.doors.filter((d) => d.kind === 'exit')).toHaveLength(1);
  });

  it(`${levelId}: player spawn can reach the exit door (BFS)`, () => {
    const from = { col: tileToCell(blueprint.playerSpawn.x, 32), row: tileToCell(blueprint.playerSpawn.y, 32) };
    const exitDoor = blueprint.doors.find((d) => d.kind === 'exit')!;
    const to = { col: tileToCell(exitDoor.x, 32), row: tileToCell(exitDoor.y, 32) };
    expect(isReachable(blueprint.wallGrid, from, to)).toBe(true);
  });

  it(`${levelId}: every key/checkpoint/enemy-spawn/patrol-point sits on a floor tile`, () => {
    const points = [
      ...blueprint.keys,
      ...blueprint.checkpoints,
      ...blueprint.switches,
      ...blueprint.enemySpawns,
      ...blueprint.patrols.flatMap((p) => p.points),
      ...blueprint.doors.filter((d) => d.kind === 'internal'),
    ];
    for (const p of points) {
      const col = tileToCell(p.x, 32);
      const row = tileToCell(p.y, 32);
      expect(blueprint.wallGrid[row]?.[col]).toBe(false);
    }
  });

  it(`${levelId}: has no duplicate keyIds`, () => {
    const ids = blueprint.keys.map((k) => k.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  // The player must get a beat to orient themselves before anything engages.
  // Measured against Explorer, the harsher mode: its cone reaches further and
  // its Callers hear through walls, so clearing Explorer clears Guided too.
  describe(`${levelId}: nothing can detect the player at spawn`, () => {
    const { visionRangeTiles } = difficultyConfig.explorer.enemy;
    const grid: RaycastGrid = {
      wallGrid: blueprint.wallGrid,
      tileWidth: blueprint.tileWidth,
      tileHeight: blueprint.tileHeight,
    };
    const spawn = blueprint.playerSpawn;

    it('no enemy has line of sight to the spawn within cone range', () => {
      for (const enemy of blueprint.enemySpawns) {
        const distanceTiles = Math.hypot(enemy.x - spawn.x, enemy.y - spawn.y) / blueprint.tileWidth;
        const occluded = wallBetween(grid, enemy.x, enemy.y, spawn.x, spawn.y);
        // Either too far to resolve the player, or a wall is in the way.
        expect(
          distanceTiles > visionRangeTiles || occluded,
          `${enemy.id} is ${distanceTiles.toFixed(1)} tiles away with a clear line to the spawn`,
        ).toBe(true);
      }
    });

    it('no Caller is within hearing range of the spawn', () => {
      for (const enemy of blueprint.enemySpawns.filter((e) => e.enemyType === 'caller')) {
        // Hearing ignores walls, so distance is the only defence.
        const distanceTiles = Math.hypot(enemy.x - spawn.x, enemy.y - spawn.y) / blueprint.tileWidth;
        expect(distanceTiles, `${enemy.id} can hear the spawn`).toBeGreaterThan(enemyConfig.hearingRadiusTiles);
      }
    });

    it('no patrol route passes close to the spawn', () => {
      for (const patrol of blueprint.patrols) {
        for (let i = 0; i < patrol.points.length - 1; i++) {
          const a = patrol.points[i]!;
          const b = patrol.points[i + 1]!;
          const clearance = distanceToSegment(spawn.x, spawn.y, a.x, a.y, b.x, b.y) / blueprint.tileWidth;
          expect(clearance, `patrol ${patrol.id} passes ${clearance.toFixed(1)} tiles from the spawn`).toBeGreaterThan(
            MIN_PATROL_CLEARANCE_TILES,
          );
        }
      }
    });
  });
}

describe('level fixtures (BFS + placement sanity)', () => {
  describe('tutorial', () => assertLevelIsSound('tutorial', 2));
  describe('level1', () => assertLevelIsSound('level1', 6));
  describe('level2', () => assertLevelIsSound('level2', 7));
  describe('level3', () => assertLevelIsSound('level3', 6));

  it('throws a clear error for an unregistered levelId', () => {
    expect(() => getLevelTiledMap('no-such-level')).toThrow(/no-such-level/);
  });
});
