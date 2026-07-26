/**
 * Quiz Results panel (GDD §7.10, §12.3, §12.4). Pass → stars/score/time/
 * catches + Continue. Fail → recap + [Review Cards] [Retry Quiz] [Back to
 * Maze] (§12.4 — unlimited retries, no punishment). Replaces the M2
 * quiz-auto-pass stub now that a real QuizEngine exists.
 */

import type { QuizResult } from '@/core/QuizEngine';
import { quizConfig } from '@/config/quizConfig';

export interface QuizResultsActions {
  onContinue?: () => void;
  onRetry?: () => void;
  onReviewCards?: () => void;
  onBackToMaze?: () => void;
}

function starString(stars: 0 | 1 | 2 | 3): string {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

export function showQuizResults(
  result: QuizResult,
  stats: { timeMs: number; catches: number },
  actions: QuizResultsActions,
): void {
  const root = document.getElementById('ui-root');
  if (!root) return;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  const panel = document.createElement('div');
  panel.className = 'modal-panel';

  const heading = document.createElement('h2');
  heading.textContent = result.passed ? '🎉 Level cleared' : 'Quiz not passed yet';
  panel.appendChild(heading);

  if (result.passed) {
    const stars = document.createElement('p');
    stars.className = 'quiz-results-stars';
    stars.textContent = starString(result.stars);
    panel.appendChild(stars);
    if (result.perfect) {
      const perfect = document.createElement('p');
      perfect.className = 'modal-note-strong';
      perfect.textContent = 'Perfect!';
      panel.appendChild(perfect);
    }
  }

  const timeSec = Math.round(stats.timeMs / 1000);
  const summary = document.createElement('p');
  summary.className = 'modal-note';
  summary.textContent = `${result.correctCount}/${result.total} correct (${result.scorePct}%) · ${stats.catches} catch${stats.catches === 1 ? '' : 'es'} · ${timeSec}s`;
  panel.appendChild(summary);

  if (!result.passed) {
    const note = document.createElement('p');
    note.className = 'modal-note';
    note.textContent = `You need ${quizConfig.passPct}% to unlock the door. Retries are unlimited — review the cards, or just try again.`;
    panel.appendChild(note);
  }

  const addButton = (label: string, onClick?: () => void): void => {
    if (!onClick) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'modal-button';
    btn.textContent = label;
    btn.addEventListener('click', () => {
      overlay.remove();
      onClick();
    });
    panel.appendChild(btn);
  };

  if (result.passed) {
    addButton('Continue', actions.onContinue);
  } else {
    addButton('Review Cards', actions.onReviewCards);
    addButton('Retry Quiz', actions.onRetry);
    addButton('Back to Maze', actions.onBackToMaze);
  }

  overlay.appendChild(panel);
  root.appendChild(overlay);
}
