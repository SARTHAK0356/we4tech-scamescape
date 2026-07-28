/**
 * Registry mapping a `levelId` to its Tiled-JSON-shaped map builder. The one
 * place `GameScene` needs to change once real `.tmj` files (from an
 * installed Tiled editor) replace these hand-built fixtures — see
 * docs/REVIEW-LATER.md.
 */

import { buildTestTiledMap } from '@/scenes/fixtures/testLevelTiledJson';
import { buildTutorialTiledMap } from '@/scenes/fixtures/tutorialTiledJson';
import { buildLevel1TiledMap } from '@/scenes/fixtures/level1TiledJson';
import { buildLevel2TiledMap } from '@/scenes/fixtures/level2TiledJson';
import { buildLevel3TiledMap } from '@/scenes/fixtures/level3TiledJson';
import type { TiledMapJSON } from '@/types/tiled';

const LEVEL_MAP_BUILDERS: Record<string, () => TiledMapJSON> = {
  'test-room': buildTestTiledMap,
  tutorial: buildTutorialTiledMap,
  level1: buildLevel1TiledMap,
  level2: buildLevel2TiledMap,
  level3: buildLevel3TiledMap,
};

export function getLevelTiledMap(levelId: string): TiledMapJSON {
  const builder = LEVEL_MAP_BUILDERS[levelId];
  if (!builder) throw new Error(`No Tiled map fixture registered for levelId "${levelId}"`);
  return builder();
}
