import { useEffect, useState } from "react";
import "./App.css";
import {
  Routes,
  Route,
  NavLink,
  Link,
  useLocation
} from "react-router-dom";
import BlogHome from "./pages/BlogHome";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
function App() {
  const location = useLocation();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load blog posts.");
        }
        return response.json();
      })
      .then((data) => {
        const englishPosts = data.posts.map((post) => ({
          id: post.id,
          title: post.title,
          body: post.body,
          author: `Author ${post.userId}`
        }));
        setPosts(englishPosts);
        setLoading(false);
      })
      .catch(() => {
        setError(
          "We couldn't load the posts. Please check your connection and try again."
        );
        setLoading(false);
      });
  }, []);
  function addPost(newPost) {
    setPosts((currentPosts) => [
      newPost,
      ...currentPosts
    ]);
  }
  return (
    <div className="app">
      <header className="site-header">
        <nav className="navbar">
          <Link to="/" className="brand">
            <span className="brand-mark">F</span>
            <span>Fieldnotes</span>
          </Link>
          <div className="nav-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/new"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Write a post
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              About
            </NavLink>
          </div>
        </nav>
      </header>
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <BlogHome
                posts={posts}
                loading={loading}
                error={error}
              />
            }
          />
          <Route
            path="/posts/:id"
            element={
              <PostDetail
                posts={posts}
                loading={loading}
                error={error}
              />
            }
          />
          <Route
            path="/new"
            element={<NewPost addPost={addPost} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>Fieldnotes — Stories worth sharing.</p>
        <span>Built with React</span>
      </footer>
    </div>
  );
}
export default App;
