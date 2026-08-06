/**
 * Pure quiz engine (GDD §12) — selection, adaptive difficulty, option
 * shuffling, hints, scoring. Zero Phaser imports; mirrors the `GameState`/
 * `EnemyFSM` pure-reducer pattern (`submitAnswer`/`applyHint` take a session,
 * return a new session). DOM glue (`ui/components/QuizScreen.ts`) owns the
 * timer, rendering, and feedback UI.
 */

import { quizConfig } from '@/config/quizConfig';
import { shuffle } from '@/utils/random';
import type { QuizQuestion } from '@/types/content';
import type { CollectedCard } from '@/types/save';
import type { Mode } from '@/types/save';

export interface QuizSessionQuestion {
  question: QuizQuestion;
  /** Option ids in render order — correctness is tracked by id, never by index (§12.5). */
  optionOrder: string[];
}

export interface QuizAnswerRecord {
  questionId: string;
  selectedOptionId: string | null;
  correct: boolean;
  hintUsed: boolean;
  answeredAt: number;
}

export interface QuizSession {
  levelId: string;
  questions: QuizSessionQuestion[];
  /** Keyed by question index — sparse until answered. */
  answers: Record<number, QuizAnswerRecord>;
  hintPolicy: 'perQuestion' | 'perQuiz';
  hintsUsedTotal: number;
  /** Question index → option ids eliminated by a 50/50 hint. */
  eliminatedOptionsByQuestion: Record<number, string[]>;
}

export interface CreateQuizParams {
  levelId: string;
  pool: readonly QuizQuestion[];
  count: number;
  /** Keys collected so far this level — stratification tries ≥1 question per key (§12.5). */
  collectedKeyIds: readonly string[];
  /** Player's rolling lifetime accuracy (0–1), or null with no history yet — biases difficulty (§12.6). */
  lifetimeAccuracy: number | null;
  hintPolicy: 'perQuestion' | 'perQuiz';
  /**
   * Drops questions whose `modes` excludes this run. A handful of rules genuinely
   * differ per mode (checkpoints exist only in Guided; Explorer drops your keys
   * when caught), so asking a Guided-only question in Explorer would mark the
   * *correct* real-world answer wrong. Omit to use the whole pool.
   */
  mode?: Mode;
  /** Injectable for deterministic tests; defaults to Math.random. */
  rng?: () => number;
}

export interface QuizResult {
  total: number;
  correctCount: number;
  scorePct: number;
  passed: boolean;
  stars: 0 | 1 | 2 | 3;
  perfect: boolean;
  anyHintUsed: boolean;
}

function difficultyWeight(difficulty: number, lifetimeAccuracy: number | null): number {
  if (lifetimeAccuracy === null) return quizConfig.neutralWeight;
  if (lifetimeAccuracy >= quizConfig.accuracyBand.high) {
    return difficulty >= 2 ? quizConfig.difficultyBiasWeight : quizConfig.neutralWeight;
  }
  if (lifetimeAccuracy <= quizConfig.accuracyBand.low) {
    return difficulty <= 2 ? quizConfig.difficultyBiasWeight : quizConfig.neutralWeight;
  }
  return quizConfig.neutralWeight;
}

function pickWeighted<T>(items: readonly T[], weightFn: (item: T) => number, rng: () => number): T {
  const total = items.reduce((sum, item) => sum + weightFn(item), 0);
  let roll = rng() * total;
  for (const item of items) {
    roll -= weightFn(item);
    if (roll <= 0) return item;
  }
  return items[items.length - 1]!;
}

/**
 * Selects `count` questions: stratified (≥1 per collected key where the pool
 * allows it), fills the rest via accuracy-band-weighted random sampling, then
 * orders the final set so difficulty ramps easy→hard across the quiz (§12.6)
 * — a difficulty-ascending stable sort over a pre-shuffle, so same-difficulty
 * ties stay randomized rather than following pool order.
 */
export function createQuiz(params: CreateQuizParams): QuizSession {
  const { levelId, count, collectedKeyIds, lifetimeAccuracy, hintPolicy, mode, rng = Math.random } = params;
  const pool = mode ? params.pool.filter((q) => !q.modes || q.modes.includes(mode)) : params.pool;
  const n = Math.min(count, pool.length);
  const weight = (q: QuizQuestion): number => difficultyWeight(q.difficulty, lifetimeAccuracy);

  const selected: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  for (const keyId of shuffle(collectedKeyIds, rng)) {
    if (selected.length >= n) break;
    const candidates = pool.filter((q) => !usedIds.has(q.id) && q.relatedKeyIds.includes(keyId));
    if (candidates.length === 0) continue;
    const chosen = pickWeighted(candidates, weight, rng);
    selected.push(chosen);
    usedIds.add(chosen.id);
  }

  while (selected.length < n) {
    const remaining = pool.filter((q) => !usedIds.has(q.id));
    if (remaining.length === 0) break;
    const chosen = pickWeighted(remaining, weight, rng);
    selected.push(chosen);
    usedIds.add(chosen.id);
  }

  const ordered = shuffle(selected, rng)
    .map((q, i) => ({ q, i }))
    .sort((a, b) => a.q.difficulty - b.q.difficulty || a.i - b.i)
    .map((x) => x.q);

  const questions: QuizSessionQuestion[] = ordered.map((question) => ({
    question,
    optionOrder: shuffle(
      question.options.map((o) => o.id),
      rng,
    ),
  }));

  return { levelId, questions, answers: {}, hintPolicy, hintsUsedTotal: 0, eliminatedOptionsByQuestion: {} };
}

export function submitAnswer(
  session: QuizSession,
  questionIndex: number,
  selectedOptionId: string | null,
  answeredAt: number,
): QuizSession {
  const sq = session.questions[questionIndex];
  if (!sq) return session;
  const correctOption = sq.question.options.find((o) => o.correct);
  const record: QuizAnswerRecord = {
    questionId: sq.question.id,
    selectedOptionId,
    correct: selectedOptionId !== null && selectedOptionId === correctOption?.id,
    hintUsed: session.eliminatedOptionsByQuestion[questionIndex] !== undefined,
    answeredAt,
  };
  return { ...session, answers: { ...session.answers, [questionIndex]: record } };
}

export function isComplete(session: QuizSession): boolean {
  return Object.keys(session.answers).length === session.questions.length;
}

/** True/False and other 2-option questions have nothing left to eliminate, so hints are naturally unavailable there. */
export function canUseHint(session: QuizSession, questionIndex: number): boolean {
  if (session.eliminatedOptionsByQuestion[questionIndex]) return false;
  const sq = session.questions[questionIndex];
  if (!sq || sq.question.options.filter((o) => !o.correct).length < 2) return false;
  return session.hintPolicy === 'perQuiz' ? session.hintsUsedTotal === 0 : true;
}

/** 50/50 hint (§12.7): eliminates all but one wrong option. Using it caps the question below ★★★ (via `hintUsed`). */
export function applyHint(session: QuizSession, questionIndex: number, rng: () => number = Math.random): QuizSession {
  if (!canUseHint(session, questionIndex)) return session;
  const sq = session.questions[questionIndex]!;
  const wrongIds = sq.question.options.filter((o) => !o.correct).map((o) => o.id);
  const toEliminate = shuffle(wrongIds, rng).slice(0, wrongIds.length - 1);
  return {
    ...session,
    hintsUsedTotal: session.hintsUsedTotal + 1,
    eliminatedOptionsByQuestion: { ...session.eliminatedOptionsByQuestion, [questionIndex]: toEliminate },
  };
}

export function scoreQuiz(session: QuizSession, catchCount: number): QuizResult {
  const total = session.questions.length;
  const answers = Object.values(session.answers);
  const correctCount = answers.filter((a) => a.correct).length;
  const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const anyHintUsed = answers.some((a) => a.hintUsed);
  const passed = scorePct >= quizConfig.passPct;

  let stars: 0 | 1 | 2 | 3 = passed ? 1 : 0;
  if (scorePct >= quizConfig.twoStar.minPct && catchCount <= quizConfig.twoStar.maxCatches) stars = 2;
  const perfectEligible = scorePct >= quizConfig.threeStar.minPct && catchCount <= quizConfig.threeStar.maxCatches;
  if (perfectEligible && !(quizConfig.perfectRequiresHintFree && anyHintUsed)) stars = 3;

  return { total, correctCount, scorePct, passed, stars, perfect: stars === 3, anyHintUsed };
}

/** Rolling lifetime accuracy (0–1) across every collected card's quiz history, or null with no attempts yet. */
export function computeLifetimeAccuracy(collected: Record<string, CollectedCard>): number | null {
  let right = 0;
  let wrong = 0;
  for (const card of Object.values(collected)) {
    right += card.accuracy.right;
    wrong += card.accuracy.wrong;
  }
  const total = right + wrong;
  return total === 0 ? null : right / total;
}
