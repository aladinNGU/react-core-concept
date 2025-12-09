import React, { useEffect, useState } from "react";

const Players = () => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setPlayers(data));
  }, []);
  return (
    <div>
      <h4>Players: {players.length}</h4>
      <ol style={{ border: "2px solid orange", padding: "20px" }}>
        {players.map((player) => (
          <li
            style={{
              border: "2px solid orange",
              margin: "10px",
              textAlign: "left",
              padding: "5px",
            }}
          >
            {player.name}
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Players;
