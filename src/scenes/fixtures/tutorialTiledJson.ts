/**
 * "Training Grounds" tutorial (GDD §8) — linked-rooms layout (mazeBuilder
 * `buildRoomsMap`). Teaches move → camera → interact (switch+door) → vision
 * cone (caged sweeper) → patrol timing → checkpoint → key/card → trap → quiz,
 * all on mechanics that already exist. The switch+door gate an OPTIONAL side
 * room (checkpoint only), so it can never soft-lock the required path.
 *
 * Layout (20×15):
 *   A start-room (top-left) ─corridor→ B vision-demo room (top-mid) ─corridor→ C side room (gated)
 *   B ─corridor↓→ D big bottom room (keys, trap, patrol, exit)
 */

import type { TiledMapJSON, TiledObjectLayer } from '@/types/tiled';
import { buildRoomsMap, type RoomRect, type CorridorSeg } from '@/scenes/fixtures/mazeBuilder';
import { makeObjectFactory } from '@/scenes/fixtures/objectHelpers';

const COLS = 20;
const ROWS = 15;

const ROOMS: RoomRect[] = [
  { col: 1, row: 1, w: 6, h: 4 }, // A start (cols 1-6, rows 1-4)
  { col: 8, row: 1, w: 6, h: 4 }, // B vision demo (cols 8-13, rows 1-4)
  { col: 15, row: 1, w: 3, h: 4 }, // C side room, gated (cols 15-17, rows 1-4)
  { col: 1, row: 8, w: 17, h: 5 }, // D bottom hall (cols 1-17, rows 8-12)
];

const CORRIDORS: CorridorSeg[] = [
  { from: [6, 2], to: [8, 2] }, // A → B
  { from: [13, 2], to: [15, 2] }, // B → C (gated by door)
  { from: [10, 4], to: [10, 8] }, // B → D (the only route down, forces the vision-demo room)
];

export function buildTutorialTiledMap(): TiledMapJSON {
  const o = makeObjectFactory();

  const spawns: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'spawns',
    objects: [
      o.player(2, 2),
      // Caged sweeper demonstrating the vision cone (GDD §8 step 4) — a static Angler.
      o.angler('tut_sweeper', 11, 2, { sweepDegPerSec: 20, arcDeg: 100, facingDeg: 90 }),
      o.patrolEnemy('tut_patrol', 'patrol_tutorial', 9, 10),
    ],
  };

  const patrols: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'patrols',
    objects: [o.patrol('patrol_tutorial', true, [[3, 10], [16, 10]])],
  };

  const items: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'items',
    objects: [o.key('tut_key_1', 3, 11), o.key('tut_key_2', 16, 11)],
  };

  const logic: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'logic',
    objects: [
      o.checkpoint('cp_tutorial_1', 2, 3),
      o.checkpoint('cp_tutorial_2', 16, 2), // in the gated side room C
      o.toggleSwitch('sw_tutorial_1', 'door_tutorial_1', 12, 2),
      o.door('door_tutorial_1', 'internal', 14, 2), // gates side room C only
      o.trap('trap_tutorial_1', 9, 9, 2000),
      o.door('door_tutorial_exit', 'exit', 16, 12),
    ],
  };

  return buildRoomsMap({ cols: COLS, rows: ROWS, rooms: ROOMS, corridors: CORRIDORS }, { spawns, patrols, items, logic });
}
