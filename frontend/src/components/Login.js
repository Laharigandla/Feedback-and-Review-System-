import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8080/auth/login";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        API_URL,
        { username, password },
        { withCredentials: true }
      );

      if (response.data?.success) {
        // ✅ IMPORTANT: Save user for navbar
        localStorage.setItem(
          "user",
          JSON.stringify({
            username: response.data.username,
            role: response.data.role
          })
        );

        // ✅ Force UI refresh so Logout appears
        navigate("/list");
        window.location.reload();
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="body-container">
      <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
        <h2>Login</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
