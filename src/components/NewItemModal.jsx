// NewItemModal.jsx
//
// The form behind the "New subject" and "New class" tiles: a name, an emoji
// and a color. Used for both, so they look and work the same.
//
// Props:
//   kind       'subject' | 'class' (changes the wording)
//   takenNames names already used at this level, to stop exact duplicates
//   inheritColor (classes only) the subject's color, offered as the default
//   onCreate({ name, emoji, color }) called with the cleaned-up values
//   onClose    closes without creating anything

import { useEffect, useRef, useState } from 'react';

const EMOJIS = ['📚', '🧬', '🧪', '🔢', '📜', '🌍', '🎨', '🎵', '💻', '🩺', '⚖️', '🏛️', '✏️', '🧠', '💼', '⭐'];

// Bright enough for the dark card text, plus two darker ones that switch to white text.
const COLORS = ['#7DD3A0', '#5BC0EB', '#FBBF24', '#F472B6', '#A78BFA', '#FB923C', '#475569', '#842570'];

const MAX_NAME = 40;

function NewItemModal({ kind, takenNames = [], inheritColor, onCreate, onClose }) {
  const isClass = kind === 'class';
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJIS[0]);
  // A class starts with "same as subject" (null); a subject starts with the first color.
  const [color, setColor] = useState(isClass ? null : COLORS[0]);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  // Focus the name box once when the form opens.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Escape closes the form.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    const clean = name.trim().replace(/\s+/g, ' ');
    if (!clean) {
      setError(`Give your ${kind} a name.`);
      inputRef.current?.focus();
      return;
    }
    if (takenNames.some(n => n.toLowerCase() === clean.toLowerCase())) {
      setError(`You already have a ${kind} called "${clean}".`);
      inputRef.current?.focus();
      return;
    }
    onCreate({ name: clean, emoji, color });
  }

  const headerColor = color || inheritColor || COLORS[1];
  const title = isClass ? 'New class' : 'New subject';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-item-title"
        onClick={e => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-header" style={{ background: headerColor }}>
          <h3 className="modal-title" id="new-item-title">
            <span aria-hidden="true">{emoji} </span>{title}
          </h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <label className="modal-label" htmlFor="new-item-name">Name</label>
          <input
            ref={inputRef}
            id="new-item-name"
            className="modal-input"
            type="text"
            maxLength={MAX_NAME}
            placeholder={isClass ? 'e.g. Anatomy' : 'e.g. Health'}
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? 'new-item-error' : undefined}
          />

          <fieldset className="picker">
            <legend className="modal-label">Emoji</legend>
            <div className="picker-row">
              {EMOJIS.map(e => (
                <button
                  key={e}
                  type="button"
                  className={`picker-emoji${emoji === e ? ' is-picked' : ''}`}
                  aria-pressed={emoji === e}
                  aria-label={`Emoji ${e}`}
                  onClick={() => setEmoji(e)}
                >
                  {e}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="picker">
            <legend className="modal-label">Color</legend>
            <div className="picker-row">
              {isClass && (
                <button
                  type="button"
                  className={`picker-color picker-color--inherit${color === null ? ' is-picked' : ''}`}
                  style={{ background: inheritColor }}
                  aria-pressed={color === null}
                  aria-label="Same color as the subject"
                  title="Same as subject"
                  onClick={() => setColor(null)}
                />
              )}
              {COLORS.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  className={`picker-color${color === c ? ' is-picked' : ''}`}
                  style={{ background: c }}
                  aria-pressed={color === c}
                  aria-label={`Color ${i + 1} of ${COLORS.length}`}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </fieldset>

          {error && <p className="modal-error" id="new-item-error" role="alert">{error}</p>}
        </div>

        <div className="modal-footer">
          <button type="button" className="modal-cancel-button" onClick={onClose}>Cancel</button>
          <button type="submit" className="modal-generate-button">Create {kind}</button>
        </div>
      </form>
    </div>
  );
}

export default NewItemModal;
