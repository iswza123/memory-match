import { LEVELS } from "../utils/game.js";

export default function LevelPicker({ level, onChange }) {
  return (
    <div className="pills" role="group" aria-label="Difficulty">
      {Object.entries(LEVELS).map(([id, { label, pairs }]) => (
        <button
          key={id}
          type="button"
          className={`pill ${level === id ? "active" : ""}`}
          aria-pressed={level === id}
          onClick={() => onChange(id)}
        >
          {label} <small>{pairs * 2}</small>
        </button>
      ))}
    </div>
  );
}
