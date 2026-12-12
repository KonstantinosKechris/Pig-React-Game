import { useState, useEffect } from "react";
import "./App.scss";
import RulesModal from "./components/RulesModal/RulesModal";
import ActionButtons from "./components/ActionButtons/ActionButtons";
import WinnerPopup from "./components/WinnerPopup/WinnerPopup";
import NewGameModal from "./components/NewGameModal/NewGameModal";
import Dice from "./components/Dice/Dice";
import Player from "./components/Player/Player";

function App() {
  const [rulesPopupVisible, setRulesPopupVisible] = useState(false); // rules of the game

  const [player1, setPlayer1] = useState("Player 1");
  const [player2, setPlayer2] = useState("Player 2");

  const [activePlayer, setActivePlayer] = useState(1);

  const [totalScore1, setTotalScore1] = useState(0);
  const [totalScore2, setTotalScore2] = useState(0);

  const [currentScore1, setCurrentScore1] = useState(0);
  const [currentScore2, setCurrentScore2] = useState(0);

  const [dice, setDice] = useState(null); // holds value of the dice
  const [winner, setWinner] = useState(null);

  const [newGameModal, SetNewGameModal] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const switchPlayer = () => {
    setActivePlayer((prev) => (prev === 1 ? 2 : 1));
  };

  const OnRollDiceClickHandler = () => {
    if (winner) return;

    const rolled = Math.floor(Math.random() * 6) + 1;
    setDice(rolled);

    if (rolled === 1) {
      if (activePlayer === 1) {
        setCurrentScore1((prev) => Math.floor(prev / 2));
      } else {
        setCurrentScore2((prev) => Math.floor(prev / 2));
      }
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
          setActivePlayer(2);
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
          setActivePlayer(1);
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
      <RulesModal
        open={rulesPopupVisible}
        onClose={() => setRulesPopupVisible(false)}
      />

      <WinnerPopup
        open={snackbarOpen}
        message={snackbarMessage}
        onClose={() => setSnackbarOpen(false)}
      />

      <ActionButtons
        onRollDice={OnRollDiceClickHandler}
        onHold={OnHoldClickHandler}
        onNewGame={OnNewGameClickHandler}
      />

      <div className="game-container">
        <Player
          name={player1}
          score={totalScore1}
          currentScore={currentScore1}
          isActive={activePlayer === 1}
          onNameChange={(e) => setPlayer1(e.target.value)}
        />

        <Player
          name={player2}
          score={totalScore2}
          currentScore={currentScore2}
          isActive={activePlayer === 2}
          onNameChange={(e) => setPlayer2(e.target.value)}
        />
      </div>

      <Dice dice={dice} />

      {newGameModal && (
        <NewGameModal
          OnCancelNewGame={cancelNewGame}
          OnConfirmNewGame={confirmNewGame}
        />
      )}
    </>
  );
}

export default App;
