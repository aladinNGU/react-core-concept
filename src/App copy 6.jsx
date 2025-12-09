// Different ways to handle events in React

import { Suspense } from "react";
import "./App.css";
import Posts from "./Posts";

const fetchPosts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
};

function App() {
  const postsPromise = fetchPosts();
  return (
    <div>
      <Suspense fallback={<h3>Posts are Loading......</h3>}>
        <Posts postsPromise={postsPromise}></Posts>
      </Suspense>
    </div>
  );
}

export default App;
