// FlashcardViewer.jsx
//
// Study mode: shows one card at a time. Click a card (or press Enter/Space on it)
// to flip it, use Prev/Next or the arrow keys to move between cards, and mark each
// card "Got it" or "Still learning". After the last card a "Set complete" screen
// shows how it went, with a button to go through only the "Still learning" cards.
//
// Celebrations (issue #29): "Got it" on a new card floats a small "+1 mastered",
// and mastering every card in the set sets off confetti.
//
// Screen readers: the card is a button that reads out the side that's showing,
// the hidden side is skipped, and marks and progress are announced.
//
// Props:
//   set           - the study set being studied: { title, cards: [{ id, front, back, mastered }] }
//   color         - the class color, used for the card border and back
//   onExit        - called when the user clicks "Back"
//   onUpdateCards - called with the updated cards array whenever a card is marked,
//                   so App.jsx can save the new mastery status

import { useEffect, useRef, useState } from 'react';
import Confetti from './Confetti';
import { deckResult, justMasteredSet } from '../utils/celebrate';

function FlashcardViewer({ set, color, onExit, onUpdateCards }) {
  const [index, setIndex] = useState(0);         // which card is showing
  const [flipped, setFlipped] = useState(false); // false = front, true = back
  const [finished, setFinished] = useState(false); // true on the "Set complete" screen
  const [announce, setAnnounce] = useState('');  // read out by screen readers
  const [burst, setBurst] = useState(0);         // change to play the confetti
  const [pop, setPop] = useState(0);             // change to float "+1 mastered"
  const [deckIds, setDeckIds] = useState(null);  // ids of the cards being studied; null = all
  const doneHeading = useRef(null);

  // The cards in this run: the whole set, or only the ones that were still being learned.
  const deck = deckIds ? set.cards.filter(c => deckIds.includes(c.id)) : set.cards;
  const card = deck[index];
  const total = deck.length;
  const isLast = index === total - 1;
  const masteredCount = set.cards.filter(c => c.mastered).length;

  // Move to the next/previous card, always showing its front first.
  function goNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setFlipped(false);
    setIndex(i => i + 1);
  }

  function goPrev() {
    if (index === 0) return;
    setFlipped(false);
    setIndex(i => i - 1);
  }

  // Save whether the current card is mastered (true) or still being learned (false),
  // then move on to the next card automatically.
  function markCard(mastered) {
    const updatedCards = set.cards.map(c =>
      c.id === card.id ? { ...c, mastered } : c
    );
    onUpdateCards(updatedCards);

    if (mastered && !card.mastered) setPop(p => p + 1);
    const masteredSet = justMasteredSet(set.cards, updatedCards);
    if (masteredSet) setBurst(b => b + 1);

    setAnnounce(
      masteredSet
        ? 'Set mastered! Every card is marked Got it.'
        : mastered ? 'Marked Got it.' : 'Marked Still learning.'
    );

    if (isLast) {
      setFinished(true);
    } else {
      setFlipped(false);
      setIndex(i => i + 1);
    }
  }

  // ids = null studies every card; a list studies only those cards.
  function studyAgain(ids = null) {
    setDeckIds(ids);
    setIndex(0);
    setFlipped(false);
    setFinished(false);
    setAnnounce('');
  }

  // Left and right arrow keys move between cards.
  const keys = useRef({});
  useEffect(() => {
    keys.current = { goNext, goPrev, finished };
  });
  useEffect(() => {
    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || keys.current.finished) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); keys.current.goNext(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); keys.current.goPrev(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Move focus to the results heading so keyboard and screen reader users land there.
  useEffect(() => {
    if (finished) doneHeading.current?.focus();
  }, [finished]);

  // Empty set: show a message instead of a card.
  if (!card) {
    return (
      <div className="study-screen">
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <p className="sets-empty-text" style={{ marginTop: 24 }}>This set has no cards yet.</p>
      </div>
    );
  }

  // "Set complete" screen after the last card.
  if (finished) {
    const result = deckResult(set.cards);
    const stillLearning = set.cards.filter(c => !c.mastered);
    return (
      <div className="study-screen">
        <Confetti burst={burst} />
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <div className="quiz-results">
          <div className="results-emoji celebrate-pop" aria-hidden="true">{result.confetti ? '🏆' : '🎉'}</div>
          <h3 className="quiz-results-title" ref={doneHeading} tabIndex={-1}>{result.title}</h3>
          <p className="quiz-results-score">{result.message}</p>
          <div className="set-progress-track results-track" aria-hidden="true">
            <div
              className="set-progress-fill"
              style={{ width: `${Math.round((masteredCount / set.cards.length) * 100)}%`, background: color }}
            />
          </div>
          <div className="results-actions">
            {stillLearning.length > 0 && (
              <button className="upload-notes-button" onClick={() => studyAgain(stillLearning.map(c => c.id))}>
                Study the {stillLearning.length} still learning
              </button>
            )}
            <button
              className={stillLearning.length > 0 ? 'flashcard-nav-button' : 'upload-notes-button'}
              onClick={() => studyAgain()}
            >
              Study all again
            </button>
            <button className="flashcard-nav-button" onClick={onExit}>Back to sets</button>
          </div>
        </div>
        <p className="sr-only" role="status" aria-live="polite">{announce}</p>
      </div>
    );
  }

  const sideLabel = flipped
    ? `Answer: ${card.back}. Press to see the question again.`
    : `Question: ${card.front}. Press to see the answer.`;

  return (
    <div className="study-screen">
      <Confetti burst={burst} />
      <div className="study-header">
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <span className="study-progress-label" aria-live="polite">
          {deckIds && 'Still learning · '}Card {index + 1} of {total} · {masteredCount} of {set.cards.length} mastered
        </span>
      </div>

      <div className="flashcard-wrap">
        <button
          type="button"
          className={`flashcard ${flipped ? 'flashcard-flipped' : ''}`}
          style={{ borderColor: color }}
          onClick={() => setFlipped(f => !f)}
          aria-label={sideLabel}
        >
          <span className="flashcard-face flashcard-front" aria-hidden="true">
            {card.mastered && <span className="flashcard-badge">✓ Mastered</span>}
            <span className="flashcard-text">{card.front}</span>
            <span className="flashcard-hint">Tap to flip</span>
          </span>
          <span className="flashcard-face flashcard-back" style={{ background: color }} aria-hidden="true">
            <span className="flashcard-text">{card.back}</span>
          </span>
        </button>
        {pop > 0 && (
          <span className="mastered-pop" key={pop} aria-hidden="true">+1 mastered ✨</span>
        )}
      </div>

      <div className="flashcard-nav-row">
        <button className="flashcard-nav-button" onClick={goPrev} disabled={index === 0} aria-label="Previous card">
          ← Prev
        </button>
        <button className="flashcard-nav-button" onClick={goNext} aria-label={isLast ? 'Finish set' : 'Next card'}>
          {isLast ? 'Finish ✓' : 'Next →'}
        </button>
      </div>

      <div className="flashcard-mark-row">
        <button
          className="mark-button mark-still-learning"
          onClick={() => markCard(false)}
          aria-label="Still learning: keep studying this card"
        >
          Still learning
        </button>
        <button
          className="mark-button mark-got-it"
          onClick={() => markCard(true)}
          aria-label="Got it: mark this card as mastered"
        >
          Got it
        </button>
      </div>

      <p className="study-keys">Keyboard: Enter or Space flips the card, ← and → move between cards.</p>
      <p className="sr-only" role="status" aria-live="polite">{announce}</p>
    </div>
  );
}

export default FlashcardViewer;
