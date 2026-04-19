export default function Celebration({ confetti }) {
  return (
    <>
      {/* Confetti pieces */}
      {confetti.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          aria-hidden="true"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}

      {/* Modal card */}
      <div className="celebration-overlay" role="status" aria-live="polite">
        <div className="celebration-card">
          <span className="celebration-emoji">🎉</span>
          <div className="celebration-title">All Done!</div>
          <div className="celebration-sub">You've completed every task. Amazing work!</div>
        </div>
      </div>
    </>
  );
}
