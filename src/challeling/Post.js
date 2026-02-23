export default function Post({ namPer, text, p }) {
  return (
    <div
      style={{
        padding: "10px",
        border: "solid teal 5px",
        background: "white",
        margin: "25px",
      }}
    >
      <h1>{namPer}</h1>
      <h2>{text}</h2>
      <hr />
      <p>{p}</p>
    </div>
  );
}
