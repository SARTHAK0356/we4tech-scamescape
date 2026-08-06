import { describe, expect, it } from 'vitest';
import { contentService } from '@/core/ContentService';
import { localize } from '@/types/content';

describe('ContentService', () => {
  it('loads the seed test-room knowledge cards', () => {
    const all = contentService.listAllCards();
    expect(all.length).toBeGreaterThanOrEqual(3);
    const ids = all.map((c) => c.keyId);
    expect(ids).toEqual(expect.arrayContaining(['key_1', 'key_2', 'key_3']));
  });

  it('getCard returns the full entry for a known keyId', () => {
    const entry = contentService.getCard('key_1');
    expect(entry).toBeDefined();
    expect(entry!.levelId).toBe('test-room');
    expect(entry!.topic).toBe('phishing-basics');
    expect(localize(entry!.card.title, 'en')).toBe('Check the Real Email Address');
  });

  it('getCard returns undefined for an unknown keyId', () => {
    expect(contentService.getCard('does_not_exist')).toBeUndefined();
  });

  it('listCardsForLevel scopes to one level, in authoring order', () => {
    const cards = contentService.listCardsForLevel('test-room');
    expect(cards.map((c) => c.keyId)).toEqual(['key_1', 'key_2', 'key_3']);
  });

  it('listCardsForLevel returns nothing for an unknown level', () => {
    expect(contentService.listCardsForLevel('no-such-level')).toEqual([]);
  });

  it('resolves a real level name, not the raw levelId', () => {
    const entry = contentService.getCard('key_2')!;
    expect(entry.levelName).toBe('Training Room');
  });
});

describe('localize', () => {
  it('prefers hi when present and locale is hi', () => {
    expect(localize({ en: 'Hello', hi: 'नमस्ते', mr: '' }, 'hi')).toBe('नमस्ते');
  });

  it('falls back to en when hi is empty', () => {
    expect(localize({ en: 'Hello', hi: '', mr: '' }, 'hi')).toBe('Hello');
  });

  it('always uses en when locale is en', () => {
    expect(localize({ en: 'Hello', hi: 'नमस्ते', mr: '' }, 'en')).toBe('Hello');
  });
});
