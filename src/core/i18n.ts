/**
 * UI-chrome localisation (GDD §21.13).
 *
 * Two separate translation surfaces exist and they work differently on purpose:
 *   - **Content** (cards, questions, level names) ships inside the data files as
 *     `{en, hi, mr}` blocks and is read via `localize()` in types/content.ts.
 *   - **UI chrome** (buttons, headings, labels) lives here, keyed, in
 *     `data/i18n/*.json`.
 *
 * `en` is imported as the source of truth and *types the key set*, so a missing
 * or misspelled key is a compile error rather than a blank button. Other locales
 * are `Partial`, which is what lets translation land file-by-file: any key not
 * yet translated falls back to English instead of rendering empty.
 *
 * Phaser-free — this is plain data plus a store read, so it stays usable from
 * both DOM components and (if ever needed) tests.
 */

import en from '@/data/i18n/en.json';
import hi from '@/data/i18n/hi.json';
import mr from '@/data/i18n/mr.json';
import { store } from '@/core/services';
import type { Locale } from '@/types/save';

export type UiKey = keyof typeof en;

const CATALOGS: Readonly<Record<Locale, Partial<Record<UiKey, string>>>> = Object.freeze({
  en,
  hi: hi as Partial<Record<UiKey, string>>,
  mr: mr as Partial<Record<UiKey, string>>,
});

export function currentLocale(): Locale {
  return store.getState().save.settings.locale;
}

/**
 * Locales that render digits in Devanagari (०१२…) rather than Latin (012…).
 *
 * Off by default even for Hindi and Marathi: modern Indian usage is
 * overwhelmingly Latin digits — prices, phone numbers, OTPs and UPI amounts are
 * all written that way — so Devanagari numerals can read as *less* familiar to
 * the Tier-2 audience this game targets, which is the opposite of the goal.
 * Flip a locale to `true` here to switch its UI numbers over; it's the single
 * switch for the whole game.
 */
const LOCALE_DIGITS: Readonly<Record<Locale, boolean>> = Object.freeze({
  en: false,
  hi: false,
  mr: false,
});

const DIGIT_FORMATTERS = new Map<Locale, Intl.NumberFormat>();

/**
 * Renders a number in the current locale's numbering system.
 *
 * Only ever applied to numbers the UI *computes* (scores, counters, XP, timers).
 * Numerals written inside authored content are left exactly as typed, because
 * there they are often identifiers rather than quantities — the 1930 cybercrime
 * helpline has to stay dialable, and "123456" has to stay recognisable as the
 * weak password it is.
 */
export function formatNumber(value: number): string {
  const locale = currentLocale();
  if (!LOCALE_DIGITS[locale]) return String(value);
  let formatter = DIGIT_FORMATTERS.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(`${locale}-u-nu-deva`, { useGrouping: false });
    DIGIT_FORMATTERS.set(locale, formatter);
  }
  return formatter.format(value);
}

/**
 * Looks up a key that isn't known at compile time — content-derived values such
 * as a card's `topic` slug. Falls back to the supplied text (usually the raw
 * slug) so new content never renders blank.
 */
export function tOptional(key: string, fallback: string): string {
  const locale = currentLocale();
  const catalog = CATALOGS[locale] as Record<string, string | undefined>;
  const source = en as Record<string, string | undefined>;
  return catalog[key] || source[key] || fallback;
}

/**
 * Looks up a UI string, substituting `{placeholder}` tokens.
 *
 * Placeholders are named rather than positional because word order differs
 * between English and Devanagari languages — a translator has to be free to
 * move them, which `{level}` allows and `%s` does not.
 */
export function t(key: UiKey, vars?: Record<string, string | number>): string {
  const locale = currentLocale();
  const template = CATALOGS[locale][key] || en[key];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = vars[name];
    if (value === undefined) return whole;
    // Numbers get the locale's numbering system; strings (star runs, level
    // names, pre-formatted fragments) pass through untouched.
    return typeof value === 'number' ? formatNumber(value) : value;
  });
}

/** Translation coverage per locale — surfaced by tests, and handy for content triage. */
export function translationCoverage(): Record<Locale, { translated: number; total: number }> {
  const keys = Object.keys(en) as UiKey[];
  const out = {} as Record<Locale, { translated: number; total: number }>;
  for (const [locale, catalog] of Object.entries(CATALOGS) as [Locale, Partial<Record<UiKey, string>>][]) {
    out[locale] = { translated: keys.filter((k) => Boolean(catalog[k])).length, total: keys.length };
  }
  return out;
}
