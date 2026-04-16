import "./ActionButtons.scss";

function ActionButtons({ onRollDice, onHold, onNewGame }) {
  return (
    <div className="action-buttons-wrapper">
      <div>
        <button className="action-btn" onClick={onRollDice}>
          🎲 <span>Roll Dice</span>
        </button>
      </div>

      <div>
        <button className="action-btn" onClick={onHold}>
          📥 <span>Hold</span>
        </button>
      </div>

      <div>
        <button className="action-btn" onClick={onNewGame}>
          🔄 <span>New Game</span>
        </button>
      </div>
    </div>
  );
}

export default ActionButtons;
