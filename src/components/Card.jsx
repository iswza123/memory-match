export default function Card({ card, isFlipped, disabled, onClick }) {
  const faceUp = isFlipped || card.matched;

  return (
    <button
      type="button"
      className={`card ${faceUp ? "faceup" : ""} ${card.matched ? "matched" : ""}`}
      disabled={disabled || faceUp}
      aria-label={faceUp ? card.emoji : "Hidden card"}
      onClick={() => onClick(card.id)}
    >
      <span className="card-inner">
        <span className="card-face card-back" aria-hidden="true">?</span>
        <span className="card-face card-front" aria-hidden="true">{card.emoji}</span>
      </span>
    </button>
  );
}
