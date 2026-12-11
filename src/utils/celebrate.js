// celebrate.js
//
// Decides when Studyo celebrates and what it says (issue #29). Kept apart from
// the components so the rules can be tested:
//   - every card in a set mastered        -> confetti
//   - a quiz score of 80% or more         -> confetti (100% gets its own message)
//   - going through every card in a set   -> a "set complete" screen
// Lower quiz scores get an encouraging message and no confetti, so the
// confetti still means something.

export const GREAT_SCORE = 0.8;

export function isSetMastered(cards) {
  return Array.isArray(cards) && cards.length > 0 && cards.every(c => c.mastered);
}

// True only for the mark that finishes the set, so confetti fires once,
// not again every time an already-mastered set is studied.
export function justMasteredSet(before, after) {
  return !isSetMastered(before) && isSetMastered(after);
}

// What the quiz results screen says.
// Returns { level, title, message, confetti }.
export function quizResult(score, total) {
  const ratio = total > 0 ? score / total : 0;
  if (total > 0 && score === total) {
    return { level: 'perfect', title: 'Perfect score!', message: 'Every answer right. You know this set.', confetti: true };
  }
  if (ratio >= GREAT_SCORE) {
    return { level: 'great', title: 'Great job!', message: 'Almost all right. Review the ones you missed and try again.', confetti: true };
  }
  if (ratio >= 0.5) {
    return { level: 'good', title: 'Quiz complete!', message: 'Good progress. Flip through the flashcards, then retake the quiz.', confetti: false };
  }
  return { level: 'keep', title: 'Quiz complete!', message: 'Every try helps it stick. Study the flashcards and come back.', confetti: false };
}

// What the end of a flashcard run says.
export function deckResult(cards) {
  const total = cards.length;
  const mastered = cards.filter(c => c.mastered).length;
  if (total > 0 && mastered === total) {
    return { title: 'Set mastered!', message: `All ${total} cards marked "Got it".`, confetti: true };
  }
  const left = total - mastered;
  return {
    title: 'Set complete!',
    message: `You went through all ${total} cards. ${mastered} mastered, ${left} still learning.`,
    confetti: false,
  };
}
