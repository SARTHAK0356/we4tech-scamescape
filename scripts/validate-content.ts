/**
 * Content validator (GDD §21.11, §30) — run via `npm run validate` and in
 * pre-commit/CI. Node-side (tsx), so it reads JSON via `fs` directly rather
 * than Vite's `import.meta.glob` (that's browser/build-pipeline only — see
 * `core/ContentService.ts` for the runtime-side loader). Zod schemas are
 * shared between both from `src/types/content.ts` — one source of truth.
 *
 * Checks:
 *  - manifest.json + every level/knowledge/questions JSON parses against its zod schema
 *  - every level in the manifest has a levels/, knowledge/, and questions/ file, with matching `id`/`levelId`
 *  - every question's `relatedKeyIds` reference a keyId that exists in that level's knowledge file
 *  - each level's question pool is ≥ 2.5× its `quiz.count` (enough variety to avoid repeats)
 *  - each level's knowledge `keys.length` matches its level-meta `keyCount`
 *  - no duplicate keyIds across the whole content set (Library indexes globally by keyId)
 *  - warns (non-fatal) on knowledge/questions/levels files that exist on disk but aren't in the manifest
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  knowledgeFileSchema,
  levelMetaSchema,
  manifestSchema,
  questionsFileSchema,
} from '../src/types/content';

const DATA_DIR = join(process.cwd(), 'src', 'data');

const errors: string[] = [];
const warnings: string[] = [];

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf-8'));
}

function jsonFilesIn(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.json'));
}

function main(): void {
  if (!existsSync(DATA_DIR)) {
    console.log('[validate-content] src/data/ does not exist yet — nothing to validate.');
    return;
  }

  const manifestPath = join(DATA_DIR, 'manifest.json');
  if (!existsSync(manifestPath)) {
    errors.push('src/data/manifest.json is missing.');
    report();
    return;
  }

  const manifestResult = manifestSchema.safeParse(readJson(manifestPath));
  if (!manifestResult.success) {
    errors.push(`manifest.json failed schema validation: ${manifestResult.error.message}`);
    report();
    return;
  }
  const { levels: levelIds } = manifestResult.data;

  const seenKeyIds = new Map<string, string>(); // keyId -> first levelId that defined it

  for (const levelId of levelIds) {
    const levelPath = join(DATA_DIR, 'levels', `${levelId}.json`);
    const knowledgePath = join(DATA_DIR, 'knowledge', `${levelId}.json`);
    const questionsPath = join(DATA_DIR, 'questions', `${levelId}.json`);

    if (!existsSync(levelPath)) errors.push(`${levelId}: missing levels/${levelId}.json`);
    if (!existsSync(knowledgePath)) errors.push(`${levelId}: missing knowledge/${levelId}.json`);
    if (!existsSync(questionsPath)) errors.push(`${levelId}: missing questions/${levelId}.json`);
    if (!existsSync(levelPath) || !existsSync(knowledgePath) || !existsSync(questionsPath)) continue;

    const levelResult = levelMetaSchema.safeParse(readJson(levelPath));
    const knowledgeResult = knowledgeFileSchema.safeParse(readJson(knowledgePath));
    const questionsResult = questionsFileSchema.safeParse(readJson(questionsPath));

    if (!levelResult.success) errors.push(`${levelId}: levels/${levelId}.json — ${levelResult.error.message}`);
    if (!knowledgeResult.success) errors.push(`${levelId}: knowledge/${levelId}.json — ${knowledgeResult.error.message}`);
    if (!questionsResult.success) errors.push(`${levelId}: questions/${levelId}.json — ${questionsResult.error.message}`);
    if (!levelResult.success || !knowledgeResult.success || !questionsResult.success) continue;

    const level = levelResult.data;
    const knowledge = knowledgeResult.data;
    const questions = questionsResult.data;

    if (level.id !== levelId) errors.push(`${levelId}: levels/${levelId}.json has id "${level.id}", expected "${levelId}"`);
    if (knowledge.levelId !== levelId) {
      errors.push(`${levelId}: knowledge/${levelId}.json has levelId "${knowledge.levelId}", expected "${levelId}"`);
    }
    if (questions.levelId !== levelId) {
      errors.push(`${levelId}: questions/${levelId}.json has levelId "${questions.levelId}", expected "${levelId}"`);
    }

    if (knowledge.keys.length !== level.keyCount) {
      errors.push(
        `${levelId}: level meta keyCount=${level.keyCount} but knowledge file has ${knowledge.keys.length} keys`,
      );
    }

    const keyIdsInLevel = new Set(knowledge.keys.map((k) => k.id));
    for (const key of knowledge.keys) {
      const firstSeenIn = seenKeyIds.get(key.id);
      if (firstSeenIn) errors.push(`duplicate keyId "${key.id}" in ${levelId} (already defined in ${firstSeenIn})`);
      else seenKeyIds.set(key.id, levelId);
    }

    for (const question of questions.pool) {
      for (const keyId of question.relatedKeyIds) {
        if (!keyIdsInLevel.has(keyId)) {
          errors.push(`${levelId}: question "${question.id}" references unknown keyId "${keyId}"`);
        }
      }
    }

    const minPool = Math.ceil(level.quiz.count * 2.5);
    if (questions.pool.length < minPool) {
      errors.push(
        `${levelId}: question pool has ${questions.pool.length} questions, needs ≥${minPool} (2.5× quiz.count=${level.quiz.count})`,
      );
    }
  }

  for (const dir of ['levels', 'knowledge', 'questions'] as const) {
    for (const file of jsonFilesIn(join(DATA_DIR, dir))) {
      const id = file.replace(/\.json$/, '');
      if (!levelIds.includes(id)) warnings.push(`${dir}/${file} exists but "${id}" is not listed in manifest.json`);
    }
  }

  report();
}

function report(): void {
  for (const w of warnings) console.warn(`[validate-content] WARN: ${w}`);
  for (const e of errors) console.error(`[validate-content] ERROR: ${e}`);
  if (errors.length > 0) {
    console.error(`[validate-content] ${errors.length} error(s), ${warnings.length} warning(s) — failing.`);
    process.exit(1);
  }
  console.log(`[validate-content] OK — ${warnings.length} warning(s).`);
}

main();
