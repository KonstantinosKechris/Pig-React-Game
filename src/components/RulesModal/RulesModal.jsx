import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import "./RulesModal.scss";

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

function RulesModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style} className="modal-content">
        <Typography id="modal-modal-title" variant="h6" component="h2">
          🎲 Pig Game Rules
        </Typography>

        <Typography id="modal-modal-description" sx={{ mt: 2 }}>
          1. The game is played by two players, taking turns. <br />
          2. On your turn, click Roll Dice to roll a number between 1 and 6.
          <br />
          3. If you roll 2–6, the number is added to your current score.
          <br />
          4. If you roll a 1, your current score is lost and your turn ends.
          <br />
          5. You can click Hold to keep your current score and pass the turn to
          the other player.
          <br />
          6. The first player to reach 20 points wins the round.
          <br />
          7. After a win, scores reset and a new round begins.
        </Typography>

        <Typography sx={{ mt: 2 }}>🎉 Good luck and have fun!</Typography>
      </Box>
    </Modal>
  );
}

export default RulesModal;
