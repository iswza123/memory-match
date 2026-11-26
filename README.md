# Memory Match

A card-matching game built with React 18 and Vite. Flip two cards at a time and find every pair in as few moves as you can.

## Features

- Three difficulty levels (12, 16 and 24 cards)
- Move counter and timer that starts on your first flip
- Best score saved per difficulty with `localStorage`
- Unbiased Fisher-Yates shuffle on every new game
- Keyboard accessible, with screen-reader labels on every card
- 3D flip animation (disabled automatically for users who prefer reduced motion)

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
- `utils/game.js` builds and shuffles the deck.

## Ideas to extend

- Add sound effects
- Two-player mode
- Emoji theme picker
- Leaderboard of all-time best scores

## License

MIT
