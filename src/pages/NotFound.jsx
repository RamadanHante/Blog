import { Link } from "react-router-dom";
function NotFound() {
  return (
    <section className="state-message not-found">
      <span className="error-code">404</span>
      <h1>Page not found</h1>
      <p>
        Sorry, the page you are looking for
        doesn't exist.
      </p>
      <Link to="/" className="button-link">
        Return home
      </Link>
    </section>
  );
}
export default NotFound;
