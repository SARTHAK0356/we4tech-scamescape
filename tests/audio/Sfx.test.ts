import { describe, it, expect, beforeEach } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SFX_ASSETS, playSfx, registerSfxManager, resetSfxForTests, type SfxName } from '@/audio/Sfx';
import { store } from '@/core/services';

interface PlayCall {
  key: string;
  volume: number | undefined;
}

function fakeManager(calls: PlayCall[]): Parameters<typeof registerSfxManager>[0] {
  return {
    play(key: string, extra?: { volume?: number }) {
      calls.push({ key, volume: extra?.volume });
      return true;
    },
  } as unknown as Parameters<typeof registerSfxManager>[0];
}

function setSfxVol(sfxVol: number): void {
  store.dispatch({ type: 'SETTING_CHANGED', patch: { sfxVol }, at: 0 });
}

describe('Sfx', () => {
  beforeEach(() => {
    resetSfxForTests();
    setSfxVol(1);
  });

  it('ships a real audio file for every declared effect', () => {
    for (const [name, asset] of Object.entries(SFX_ASSETS)) {
      const path = fileURLToPath(new URL(`../../public/${asset.url}`, import.meta.url));
      expect(existsSync(path), `${name} → ${asset.url}`).toBe(true);
    }
  });

  it('triggers every declared effect from somewhere in src', () => {
    // An effect nobody calls is a silent asset — the state all five original
    // files sat in before they were wired. Declaring one is only half the job.
    const srcDir = fileURLToPath(new URL('../../src', import.meta.url));
    const sources = readdirSync(srcDir, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.ts'))
      .map((file) => readFileSync(`${srcDir}/${file}`, 'utf8'))
      .join('\n');
    const triggered = new Set([...sources.matchAll(/playSfx\(\s*'([a-zA-Z]+)'/g)].map((m) => m[1]));
    // Also count the ternary form: playSfx(cond ? 'a' : 'b').
    for (const match of sources.matchAll(/playSfx\([^)]*?'([a-zA-Z]+)'\s*:\s*'([a-zA-Z]+)'/g)) {
      triggered.add(match[1]);
      triggered.add(match[2]);
    }

    for (const name of Object.keys(SFX_ASSETS)) {
      expect(triggered.has(name), `${name} is declared but never played`).toBe(true);
    }
  });

  it('gives every effect a distinct load key', () => {
    const keys = Object.values(SFX_ASSETS).map((a) => a.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('does nothing before the sound manager is registered', () => {
    expect(() => playSfx('uiClick')).not.toThrow();
  });

  it('plays the mapped key at the saved sfx volume', () => {
    const calls: PlayCall[] = [];
    registerSfxManager(fakeManager(calls));
    setSfxVol(0.5);

    playSfx('keyCollected');

    expect(calls).toEqual([{ key: SFX_ASSETS.keyCollected.key, volume: 0.5 }]);
  });

  it('stays silent when the player has muted sfx', () => {
    const calls: PlayCall[] = [];
    registerSfxManager(fakeManager(calls));
    setSfxVol(0);

    for (const name of Object.keys(SFX_ASSETS) as SfxName[]) playSfx(name);

    expect(calls).toEqual([]);
  });
});
