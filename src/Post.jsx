export default function Post({ post }) {
  return (
    <div style={{ border: "2px solid orange", marginBottom: "20px" }}>
      <h4>{post.title}</h4>
      <p>{post.body}</p>
    </div>
  );
}
