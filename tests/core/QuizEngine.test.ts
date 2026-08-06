import { describe, expect, it } from 'vitest';
import {
  applyHint,
  canUseHint,
  computeLifetimeAccuracy,
  createQuiz,
  isComplete,
  scoreQuiz,
  submitAnswer,
  type CreateQuizParams,
} from '@/core/QuizEngine';
import type { QuizQuestion } from '@/types/content';
import type { CollectedCard } from '@/types/save';

function mkQuestion(
  id: string,
  difficulty: 1 | 2 | 3,
  relatedKeyIds: string[],
  optionCount = 4,
): QuizQuestion {
  const options = Array.from({ length: optionCount }, (_, i) => ({
    id: `${id}_opt${i}`,
    text: { en: `Option ${i}`, hi: '', mr: '' },
    correct: i === 0,
  }));
  return {
    id,
    type: 'mcq',
    difficulty,
    relatedKeyIds,
    prompt: { en: `Prompt ${id}`, hi: '', mr: '' },
    options,
    feedback: { correct: { en: 'Right', hi: '', mr: '' }, wrong: { en: 'Wrong', hi: '', mr: '' } },
    imageId: null,
    hotspots: null,
    modes: null,
  };
}

/** Deterministic seeded RNG (mulberry32) so selection/shuffle tests are stable. */
function seededRng(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function basePool(): QuizQuestion[] {
  return [
    mkQuestion('q1', 1, ['key_1']),
    mkQuestion('q2', 1, ['key_2']),
    mkQuestion('q3', 2, ['key_1', 'key_2']),
    mkQuestion('q4', 2, ['key_3']),
    mkQuestion('q5', 3, ['key_3']),
    mkQuestion('q6', 3, ['key_1']),
  ];
}

function baseParams(overrides: Partial<CreateQuizParams> = {}): CreateQuizParams {
  return {
    levelId: 'test-room',
    pool: basePool(),
    count: 3,
    collectedKeyIds: ['key_1', 'key_2', 'key_3'],
    lifetimeAccuracy: null,
    hintPolicy: 'perQuestion',
    rng: seededRng(42),
    ...overrides,
  };
}

describe('createQuiz', () => {
  it('selects exactly `count` questions when the pool is large enough', () => {
    const session = createQuiz(baseParams());
    expect(session.questions).toHaveLength(3);
  });

  it('never selects the same question twice', () => {
    const session = createQuiz(baseParams({ count: 6 }));
    const ids = session.questions.map((q) => q.question.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('caps selection at pool size when count exceeds it', () => {
    const session = createQuiz(baseParams({ count: 100 }));
    expect(session.questions).toHaveLength(6);
  });

  it('stratifies: covers every collected key at least once when count allows it', () => {
    const session = createQuiz(baseParams({ count: 3, collectedKeyIds: ['key_1', 'key_2', 'key_3'] }));
    const covered = new Set(session.questions.flatMap((q) => q.question.relatedKeyIds));
    expect(covered.has('key_1')).toBe(true);
    expect(covered.has('key_2')).toBe(true);
    expect(covered.has('key_3')).toBe(true);
  });

  it('shuffles option order per question', () => {
    const session = createQuiz(baseParams());
    for (const sq of session.questions) {
      expect(new Set(sq.optionOrder)).toEqual(new Set(sq.question.options.map((o) => o.id)));
    }
  });

  it('orders questions with non-decreasing-ish difficulty overall (ramps easy to hard)', () => {
    const session = createQuiz(baseParams({ count: 6 }));
    const difficulties = session.questions.map((q) => q.question.difficulty);
    // Not strictly non-decreasing (ties are randomized) but the first should
    // never be harder than the last given a spread pool.
    expect(difficulties[0]).toBeLessThanOrEqual(difficulties[difficulties.length - 1]!);
  });

  it('produces an empty session gracefully when the pool is empty', () => {
    const session = createQuiz(baseParams({ pool: [], count: 5 }));
    expect(session.questions).toHaveLength(0);
  });

  it('is deterministic given the same seeded rng', () => {
    const a = createQuiz(baseParams({ rng: seededRng(7) }));
    const b = createQuiz(baseParams({ rng: seededRng(7) }));
    expect(a.questions.map((q) => q.question.id)).toEqual(b.questions.map((q) => q.question.id));
  });
});

describe('submitAnswer / isComplete', () => {
  it('records a correct answer', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const q = session.questions[0]!.question;
    const correctId = q.options.find((o) => o.correct)!.id;
    const next = submitAnswer(session, 0, correctId, 1000);
    expect(next.answers[0]!.correct).toBe(true);
    expect(isComplete(next)).toBe(true);
  });

  it('records a wrong answer', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const q = session.questions[0]!.question;
    const wrongId = q.options.find((o) => !o.correct)!.id;
    const next = submitAnswer(session, 0, wrongId, 1000);
    expect(next.answers[0]!.correct).toBe(false);
  });

  it('records a timeout (null selection) as wrong', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const next = submitAnswer(session, 0, null, 1000);
    expect(next.answers[0]!.correct).toBe(false);
    expect(next.answers[0]!.selectedOptionId).toBeNull();
  });

  it('is not complete until every question is answered', () => {
    const session = createQuiz(baseParams({ count: 2, pool: basePool() }));
    expect(isComplete(session)).toBe(false);
    const s1 = submitAnswer(session, 0, null, 1000);
    expect(isComplete(s1)).toBe(false);
    const s2 = submitAnswer(s1, 1, null, 1000);
    expect(isComplete(s2)).toBe(true);
  });
});

describe('hints', () => {
  it('canUseHint is true by default for a 4-option question under perQuestion policy', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])], hintPolicy: 'perQuestion' }));
    expect(canUseHint(session, 0)).toBe(true);
  });

  it('applyHint eliminates all but one wrong option', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const next = applyHint(session, 0, seededRng(1));
    const eliminated = next.eliminatedOptionsByQuestion[0]!;
    expect(eliminated).toHaveLength(2); // 4 options - 1 correct - 1 remaining wrong = 2 eliminated
    const q = session.questions[0]!.question;
    const correctId = q.options.find((o) => o.correct)!.id;
    expect(eliminated).not.toContain(correctId);
  });

  it('does nothing for a true/false-shaped question (only 1 wrong option)', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('tf1', 1, ['key_1'], 2)] }));
    expect(canUseHint(session, 0)).toBe(false);
    const next = applyHint(session, 0);
    expect(next).toBe(session); // unchanged
  });

  it('perQuiz policy allows exactly one hint across the whole quiz', () => {
    const session = createQuiz(baseParams({ count: 2, pool: basePool(), hintPolicy: 'perQuiz' }));
    expect(canUseHint(session, 0)).toBe(true);
    const afterFirst = applyHint(session, 0, seededRng(2));
    expect(afterFirst.hintsUsedTotal).toBe(1);
    expect(canUseHint(afterFirst, 1)).toBe(false);
  });

  it('perQuestion policy allows a fresh hint on every question', () => {
    const session = createQuiz(baseParams({ count: 2, pool: basePool(), hintPolicy: 'perQuestion' }));
    const afterFirst = applyHint(session, 0, seededRng(2));
    expect(canUseHint(afterFirst, 1)).toBe(true);
  });

  it('a used hint on a question cannot be used again', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const once = applyHint(session, 0, seededRng(3));
    expect(canUseHint(once, 0)).toBe(false);
    const twice = applyHint(once, 0, seededRng(4));
    expect(twice).toBe(once); // unchanged
  });

  it('hint usage is reflected in the answer record after submission', () => {
    const session = createQuiz(baseParams({ count: 1, pool: [mkQuestion('q1', 1, ['key_1'])] }));
    const hinted = applyHint(session, 0, seededRng(5));
    const q = hinted.questions[0]!.question;
    const correctId = q.options.find((o) => o.correct)!.id;
    const answered = submitAnswer(hinted, 0, correctId, 1000);
    expect(answered.answers[0]!.hintUsed).toBe(true);
  });
});

describe('scoreQuiz', () => {
  function sessionWithScore(correctCount: number, total: number, hintUsed = false): ReturnType<typeof createQuiz> {
    const pool = Array.from({ length: total }, (_, i) => mkQuestion(`q${i}`, 1, ['key_1']));
    let session = createQuiz(baseParams({ count: total, pool, collectedKeyIds: ['key_1'] }));
    session = { ...session, eliminatedOptionsByQuestion: hintUsed ? { 0: ['x'] } : {} };
    for (let i = 0; i < total; i++) {
      const q = session.questions[i]!.question;
      const optionId = i < correctCount ? q.options.find((o) => o.correct)!.id : q.options.find((o) => !o.correct)!.id;
      session = submitAnswer(session, i, optionId, 1000);
    }
    return session;
  }

  it('fails below passPct (70%)', () => {
    const session = sessionWithScore(1, 5); // 20%
    const result = scoreQuiz(session, 0);
    expect(result.passed).toBe(false);
    expect(result.stars).toBe(0);
  });

  it('passes at exactly 70% with 1 star', () => {
    const session = sessionWithScore(7, 10); // 70%
    const result = scoreQuiz(session, 0);
    expect(result.passed).toBe(true);
    expect(result.stars).toBe(1);
  });

  it('awards 2 stars at ≥85% with ≤1 catch', () => {
    const session = sessionWithScore(9, 10); // 90%
    const result = scoreQuiz(session, 1);
    expect(result.stars).toBe(2);
  });

  it('does not award 2 stars at ≥85% with >1 catch', () => {
    const session = sessionWithScore(9, 10);
    const result = scoreQuiz(session, 2);
    expect(result.stars).toBe(1);
  });

  it('awards 3 stars (perfect) at 100% with 0 catches and no hints', () => {
    const session = sessionWithScore(5, 5);
    const result = scoreQuiz(session, 0);
    expect(result.stars).toBe(3);
    expect(result.perfect).toBe(true);
  });

  it('caps at 2 stars if a hint was used even at 100%/0 catches', () => {
    const session = sessionWithScore(5, 5, true);
    const result = scoreQuiz(session, 0);
    expect(result.stars).toBe(2);
    expect(result.perfect).toBe(false);
  });

  it('does not award 3 stars at 100% with catches', () => {
    const session = sessionWithScore(5, 5);
    const result = scoreQuiz(session, 1);
    expect(result.stars).toBe(2);
  });

  it('reports correctCount/total/scorePct accurately', () => {
    const session = sessionWithScore(3, 4); // 75%
    const result = scoreQuiz(session, 0);
    expect(result.correctCount).toBe(3);
    expect(result.total).toBe(4);
    expect(result.scorePct).toBe(75);
  });
});

describe('computeLifetimeAccuracy', () => {
  function card(right: number, wrong: number): CollectedCard {
    return { at: 0, views: 1, accuracy: { right, wrong }, lastReviewedAt: null };
  }

  it('returns null when there is no quiz history', () => {
    expect(computeLifetimeAccuracy({ key_1: card(0, 0) })).toBeNull();
  });

  it('returns null for an empty collected map', () => {
    expect(computeLifetimeAccuracy({})).toBeNull();
  });

  it('aggregates right/wrong across every collected card', () => {
    const result = computeLifetimeAccuracy({ key_1: card(8, 2), key_2: card(1, 1) });
    expect(result).toBeCloseTo(9 / 12, 5);
  });

  it('returns 1 when every answer was correct', () => {
    expect(computeLifetimeAccuracy({ key_1: card(5, 0) })).toBe(1);
  });

  it('returns 0 when every answer was wrong', () => {
    expect(computeLifetimeAccuracy({ key_1: card(0, 5) })).toBe(0);
  });
});

describe('mode-restricted questions', () => {
  const guidedOnly = { ...mkQuestion('g1', 1, ['k1']), modes: ['guided'] as ('guided' | 'explorer')[] };
  const explorerOnly = { ...mkQuestion('e1', 1, ['k1']), modes: ['explorer'] as ('guided' | 'explorer')[] };
  const shared = mkQuestion('s1', 1, ['k1']);
  const pool = [guidedOnly, explorerOnly, shared];

  const idsFor = (mode: 'guided' | 'explorer'): string[] =>
    createQuiz({
      levelId: 'l',
      pool,
      count: 3,
      collectedKeyIds: ['k1'],
      lifetimeAccuracy: null,
      hintPolicy: 'perQuiz',
      mode,
      rng: seededRng(1),
    }).questions.map((q) => q.question.id);

  it('excludes questions not tagged for the current mode', () => {
    expect(idsFor('guided')).not.toContain('e1');
    expect(idsFor('explorer')).not.toContain('g1');
  });

  it('keeps untagged questions in every mode', () => {
    expect(idsFor('guided')).toContain('s1');
    expect(idsFor('explorer')).toContain('s1');
  });

  it('uses the whole pool when no mode is given', () => {
    const ids = createQuiz({
      levelId: 'l',
      pool,
      count: 3,
      collectedKeyIds: ['k1'],
      lifetimeAccuracy: null,
      hintPolicy: 'perQuiz',
      rng: seededRng(1),
    }).questions.map((q) => q.question.id);
    expect(ids).toHaveLength(3);
  });
});
