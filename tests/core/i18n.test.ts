import { describe, expect, it } from 'vitest';
import en from '@/data/i18n/en.json';
import hi from '@/data/i18n/hi.json';
import mr from '@/data/i18n/mr.json';
import { LOCALES, LOCALE_LABELS, type Locale } from '@/types/save';
import { localize } from '@/types/content';

const CATALOGS: Record<string, Record<string, string>> = { hi, mr };

/** `{name}` tokens a template expects. */
function placeholders(text: string): Set<string> {
  return new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]!));
}

describe('i18n catalogs', () => {
  it('declares a label for every supported locale', () => {
    for (const locale of LOCALES) expect(LOCALE_LABELS[locale]).toBeTruthy();
  });

  it('has no keys in a translation that are missing from en', () => {
    // `en` is the source of truth and types `UiKey` — a stray key elsewhere is
    // dead weight that will never be looked up.
    const enKeys = new Set(Object.keys(en));
    for (const [locale, catalog] of Object.entries(CATALOGS)) {
      for (const key of Object.keys(catalog)) {
        expect(enKeys.has(key), `${locale} has unknown key "${key}"`).toBe(true);
      }
    }
  });

  it('keeps placeholder tokens identical to en in every translation', () => {
    // The failure this guards: a translator drops `{total}` and the string
    // silently renders "3 /  collected" with no error anywhere.
    const source = en as Record<string, string>;
    for (const [locale, catalog] of Object.entries(CATALOGS)) {
      for (const [key, translated] of Object.entries(catalog)) {
        const expected = placeholders(source[key] ?? '');
        const actual = placeholders(translated);
        expect([...actual].sort(), `${locale}."${key}" placeholders`).toEqual([...expected].sort());
      }
    }
  });

  it('has no empty translation strings (omit the key instead, so it falls back)', () => {
    for (const [locale, catalog] of Object.entries(CATALOGS)) {
      for (const [key, value] of Object.entries(catalog)) {
        expect(value.trim().length, `${locale}."${key}" is empty`).toBeGreaterThan(0);
      }
    }
  });
});

describe('content localize()', () => {
  const text = { en: 'English', hi: 'हिन्दी', mr: 'मराठी' };

  it('returns the requested locale when translated', () => {
    for (const locale of LOCALES) expect(localize(text, locale)).toBe(text[locale]);
  });

  it('falls back to en for an untranslated locale', () => {
    const partial = { en: 'English', hi: '', mr: '' };
    for (const locale of ['hi', 'mr'] as Locale[]) expect(localize(partial, locale)).toBe('English');
  });

  it('falls back per-field, not per-file', () => {
    // A half-translated card must show translated fields and English for the rest.
    const halfDone = { en: 'English', hi: 'हिन्दी', mr: '' };
    expect(localize(halfDone, 'hi')).toBe('हिन्दी');
    expect(localize(halfDone, 'mr')).toBe('English');
  });
});
