import { useState } from "react";
import avatarX from "../assets/avatar-x.png";
import avatarO from "../assets/avatar-o.png";

const AVATARS = {
  X: avatarX,
  O: avatarO,
};

export default function Player({
  initialName,
  symbol,
  isActive,
  onChangeName,
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editablePlayerName = (
      <input type="text" required value={playerName} onChange={handleChange} />
    );
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <img
        src={AVATARS[symbol]}
        alt={`Avatar de ${playerName}`}
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          display: "block",
          margin: "0 auto 8px",
        }}
      />
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
