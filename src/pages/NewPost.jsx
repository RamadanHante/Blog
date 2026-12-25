import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
function NewPost({ addPost }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    body: ""
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }
  function validateForm() {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Please enter a title.";
    } else if (formData.title.trim().length < 5) {
      newErrors.title = "Title must be at least 5 characters.";
    }
    if (!formData.author.trim()) {
      newErrors.author = "Please enter your name.";
    } else if (formData.author.trim().length < 2) {
      newErrors.author = "Name must be at least 2 characters.";
    }
    if (!formData.body.trim()) {
      newErrors.body = "Please write your story.";
    } else if (formData.body.trim().length < 20) {
      newErrors.body = "Story must be at least 20 characters.";
    }
    return newErrors;
  }
  function handleSubmit(event) {
    event.preventDefault();
    const formErrors = validateForm();
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) {
      return;
    }
    const newPost = {
      id: Date.now(),
      title: formData.title.trim(),
      author: formData.author.trim(),
      body: formData.body.trim()
    };
    addPost(newPost);
    navigate("/");
  }
  return (
    <section className="form-page">
      <Link to="/" className="back-link">
        ← Back to stories
      </Link>
      <div className="form-heading">
        <span className="eyebrow">YOUR TURN TO WRITE</span>
        <h1>Publish a story</h1>
        <p>
          Share an idea, a lesson, or something
          worth remembering.
        </p>
      </div>
      <form
        className="post-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-group">
          <label htmlFor="title">Post title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Give your story a title"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={
              errors.title ? "title-error" : undefined
            }
          />
          {errors.title && (
            <p className="field-error" id="title-error">
              {errors.title}
            </p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="author">Author name</label>
          <input
            id="author"
            name="author"
            type="text"
            value={formData.author}
            onChange={handleChange}
            placeholder="Your name"
            aria-invalid={Boolean(errors.author)}
            aria-describedby={
              errors.author ? "author-error" : undefined
            }
          />
          {errors.author && (
            <p className="field-error" id="author-error">
              {errors.author}
            </p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="body">Your story</label>
          <textarea
            id="body"
            name="body"
            rows="8"
            value={formData.body}
            onChange={handleChange}
            placeholder="Start writing here..."
            aria-invalid={Boolean(errors.body)}
            aria-describedby={
              errors.body ? "body-error" : undefined
            }
          ></textarea>
          {errors.body && (
            <p className="field-error" id="body-error">
              {errors.body}
            </p>
          )}
        </div>
        <button type="submit" className="submit-button">
          Publish post <span aria-hidden="true">→</span>
        </button>
      </form>
    </section>
  );
}
export default NewPost;
