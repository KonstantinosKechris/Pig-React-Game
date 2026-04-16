import "./NewGameModal.scss";

function NewGameModal({ OnCancelNewGame, OnConfirmNewGame }) {
  return (
    <>
      <div className="modal-overlay">
        <div className="modal">
          <p>Are you sure you want to end the current game and start new?</p>
          <div className="modal-buttons">
            <button onClick={OnCancelNewGame}>No</button>
            <button onClick={OnConfirmNewGame}>Yes</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewGameModal;
