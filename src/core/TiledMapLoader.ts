/**
 * Parses a Tiled JSON (.tmj) map into the engine-facing LevelBlueprint (GDD §23).
 * Pure data transform — no Phaser, no rendering — so it's fully Vitest-covered
 * independent of whatever tileset image ends up backing the visuals. This is
 * the exact contract every future level (M2 content pass onward) flows through;
 * only the *source* JSON changes once real Tiled files exist (currently a
 * hand-built fixture — see scenes/fixtures/testLevelTiledJson.ts).
 */

import { TILED_LAYERS, TILED_OBJECT_LAYERS, TILED_PROPS } from '@/config/tiledContract';
import { TILE_INDEX } from '@/utils/textureKeys';
import type {
  CheckpointBlueprint,
  DoorBlueprint,
  DoorKind,
  EnemySpawnBlueprint,
  KeyBlueprint,
  LevelBlueprint,
  PatrolBlueprint,
  SwitchBlueprint,
  SwitchKind,
  TiledMapJSON,
  TiledObject,
  TiledObjectLayer,
  TiledTileLayer,
  TrapBlueprint,
} from '@/types/tiled';

/** Top 3 bits of a Tiled gid encode flip flags — mask them off before mapping to a local tile id. */
const GID_FLIP_MASK = 0x1fffffff;

function propsToRecord(obj: TiledObject): Record<string, string | number | boolean> {
  const rec: Record<string, string | number | boolean> = {};
  for (const p of obj.properties ?? []) rec[p.name] = p.value;
  return rec;
}

function isTileLayer(layer: TiledMapJSON['layers'][number]): layer is TiledTileLayer {
  return layer.type === 'tilelayer';
}

function isObjectLayer(layer: TiledMapJSON['layers'][number]): layer is TiledObjectLayer {
  return layer.type === 'objectgroup';
}

function findTileLayer(map: TiledMapJSON, name: string): TiledTileLayer | undefined {
  return map.layers.find((l) => l.name === name && isTileLayer(l)) as TiledTileLayer | undefined;
}

function findObjectLayer(map: TiledMapJSON, name: string): TiledObjectLayer | undefined {
  return map.layers.find((l) => l.name === name && isObjectLayer(l)) as TiledObjectLayer | undefined;
}

/** Local tile ids (0-based, tileset-relative) whose `collides` custom property is true. */
function collidingLocalIds(map: TiledMapJSON): Set<number> {
  const ids = new Set<number>();
  for (const tileset of map.tilesets) {
    for (const tile of tileset.tiles ?? []) {
      const collides = tile.properties?.some((p) => p.name === TILED_PROPS.COLLIDES && p.value === true);
      if (collides) ids.add(tile.id);
    }
  }
  return ids;
}

function toGrid<T>(data: readonly T[], width: number, height: number): T[][] {
  const grid: T[][] = [];
  for (let r = 0; r < height; r++) grid.push(data.slice(r * width, r * width + width) as T[]);
  return grid;
}

function buildCollisionGrids(
  wallsLayer: TiledTileLayer,
  firstgid: number,
  collidingIds: Set<number>,
): { wallGrid: boolean[][]; renderGrid: number[][] } {
  const cols = wallsLayer.width;
  const rows = wallsLayer.height;
  const gidGrid = toGrid(wallsLayer.data, cols, rows);
  const wallGrid: boolean[][] = [];
  const renderGrid: number[][] = [];

  for (let r = 0; r < rows; r++) {
    const wallRow: boolean[] = [];
    const renderRow: number[] = [];
    for (let c = 0; c < cols; c++) {
      const gid = gidGrid[r]![c]! & GID_FLIP_MASK;
      const localId = gid === 0 ? -1 : gid - firstgid;
      const isWall = localId >= 0 && collidingIds.has(localId);
      wallRow.push(isWall);
      renderRow.push(isWall ? TILE_INDEX.WALL : TILE_INDEX.FLOOR);
    }
    wallGrid.push(wallRow);
    renderGrid.push(renderRow);
  }

  return { wallGrid, renderGrid };
}

function parseSpawns(layer: TiledObjectLayer | undefined): {
  playerSpawn: { x: number; y: number };
  enemySpawns: EnemySpawnBlueprint[];
} {
  let playerSpawn = { x: 0, y: 0 };
  const enemySpawns: EnemySpawnBlueprint[] = [];
  for (const obj of layer?.objects ?? []) {
    if (obj.type === 'player') {
      playerSpawn = { x: obj.x, y: obj.y };
    } else if (obj.type === 'enemy') {
      const { enemyType: _enemyType, patrolId: _patrolId, ...params } = propsToRecord(obj);
      const props = propsToRecord(obj);
      enemySpawns.push({
        id: obj.name || `enemy_${obj.id}`,
        enemyType: String(props.enemyType ?? 'patrol'),
        patrolId: props.patrolId ? String(props.patrolId) : undefined,
        x: obj.x,
        y: obj.y,
        params,
      });
    }
  }
  return { playerSpawn, enemySpawns };
}

function parsePatrols(layer: TiledObjectLayer | undefined): PatrolBlueprint[] {
  const patrols: PatrolBlueprint[] = [];
  for (const obj of layer?.objects ?? []) {
    if (!obj.polyline) continue;
    const props = propsToRecord(obj);
    patrols.push({
      id: obj.name || `patrol_${obj.id}`,
      loop: props.loop === true,
      waitMs: typeof props.waitMs === 'number' ? props.waitMs : 0,
      points: obj.polyline.map((p) => ({ x: obj.x + p.x, y: obj.y + p.y })),
    });
  }
  return patrols;
}

function parseItems(layer: TiledObjectLayer | undefined): KeyBlueprint[] {
  const keys: KeyBlueprint[] = [];
  for (const obj of layer?.objects ?? []) {
    if (obj.type !== 'key') continue; // artifacts land at M7 (§28) — parsed later when consumed
    const props = propsToRecord(obj);
    keys.push({ id: String(props.keyId ?? obj.name ?? `key_${obj.id}`), x: obj.x, y: obj.y });
  }
  return keys;
}

function parseLogic(layer: TiledObjectLayer | undefined): {
  checkpoints: CheckpointBlueprint[];
  switches: SwitchBlueprint[];
  doors: DoorBlueprint[];
  traps: TrapBlueprint[];
} {
  const checkpoints: CheckpointBlueprint[] = [];
  const switches: SwitchBlueprint[] = [];
  const doors: DoorBlueprint[] = [];
  const traps: TrapBlueprint[] = [];

  for (const obj of layer?.objects ?? []) {
    const props = propsToRecord(obj);
    const id = obj.name || `${obj.type}_${obj.id}`;

    switch (obj.type) {
      case 'checkpoint':
        checkpoints.push({ id, x: obj.x, y: obj.y });
        break;
      case 'switch': {
        const kind: SwitchKind = props.kind === 'timed' ? 'timed' : 'toggle';
        switches.push({ id, kind, targetDoorId: String(props.targetDoorId ?? ''), x: obj.x, y: obj.y });
        break;
      }
      case 'door': {
        const kind: DoorKind = props.kind === 'exit' ? 'exit' : 'internal';
        doors.push({ id, kind, x: obj.x, y: obj.y });
        break;
      }
      case 'trap': {
        const { trapType: _trapType, kind: _kind, targetDoorId: _targetDoorId, ...params } = props;
        traps.push({ id, trapType: String(props.trapType ?? 'unknown'), x: obj.x, y: obj.y, params });
        break;
      }
      default:
        break; // unknown object types are ignored, not fatal — forward-compatible with future content
    }
  }

  return { checkpoints, switches, doors, traps };
}

export function parseTiledMap(map: TiledMapJSON): LevelBlueprint {
  const wallsLayer = findTileLayer(map, TILED_LAYERS.WALLS);
  if (!wallsLayer) throw new Error(`Tiled map is missing the required "${TILED_LAYERS.WALLS}" layer`);

  const firstgid = map.tilesets[0]?.firstgid ?? 1;
  const { wallGrid, renderGrid } = buildCollisionGrids(wallsLayer, firstgid, collidingLocalIds(map));

  const { playerSpawn, enemySpawns } = parseSpawns(findObjectLayer(map, TILED_OBJECT_LAYERS.SPAWNS));
  const patrols = parsePatrols(findObjectLayer(map, TILED_OBJECT_LAYERS.PATROLS));
  const keys = parseItems(findObjectLayer(map, TILED_OBJECT_LAYERS.ITEMS));
  const { checkpoints, switches, doors, traps } = parseLogic(findObjectLayer(map, TILED_OBJECT_LAYERS.LOGIC));

  return {
    tileWidth: map.tilewidth,
    tileHeight: map.tileheight,
    cols: wallsLayer.width,
    rows: wallsLayer.height,
    renderGrid,
    wallGrid,
    playerSpawn,
    enemySpawns,
    patrols,
    keys,
    checkpoints,
    switches,
    doors,
    traps,
  };
}
