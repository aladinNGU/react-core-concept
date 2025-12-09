import Actress from "./Actors";
import Actresses from "./Actresses";
import Lbrary from "./Library.jsx";
import Book from "./Book.jsx";
import "./App.css";
import ToDo from "./ToDo";
import Library from "./Library.jsx";
function App() {
  const actors = ["Salman", "Jashim", "Omar Sunny", "Bappa Raz", "Razzak"];
  const actresses = [
    {
      name: "Kazal",
      age: 55,
    },
    {
      name: "Moushumi",
      age: 55,
    },
    {
      name: "Preity Zinta",
      age: 55,
    },
  ];

  const books = [
    { id: 1, name: "HTML Cookbook", price: 500 },
    { id: 2, name: "CSS Cookbook", price: 300 },
    { id: 3, name: "JavaScript Cookbook", price: 600 },
    { id: 4, name: "React Cookbook", price: 800 },
  ];
  return (
    <div>
      <h1>React Core Concept</h1>
      {/* <Developer name="Mohammad Alauddin" topic="html"></Developer>
      <Developer name="Rafiqul Islam" topic="react"></Developer>
      <Developer name="Monowar Hossain" topic="expressjs"></Developer> */}

      {/* <ToDo task="Windows Update" isDone={true} time="50 minutes"></ToDo>
      <ToDo task="Back UP" isDone={true} time="1 hour"></ToDo>
      <ToDo task="Ghosting" isDone={false} time="2 hours"></ToDo>
      <ToDo task="Keyboard Replace" isDone={false} time="20 minutes"></ToDo> */}
      {actors.map((actor, index) => (
        <Actress key={index} actor={actor}></Actress>
      ))}

      {actresses.map((actress, index) => (
        <Actresses key={index} actress={actress}></Actresses>
      ))}
      <Library books={books}></Library>
    </div>
  );
}

// const devStyle = {
//   border: "2px solid red",
//   padding: "20px",
//   textAlign: "left",
//   borderRadius: "15px",
//   marginBottom: "10px",
// };

// function Developer(props) {
//   return (
//     <div style={devStyle}>
//       <h3>Developer Name : {props.name}</h3>
//       <h4>Developer Platform: {props.topic}</h4>
//     </div>
//   );
// }
export default App;
