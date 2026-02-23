import "./TagButtonStyle.css";
export default function TagButton({ img, name, icon }) {
  return (
    <button className="tagButton">
      <img src="../img.jpeg" alt="tag" />
      <span>{name}</span>
      <span>{icon}</span>
    </button>
  );
}
