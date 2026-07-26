/**
 * Quiz tuning (GDD §12.3, §12.6) — not per-mode (that's `config/difficulty.ts`'s
 * `quiz.timerSec`/`hintPolicy`); these are the scoring/selection constants
 * that apply identically regardless of Guided/Explorer.
 */

export const quizConfig = Object.freeze({
  /** Score % required to unlock the door (§12.3). */
  passPct: 70,
  /** ★★ requires this % and at most this many maze catches. */
  twoStar: Object.freeze({ minPct: 85, maxCatches: 1 }),
  /** ★★★ ("Perfect Quiz") requires this % and at most this many catches. */
  threeStar: Object.freeze({ minPct: 100, maxCatches: 0 }),
  /** Using any hint caps the quiz below ★★★, regardless of score (§12.7). */
  perfectRequiresHintFree: true,
  /** Rolling lifetime accuracy thresholds that bias question-difficulty selection (§12.6). */
  accuracyBand: Object.freeze({ high: 0.85, low: 0.6 }),
  /** Selection weight multiplier applied to difficulties favored by the current accuracy band. */
  difficultyBiasWeight: 2,
  neutralWeight: 1,
  /** Matches `scripts/validate-content.ts`'s pool-size check (§12.5). */
  poolRatioMin: 2.5,
});
