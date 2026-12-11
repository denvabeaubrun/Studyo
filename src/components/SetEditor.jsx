// SetEditor.jsx
//
// Edit a study set: rename it, fix the front or back of any card, delete cards,
// add cards by hand, or delete the whole set. Nothing changes until "Save".
//
// Right after notes are uploaded, the new set opens here in review mode, so the
// student can check the generated cards and fix any the text rules got wrong
// before studying them.
//
// Props:
//   set         - the set to edit: { id, title, cards: [{ id, front, back, mastered }] }
//   color       - the class color, for the header
//   reviewing   - true right after an upload (shows the "check your new cards" note)
//   onSave(set) - called with the cleaned-up set
//   onDelete()  - deletes the whole set (after a confirmation here)
//   onExit()    - leaves without saving

import { useRef, useState } from 'react';
import { cleanEditedCards } from '../utils/studyData';
import { nextId } from '../utils/ids';

function SetEditor({ set, color, reviewing = false, onSave, onDelete, onExit }) {
  const [title, setTitle] = useState(set.title);
  const [cards, setCards] = useState(set.cards);
  const [error, setError] = useState('');
  const listEnd = useRef(null);

  const changed = title !== set.title || JSON.stringify(cards) !== JSON.stringify(set.cards);

  function editCard(id, side, value) {
    setCards(cs => cs.map(c => (c.id === id ? { ...c, [side]: value } : c)));
    setError('');
  }

  function removeCard(id) {
    setCards(cs => cs.filter(c => c.id !== id));
  }

  function addCard() {
    setCards(cs => [...cs, { id: nextId(cs), front: '', back: '', mastered: false }]);
    // Focus the new card's front once it's on screen.
    setTimeout(() => listEnd.current?.querySelector('.editor-card:last-child textarea')?.focus(), 0);
  }

  function handleSave() {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Give this set a title.');
      return;
    }
    const { cards: kept, dropped } = cleanEditedCards(cards);
    if (kept.length === 0) {
      setError('A set needs at least one card with a front and a back. To remove it, use "Delete set".');
      return;
    }
    if (dropped > 0 && !window.confirm(`${dropped} card${dropped === 1 ? ' has' : 's have'} an empty side and will be removed. Save anyway?`)) {
      return;
    }
    onSave({ ...set, title: cleanTitle, cards: kept });
  }

  function handleExit() {
    if (changed && !window.confirm('Leave without saving your changes?')) return;
    onExit();
  }

  function handleDelete() {
    if (window.confirm(`Delete "${set.title}" and all ${set.cards.length} cards? This can't be undone.`)) {
      onDelete();
    }
  }

  return (
    <div className="study-screen set-editor">
      <div className="study-header">
        <button className="back-button" onClick={handleExit}>← Back to sets</button>
        <span className="study-progress-label">{cards.length} {cards.length === 1 ? 'card' : 'cards'}</span>
      </div>

      {reviewing && (
        <div className="editor-review" role="status">
          {set.cards.length > 0 ? (
            <>
              <strong>Check your new cards.</strong> Studyo made {set.cards.length} {set.cards.length === 1 ? 'card' : 'cards'} from
              your notes with simple text rules. Fix or delete any that look wrong, then save.
            </>
          ) : (
            <>
              <strong>No cards found.</strong> Studyo couldn&rsquo;t turn those notes into cards. Add cards by hand
              below, or delete this set.
            </>
          )}
        </div>
      )}

      <div className="editor-title-row" style={{ borderColor: color }}>
        <label className="modal-label" htmlFor="editor-title">Set title</label>
        <input
          id="editor-title"
          className="modal-input"
          value={title}
          maxLength={60}
          onChange={e => { setTitle(e.target.value); setError(''); }}
        />
      </div>

      <ol className="editor-cards" ref={listEnd}>
        {cards.map((c, i) => (
          <li key={c.id} className="editor-card">
            <span className="editor-card-number" aria-hidden="true">{i + 1}</span>
            <div className="editor-card-fields">
              <label className="sr-only" htmlFor={`front-${c.id}`}>Card {i + 1} front</label>
              <textarea
                id={`front-${c.id}`}
                className="modal-textarea editor-front"
                rows={2}
                placeholder="Front (term or question)"
                value={c.front}
                onChange={e => editCard(c.id, 'front', e.target.value)}
              />
              <label className="sr-only" htmlFor={`back-${c.id}`}>Card {i + 1} back</label>
              <textarea
                id={`back-${c.id}`}
                className="modal-textarea"
                rows={2}
                placeholder="Back (definition or answer)"
                value={c.back}
                onChange={e => editCard(c.id, 'back', e.target.value)}
              />
            </div>
            <button
              type="button"
              className="editor-remove"
              onClick={() => removeCard(c.id)}
              aria-label={`Delete card ${i + 1}${c.front ? `: ${c.front}` : ''}`}
              title="Delete card"
            >
              🗑
            </button>
          </li>
        ))}
      </ol>

      <button type="button" className="modal-file-button editor-add" onClick={addCard}>+ Add a card</button>

      {error && <p className="modal-error" role="alert">{error}</p>}

      <div className="editor-actions">
        <button type="button" className="editor-delete-set" onClick={handleDelete}>Delete set</button>
        <span className="editor-actions-spacer" />
        <button type="button" className="modal-cancel-button" onClick={handleExit}>
          {reviewing && !changed ? 'Looks good' : 'Cancel'}
        </button>
        <button type="button" className="modal-generate-button" onClick={handleSave} disabled={!changed}>
          Save changes
        </button>
      </div>
    </div>
  );
}

export default SetEditor;
