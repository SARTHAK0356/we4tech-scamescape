/**
 * Door Quiz screen (GDD §12.2–§12.7). One question at a time: progress pips,
 * optional timer, instant feedback (correct/wrong + "why" + review-card
 * deep-link), one hint per the session's policy, then Next.
 *
 * The 5 GDD question "types" (mcq/tf/scenario/image/spot) share one render
 * path here: structurally they're all "pick from `options`" — image adds an
 * illustration slot, scenario/tf are just longer/shorter prompts. True
 * tap-anywhere hotspot interaction for "Spot the Scam" needs real artifact
 * mockup art and a schema that decouples hotspots from options; deferred
 * until that content actually exists (see docs/REVIEW-LATER.md) — for now
 * spot-type questions render as an options list like everything else.
 */

import { applyHint, canUseHint, isComplete, scoreQuiz, submitAnswer, type QuizSession } from '@/core/QuizEngine';
import { contentService } from '@/core/ContentService';
import { store } from '@/core/services';
import { localize } from '@/types/content';
import type { Settings } from '@/types/save';
import { showKnowledgeCardModal } from '@/ui/components/KnowledgeCardModal';
import { playSfx } from '@/audio/Sfx';
import { t } from '@/core/i18n';

export interface QuizScreenConfig {
  /** null disables the countdown (Settings → quiz timer off, GDD §12.2). */
  timerSec: number | null;
  locale: Settings['locale'];
  catchCount: number;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export function showQuizScreen(
  initialSession: QuizSession,
  config: QuizScreenConfig,
  onFinished: (result: ReturnType<typeof scoreQuiz>, session: QuizSession) => void,
): void {
  const root = document.getElementById('ui-root');
  if (!root) return;

  let session = initialSession;
  let index = 0;
  let answered = false;
  let timerHandle: ReturnType<typeof setInterval> | null = null;
  let timerRemaining = config.timerSec;
  let timerEl: HTMLElement | null = null;

  const overlay = el('div', 'modal-overlay');
  const panel = el('div', 'modal-panel quiz-panel');
  overlay.appendChild(panel);
  root.appendChild(overlay);

  function clearTimer(): void {
    if (timerHandle !== null) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  /** Starts (or restarts) the per-question countdown. Only called on init and question advance — never from render(), so hint-triggered re-renders don't reset it. */
  function startTimer(): void {
    clearTimer();
    timerRemaining = config.timerSec;
    if (config.timerSec === null) return;
    timerHandle = setInterval(() => {
      timerRemaining = (timerRemaining ?? 1) - 1;
      if (timerEl) timerEl.textContent = t('quiz.timer', { seconds: timerRemaining ?? 0 });
      if ((timerRemaining ?? 0) <= 0) submit(null);
    }, 1000);
  }

  function finish(): void {
    clearTimer();
    overlay.remove();
    const result = scoreQuiz(session, config.catchCount);
    onFinished(result, session);
  }

  function submit(selectedOptionId: string | null): void {
    if (answered) return;
    answered = true;
    clearTimer();
    session = submitAnswer(session, index, selectedOptionId, Date.now());
    // Covers a timeout too — `submit(null)` records it as a wrong answer (§12.2).
    playSfx(session.answers[index]?.correct ? 'correctAnswer' : 'wrongAnswer');
    render();
  }

  function next(): void {
    if (isComplete(session)) {
      finish();
      return;
    }
    index += 1;
    answered = false;
    render();
    startTimer();
  }

  function render(): void {
    panel.replaceChildren();
    const total = session.questions.length;
    const sq = session.questions[index];
    if (!sq) {
      finish();
      return;
    }

    panel.appendChild(renderPips(total, index));
    if (config.timerSec !== null && !answered) {
      timerEl = el('div', 'quiz-timer');
      timerEl.textContent = t('quiz.timer', { seconds: timerRemaining ?? 0 });
      panel.appendChild(timerEl);
    } else {
      timerEl = null;
    }

    const { question } = sq;
    if (question.imageId) {
      const illustration = el('div', 'card-illustration');
      illustration.textContent = '🖼';
      panel.appendChild(illustration);
    }

    const prompt = el('p', 'quiz-prompt');
    prompt.textContent = localize(question.prompt, config.locale);
    panel.appendChild(prompt);

    const eliminated = new Set(session.eliminatedOptionsByQuestion[index] ?? []);
    const optionsWrap = el('div', 'quiz-options');
    for (const optionId of sq.optionOrder) {
      const option = question.options.find((o) => o.id === optionId);
      if (!option) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = localize(option.text, config.locale);
      const isEliminated = eliminated.has(optionId);
      if (isEliminated) btn.classList.add('quiz-option--eliminated');

      if (answered) {
        const record = session.answers[index];
        if (option.correct) btn.classList.add('quiz-option--correct');
        else if (record?.selectedOptionId === optionId) btn.classList.add('quiz-option--wrong');
        btn.disabled = true;
      } else {
        btn.disabled = isEliminated;
        btn.addEventListener('click', () => submit(optionId));
      }
      optionsWrap.appendChild(btn);
    }
    panel.appendChild(optionsWrap);

    if (!answered && canUseHint(session, index)) {
      const hintBtn = el('button', 'modal-button quiz-hint-button') as HTMLButtonElement;
      hintBtn.type = 'button';
      hintBtn.textContent = t('quiz.hint');
      hintBtn.addEventListener('click', () => {
        session = applyHint(session, index);
        render();
      });
      panel.appendChild(hintBtn);
    }

    if (answered) {
      const record = session.answers[index]!;
      const feedback = el('div', record.correct ? 'quiz-feedback quiz-feedback--correct' : 'quiz-feedback quiz-feedback--wrong');
      feedback.textContent = localize(record.correct ? question.feedback.correct : question.feedback.wrong, config.locale);
      panel.appendChild(feedback);

      const reviewKeyId = question.relatedKeyIds[0];
      if (reviewKeyId) {
        const reviewBtn = el('button', 'modal-button quiz-review-button') as HTMLButtonElement;
        reviewBtn.type = 'button';
        reviewBtn.textContent = t('quiz.reviewCard');
        reviewBtn.addEventListener('click', () => {
          const entry = contentService.getCard(reviewKeyId);
          if (entry) {
            showKnowledgeCardModal(entry, config.locale, () => {
              store.dispatch({ type: 'CARD_REVIEWED', keyId: reviewKeyId, at: Date.now() });
            });
          }
        });
        panel.appendChild(reviewBtn);
      }

      const nextBtn = el('button', 'modal-button') as HTMLButtonElement;
      nextBtn.type = 'button';
      nextBtn.textContent = isComplete(session) ? t('quiz.seeResults') : t('quiz.next');
      nextBtn.addEventListener('click', next);
      panel.appendChild(nextBtn);
    }
  }

  function renderPips(total: number, current: number): HTMLElement {
    const wrap = el('div', 'quiz-pips');
    for (let i = 0; i < total; i++) {
      const pip = el('span', i <= current ? 'quiz-pip quiz-pip--active' : 'quiz-pip');
      wrap.appendChild(pip);
    }
    return wrap;
  }

  render();
  startTimer();
}
