import { describe, expect, it } from 'vitest';
import { allClasses, nextId } from './ids';
import { getDefaultSubjects } from '../data/defaultSubjects';

describe('nextId', () => {
  it('starts at 1 for an empty or missing list', () => {
    expect(nextId([])).toBe(1);
    expect(nextId(undefined)).toBe(1);
  });

  it('is one more than the biggest id', () => {
    expect(nextId([{ id: 3 }, { id: 10 }, { id: 7 }])).toBe(11);
  });

  it('ignores ids that are not numbers', () => {
    expect(nextId([{ id: 'abc' }, { id: 4 }, {}])).toBe(5);
  });

  it('never repeats an id already in the starting data', () => {
    const subjects = getDefaultSubjects();
    const subjectIds = subjects.map(s => s.id);
    expect(subjectIds).not.toContain(nextId(subjects));
    const classIds = allClasses(subjects).map(c => c.id);
    expect(classIds).not.toContain(nextId(allClasses(subjects)));
  });
});
