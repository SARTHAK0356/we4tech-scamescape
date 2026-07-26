/**
 * Loads and validates content JSON (GDD §21.11, §25) into an in-memory index
 * for the Knowledge Card modal and Library screen. Zero Phaser imports.
 *
 * Uses Vite's `import.meta.glob(..., { eager: true })` to bundle `data/`
 * JSON at build time — no fetch, no loading state, works identically in the
 * browser and under Vitest (which shares Vite's transform pipeline). This is
 * the browser-side *defensive* validation layer (bad data degrades
 * gracefully — a malformed card is dropped and logged, never a crash); the
 * *authoritative* check that fails the build/CI is `scripts/validate-content.ts`.
 */

import {
  knowledgeFileSchema,
  levelMetaSchema,
  questionsFileSchema,
  type KnowledgeCard,
  type KnowledgeFile,
  type LevelMeta,
  type QuizQuestion,
} from '@/types/content';

export interface CardEntry {
  keyId: string;
  levelId: string;
  levelName: string;
  topic: string;
  card: KnowledgeCard;
}

const knowledgeModules = import.meta.glob('/src/data/knowledge/*.json', { eager: true }) as Record<
  string,
  { default: unknown }
>;
const levelModules = import.meta.glob('/src/data/levels/*.json', { eager: true }) as Record<
  string,
  { default: unknown }
>;
const questionModules = import.meta.glob('/src/data/questions/*.json', { eager: true }) as Record<
  string,
  { default: unknown }
>;

function parseLevelMetas(): Map<string, LevelMeta> {
  const metas = new Map<string, LevelMeta>();
  for (const [path, mod] of Object.entries(levelModules)) {
    const result = levelMetaSchema.safeParse(mod.default);
    if (!result.success) {
      console.error(`[ContentService] invalid level meta at ${path}:`, result.error.message);
      continue;
    }
    metas.set(result.data.id, result.data);
  }
  return metas;
}

function parseKnowledgeFiles(): KnowledgeFile[] {
  const files: KnowledgeFile[] = [];
  for (const [path, mod] of Object.entries(knowledgeModules)) {
    const result = knowledgeFileSchema.safeParse(mod.default);
    if (!result.success) {
      console.error(`[ContentService] invalid knowledge file at ${path}:`, result.error.message);
      continue;
    }
    files.push(result.data);
  }
  return files;
}

function parseQuestionPools(): Map<string, QuizQuestion[]> {
  const pools = new Map<string, QuizQuestion[]>();
  for (const [path, mod] of Object.entries(questionModules)) {
    const result = questionsFileSchema.safeParse(mod.default);
    if (!result.success) {
      console.error(`[ContentService] invalid questions file at ${path}:`, result.error.message);
      continue;
    }
    pools.set(result.data.levelId, result.data.pool);
  }
  return pools;
}

class ContentService {
  private readonly cardsByKeyId = new Map<string, CardEntry>();
  private readonly allCards: CardEntry[] = [];
  private readonly levelMetas: Map<string, LevelMeta>;
  private readonly questionPools: Map<string, QuizQuestion[]>;

  constructor() {
    this.levelMetas = parseLevelMetas();
    this.questionPools = parseQuestionPools();
    for (const file of parseKnowledgeFiles()) {
      const levelName = this.levelMetas.get(file.levelId)?.name.en ?? file.levelId;
      for (const card of file.keys) {
        const entry: CardEntry = { keyId: card.id, levelId: file.levelId, levelName, topic: file.topic, card };
        this.cardsByKeyId.set(card.id, entry);
        this.allCards.push(entry);
      }
    }
    this.allCards.sort((a, b) => a.card.order - b.card.order);
  }

  getCard(keyId: string): CardEntry | undefined {
    return this.cardsByKeyId.get(keyId);
  }

  /** Every authored card across every level, sorted by authoring order — the Library's full pool (locked + unlocked). */
  listAllCards(): readonly CardEntry[] {
    return this.allCards;
  }

  /** Cards belonging to one level, in authoring order — used for the pause menu's "This level's cards". */
  listCardsForLevel(levelId: string): CardEntry[] {
    return this.allCards.filter((c) => c.levelId === levelId);
  }

  getLevelMeta(levelId: string): LevelMeta | undefined {
    return this.levelMetas.get(levelId);
  }

  /** Full authored question pool for a level — `QuizEngine.createQuiz` selects `count` from this. */
  getQuestionPool(levelId: string): readonly QuizQuestion[] {
    return this.questionPools.get(levelId) ?? [];
  }
}

export const contentService = new ContentService();
