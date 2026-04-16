import "./Dice.scss";
function Dice({ dice }) {
  return (
    <div className="dice-wrapper">
      <div>
        {dice && (
          <img src={`/dice-${dice}.png`} alt={`Dice ${dice}`} width={"100px"} />
        )}
      </div>
    </div>
  );
}
export default Dice;
