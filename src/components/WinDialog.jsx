import Confetti from "./Confetti.jsx";
import { formatTime } from "../utils/game.js";

const MESSAGES = { 3: "Amazing memory!", 2: "Great job!", 1: "Nice work!" };

export default function WinDialog({ stars, score, moves, seconds, newBest, onPlayAgain }) {
  return (
    <div className="win" role="dialog" aria-modal="true" aria-labelledby="win-title">
      <Confetti />
      <div className="win-box">
        <h2 id="win-title">{MESSAGES[stars]}</h2>

        <div className="stars" aria-label={`${stars} out of 3 stars`}>
          {[1, 2, 3].map((n) => (
            <span key={n} className={n <= stars ? "on" : ""} style={{ animationDelay: `${n * 0.15}s` }}>
              {n <= stars ? "⭐" : "☆"}
            </span>
          ))}
        </div>

        {newBest && <p className="new-best">New best score!</p>}

        <dl className="results">
          <div><dt>Score</dt><dd>{score}</dd></div>
          <div><dt>Moves</dt><dd>{moves}</dd></div>
          <div><dt>Time</dt><dd>{formatTime(seconds)}</dd></div>
        </dl>

        <button type="button" className="btn" onClick={onPlayAgain} autoFocus>
          Play again
        </button>
      </div>
    </div>
  );
}
