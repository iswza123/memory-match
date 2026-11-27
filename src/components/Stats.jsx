import { formatTime } from "../utils/game.js";

export default function Stats({ score, moves, seconds, best, combo }) {
  return (
    <section className="stats" aria-label="Game stats">
      <div className="stat">
        <span>Score</span>
        <strong>{score}</strong>
      </div>
      <div className="stat">
        <span>Moves</span>
        <strong>{moves}</strong>
      </div>
      <div className="stat">
        <span>Time</span>
        <strong>{formatTime(seconds)}</strong>
      </div>
      <div className="stat">
        <span>Best</span>
        <strong>{best ? best.score : "–"}</strong>
      </div>
      {combo >= 2 && (
        <div className="combo" aria-live="polite">
          🔥 {combo} in a row!
        </div>
      )}
    </section>
  );
}
