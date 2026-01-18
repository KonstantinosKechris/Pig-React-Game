import { useState, useEffect } from "react";
import "./App.css";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function App() {
  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  const [activePlayer, setActivePlayer] = useState(1);

  const [totalScore1, setTotalScore1] = useState(0);
  const [totalScore2, setTotalScore2] = useState(0);

  const [currentScore1, setCurrentScore1] = useState(0);
  const [currentScore2, setCurrentScore2] = useState(0);

  const [dice, setDice] = useState(null);
  const [winner, setWinner] = useState(null);

  const [newGameModal, SetNewGameModal] = useState(false);

  const [rulesPopupVisible, setRulesPopupVisible] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const switchPlayer = () => {
    setActivePlayer((prev) => (prev === 1 ? 2 : 1));
  };

  const OnRollDiceClickHandler = () => {
    if (winner) return;

    const rolled = Math.floor(Math.random() * 6) + 1;
    setDice(rolled);

    if (rolled === 1) {
      switchPlayer();
    } else {
      if (activePlayer === 1) {
        const newScore = currentScore1 + rolled;
        setCurrentScore1((prev) => prev + rolled);
        if (newScore >= 20) {
          setWinner(player1);
          setTotalScore1((prev) => prev + 1);
          setSnackbarMessage(`${player1} won the game! 🎉`);
          setSnackbarOpen(true);
          setCurrentScore1(0);
          setCurrentScore2(0);
          setDice(null);
          setWinner(null);
        }
      } else {
        const newScore = currentScore2 + rolled;
        setCurrentScore2((prev) => prev + rolled);
        if (newScore >= 20) {
          setWinner(player2);
          setTotalScore2((prev) => prev + 1);
          setSnackbarMessage(`${player2} won the game! 🎉`);
          setSnackbarOpen(true);
          setCurrentScore1(0);
          setCurrentScore2(0);
          setDice(null);
          setWinner(null);
        }
      }
    }
  };

  const OnHoldClickHandler = () => {
    if (activePlayer === 1) {
      setCurrentScore1(currentScore1);
    } else {
      setCurrentScore2(currentScore2);
    }
    switchPlayer();
  };

  const OnNewGameClickHandler = () => {
    SetNewGameModal(true);
  };

  const confirmNewGame = () => {
    setActivePlayer((prev) => (prev === 1 ? 2 : 1));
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

  useEffect(() => {
    setRulesPopupVisible(true);
  }, []);

  return (
    <>
      <Modal
        open={rulesPopupVisible}
        onClose={() => setRulesPopupVisible(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} className="modal-content">
          <Typography id="modal-modal-title" variant="h6" component="h2">
            🎲 Pig Game Rules
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            1. The game is played by two players, taking turns. <br /> 2. On
            your turn, click Roll Dice to roll a number between 1 and 6. <br />
            3. If you roll 2–6, the number is added to your current score.{" "}
            <br /> 4. If you roll a 1, your current score is lost and your turn
            ends. <br /> 5. You can click Hold to keep your current score and
            pass the turn to the other player. <br /> 6.The first player to
            reach 20 points wins the round. <br /> 7. After a win, scores reset
            and a new round begins.
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            🎉 Good luck and have fun!
          </Typography>
        </Box>
      </Modal>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      <div className="action-buttons-wrapper">
        <div>
          <button className="action-btn" onClick={OnRollDiceClickHandler}>
            🎲 <span>Roll Dice</span>
          </button>
        </div>

        <div>
          <button className="action-btn" onClick={OnHoldClickHandler}>
            📥 <span>Hold</span>
          </button>
        </div>

        <div>
          <button className="action-btn" onClick={OnNewGameClickHandler}>
            🔄 <span>New Game</span>
          </button>
        </div>
      </div>

      <div className="game-container">
        <div className={`player-section ${activePlayer === 1 ? "active" : ""}`}>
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

        <div className={`player-section ${activePlayer === 2 ? "active" : ""}`}>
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
