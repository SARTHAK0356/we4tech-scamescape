/**
 * Typed Tiled-object factory for the hand-built level fixtures. Each fixture
 * calls `makeObjectFactory()` once to get a set of builders that share a
 * monotonic object-id counter, so object placement stays terse and the
 * `keyId`/`enemyType`/`patrolId` custom properties can't be mistyped per-level.
 * Coordinates are tile (col,row); `pt` converts to the pixel centers the
 * parser and entities expect.
 */

import type { TiledObject } from '@/types/tiled';
import { pt } from '@/scenes/fixtures/mazeBuilder';

export interface AnglerParams {
  sweepDegPerSec: number;
  arcDeg: number;
  facingDeg: number;
}

export function makeObjectFactory() {
  let nextId = 1;
  const base = (partial: Omit<TiledObject, 'id'>): TiledObject => ({ id: nextId++, ...partial });

  return {
    player: (col: number, row: number): TiledObject => base({ name: 'player_spawn', type: 'player', ...pt(col, row) }),

    key: (keyId: string, col: number, row: number): TiledObject =>
      base({ name: keyId, type: 'key', ...pt(col, row), properties: [{ name: 'keyId', type: 'string', value: keyId }] }),

    patrolEnemy: (id: string, patrolId: string, col: number, row: number): TiledObject =>
      base({
        name: id,
        type: 'enemy',
        ...pt(col, row),
        properties: [
          { name: 'enemyType', type: 'string', value: 'patrol' },
          { name: 'patrolId', type: 'string', value: patrolId },
        ],
      }),

    angler: (id: string, col: number, row: number, params: AnglerParams): TiledObject =>
      base({
        name: id,
        type: 'enemy',
        ...pt(col, row),
        properties: [
          { name: 'enemyType', type: 'string', value: 'angler' },
          { name: 'sweepDegPerSec', type: 'int', value: params.sweepDegPerSec },
          { name: 'arcDeg', type: 'int', value: params.arcDeg },
          { name: 'facingDeg', type: 'int', value: params.facingDeg },
        ],
      }),

    caller: (id: string, patrolId: string | null, col: number, row: number): TiledObject =>
      base({
        name: id,
        type: 'enemy',
        ...pt(col, row),
        properties: [
          { name: 'enemyType', type: 'string', value: 'caller' },
          ...(patrolId ? [{ name: 'patrolId', type: 'string', value: patrolId }] : []),
        ],
      }),

    patrol: (id: string, loop: boolean, points: ReadonlyArray<readonly [number, number]>): TiledObject =>
      base({
        name: id,
        type: '',
        x: 0,
        y: 0,
        properties: [{ name: 'loop', type: 'bool', value: loop }],
        polyline: points.map(([c, r]) => pt(c, r)),
      }),

    checkpoint: (id: string, col: number, row: number): TiledObject =>
      base({ name: id, type: 'checkpoint', ...pt(col, row) }),

    trap: (id: string, col: number, row: number, cycleMs: number): TiledObject =>
      base({
        name: id,
        type: 'trap',
        ...pt(col, row),
        properties: [
          { name: 'trapType', type: 'string', value: 'firewallBeam' },
          { name: 'cycleMs', type: 'int', value: cycleMs },
        ],
      }),

    toggleSwitch: (id: string, targetDoorId: string, col: number, row: number): TiledObject =>
      base({
        name: id,
        type: 'switch',
        ...pt(col, row),
        properties: [
          { name: 'kind', type: 'string', value: 'toggle' },
          { name: 'targetDoorId', type: 'string', value: targetDoorId },
        ],
      }),

    door: (id: string, kind: 'internal' | 'exit', col: number, row: number): TiledObject =>
      base({
        name: id,
        type: 'door',
        ...pt(col, row),
        properties: [{ name: 'kind', type: 'string', value: kind }],
      }),
  };
}
