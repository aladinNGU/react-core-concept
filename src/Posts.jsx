import { use } from "react";
import Post from "./Post";

export default function Posts({ postsPromise }) {
  const posts = use(postsPromise);
  return (
    <div>
      <h4>All Posts: {posts.length} </h4>
      {posts.map((post) => (
        <Post post={post}></Post>
      ))}
    </div>
  );
}
