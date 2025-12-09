const actressStyle = {
  border: "2px solid orange",
  marginBottom: "10px",
  textAlign: "left",
  padding: "10px",
  borderRadius: "15px",
};
export default function Actresses({ actress }) {
  return (
    <div style={actressStyle}>
      <h3>Name: {actress.name}</h3>
      <h4>Age: {actress.age}</h4>
    </div>
  );
}
