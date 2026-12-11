import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_POD_COLOR, findPodColor, loadPodColor, POD_COLOR_KEY, POD_COLORS, savePodColor } from './podColors';

function fakeStorage() {
  const data = {};
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}

afterEach(() => vi.unstubAllGlobals());

describe('pod colors', () => {
  it('has unique ids and hex values', () => {
    expect(new Set(POD_COLORS.map(c => c.id)).size).toBe(POD_COLORS.length);
    for (const c of POD_COLORS) expect(c.value).toMatch(/^#[0-9A-F]{6}$/i);
  });

  it('falls back to blue for an unknown id', () => {
    expect(findPodColor('neon').id).toBe(DEFAULT_POD_COLOR);
    expect(findPodColor(null).id).toBe(DEFAULT_POD_COLOR);
  });

  it('saves and loads a choice', () => {
    vi.stubGlobal('localStorage', fakeStorage());
    savePodColor('pink');
    expect(localStorage.getItem(POD_COLOR_KEY)).toBe('pink');
    expect(loadPodColor()).toBe('pink');
  });

  it('ignores a damaged saved value', () => {
    vi.stubGlobal('localStorage', fakeStorage());
    localStorage.setItem(POD_COLOR_KEY, '<script>');
    expect(loadPodColor()).toBe(DEFAULT_POD_COLOR);
  });

  it('uses blue when storage is blocked', () => {
    vi.stubGlobal('localStorage', { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } });
    expect(loadPodColor()).toBe(DEFAULT_POD_COLOR);
    expect(() => savePodColor('green')).not.toThrow();
  });
});
