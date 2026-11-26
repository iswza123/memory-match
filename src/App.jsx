import { useEffect, useState } from "react";
import Card from "./components/Card.jsx";
import LevelPicker from "./components/LevelPicker.jsx";
import Stats from "./components/Stats.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { LEVELS, buildDeck, formatTime } from "./utils/game.js";

export default function App() {
  const [level, setLevel] = useState("easy");
  const [cards, setCards] = useState(() => buildDeck("easy"));
  const [flipped, setFlipped] = useState([]); // ids of the cards currently face up
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [bests, setBests] = useLocalStorage("memory-bests-v1", {});

  const won = cards.length > 0 && cards.every((c) => c.matched);
  const locked = flipped.length === 2; // block clicks while a mismatch is showing

  function newGame(nextLevel = level) {
    setLevel(nextLevel);
    setCards(buildDeck(nextLevel));
    setFlipped([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
  }

  function handleFlip(id) {
    if (locked) return;
    setStarted(true);
    setFlipped((prev) => [...prev, id]);
  }

  // When two cards are face up, check whether they match.
  useEffect(() => {
    if (flipped.length !== 2) return;

    const [a, b] = flipped.map((id) => cards.find((c) => c.id === id));
    setMoves((m) => m + 1);

    if (a.emoji === b.emoji) {
      setCards((prev) => prev.map((c) => (c.emoji === a.emoji ? { ...c, matched: true } : c)));
      setFlipped([]);
      return;
    }

    const timer = setTimeout(() => setFlipped([]), 800);
    return () => clearTimeout(timer);
  }, [flipped]); // eslint-disable-line react-hooks/exhaustive-deps

  // Clock runs from the first flip until the board is cleared.
  useEffect(() => {
    if (!started || won) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, won]);

  // Save a new best score (fewest moves, then fastest time).
  useEffect(() => {
    if (!won) return;
    setBests((prev) => {
      const current = prev[level];
      const better =
        !current || moves < current.moves || (moves === current.moves && seconds < current.seconds);
      return better ? { ...prev, [level]: { moves, seconds } } : prev;
    });
  }, [won]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="app">
      <header>
        <h1>Memory Match</h1>
        <p>Flip two cards at a time and find every pair.</p>
      </header>

      <LevelPicker level={level} onChange={newGame} />
      <Stats moves={moves} seconds={seconds} best={bests[level]} />

      <div className="board" style={{ "--cols": LEVELS[level].cols }}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            isFlipped={flipped.includes(card.id)}
            disabled={locked || won}
            onClick={handleFlip}
          />
        ))}
      </div>

      <button type="button" className="restart" onClick={() => newGame()}>
        Restart game
      </button>

      {won && (
        <div className="win" role="dialog" aria-modal="true" aria-labelledby="win-title">
          <div className="win-box">
            <h2 id="win-title">You cleared the board</h2>
            <p>
              {moves} moves in {formatTime(seconds)}.
            </p>
            <button type="button" className="restart" onClick={() => newGame()} autoFocus>
              Play again
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
