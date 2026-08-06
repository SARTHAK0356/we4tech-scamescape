/**
 * Content data schemas (GDD §25.1–25.3) — zod-validated at both runtime
 * (core/ContentService.ts, defensive) and build/CI time
 * (scripts/validate-content.ts, authoritative). Every field with player-facing
 * text carries an {en, hi} locale block from day one (GDD §21.13); `hi` may be
 * an empty string and falls back to `en` at render time (see `localize()`).
 */

import { z } from 'zod';
import type { Locale } from '@/types/save';

/**
 * `en` is required; every other locale defaults to an empty string, so content
 * can be translated file-by-file without ever producing an invalid or unplayable
 * build — untranslated fields simply render in English.
 */
export const localizedStringSchema = z.object({
  en: z.string().min(1),
  hi: z.string().default(''),
  mr: z.string().default(''),
});
export type LocalizedString = z.infer<typeof localizedStringSchema>;

/**
 * Falls back to `en` for any locale with no translation for this string
 * (GDD §21.13) — the one place every content-locale read should go through.
 */
export function localize(text: LocalizedString, locale: Locale): string {
  return text[locale] || text.en;
}

// ---------- Knowledge (GDD §11, §25.1) ----------

export const knowledgeCardSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().positive(),
  illustrationId: z.string().min(1),
  title: localizedStringSchema,
  explanation: localizedStringSchema,
  example: localizedStringSchema,
  takeaway: localizedStringSchema,
});
export type KnowledgeCard = z.infer<typeof knowledgeCardSchema>;

export const knowledgeFileSchema = z.object({
  levelId: z.string().min(1),
  topic: z.string().min(1),
  keys: z.array(knowledgeCardSchema).min(1),
});
export type KnowledgeFile = z.infer<typeof knowledgeFileSchema>;

// ---------- Quiz questions (GDD §12.1, §25.2) — schema lands now, QuizEngine consumes at M5 ----------

export const quizQuestionTypeSchema = z.enum(['mcq', 'tf', 'scenario', 'image', 'spot']);

export const quizOptionSchema = z.object({
  id: z.string().min(1),
  text: localizedStringSchema,
  correct: z.boolean().optional(),
});

export const quizHotspotSchema = z.object({
  x: z.number(),
  y: z.number(),
  w: z.number(),
  h: z.number(),
  label: z.string(),
});

export const quizQuestionSchema = z.object({
  id: z.string().min(1),
  type: quizQuestionTypeSchema,
  difficulty: z.number().int().min(1).max(3),
  relatedKeyIds: z.array(z.string().min(1)).min(1),
  prompt: localizedStringSchema,
  options: z.array(quizOptionSchema).min(2),
  feedback: z.object({ correct: localizedStringSchema, wrong: localizedStringSchema }),
  imageId: z.string().nullable().default(null),
  hotspots: z.array(quizHotspotSchema).nullable().default(null),
  /**
   * Restricts a question to specific difficulty modes. Omitted (the default)
   * means it applies to both.
   *
   * Needed because a few rules genuinely differ per mode: Guided keeps
   * checkpoints and keeps your keys when caught, Explorer has neither. A single
   * question about respawning or losing keys therefore has *different correct
   * answers* per mode, and teaching the wrong one is worse than not asking.
   */
  modes: z.array(z.enum(['guided', 'explorer'])).nullable().default(null),
});
export type QuizQuestion = z.infer<typeof quizQuestionSchema>;

export const questionsFileSchema = z.object({
  levelId: z.string().min(1),
  pool: z.array(quizQuestionSchema).min(1),
});
export type QuestionsFile = z.infer<typeof questionsFileSchema>;

// ---------- Level meta (GDD §25.3) — patrol geometry lives in Tiled; this is behavior params ----------

export const levelEnemyMetaSchema = z.object({
  spawnId: z.string().min(1),
  type: z.string().min(1),
  patrolId: z.string().optional(),
  waitMs: z.number().optional(),
  sweepDegPerSec: z.number().optional(),
  arcDeg: z.number().optional(),
});

export const levelMetaSchema = z.object({
  id: z.string().min(1),
  index: z.number().int().nonnegative(),
  name: localizedStringSchema,
  topic: z.string().min(1),
  tilemap: z.string().min(1),
  musicKey: z.string().min(1),
  paletteId: z.string().min(1),
  keyCount: z.number().int().positive(),
  artifactId: z.string().nullable().default(null),
  quiz: z.object({ count: z.number().int().positive(), passPct: z.number().min(0).max(100) }),
  enemies: z.array(levelEnemyMetaSchema).default([]),
  modeOverrides: z
    .object({
      explorer: z
        .object({
          extraEnemies: z.array(z.string()).optional(),
          extraTraps: z.array(z.string()).optional(),
        })
        .optional(),
    })
    .optional(),
});
export type LevelMeta = z.infer<typeof levelMetaSchema>;

// ---------- Manifest ----------

export const manifestSchema = z.object({
  levels: z.array(z.string().min(1)).min(1),
});
export type Manifest = z.infer<typeof manifestSchema>;
