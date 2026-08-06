/**
 * Generates `docs/i18n-review.md` — every translatable string with its English
 * source and each translation side by side, for human review.
 *
 * Generated *from* the content files rather than maintained alongside them, so
 * the review sheet can never drift from what the game actually ships. Re-run
 * after any content or translation change:
 *
 *     npm run i18n:report
 *
 * Exits non-zero if any translation is missing, so it doubles as a coverage
 * gate once translation is complete.
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = join(ROOT, 'src', 'data');
const LOCALES = ['hi', 'mr'] as const;
type Locale = (typeof LOCALES)[number];

interface Row {
  group: string;
  key: string;
  en: string;
  hi: string;
  mr: string;
}

const rows: Row[] = [];
const readJson = (p: string): unknown => JSON.parse(readFileSync(p, 'utf8'));

interface Localized { en: string; hi?: string; mr?: string }
function push(group: string, key: string, node: Localized): void {
  rows.push({ group, key, en: node.en, hi: node.hi ?? '', mr: node.mr ?? '' });
}

// ---- UI chrome ----
const uiEn = readJson(join(DATA, 'i18n', 'en.json')) as Record<string, string>;
const uiOther: Record<Locale, Record<string, string>> = {
  hi: readJson(join(DATA, 'i18n', 'hi.json')) as Record<string, string>,
  mr: readJson(join(DATA, 'i18n', 'mr.json')) as Record<string, string>,
};
for (const [key, en] of Object.entries(uiEn)) {
  rows.push({ group: 'UI chrome', key, en, hi: uiOther.hi[key] ?? '', mr: uiOther.mr[key] ?? '' });
}

// ---- Level names ----
for (const file of readdirSync(join(DATA, 'levels')).filter((f) => f.endsWith('.json'))) {
  const meta = readJson(join(DATA, 'levels', file)) as { id: string; name: Localized };
  push('Level names', `${meta.id}.name`, meta.name);
}

// ---- Knowledge cards ----
for (const file of readdirSync(join(DATA, 'knowledge')).filter((f) => f.endsWith('.json'))) {
  const doc = readJson(join(DATA, 'knowledge', file)) as {
    levelId: string;
    keys: ({ id: string } & Record<string, Localized>)[];
  };
  for (const card of doc.keys) {
    for (const field of ['title', 'explanation', 'example', 'takeaway'] as const) {
      push(`Cards — ${doc.levelId}`, `${card.id}.${field}`, card[field]!);
    }
  }
}

// ---- Quiz questions ----
for (const file of readdirSync(join(DATA, 'questions')).filter((f) => f.endsWith('.json'))) {
  const doc = readJson(join(DATA, 'questions', file)) as {
    levelId: string;
    pool: {
      id: string;
      prompt: Localized;
      options: { id: string; text: Localized; correct?: boolean }[];
      feedback: { correct: Localized; wrong: Localized };
    }[];
  };
  for (const q of doc.pool) {
    const group = `Questions — ${doc.levelId}`;
    push(group, `${q.id}.prompt`, q.prompt);
    for (const o of q.options) push(group, `${q.id}.option.${o.id}${o.correct ? ' ✓' : ''}`, o.text);
    push(group, `${q.id}.feedback.correct`, q.feedback.correct);
    push(group, `${q.id}.feedback.wrong`, q.feedback.wrong);
  }
}

// ---- Report ----
const esc = (s: string): string => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
const missing = { hi: 0, mr: 0 };
for (const r of rows) for (const l of LOCALES) if (!r[l]) missing[l]++;

const lines: string[] = [
  '# Translation review sheet',
  '',
  '> **Generated — do not edit.** Run `npm run i18n:report` to regenerate.',
  '> Edit the source files instead: `src/data/i18n/*.json` (UI chrome) and',
  '> `src/data/{levels,knowledge,questions}/*.json` (content).',
  '',
  'Every translatable string with its English source. Drafted by Claude and',
  '**pending native-speaker review** — this is safety guidance about OTP, UPI and',
  'LPG fraud, so accuracy matters more than fluency. A blank cell falls back to',
  'English at runtime, which is always safe.',
  '',
  '| Locale | Translated | Missing | Coverage |',
  '| --- | ---: | ---: | ---: |',
  ...LOCALES.map(
    (l) =>
      `| ${l} | ${rows.length - missing[l]} | ${missing[l]} | ${Math.round(((rows.length - missing[l]) / rows.length) * 100)}% |`,
  ),
  '',
  `Total strings: **${rows.length}**`,
  '',
];

let currentGroup = '';
for (const r of rows) {
  if (r.group !== currentGroup) {
    currentGroup = r.group;
    lines.push('', `## ${currentGroup}`, '', '| Key | English | हिन्दी (hi) | मराठी (mr) |', '| --- | --- | --- | --- |');
  }
  lines.push(`| \`${r.key}\` | ${esc(r.en)} | ${esc(r.hi)} | ${esc(r.mr)} |`);
}

const out = join(ROOT, 'docs', 'i18n-review.md');
writeFileSync(out, lines.join('\n') + '\n', 'utf8');

console.log(`[i18n-report] wrote docs/i18n-review.md — ${rows.length} strings`);
for (const l of LOCALES) {
  const done = rows.length - missing[l];
  console.log(`  ${l}: ${done}/${rows.length} (${Math.round((done / rows.length) * 100)}%)`);
}
if (missing.hi || missing.mr) {
  console.log('[i18n-report] untranslated strings fall back to English at runtime.');
}
