import React from "react";

function Home() {
  return (
    <>
      {/* FEATURES SECTION */}
      <div className="features-section">
        <h2 className="features-title">Features</h2>

        <div className="features-container">
          <div className="feature-card">
            <h3>📝 Create Feedback</h3>
            <p>
              Users can submit feedback by providing their name, message, and
              rating.
            </p>
          </div>

          <div className="feature-card">
            <h3>✏️ Update Feedback</h3>
            <p>
              Users can update existing feedback to modify message or rating.
            </p>
          </div>

          <div className="feature-card">
            <h3>🗑️ Delete Feedback</h3>
            <p>
              Users can delete feedback entries that are no longer required.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Feedback & Review System</p>
      </footer>
    </>
  );
}

export default Home;
