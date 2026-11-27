import { THEMES } from "../utils/themes.js";

export default function ThemePicker({ theme, onChange }) {
  return (
    <div className="pills" role="group" aria-label="Card theme">
      {Object.entries(THEMES).map(([id, { label, icon }]) => (
        <button
          key={id}
          type="button"
          className={`pill ${theme === id ? "active" : ""}`}
          aria-pressed={theme === id}
          onClick={() => onChange(id)}
        >
          <span aria-hidden="true">{icon}</span> {label}
        </button>
      ))}
    </div>
  );
}
