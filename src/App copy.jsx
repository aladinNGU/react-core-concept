import Library from "./Library.jsx";

function RenderingBookList() {
  const books = [
    { id: 1, name: "HTML Cookbook", price: 500 },
    { id: 2, name: "CSS Cookbook", price: 300 },
    { id: 3, name: "JavaScript Cookbook", price: 600 },
    { id: 4, name: "React Cookbook", price: 800 },
  ];
  return (
    <div>
      <Library books={books}></Library>
    </div>
  );
}

export default RenderingBookList;
