// Different ways to handle events in React

import "./App.css";

function App() {
  // Way 1: Normal function
  function handleClick1() {
    alert("Normal function >> Clicked");
  }
  // Way-2: Arrow function
  const handleClick2 = () => alert("Arrow function >> Clicked");

  // Way 3: Passing Parameter
  const handleClicked3 = (num) => {
    const result = num + 10;
    alert(`Passing parameter Click, Result: ${result}`);
  };

  const buttonStyle = {
    border: "2px solid orange",
    marginRight: "10px",
  };

  return (
    <div>
      <button style={buttonStyle} onClick={handleClick1}>
        Normal function
      </button>
      <button style={buttonStyle} onClick={handleClick2}>
        Arrow function
      </button>
      <button style={buttonStyle} onClick={() => handleClicked3(10)}>
        Passing Parameter
      </button>
      {/* Way 4: Inline arrow function */}
      <button
        style={buttonStyle}
        onClick={() => alert("Inline function >> Clicked")}
      >
        inline function
      </button>
    </div>
  );
}

export default App;
