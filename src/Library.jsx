import Book from "./Book";

export default function Library({ books }) {
  return (
    <div>
      <h1>My Book Collections</h1>
      <h3>Total Books: {books.length}</h3>
      {books.map((book) => (
        <Book key={book.id} book={book}></Book>
      ))}
    </div>
  );
}
