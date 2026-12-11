// studyData.js
//
// Small helpers that change the study data (subjects -> classes -> sets -> cards)
// and return a new copy. They never change the data they're given, so React
// notices the update and the helpers are easy to test. App.jsx uses them for
// editing, deleting, and saving quiz scores.

const mapIf = (list, id, change) => list.map(item => (item.id === id ? change(item) : item));

// Changes one subject: change(subject) returns the new subject.
export function updateSubject(subjects, subjectId, change) {
  return mapIf(subjects, subjectId, change);
}

export function deleteSubject(subjects, subjectId) {
  return subjects.filter(s => s.id !== subjectId);
}

// Changes one class inside a subject.
export function updateClass(subjects, subjectId, classId, change) {
  return updateSubject(subjects, subjectId, s => ({ ...s, classes: mapIf(s.classes, classId, change) }));
}

export function deleteClass(subjects, subjectId, classId) {
  return updateSubject(subjects, subjectId, s => ({ ...s, classes: s.classes.filter(c => c.id !== classId) }));
}

// Changes one set inside a class.
export function updateSet(subjects, subjectId, classId, setId, change) {
  return updateClass(subjects, subjectId, classId, c => ({ ...c, sets: mapIf(c.sets, setId, change) }));
}

export function deleteSet(subjects, subjectId, classId, setId) {
  return updateClass(subjects, subjectId, classId, c => ({ ...c, sets: c.sets.filter(s => s.id !== setId) }));
}

// How many quiz tries each set remembers.
export const QUIZ_HISTORY_LIMIT = 5;

// Adds a quiz try to a set, keeping only the most recent ones.
export function addQuizScore(set, { score, total, date }) {
  const history = [...(set.quizHistory || []), { score, total, date }];
  return { ...set, quizHistory: history.slice(-QUIZ_HISTORY_LIMIT) };
}

// Score as a whole percent, e.g. 3 of 4 -> 75.
export const percent = (score, total) => (total > 0 ? Math.round((score / total) * 100) : 0);

// Best percent across a set's quiz tries, or null if it has none.
export function bestQuizPercent(set) {
  const tries = set.quizHistory || [];
  if (!tries.length) return null;
  return Math.max(...tries.map(t => percent(t.score, t.total)));
}

// Cleans up cards from the editor: trims text, drops cards with an empty side.
// Returns { cards, dropped } so the editor can say how many were removed.
export function cleanEditedCards(cards) {
  const kept = cards
    .map(c => ({ ...c, front: c.front.trim(), back: c.back.trim() }))
    .filter(c => c.front && c.back);
  return { cards: kept, dropped: cards.length - kept.length };
}
