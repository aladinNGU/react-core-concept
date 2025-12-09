export default function Book({ book }) {
  return (
    <div style={{ border: "2px solid red", marginBottom: "10px" }}>
      <h4>
        Name: {book.name}, Price: {book.price}
      </h4>
    </div>
  );
}
