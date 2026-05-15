import React from "react";

function Logs({ turns }) {
  console.log(turns);
  return (
    <ol id="log">
      {turns.map((turns) => {
        return (
          <li key={`${turns.square.row}${turns.square.col}`}>
            {turns.player} selected square {turns.square.row},{" "}
            {turns.square.col}{" "}
          </li>
        );
      })}
    </ol>
  );
}

export default Logs;
