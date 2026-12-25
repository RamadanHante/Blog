import { Link, useParams } from "react-router-dom";
import LoadingMessage from "../components/LoadingMessage";
function PostDetail({ posts, loading, error }) {
  const { id } = useParams();
  const post = posts.find(
    (item) => String(item.id) === id
  );

  if (loading) {
    return <LoadingMessage />;
  }
  if (error) {
    return (
      <div className="state-message error-message">
        <h2>Post could not be loaded</h2>
        <p>{error}</p>
        <Link to="/" className="text-link">
          Back to home
        </Link>
      </div>
    );
  }
  if (!post) {
    return (
      <div className="state-message">
        <span className="eyebrow">STORY NOT FOUND</span>
        <h2>We couldn't find that post.</h2>
        <p>The post may not exist or the link may be incorrect.</p>
        <Link to="/" className="button-link">
          Back to all posts
        </Link>
      </div>
    );
  }

  return (
    <article className="detail-page">
      <Link to="/" className="back-link">
        ← All stories
      </Link>

      <span className="eyebrow">COMMUNITY STORY</span>
      <h1>{post.title}</h1>

      <div className="detail-meta">
        Written by {post.author || "Guest Writer"}
      </div>

      <div className="detail-divider"></div>

      <p className="detail-body">{post.body}</p>
    </article>
  );
}
export default PostDetail;
