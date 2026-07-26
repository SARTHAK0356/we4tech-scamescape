import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { gameConfig } from '@/config/gameConfig';
import { SaveService, type StorageAdapter } from '@/core/SaveService';
import { createDefaultSave } from '@/types/save';

class MemoryStorage implements StorageAdapter {
  map = new Map<string, string>();
  get(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  set(key: string, value: string): void {
    this.map.set(key, value);
  }
  remove(key: string): void {
    this.map.delete(key);
  }
}

describe('SaveService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('load() returns a fresh default save when storage is empty', () => {
    const svc = new SaveService(new MemoryStorage());
    const { save, recovered } = svc.load();
    expect(recovered).toBe(false);
    expect(save.schemaVersion).toBe(1);
    expect(save.profile.title).toBe('Rookie');
  });

  it('round-trips a persisted save', () => {
    const storage = new MemoryStorage();
    const svc = new SaveService(storage, 250);
    const save = createDefaultSave(123);
    save.profile.xp = 740;

    svc.persist(save);
    vi.advanceTimersByTime(250);

    const { save: loaded, recovered } = new SaveService(storage).load();
    expect(recovered).toBe(false);
    expect(loaded.profile.xp).toBe(740);
    expect(loaded.createdAt).toBe(123);
  });

  it('debounces rapid persists into one write', () => {
    const storage = new MemoryStorage();
    const setSpy = vi.spyOn(storage, 'set');
    const svc = new SaveService(storage, 250);

    svc.persist(createDefaultSave(1));
    svc.persist(createDefaultSave(2));
    svc.persist(createDefaultSave(3));
    vi.advanceTimersByTime(250);

    expect(setSpy).toHaveBeenCalledTimes(1);
    expect(new SaveService(storage).load().save.createdAt).toBe(3);
  });

  it('flush() writes pending data immediately', () => {
    const storage = new MemoryStorage();
    const svc = new SaveService(storage, 250);
    svc.persist(createDefaultSave(42));
    svc.flush(); // no timer advance
    expect(new SaveService(storage).load().save.createdAt).toBe(42);
  });

  it('corrupt JSON → backup written, fresh save, recovered flag (GDD §26)', () => {
    const storage = new MemoryStorage();
    storage.set(gameConfig.storage.save, '{not valid json!');
    const { save, recovered } = new SaveService(storage).load();
    expect(recovered).toBe(true);
    expect(save.profile.xp).toBe(0);
    expect(storage.get(gameConfig.storage.saveBackup)).toBe('{not valid json!');
  });

  it('unknown schemaVersion → treated as corrupt, backed up', () => {
    const storage = new MemoryStorage();
    storage.set(gameConfig.storage.save, JSON.stringify({ schemaVersion: 99 }));
    const { recovered } = new SaveService(storage).load();
    expect(recovered).toBe(true);
    expect(storage.get(gameConfig.storage.saveBackup)).toContain('99');
  });
});
