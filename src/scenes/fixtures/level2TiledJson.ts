/**
 * Level 2 — Phishing · "The Bait Harbor" (GDD §10). Hub-and-spoke topology
 * (mazeBuilder `buildRoomsMap`): a central pier (hub) with corridors radiating
 * out to jetty-end rooms — the GDD's "central pier with branching jetties,
 * each a risk/reward run". Bait tiles and the Inspect Lens are out of scope
 * (see docs/DECISIONS.md); the first real Angler and first real Caller bots
 * both appear here as the GDD intends, and all 7 key topics are preserved.
 *
 * Layout (25×19): central hub, four spokes (N/S/E/W) to end rooms, plus two
 * diagonal jetty rooms (NE, SW) hung off the N and W ends for the 7th key and
 * the exit.
 */

import type { TiledMapJSON, TiledObjectLayer } from '@/types/tiled';
import { buildRoomsMap, type RoomRect, type CorridorSeg } from '@/scenes/fixtures/mazeBuilder';
import { makeObjectFactory } from '@/scenes/fixtures/objectHelpers';

const COLS = 25;
const ROWS = 19;

const ROOMS: RoomRect[] = [
  { col: 10, row: 8, w: 5, h: 4 }, // hub (cols 10-14, rows 8-11)
  { col: 10, row: 1, w: 5, h: 3 }, // N jetty (cols 10-14, rows 1-3)
  { col: 10, row: 15, w: 5, h: 3 }, // S jetty (cols 10-14, rows 15-17)
  { col: 1, row: 8, w: 4, h: 4 }, // W jetty (cols 1-4, rows 8-11)
  { col: 20, row: 8, w: 4, h: 4 }, // E jetty (cols 20-23, rows 8-11)
  { col: 19, row: 2, w: 4, h: 3 }, // NE jetty (cols 19-22, rows 2-4)
  { col: 2, row: 14, w: 4, h: 3 }, // SW jetty (cols 2-5, rows 14-16)
];

const CORRIDORS: CorridorSeg[] = [
  { from: [12, 8], to: [12, 3] }, // hub → N
  { from: [12, 11], to: [12, 15] }, // hub → S
  { from: [10, 9], to: [4, 9] }, // hub → W
  { from: [14, 9], to: [20, 9] }, // hub → E
  { from: [14, 2], to: [19, 2] }, // N → NE
  { from: [2, 11], to: [2, 14] }, // W → SW
];

export function buildLevel2TiledMap(): TiledMapJSON {
  const o = makeObjectFactory();

  const spawns: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'spawns',
    objects: [
      o.player(12, 9), // start in the hub
      // First real Angler — a lighthouse-style sweeper guarding the E spoke.
      o.angler('harbor_angler', 16, 9, { sweepDegPerSec: 25, arcDeg: 120, facingDeg: 180 }),
      o.patrolEnemy('harbor_patrol', 'patrol_h1', 9, 9), // roams the E–W spine
      o.caller('harbor_caller', null, 12, 13), // first real Caller, on the S spoke
    ],
  };

  const patrols: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'patrols',
    objects: [o.patrol('patrol_h1', true, [[6, 9], [18, 9]])],
  };

  const items: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'items',
    objects: [
      o.key('l2_check_address', 12, 2), // N
      o.key('l2_hover_links', 21, 3), // NE
      o.key('l2_urgency_hook', 22, 9), // E
      o.key('l2_lookalike_domains', 2, 9), // W
      o.key('l2_attachments', 12, 16), // S
      o.key('l2_report_and_delete', 13, 10), // hub
      o.key('l2_never_asks_password', 3, 15), // SW
    ],
  };

  const logic: TiledObjectLayer = {
    type: 'objectgroup',
    name: 'logic',
    objects: [
      o.checkpoint('cp_h1', 11, 9), // hub
      o.checkpoint('cp_h2', 4, 15), // near exit
      o.trap('trap_h1', 12, 5, 2000), // N spoke
      o.trap('trap_h2', 7, 9, 1700), // W spoke
      o.door('door_h_exit', 'exit', 4, 16), // SW jetty
    ],
  };

  return buildRoomsMap({ cols: COLS, rows: ROWS, rooms: ROOMS, corridors: CORRIDORS }, { spawns, patrols, items, logic });
}
