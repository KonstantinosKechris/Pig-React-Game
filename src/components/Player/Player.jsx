import "./Player.scss";

function Player({ name, score, currentScore, isActive, onNameChange }) {
  return (
    <div className={`player-section ${isActive ? "active" : ""}`}>
      <div className="player-name-wrapper">
        <input type="text" value={name} onChange={onNameChange} />
      </div>

      <p className="total-score">{score}</p>

      <div className="currentScore">
        <p className="current-label">Current</p>
        <p className="currentScore-value">{currentScore}</p>
      </div>
    </div>
  );
}

export default Player;
