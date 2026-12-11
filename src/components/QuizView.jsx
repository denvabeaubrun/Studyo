// QuizView.jsx
//
// Quiz mode: turns a study set into multiple-choice questions. Each card's
// front becomes the question, its back is the correct answer, and up to three
// other cards' backs are used as wrong answers. Tracks the score and shows
// results at the end, with buttons to retry only the missed questions or retake
// the whole quiz. Full quizzes are saved to the set's score history (last 5 tries),
// shown on the results screen.
//
// Celebrations (issue #29): 80% or more sets off confetti, and every score gets
// a message that fits it.
//
// Screen readers and keyboards: the answers are a labeled group, right and
// wrong are shown with ✓/✗ and words (not color alone) and read out, keys 1 to 4
// pick an answer, and focus moves to "Next" after answering.
//
// Props:
//   set      - the study set: { title, cards: [{ id, front, back }], quizHistory? }
//   color    - the class color, used for the question card border
//   onExit   - called when the user clicks "Back"
//   onFinish - called with { score, total } when a full quiz (not a retry) ends,
//              so App.jsx can save it to the score history

import { useEffect, useMemo, useRef, useState } from 'react';
import Confetti from './Confetti';
import { quizResult } from '../utils/celebrate';
import { percent } from '../utils/studyData';

// Returns a shuffled copy of an array (Fisher–Yates shuffle).
// The original array is not changed.
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Builds one question per card.
// Input:  cards - the cards to ask about; pool - every card in the set, where the
//         wrong answers come from (so a retry of one question still has choices)
// Output: [{ id, prompt, correct, options }] where options holds the correct
//         answer plus up to 3 wrong answers, in random order.
function buildQuestions(cards, pool = cards) {
  return cards.map(card => {
    const decoys = [...new Set(
      shuffle(pool.filter(c => c.id !== card.id && c.back !== card.back)).map(c => c.back)
    )].slice(0, 3);
    const options = shuffle([card.back, ...decoys]);
    return { id: card.id, prompt: card.front, correct: card.back, options };
  });
}

function QuizView({ set, color, onExit, onFinish = () => {} }) {
  const [retryIds, setRetryIds] = useState(null);   // ids of missed questions being retried; null = full quiz
  const [round, setRound] = useState(0);            // goes up on every retake, for a new shuffle
  // useMemo keeps the shuffled questions the same while the quiz is running.
  const questions = useMemo(() => {
    const cards = retryIds ? set.cards.filter(c => retryIds.includes(c.id)) : set.cards;
    return buildQuestions(cards, set.cards);
    // round is only there to reshuffle on a retake
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [set.cards, retryIds, round]);
  const [index, setIndex] = useState(0);            // current question
  const [selected, setSelected] = useState(null);   // answer the user picked, or null
  const [score, setScore] = useState(0);            // number of correct answers
  const [missed, setMissed] = useState([]);         // ids of questions answered wrong
  const [finished, setFinished] = useState(false);  // true once the last question is done
  const [burst, setBurst] = useState(0);            // change to play the confetti
  const nextButton = useRef(null);
  const doneHeading = useRef(null);
  const keys = useRef({});

  // After answering, focus moves to "Next" (the answer buttons turn off).
  useEffect(() => {
    if (selected) nextButton.current?.focus();
  }, [selected]);

  // On the results screen, focus the heading so it's read out first.
  useEffect(() => {
    if (finished) doneHeading.current?.focus();
  }, [finished]);

  // Lock in the user's answer (only the first one counts) and update the score.
  function answer(option) {
    const q = questions[index];
    if (finished || !q || selected) return;
    setSelected(option);
    if (option === q.correct) setScore(s => s + 1);
    else setMissed(m => [...m, q.id]);
  }

  // Keys 1 to 4 pick an answer, like in Brain Fog. The key handler reads the
  // newest answer() from keys.current, which is refreshed after every render.
  useEffect(() => {
    keys.current.pick = (i) => {
      const q = questions[index];
      if (q && i < q.options.length) answer(q.options[i]);
    };
  });
  useEffect(() => {
    function onKey(e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) keys.current.pick?.(n - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // A quiz needs at least 2 cards so there's at least one wrong answer to choose from.
  if (set.cards.length < 2 || questions.length === 0) {
    return (
      <div className="study-screen">
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <p className="sets-empty-text" style={{ marginTop: 24 }}>
          Need at least 2 cards in this set to build a quiz.
        </p>
      </div>
    );
  }

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const isRight = selected === question.correct;

  function handleNext() {
    if (isLast) {
      setFinished(true);
      if (quizResult(score, questions.length).confetti) setBurst(b => b + 1);
      if (!retryIds) onFinish({ score, total: questions.length });
      return;
    }
    setSelected(null);
    setIndex(i => i + 1);
  }

  // Starts a new round: ids = null for the whole quiz, or the missed question ids.
  function startRound(ids) {
    setRetryIds(ids);
    setRound(r => r + 1);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setMissed([]);
    setFinished(false);
  }

  // Results screen.
  if (finished) {
    const result = quizResult(score, questions.length);
    const emoji = { perfect: '🏆', great: '🌟', good: '👍', keep: '💪' }[result.level];
    const history = set.quizHistory || [];
    return (
      <div className="study-screen">
        <Confetti burst={burst} />
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <div className="quiz-results">
          <div className="results-emoji celebrate-pop" aria-hidden="true">{emoji}</div>
          <h3 className="quiz-results-title" ref={doneHeading} tabIndex={-1}>
            {retryIds ? `Retry: ${result.title}` : result.title}
          </h3>
          <p className="quiz-results-score">
            <strong>{score} / {questions.length} correct</strong>
            <br />
            {result.message}
          </p>
          {!retryIds && history.length > 1 && (
            <div className="quiz-history">
              <p className="quiz-history-label">Your last {history.length} tries</p>
              <ol className="quiz-history-list">
                {history.map((t, i) => (
                  <li key={i} className={i === history.length - 1 ? 'is-latest' : ''}>
                    {percent(t.score, t.total)}%
                    {i === history.length - 1 && <span className="sr-only"> (this try)</span>}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <div className="results-actions">
            {missed.length > 0 && (
              <button className="upload-notes-button" onClick={() => startRound(missed)}>
                Retry the {missed.length} I missed
              </button>
            )}
            <button
              className={missed.length > 0 ? 'flashcard-nav-button' : 'upload-notes-button'}
              onClick={() => startRound(null)}
            >
              Retake Quiz
            </button>
            <button className="flashcard-nav-button" onClick={onExit}>Back to sets</button>
          </div>
          {retryIds && <p className="quiz-history-note">Retries don't count toward your score history.</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="study-screen">
      <div className="study-header">
        <button className="back-button" onClick={onExit}>← Back to {set.title}</button>
        <span className="study-progress-label">
          {retryIds && 'Retry · '}Question {index + 1} / {questions.length} · Score {score}
        </span>
      </div>

      <div className="quiz-question-card" style={{ borderColor: color }}>
        <p className="quiz-question-text" id="quiz-question">
          <span className="sr-only">Question {index + 1}: </span>{question.prompt}
        </p>
      </div>

      <div className="quiz-options" role="group" aria-labelledby="quiz-question">
        {question.options.map((option, i) => {
          let optionClass = 'quiz-option';
          let mark = null;
          let srNote = '';
          if (selected) {
            if (option === question.correct) {
              optionClass += ' quiz-option-correct';
              mark = '✓';
              srNote = option === selected ? ' (your answer, correct)' : ' (correct answer)';
            } else if (option === selected) {
              optionClass += ' quiz-option-wrong';
              mark = '✗';
              srNote = ' (your answer, wrong)';
            }
          }
          return (
            <button
              key={option}
              className={optionClass}
              onClick={() => answer(option)}
              disabled={!!selected}
            >
              <span className="quiz-option-key" aria-hidden="true">{i + 1}</span>
              <span className="quiz-option-text">{option}</span>
              {mark && <span className="quiz-option-mark" aria-hidden="true">{mark}</span>}
              {srNote && <span className="sr-only">{srNote}</span>}
            </button>
          );
        })}
      </div>

      <p className="quiz-feedback" role="status" aria-live="polite">
        {selected && (isRight ? 'Correct! 🎉' : `Not quite. The answer is: ${question.correct}`)}
      </p>

      {selected && (
        <button ref={nextButton} className="upload-notes-button quiz-next" onClick={handleNext}>
          {isLast ? 'See results' : 'Next question →'}
        </button>
      )}

      {!selected && <p className="study-keys">Keyboard: press 1 to {question.options.length} to pick an answer.</p>}
    </div>
  );
}

export default QuizView;
