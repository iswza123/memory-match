# Memory Match

A card-matching game built with React 18 and Vite. Flip two cards at a time and find every pair in as few moves as you can.

## Features

- Four emoji themes: Animals, Food, Space and Sports (each tints the page)
- Three difficulty levels (12, 16 and 24 cards)
- Score with combo multipliers for matches in a row
- 1 to 3 star rating, confetti and a "new best" badge on a win
- Short peek at all cards at the start of each game
- Sound effects made with the Web Audio API (no audio files) with a mute button
- Phone vibration on a wrong match
- Best score saved per difficulty with `localStorage`
- Unbiased Fisher-Yates shuffle on every new game
- Mobile-friendly layout, keyboard accessible, with screen-reader labels on every card
- Animations switch off automatically for users who prefer reduced motion

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start the dev server            |
| `npm run build`   | Create a production build       |
| `npm run preview` | Preview the production build    |
| `npm run deploy`  | Publish `dist` to GitHub Pages  |

## Deploy to GitHub Pages

1. In `vite.config.js`, uncomment `base: "/memory-match/"` (match your repo name).
2. Run `npm run deploy`.
3. On GitHub: Settings, Pages, set the source to the `gh-pages` branch.

## How it works

- `App.jsx` holds the game state: the deck, which cards are face up, moves, and time.
- An effect watches the flipped cards. A match marks both cards as matched; a mismatch flips them back after 800 ms.
- A second effect runs the timer, and a third saves a new best score when the board is cleared.
- `utils/game.js` builds and shuffles the deck and handles scoring and stars; `utils/themes.js` holds the emoji packs.
- `hooks/useSound.js` plays the sound effects.

## Ideas to extend

- Two-player mode
- More themes (add a pack in `utils/themes.js` and a colour set in `index.css`)
- Leaderboard of all-time best scores

## License

MIT
