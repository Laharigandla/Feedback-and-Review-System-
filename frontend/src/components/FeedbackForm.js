import React, { useState } from "react";
import { createFeedback } from "../services/feedbackService";

function FeedbackForm() {
  const [userName, setUserName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(1);
  const [loading, setLoading] = useState(false);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  if (!currentUser || currentUser.role !== "ROLE_USER") {
    return <p style={{ textAlign: "center" }}>Only users can submit feedback.</p>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName.trim() || !message.trim()) {
      alert("Please fill all fields before submitting feedback");
      return;
    }

    const feedback = {
      userName,
      message,
      rating
    };

    try {
      setLoading(true);
      await createFeedback(feedback);
      alert("Feedback submitted successfully");
      setUserName("");
      setMessage("");
      setRating(1);
    } catch (error) {
      console.error("Submit error 👉", error);
      alert("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="body-container">
      <div className="card">
        <h2>Submit Feedback</h2>

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

          <label>Feedback</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <label>Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackForm;
