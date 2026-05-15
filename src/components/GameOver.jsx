import React from "react";

function GameOver({ winner, resetGame }) {
  return (
    <div id="game-over">
      <h2>Game Over</h2>
      {winner ? <p>{winner} Winner</p> : <p>  It's a draw!</p>}
      <p>
        <button onClick={resetGame}>Play Again</button>
      </p>
    </div>
  );
}

export default GameOver;
