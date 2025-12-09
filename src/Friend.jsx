export default function Friend({ friend }) {
  const { name, email } = friend;
  return (
    <div
      style={{
        border: "2px solid orange",
        borderRadius: "15px",
        marginBottom: "10px",
        textAlign: "left",
        padding: "15px",
      }}
    >
      <h3>Name: {name}</h3>
      <h4>Email: {email}</h4>
    </div>
  );
}
