import { describe, expect, it } from 'vitest';
import {
  addQuizScore, bestQuizPercent, cleanEditedCards, deleteClass, deleteSet,
  deleteSubject, percent, QUIZ_HISTORY_LIMIT, updateClass, updateSet, updateSubject,
} from './studyData';
import { getDefaultSubjects } from '../data/defaultSubjects';

describe('editing helpers', () => {
  it('renames a subject without changing the original', () => {
    const before = getDefaultSubjects();
    const after = updateSubject(before, 2, s => ({ ...s, name: 'Mathematics' }));
    expect(after.find(s => s.id === 2).name).toBe('Mathematics');
    expect(before.find(s => s.id === 2).name).toBe('Math');
  });

  it('deletes a subject', () => {
    expect(deleteSubject(getDefaultSubjects(), 2).map(s => s.id)).not.toContain(2);
  });

  it('renames and deletes a class inside its subject only', () => {
    const renamed = updateClass(getDefaultSubjects(), 1, 12, c => ({ ...c, name: 'Chem' }));
    expect(renamed[0].classes.find(c => c.id === 12).name).toBe('Chem');
    const deleted = deleteClass(getDefaultSubjects(), 1, 12);
    expect(deleted[0].classes.map(c => c.id)).not.toContain(12);
    expect(deleted[1]).toEqual(getDefaultSubjects()[1]);
  });

  it('changes and deletes a set', () => {
    const renamed = updateSet(getDefaultSubjects(), 1, 11, 111, s => ({ ...s, title: 'Cells' }));
    expect(renamed[0].classes[0].sets[0].title).toBe('Cells');
    const deleted = deleteSet(getDefaultSubjects(), 1, 11, 111);
    expect(deleted[0].classes[0].sets.map(s => s.id)).toEqual([112]);
  });
});

describe('quiz history', () => {
  it('keeps only the most recent tries', () => {
    let set = { id: 1, title: 'x', cards: [] };
    for (let i = 0; i < QUIZ_HISTORY_LIMIT + 2; i++) set = addQuizScore(set, { score: i, total: 10, date: 'd' });
    expect(set.quizHistory).toHaveLength(QUIZ_HISTORY_LIMIT);
    expect(set.quizHistory.at(-1).score).toBe(QUIZ_HISTORY_LIMIT + 1);
  });

  it('works out percent and best percent', () => {
    expect(percent(3, 4)).toBe(75);
    expect(percent(0, 0)).toBe(0);
    expect(bestQuizPercent({ quizHistory: [{ score: 1, total: 4 }, { score: 3, total: 4 }] })).toBe(75);
    expect(bestQuizPercent({})).toBeNull();
  });
});

describe('cleanEditedCards', () => {
  it('trims text and drops cards with an empty side', () => {
    const { cards, dropped } = cleanEditedCards([
      { id: 1, front: ' Atom ', back: ' Smallest unit ', mastered: false },
      { id: 2, front: '', back: 'No front', mastered: false },
      { id: 3, front: 'No back', back: '   ', mastered: false },
    ]);
    expect(cards).toEqual([{ id: 1, front: 'Atom', back: 'Smallest unit', mastered: false }]);
    expect(dropped).toBe(2);
  });
});
