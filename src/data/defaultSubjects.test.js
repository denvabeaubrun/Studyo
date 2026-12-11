import { describe, expect, it } from 'vitest';
import { getDefaultSubjects, isSampleSet } from './defaultSubjects';

describe('sample sets', () => {
  it('marks the two built-in Biology sets as samples', () => {
    const biology = getDefaultSubjects()[0].classes[0];
    for (const set of biology.sets) {
      expect(isSampleSet(1, 11, set.id)).toBe(true);
    }
  });

  it('does not mark a set with the same id in another class', () => {
    expect(isSampleSet(1, 12, 111)).toBe(false);
    expect(isSampleSet(2, 11, 111)).toBe(false);
  });

  it('does not mark a new set added to Biology', () => {
    expect(isSampleSet(1, 11, 113)).toBe(false);
  });

  it('starts every sample card unmastered', () => {
    const cards = getDefaultSubjects().flatMap(s => s.classes).flatMap(c => c.sets).flatMap(s => s.cards);
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every(c => c.mastered === false)).toBe(true);
  });
});
