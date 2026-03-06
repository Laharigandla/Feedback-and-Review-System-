import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";

import Home from "./components/Home";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import Login from "./components/Login";
import Register from "./components/Register";

import { logout } from "./services/authService";

import "./Styles/styles.css";

function App() {
  // Retrieve user from localStorage to check roles
  const userStr = localStorage.getItem("user");
  const currentUser = userStr ? JSON.parse(userStr) : null;

  // Logical flags for role-based UI
  const isAdmin = currentUser?.role === "ROLE_ADMIN";
  const isUser = currentUser?.role === "ROLE_USER";

  const handleLogout = async () => {
    await logout(); //
    window.location.href = "/login"; // Force a clean reset of the app state
  };

  return (
    <Router>
      {/* HEADER SECTION */}
      <header className="app-header">
        <h1 className="app-title">📝 Feedback & Review System</h1>

        <nav className="nav-links">
          <Link to="/">Home</Link>

          {/* ✅ LOGIC: Only show "Give Feedback" to regular Users, NOT Admins */}
          {isUser && (
            <Link to="/feedback">Give Feedback</Link>
          )}

          {/* Show "List Feedback" to anyone who is logged in */}
          {currentUser && (
            <Link to="/list">List Feedback</Link>
          )}

          {!currentUser ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <div className="user-info-nav">
              <span style={{ color: "white", marginRight: "10px" }}>
                {currentUser.username} ({isAdmin ? "Admin" : "User"})
              </span>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </nav>
      </header>

      {/* ROUTES SECTION */}
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Prevent logged-in users from seeing login/register again */}
          <Route
            path="/login"
            element={!currentUser ? <Login /> : <Navigate to="/list" />}
          />
          <Route
            path="/register"
            element={!currentUser ? <Register /> : <Navigate to="/list" />}
          />

          {/* ✅ LOGIC: Admins are blocked from the feedback form route */}
          <Route
            path="/feedback"
            element={isUser ? <FeedbackForm /> : <Navigate to="/list" />}
          />

          {/* List is accessible to both roles once logged in */}
          <Route
            path="/list"
            element={currentUser ? <FeedbackList /> : <Navigate to="/login" />}
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;