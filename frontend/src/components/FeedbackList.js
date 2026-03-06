import React, { useEffect, useState } from "react";
import {
  getAllFeedback,
  updateStatus,
  deleteFeedback,
  updateFeedback
} from "../services/feedbackService";

function FeedbackList() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);

  // Edit state
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [editMessage, setEditMessage] = useState("");
  const [editRating, setEditRating] = useState(1);

  // Logged-in user
  const currentUser = JSON.parse(localStorage.getItem("user"));

  // Load feedback
  const loadFeedback = () => {
    getAllFeedback(page, size)
      .then((response) => {
        setFeedbackList(response.data?.content || []);
        setTotalPages(response.data?.totalPages || 0);
      })
      .catch((error) => {
        console.error("Error loading feedback:", error);
        setFeedbackList([]);
        setTotalPages(0);
      });
  };

  useEffect(() => {
    loadFeedback();
  }, [page]);

  /* ================= ACTIONS ================= */

  const handleStatusUpdate = (id) => {
    updateStatus(id, "REVIEWED").then(() => loadFeedback());
  };

  const handleDelete = (feedback) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) {
      return;
    }

    deleteFeedback(feedback.id)
      .then(() => {
        if (feedbackList.length === 1 && page > 0) {
          setPage(page - 1);
        } else {
          loadFeedback();
        }
      })
      .catch(() => {
        alert("Action not allowed.");
      });
  };

  const handleEditClick = (feedback) => {
    setEditingFeedback(feedback);
    setEditMessage(feedback.message);
    setEditRating(feedback.rating);
  };

  const handleUpdateSave = () => {
    if (!editMessage.trim()) {
      alert("Message cannot be empty");
      return;
    }

    updateFeedback(editingFeedback.id, {
      ...editingFeedback,
      message: editMessage,
      rating: editRating
    })
      .then(() => {
        setEditingFeedback(null);
        loadFeedback();
      })
      .catch(() => {
        alert("Update failed.");
      });
  };

  return (
    <div className="body-container">
      <div className="list-container">
        <h2>Feedback List</h2>

        {feedbackList.length === 0 && <p>No feedback available</p>}

        {feedbackList.map((feedback) => (
          <div key={feedback.id} className="feedback-item">
            <p><strong>Name:</strong> {feedback.userName}</p>
            <p><strong>Message:</strong> {feedback.message}</p>
            <p><strong>Rating:</strong> {feedback.rating}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span className={feedback.status === "NEW" ? "new" : "reviewed"}>
                {feedback.status}
              </span>
            </p>

            {/* ✅ ADMIN LOGIC */}
                {currentUser?.role === "ROLE_ADMIN" && (
                    <div style={{ marginTop: "10px", border: "1px solid red", padding: "5px" }}>
                        <p style={{color: "red", fontSize: "12px"}}>Admin Controls</p>
                        {feedback.status === "NEW" && (
                            <button onClick={() => handleStatusUpdate(feedback.id)}>
                                Mark as Reviewed
                            </button>
                        )}
                        <button
                            style={{ marginLeft: "10px", backgroundColor: "#d32f2f", color: "white" }}
                            onClick={() => handleDelete(feedback)}
                        >
                            Delete
                        </button>
                    </div>
                )}

            {/* USER ACTIONS (Only own feedback) */}
            {currentUser?.role === "ROLE_USER" && currentUser.username === feedback.userName && (
              <>
                <button
                  style={{ marginLeft: "10px", backgroundColor: "#1976d2", color: "white" }}
                  onClick={() => handleEditClick(feedback)}
                >
                  Update
                </button>
                <button
                  style={{ marginLeft: "10px", backgroundColor: "#d32f2f", color: "white" }}
                  onClick={() => handleDelete(feedback)}
                >
                  Delete
                </button>
              </>
            )}

            {/* EDIT BOX (Visible only when editing) */}
            {editingFeedback && editingFeedback.id === feedback.id && (
              <div className="edit-box">
                <h4>Edit Feedback</h4>
                <textarea
                  value={editMessage}
                  onChange={(e) => setEditMessage(e.target.value)}
                /><br />
                <select
                  value={editRating}
                  onChange={(e) => setEditRating(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                </select><br />
                <button onClick={handleUpdateSave}>Save</button>
                <button onClick={() => setEditingFeedback(null)}>Cancel</button>
              </div>
            )}
          </div>
        ))}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
            <span style={{ margin: "0 10px" }}>Page {page + 1} of {totalPages}</span>
            <button disabled={page === totalPages - 1} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedbackList;
