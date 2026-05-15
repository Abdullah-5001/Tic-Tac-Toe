# Tic Tac Toe — React Practice

A small Tic Tac Toe app built with React and Vite as a practice project.

## Features

- Simple two-player Tic Tac Toe game
- Move history / logs
- Game over detection and winning highlights

## Prerequisites

- Node.js (v14+) and npm or Yarn

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Project Structure

- public/ — static assets
- src/
  - App.jsx — app root
  - index.jsx — entry
  - index.css — global styles
  - assets/ — images and icons
  - components/ — React components
    - Header.jsx
    - GameBoard.jsx
    - Player.jsx
    - Logs.jsx
    - GameOver.jsx
    - WinningCombinations.jsx
  - context/ — React context providers
    - FlashMessageProvider.jsx

## How to play

Two players alternate placing X and O on the 3×3 grid. The first to line up three marks horizontally, vertically, or diagonally wins. If all squares fill with no winner, the game is a draw.

## Notes

- This project uses Vite for fast development.
- Edit components in `src/components` to explore or extend the game.

## License

This repository is provided as an educational example.

---

If you want, I can commit this file and push it to the remote branch.
