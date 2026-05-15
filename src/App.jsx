import Header from "./components/Header";
import { useFlashMessage } from "./context/FlashMessageProvider";
import GameBoard from "./components/GameBoard";
import { useEffect, useState } from "react";
import Player from "./components/Player";
import Logs from "./components/Logs";
import { WINNING_COMBINATIONS } from "./components/WinningCombinations";
import GameOver from "./components/GameOver";

const gameSquares = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const activePlayer = (gameLogs) => {
  let currentPlayer = "X";
  if (gameLogs.length > 0 && gameLogs[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
};

const deriveGameState = (gameLogs) => {
  const gameState = gameSquares.map((row) => [...row]);

  gameLogs.forEach((element) => {
    const { square, player } = element;
    const { row, col } = square;
    gameState[row][col] = player;
  });
  return gameState;
};

const dervieWinner = (gameState) => {
  let winner = null;
  const isDraw = gameLogs.length === 9 && !winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstCombination =
      gameState[combination[0].row][combination[0].column];
    const secondCombination =
      gameState[combination[1].row][combination[1].column];
    const thirdCombination =
      gameState[combination[2].row][combination[2].column];
    if (
      firstCombination &&
      firstCombination === secondCombination &&
      firstCombination === thirdCombination
    ) {
      // Handle winning condition
      winner = playerNames[firstCombination];
      break;
    }
  }
  return { winner, isDraw };
};

function App() {
  const [gameLogs, setGameLogs] = useState([]);
  const { message, showMessage, clearMessage } = useFlashMessage();
  const [playerNames, setPlayerNames] = useState({
    X: "Player 1",
    O: "Player 2",
  });
  
  activePlayer(gameLogs);

  const gameState = deriveGameState(gameLogs);

  const { winner, isDraw } = dervieWinner(gameState);

  const handleSelectSquare = (rowIndex, colIndex) => {
    setGameLogs((prevLogs) => {
      const newTurns = [
        {
          square: { row: rowIndex, col: colIndex },
          player: activePlayer(prevLogs),
        },
        ...prevLogs,
      ];
      return newTurns;
    });
  };

  const resetGame = () => {
    setGameLogs([]);
  };

  const handlePlayerNameChange = (player, newName) => {
    setPlayerNames((prevNames) => {
      return {
        ...prevNames,
        [player]: newName,
      };
    });
  };

  return (
    <main>
      <div id="game-container">
        <Header
          player={playerNames}
          activePlayer={activePlayer(gameLogs)}
          onPlayerNameChange={handlePlayerNameChange}
        />
        {(winner || isDraw) && (
          <GameOver winner={winner} resetGame={resetGame} />
        )}
        <GameBoard onSelectSquare={handleSelectSquare} turns={gameState} />
      </div>
      <Logs turns={gameLogs} />
    </main>
  );
}

export default App;
