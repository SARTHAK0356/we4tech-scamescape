import { describe, expect, it } from 'vitest';
import { parseTiledMap } from '@/core/TiledMapLoader';
import { getLevelTiledMap } from '@/scenes/fixtures/levelMaps';
import type { LevelBlueprint } from '@/types/tiled';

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
}

describe('level fixtures (BFS + placement sanity)', () => {
  describe('tutorial', () => assertLevelIsSound('tutorial', 2));
  describe('level1', () => assertLevelIsSound('level1', 6));
  describe('level2', () => assertLevelIsSound('level2', 7));

  it('throws a clear error for an unregistered levelId', () => {
    expect(() => getLevelTiledMap('no-such-level')).toThrow(/no-such-level/);
  });
});
