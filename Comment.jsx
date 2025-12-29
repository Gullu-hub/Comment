import "bootstrap/dist/css/bootstrap.min.css";
import { useRef, useState } from "react";

const FormValidation = () => {
  const nameRef = useRef();
  const emailRef = useRef();
  const commentRef = useRef();
  const reviewRef = useRef();

  const [error, setError] = useState("");

  const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const comment = commentRef.current.value.trim();
    const review = reviewRef.current.value.trim();

    if (!name || !email || !comment || !review) {
      setError("All fields are required.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    alert("Form submitted successfully!");

    nameRef.current.value = "";
    emailRef.current.value = "";
    commentRef.current.value = "";
    reviewRef.current.value = "";
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Uncontrol Component</h3>
      <form onSubmit={handleSubmit} className="w-50">
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="form-group mb-3">
          <label>Name</label>
          <input type="text" ref={nameRef} className="form-control" placeholder="Enter your name" />
        </div>

        <div className="form-group mb-3">
          <label>Email</label>
          <input type="text" ref={emailRef} className="form-control" placeholder="Enter your email" />
        </div>

        <div className="form-group mb-3">
          <label>Comments</label>
          <textarea ref={commentRef} className="form-control" rows="3" placeholder="Write your comments..."></textarea>
        </div>

        <div className="form-group mb-3">
          <label>Reviews</label>
          <textarea ref={reviewRef} className="form-control" rows="3" placeholder="Write your reviews..."></textarea>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormValidation;