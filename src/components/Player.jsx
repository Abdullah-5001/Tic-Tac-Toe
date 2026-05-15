import React, { useEffect, useState } from "react";
import { useFlashMessage } from "../context/FlashMessageProvider";

function Player({ name, symbol, isActive, onPlayerNameChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(name);
  const { message, showMessage, clearMessage } = useFlashMessage();

  useEffect(() => {
    onPlayerNameChange(symbol, playerName);
  }, [playerName]);
  const handleSave = () => {
    setIsEditing((isEditing) => !isEditing);
    // if (!isEditing) {
    //   showMessage("success", "Player name updated successfully!", true);
    // }
  };

  return (
    <>
      <li className={isActive ? "active" : undefined}>
        <span className="player">
          {isEditing ? (
            <input
              type="text"
              value={playerName}
              onChange={(e) => {
                setPlayerName(e.target.value);
              }}
            />
          ) : (
            <span className="player-name">{playerName}</span>
          )}
          <span className="player-symbol">{symbol}</span>
          <button
            type="button"
            // onClick={() => {
            //   setIsEditing(!isEditing);
            // }}
            onClick={() => {
              handleSave();
            }}
          >
            {isEditing ? "Save" : "Edit"}
          </button>
        </span>
      </li>
    </>
  );
}

export default Player;
