// export default function ToDo({ task, isDone, time }) {
//   return (
//     <div>
//       <h3>Task: {task}</h3>
//       <h4>IsDone: {isDone}</h4>
//       <h5>Tine consumed: {time}</h5>
//     </div>
//   );
// }

// if statement
// export default function ToDo({ task, isDone }) {
//   if (isDone === true) {
//     return <li> Done: {task} </li>;
//   } else {
//     return <li>Do Now: {task}</li>;
//   }
// }

// ternary operator
// export default function ToDo({ task, isDone }) {
//   return isDone ? <li>Done: {task}</li> : <li>Done now: {task}</li>;
// }

// Logical operator &&
// export default function ToDo({ task, isDone }) {
//   return isDone && <li>Done: {task}</li>;
// }

// || OPERATOR (more confusing )
// isDone = true  → returns true       ❌ Can't render
// isDone = false → returns <li>...    ✅ Can render
// The || operator returns the JSX only when the first value is falsy,
// which is why it doesn't render when isDone is true!
export default function ToDo({ task, isDone }) {
  return isDone || <li>Done now: {task}</li>;
}
