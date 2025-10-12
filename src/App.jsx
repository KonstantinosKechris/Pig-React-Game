import { useState } from "react";
import "./App.css";

function App() {
  const [activePlayer, setActivePlayer] = useState("Player 1");

  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  const [totalScore1, setTotalScore1] = useState(0);
  const [totalScore2, setTotalScore2] = useState(0);

  const [currentScore1, setCurrentScore1] = useState(0);
  const [currentScore2, setCurrentScore2] = useState(0);

  const [dice, setDice] = useState(null);
  const [winner, setWinner] = useState(null);

  const switchPlayer = () => {
    setActivePlayer((prev) => (prev === "Player 1" ? "Player 2" : "Player 1"));
  };

  const OnRollDiceClickHandler = () => {
    if (winner) return;

    const rolled = Math.floor(Math.random() * 6) + 1;
    setDice(rolled);

    if (rolled === 1) {
      switchPlayer();
    } else {
      if (activePlayer === "Player 1") {
        const newScore = currentScore1 + rolled;
        setCurrentScore1(newScore);
        if (newScore >= 20) {
          setWinner(player1);
          setTotalScore1((prev) => prev + 1);
          setCurrentScore1(0);
          setCurrentScore2(0);
          setDice(null);
          setWinner(null);
        }
      } else {
        const newScore = currentScore2 + rolled;
        setCurrentScore2(newScore);
        if (newScore >= 20) {
          setWinner(player2);
          setTotalScore2((prev) => prev + 1);
          setCurrentScore1(0);
          setCurrentScore2(0);
          setDice(null);
          setWinner(null);
        }
      }
    }
  };

  const OnNewGameClickHandler = () => {
    setActivePlayer("Player 1");
    setTotalScore1(0);
    setTotalScore2(0);
    setCurrentScore1(0);
    setCurrentScore2(0);
    setDice(null);
    setWinner(null);
  };

  return (
    <>
      <button onClick={OnNewGameClickHandler}>New Game</button>
      <div className="game-container">
        <div className="player-section active">
          <div className="player-name-wrapper">
            <input
              type="text"
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
            />
          </div>

          <p className="total-score">{totalScore1}</p>

          <div>
            <p>Current</p>
            <p>{currentScore1}</p>
          </div>
        </div>

        <div className="player-section">
          <div className="player-name-wrapper">
            <input
              type="text"
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
            />
          </div>

          <p className="total-score">{totalScore2}</p>

          <div>
            <p>Current</p>
            <p>{currentScore2}</p>
          </div>
        </div>
      </div>

      <div className="button-helpers-wrapper">
        <button onClick={OnRollDiceClickHandler}>Roll Dice</button>
        <div>
          {dice && (
            <img
              src={`/dice-${dice}.png`}
              alt={`Dice ${dice}`}
              width={"100px"}
            />
          )}
        </div>
        <button>Hold</button>
      </div>
    </>
  );
}

export default App;
