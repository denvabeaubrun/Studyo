// Confetti.jsx
//
// A one-time confetti burst for celebrations (issue #29). Pure CSS animation,
// nothing to download. It sits over the page, can't be clicked, and is hidden
// from screen readers (the screen's own message announces the celebration).
// With "reduce motion" turned on, Confetti.css hides it completely.
//
// Props:
//   burst - change this number to play the burst again (0 = nothing shown)

import './Confetti.css';

const COLORS = ['#7DD3A0', '#5BC0EB', '#FBBF24', '#F472B6', '#A78BFA', '#FB923C', '#d62828'];
const PIECES = 48;

// Each piece's spread, size, delay and spin. Worked out once from its number
// (not Math.random) so every burst looks the same and renders stay pure.
const pieces = Array.from({ length: PIECES }, (_, i) => {
  const r = (n) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: 4 + r(1) * 92,               // % across the screen
    drift: (r(2) - 0.5) * 220,         // px sideways while falling
    delay: r(3) * 0.35,                // s
    duration: 1.6 + r(4) * 1.1,        // s
    spin: (r(5) > 0.5 ? 1 : -1) * (360 + r(6) * 540),
    width: 6 + r(7) * 6,
    height: 10 + r(8) * 8,
    round: r(9) > 0.75,
    color: COLORS[i % COLORS.length],
  };
});

function Confetti({ burst }) {
  if (!burst) return null;
  return (
    // key restarts the CSS animations each time burst changes
    <div className="confetti" key={burst} aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={`confetti-piece${p.round ? ' is-round' : ''}`}
          style={{
            left: `${p.left}%`,
            width: p.width,
            height: p.round ? p.width : p.height,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}

export default Confetti;
