import React from "react";
import Player from "./Player";

function Header({ activePlayer, onPlayerNameChange, player }) {
  console.log(player);
  return (
    <ol id="players" className="highlight-player">
      <Player
        name={player.X}
        onPlayerNameChange={onPlayerNameChange}
        symbol="O"
        isActive={activePlayer === "O"}
      />
      <Player
        name={player.O}
        onPlayerNameChange={onPlayerNameChange}
        symbol="X"
        isActive={activePlayer === "X"}
      />
    </ol>
  );
}

export default Header;
