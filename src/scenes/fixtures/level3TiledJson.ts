/**
 * Level 3 — LPG / cooking-gas scams · "The Pipeline Yard".
 *
 * Topology: a gas-distribution grid — two long parallel halls (the pipelines)
 * joined by three vertical risers, with a depot room at the top and dead-end
 * depots at each bottom corner. Deliberately unlike the earlier levels' shapes
 * (tutorial = linked rooms, L1 = concentric vault, L2 = hub-and-spoke): the
 * risers give three ways to cross between halls, so a patrol on one pipeline
 * can be slipped past rather than only waited out.
 *
 * The player starts in the SW entry depot — a dead end with no line of sight
 * to any bot, the same rule `levelMaps.test.ts` enforces for every level after
 * Level 2's spawn was found sitting on a patrol route.
 *
 * Layout (25×19): entry depot (SW) → lower hall → risers → upper hall → top
 * depot; the exit sits in the SE depot, so the level is a full circuit.
 */

import type { TiledMapJSON, TiledObjectLayer } from '@/types/tiled';
import { buildRoomsMap, type RoomRect, type CorridorSeg } from '@/scenes/fixtures/mazeBuilder';
import { makeObjectFactory } from '@/scenes/fixtures/objectHelpers';

const COLS = 25;
const ROWS = 19;

const ROOMS: RoomRect[] = [
  { col: 1, row: 15, w: 4, h: 3 }, // entry depot, SW (cols 1-4, rows 15-17)
  { col: 2, row: 12, w: 21, h: 2 }, // lower pipeline hall (cols 2-22, rows 12-13)
  { col: 2, row: 5, w: 21, h: 2 }, // upper pipeline hall (cols 2-22, rows 5-6)
  { col: 9, row: 1, w: 7, h: 2 }, // top depot (cols 9-15, rows 1-2)
  { col: 19, row: 15, w: 4, h: 3 }, // exit depot, SE (cols 19-22, rows 15-17)
];

const CORRIDORS: CorridorSeg[] = [
  { from: [3, 15], to: [3, 13] }, // entry depot → lower hall (the only way out)
  { from: [3, 12], to: [3, 6] }, // west riser
  { from: [12, 12], to: [12, 6] }, // centre riser
  { from: [21, 12], to: [21, 6] }, // east riser
  { from: [12, 5], to: [12, 2] }, // upper hall → top depot
  { from: [21, 13], to: [21, 16] }, // lower hall → exit depot
];

export function buildLevel3TiledMap(): TiledMapJSON {
  const o = makeObjectFactory();

  const spawns: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'spawns',
    objects: [
      o.player(2, 16), // SW entry depot — walled off from every patrol route
      o.patrolEnemy('yard_patrol_lower', 'patrol_g1', 20, 12), // far end of the lower pipeline
      o.patrolEnemy('yard_patrol_upper', 'patrol_g2', 5, 5), // west end of the upper pipeline
      // Sweeps *inside* the top depot rather than in the 1-wide riser feeding it —
      // a stationary bot in a single-tile passage makes the route impassable.
      o.angler('yard_angler', 14, 1, { sweepDegPerSec: 22, arcDeg: 110, facingDeg: 180 }),
      o.caller('yard_caller', null, 19, 13), // listens from the lower hall, beside the east riser's foot
    ],
  };

  const patrols: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'patrols',
    objects: [
      o.patrol('patrol_g1', true, [[6, 12], [20, 12]]), // lower pipeline sweep
      o.patrol('patrol_g2', true, [[5, 5], [20, 5]]), // upper pipeline sweep
    ],
  };

  const items: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'items',
    objects: [
      o.key('l3_subsidy_kyc', 6, 13), // lower hall, west — first key on the route
      o.key('l3_fake_helpline', 3, 8), // west riser
      o.key('l3_safety_inspection', 17, 5), // upper hall, east
      o.key('l3_dealership_deposit', 18, 13), // lower hall, east
      o.key('l3_subsidy_refund_upi', 21, 9), // east riser, past the Caller
      o.key('l3_booking_otp', 12, 1), // top depot — the guarded prize
    ],
  };

  const logic: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'logic',
    objects: [
      o.checkpoint('cp_g1', 3, 12), // foot of the west riser
      o.checkpoint('cp_g2', 12, 6), // centre riser / upper hall junction
      o.trap('trap_g1', 9, 12, 1900), // lower pipeline
      o.trap('trap_g2', 15, 5, 2100), // upper pipeline
      o.door('door_g_exit', 'exit', 21, 16), // SE exit depot
    ],
  };

  return buildRoomsMap({ cols: COLS, rows: ROWS, rooms: ROOMS, corridors: CORRIDORS }, { spawns, patrols, items, logic });
}
