import { useState } from "react";
import "./App.css";

function App() {
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  const [activePlayer, setActivePlayer] = useState(player1);

  const [totalScore1, setTotalScore1] = useState(0);
  const [totalScore2, setTotalScore2] = useState(0);

  const [currentScore1, setCurrentScore1] = useState(0);
  const [currentScore2, setCurrentScore2] = useState(0);

  const [dice, setDice] = useState(null);
  const [winner, setWinner] = useState(null);

  const [newGameModal, SetNewGameModal] = useState(false);

  const switchPlayer = () => {
    setActivePlayer((prev) => (prev === player1 ? player2 : player1));
  };

  const OnRollDiceClickHandler = () => {
    if (winner) return;

    const rolled = Math.floor(Math.random() * 6) + 1;
    setDice(rolled);

    if (rolled === 1) {
      switchPlayer();
    } else {
      if (activePlayer === player1) {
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
    SetNewGameModal(true);
  };

  const confirmNewGame = () => {
    setActivePlayer(player1);
    setTotalScore1(0);
    setTotalScore2(0);
    setCurrentScore1(0);
    setCurrentScore2(0);
    setDice(null);
    setWinner(null);
    SetNewGameModal(false);
  };

  const cancelNewGame = () => {
    SetNewGameModal(false);
  };

  return (
    <>
      <div className="action-buttons-wrapper">
        <div>
          <button className="action-btn" onClick={OnRollDiceClickHandler}>
            🎲 Roll Dice
          </button>
        </div>

        <div>
          <button className="action-btn">📥 Hold</button>
        </div>

        <div>
          <button className="action-btn" onClick={OnNewGameClickHandler}>
            🔄 New Game
          </button>
        </div>
      </div>

      <div className="game-container">
        <div
          className={`player-section ${
            activePlayer === player1 ? "active" : ""
          }`}
        >
          <div className="player-name-wrapper">
            <input
              type="text"
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
            />
          </div>

          <p className="total-score">{totalScore1}</p>

          <div className="currentScore">
            <p className="current-label">Current</p>
            <p className="currentScore-value">{currentScore1}</p>
          </div>
        </div>

        <div
          className={`player-section ${
            activePlayer === player2 ? "active" : ""
          }`}
        >
          <div className="player-name-wrapper">
            <input
              type="text"
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
            />
          </div>

          <p className="total-score">{totalScore2}</p>

          <div className="currentScore">
            <p className="current-label">Current</p>
            <p className="currentScore-value">{currentScore2}</p>
          </div>
        </div>
      </div>

      <div className="dice-wrapper">
        <div>
          {dice && (
            <img
              src={`/dice-${dice}.png`}
              alt={`Dice ${dice}`}
              width={"100px"}
            />
          )}
        </div>
      </div>

      {newGameModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p>Are you sure you want to end the current game and start new?</p>
            <div className="modal-buttons">
              <button onClick={cancelNewGame}>No</button>
              <button onClick={confirmNewGame}>Yes</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
