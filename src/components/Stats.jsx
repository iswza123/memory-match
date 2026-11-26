import { formatTime } from "../utils/game.js";

export default function Stats({ moves, seconds, best }) {
  return (
    <div className="stats" aria-live="polite">
      <div>
        <span>Moves</span>
        <strong>{moves}</strong>
      </div>
      <div>
        <span>Time</span>
        <strong>{formatTime(seconds)}</strong>
      </div>
      <div>
        <span>Best</span>
        <strong>{best ? `${best.moves} moves` : "–"}</strong>
      </div>
    </div>
  );
}
