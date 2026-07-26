/**
 * Level 1 — Password Security · "The Vault District" (GDD §10). Concentric
 * "vault" topology (mazeBuilder `buildRoomsMap`): an outer ring of halls
 * (top / bottom / left / right, meeting at the corners) surrounds a central
 * vault room reachable through a single guarded entrance — evoking the GDD's
 * "gentle spiral around a central vault". Strength Gates are out of scope
 * (see docs/DECISIONS.md); all 6 knowledge-key topics are preserved.
 *
 * Layout (25×19): top hall + bottom hall + left hall + right hall form the
 * ring (rooms overlap at the four corners → ring is connected); a single
 * vertical corridor drops from the top hall into the central vault.
 */

import type { TiledMapJSON, TiledObjectLayer } from '@/types/tiled';
import { buildRoomsMap, type RoomRect, type CorridorSeg } from '@/scenes/fixtures/mazeBuilder';
import { makeObjectFactory } from '@/scenes/fixtures/objectHelpers';

const COLS = 25;
const ROWS = 19;

const ROOMS: RoomRect[] = [
  { col: 2, row: 2, w: 21, h: 3 }, // top hall (cols 2-22, rows 2-4)
  { col: 2, row: 14, w: 21, h: 3 }, // bottom hall (cols 2-22, rows 14-16)
  { col: 2, row: 5, w: 3, h: 9 }, // left hall (cols 2-4, rows 5-13)
  { col: 20, row: 5, w: 3, h: 9 }, // right hall (cols 20-22, rows 5-13)
  { col: 10, row: 8, w: 5, h: 4 }, // central vault (cols 10-14, rows 8-11)
];

const CORRIDORS: CorridorSeg[] = [
  { from: [12, 4], to: [12, 8] }, // top hall → vault (single entrance)
];

export function buildLevel1TiledMap(): TiledMapJSON {
  const o = makeObjectFactory();

  const spawns: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'spawns',
    objects: [
      o.player(3, 3),
      o.patrolEnemy('vault_patrol_1', 'patrol_v1', 12, 3),
      o.patrolEnemy('vault_patrol_2', 'patrol_v2', 12, 15),
    ],
  };

  const patrols: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'patrols',
    objects: [
      o.patrol('patrol_v1', true, [[6, 3], [20, 3]]), // top hall sweep
      o.patrol('patrol_v2', true, [[6, 15], [20, 15]]), // bottom hall sweep
    ],
  };

  const items: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'items',
    objects: [
      o.key('l1_weak_password', 7, 3), // top hall
      o.key('l1_passphrase', 21, 3), // top-right corner
      o.key('l1_reuse', 3, 12), // left hall
      o.key('l1_2fa', 21, 12), // right hall
      o.key('l1_password_manager', 16, 15), // bottom hall
      o.key('l1_shared_devices', 12, 10), // the central vault "prize"
    ],
  };

  const logic: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'logic',
    objects: [
      o.checkpoint('cp_v1', 3, 5), // left-hall entrance
      o.checkpoint('cp_v2', 21, 14), // right-hall / bottom junction
      o.trap('trap_v1', 3, 9, 2000), // left hall
      o.trap('trap_v2', 21, 9, 1800), // right hall
      o.door('door_v_exit', 'exit', 21, 15), // bottom-right corner
    ],
  };

  return buildRoomsMap({ cols: COLS, rows: ROWS, rooms: ROOMS, corridors: CORRIDORS }, { spawns, patrols, items, logic });
}
