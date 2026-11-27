import { useEffect, useState } from "react";
import Card from "./components/Card.jsx";
import LevelPicker from "./components/LevelPicker.jsx";
import Stats from "./components/Stats.jsx";
import ThemePicker from "./components/ThemePicker.jsx";
import WinDialog from "./components/WinDialog.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import useSound from "./hooks/useSound.js";
import { LEVELS, buildDeck, getStars, pointsFor } from "./utils/game.js";

const PEEK_MS = 1500; // how long all cards are shown at the start of a game

export default function App() {
  const [level, setLevel] = useState("easy");
  const [theme, setTheme] = useState("animals");
  const [cards, setCards] = useState(() => buildDeck("easy", "animals"));
  const [flipped, setFlipped] = useState([]); // ids of the cards currently face up
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [peeking, setPeeking] = useState(true);
  const [newBest, setNewBest] = useState(false);
  const [bests, setBests] = useLocalStorage("memory-bests-v2", {});
  const [muted, setMuted] = useLocalStorage("memory-muted", false);

  const play = useSound(muted);
  const won = cards.length > 0 && cards.every((c) => c.matched);
  const locked = flipped.length === 2 || peeking; // block clicks during a mismatch or the peek

  function newGame(nextLevel = level, nextTheme = theme) {
    setLevel(nextLevel);
    setTheme(nextTheme);
    setCards(buildDeck(nextLevel, nextTheme));
    setFlipped([]);
    setMoves(0);
    setScore(0);
    setCombo(0);
    setSeconds(0);
    setStarted(false);
    setNewBest(false);
    setPeeking(true);
  }

  function handleFlip(id) {
    if (locked) return;
    play("flip");
    setStarted(true);
    setFlipped((prev) => [...prev, id]);
  }

  // Show every card for a moment at the start, then hide them.
  useEffect(() => {
    if (!peeking) return;
    const timer = setTimeout(() => setPeeking(false), PEEK_MS);
    return () => clearTimeout(timer);
  }, [peeking]);

  // When two cards are face up, check whether they match.
  useEffect(() => {
    if (flipped.length !== 2) return;

    const [a, b] = flipped.map((id) => cards.find((c) => c.id === id));
    setMoves((m) => m + 1);

    if (a.emoji === b.emoji) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setScore((s) => s + pointsFor(nextCombo));
      setCards((prev) => prev.map((c) => (c.emoji === a.emoji ? { ...c, matched: true } : c)));
      setFlipped([]);
      play("match");
      return;
    }

    setCombo(0);
    play("miss");
    navigator.vibrate?.(80);
    const timer = setTimeout(() => setFlipped([]), 900);
    return () => clearTimeout(timer);
  }, [flipped]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clock runs from the first flip until the board is cleared.
  useEffect(() => {
    if (!started || won) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, won]);

  // On a win: play the fanfare and save the score if it beats the old best.
  useEffect(() => {
    if (!won) return;
    play("win");
    const current = bests[level];
    if (!current || score > current.score) {
      setNewBest(true);
      setBests({ ...bests, [level]: { score, moves, seconds } });
    }
  }, [won]); // eslint-disable-line react-hooks/exhaustive-deps

  const { pairs, cols } = LEVELS[level];

  return (
    <main className="app" data-theme={theme}>
      <button
        type="button"
        className="sound"
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        aria-pressed={!muted}
        onClick={() => setMuted(!muted)}
      >
        {muted ? "🔇" : "🔊"}
      </button>

      <header>
        <h1>Memory Match</h1>
        <p>{peeking ? "Memorise the cards!" : "Find all the matching pairs!"}</p>
      </header>

      <ThemePicker theme={theme} onChange={(t) => newGame(level, t)} />
      <LevelPicker level={level} onChange={(l) => newGame(l, theme)} />
      <Stats score={score} moves={moves} seconds={seconds} best={bests[level]} combo={combo} />

      <div className="board" style={{ "--cols": cols }}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flipped.includes(card.id)}
            peeking={peeking}
            wrong={flipped.length === 2 && flipped.includes(card.id)}
            disabled={locked || won}
            onClick={handleFlip}
          />
        ))}
      </div>

      <button type="button" className="btn" onClick={() => newGame()}>
        New game
      </button>

      {won && (
        <WinDialog
          stars={getStars(moves, pairs)}
          score={score}
          moves={moves}
          seconds={seconds}
          newBest={newBest}
          onPlayAgain={() => newGame()}
        />
      )}
    </main>
  );
}
