import "./BubbleHi.css";

const BubbleHi = ({ text = "Play dumb" }) => {
  return <div className="bubble bubble--highlight">{text}</div>;
};

export default BubbleHi;
