import PostCard from "../components/PostCard";
import LoadingMessage from "../components/LoadingMessage";
function BlogHome({ posts, loading, error }) {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">A PLACE FOR GOOD IDEAS</span>
        <h1>Stories, thoughts, <em>and discoveries.</em></h1>
        <p>
          A small corner of the internet for sharing
          what we learn and what inspires us.
        </p>
      </section>
      <section className="posts-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE JOURNAL</span>
            <h2>Latest stories</h2>
          </div>
          <span className="post-count">
            {posts.length} posts
          </span>
        </div>
        {loading && <LoadingMessage />}
        {!loading && error && (
          <div className="state-message error-message">
            <h2>Something went wrong</h2>
            <p>{error}</p>
          </div>
        )}
        {!loading && !error && posts.length === 0 && (
          <div className="state-message">
            <h2>No posts yet</h2>
            <p>Be the first person to share a story.</p>
          </div>
        )}
        {!loading && !error && posts.length > 0 && (
          <div className="post-grid">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
export default BlogHome;
