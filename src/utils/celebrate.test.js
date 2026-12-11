import { describe, expect, it } from 'vitest';
import { deckResult, isSetMastered, justMasteredSet, quizResult } from './celebrate';

const card = (mastered) => ({ id: Math.random(), front: 'a', back: 'b', mastered });

describe('isSetMastered', () => {
  it('is true only when every card is mastered', () => {
    expect(isSetMastered([card(true), card(true)])).toBe(true);
    expect(isSetMastered([card(true), card(false)])).toBe(false);
  });

  it('is false for an empty or missing set', () => {
    expect(isSetMastered([])).toBe(false);
    expect(isSetMastered(undefined)).toBe(false);
  });
});

describe('justMasteredSet', () => {
  it('fires on the mark that masters the last card', () => {
    expect(justMasteredSet([card(true), card(false)], [card(true), card(true)])).toBe(true);
  });

  it('does not fire again for a set that was already mastered', () => {
    expect(justMasteredSet([card(true)], [card(true)])).toBe(false);
  });

  it('does not fire while cards are still being learned', () => {
    expect(justMasteredSet([card(false), card(false)], [card(true), card(false)])).toBe(false);
  });
});

describe('quizResult', () => {
  it('celebrates a perfect score', () => {
    expect(quizResult(5, 5)).toMatchObject({ level: 'perfect', confetti: true });
  });

  it('celebrates 80% and above', () => {
    expect(quizResult(4, 5)).toMatchObject({ level: 'great', confetti: true });
  });

  it('encourages without confetti below 80%', () => {
    expect(quizResult(3, 5)).toMatchObject({ level: 'good', confetti: false });
    expect(quizResult(1, 5)).toMatchObject({ level: 'keep', confetti: false });
  });

  it('handles a quiz with no questions', () => {
    expect(quizResult(0, 0)).toMatchObject({ confetti: false });
  });
});

describe('deckResult', () => {
  it('celebrates a fully mastered set', () => {
    expect(deckResult([card(true), card(true)])).toMatchObject({ title: 'Set mastered!', confetti: true });
  });

  it('counts mastered and still-learning cards', () => {
    const result = deckResult([card(true), card(false), card(false)]);
    expect(result.confetti).toBe(false);
    expect(result.message).toContain('1 mastered, 2 still learning');
  });
});
