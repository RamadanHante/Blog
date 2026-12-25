import { Link } from "react-router-dom";

function PostCard({ post }) {
  const shortBody =
    post.body.length > 115
      ? post.body.slice(0, 115) + "..."
      : post.body;
  return (
    <article className="post-card">
      <div className="post-card-top">
        <span className="post-category">COMMUNITY STORY</span>
        <span className="post-number">
          #{post.id}
        </span>
      </div>

      <h2>{post.title}</h2>
      <p className="post-excerpt">{shortBody}</p>

      <div className="post-card-bottom">
        <span>By {post.author || "Guest Writer"}</span>
        <Link to={`/posts/${post.id}`}>
          Read story <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
export default PostCard;
