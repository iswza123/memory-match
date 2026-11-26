export const LEVELS = {
  easy: { label: "Easy", pairs: 6, cols: 4 },
  medium: { label: "Medium", pairs: 8, cols: 4 },
  hard: { label: "Hard", pairs: 12, cols: 6 },
};

const EMOJIS = ["🦊", "🐙", "🌵", "🍉", "🚀", "🎧", "🪐", "🍄", "🐢", "🎲", "🧊", "🌋"];

// Fisher-Yates shuffle (unbiased, unlike sort(() => Math.random() - 0.5)).
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Builds a shuffled deck with two cards for every emoji used.
export function buildDeck(level) {
  const { pairs } = LEVELS[level];
  const chosen = shuffle(EMOJIS).slice(0, pairs);
  const cards = chosen.flatMap((emoji) => [
    { emoji, matched: false },
    { emoji, matched: false },
  ]);
  return shuffle(cards).map((card, index) => ({ ...card, id: index }));
}

export function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}
