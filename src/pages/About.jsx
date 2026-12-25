import { Link } from "react-router-dom";
function About() {
  return (
    <section className="about-page">
      <span className="eyebrow">ABOUT FIELDNOTES</span>
      <h1>Every story starts with an idea.</h1>
      <p>
        Fieldnotes is a simple community blog where
        people can share thoughts, discoveries, and
        lessons from everyday life.
      </p>
      <p>
        Read a story, learn something new, or publish
        a post of your own. This project is built with
        React and React Router.
      </p>
      <Link to="/new" className="button-link">
        Write your first story
      </Link>
    </section>
  );
}
export default About;
