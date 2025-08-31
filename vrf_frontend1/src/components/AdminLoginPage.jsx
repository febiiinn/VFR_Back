// src/components/AdminLoginPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Backend API
  const API_URL = "http://localhost:8080/api/auth/admin-login";

  useEffect(() => {
    // ✅ Reset body styles for full-screen
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.backgroundColor = "#0d1b2a";
    document.body.style.overflow = "hidden"; // disable scroll
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(API_URL, {
        username: username,
        password: password,
      });

      const { token, username: loggedInAdmin, role } = response.data;
      console.log("Admin login successful:", response.data);

      if (role !== "ADMIN") {
        setError("Access denied: You are not an admin.");
        return;
      }

      // ✅ Store token + role in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("username", loggedInAdmin);
      localStorage.setItem("role", role);

      setError("");

      // ✅ Redirect to Admin Dashboard
      navigate("/admin-dashboard", { state: { username: loggedInAdmin } });
    } catch (err) {
      console.error("Admin login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid admin credentials!");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.icon}>🛡️</div>
        <h2 style={styles.title}>Admin Portal</h2>
        <p style={styles.subtitle}>VAS Feedback and Rating System</p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter your username or email"
            style={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter your password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div style={styles.row}>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember" style={styles.label}>
              Remember me
            </label>
          </div>

          {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

          <button type="submit" style={styles.loginBtn}>
            Login to Admin Dashboard
          </button>
        </form>

        <p style={styles.link} onClick={() => navigate("/")}>
          ← Return to User Login
        </p>
        <p style={styles.secure}>🔒 Secure Administrator Access</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d1b2a",
  },
  card: {
    backgroundColor: "#1b263b",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
    width: "350px",
    color: "#fff",
    textAlign: "center",
  },
  icon: { fontSize: "32px", marginBottom: "10px" },
  title: { margin: "5px 0", fontSize: "22px" },
  subtitle: { marginBottom: "20px", fontSize: "14px", color: "#ccc" },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "1px solid #333",
    backgroundColor: "#0d1b2a",
    color: "#fff",
  },
  row: { display: "flex", alignItems: "center", gap: "6px", marginBottom: "15px" },
  label: { fontSize: "13px", color: "#ccc" },
  loginBtn: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  link: { fontSize: "13px", color: "#61dafb", cursor: "pointer", margin: "8px 0" },
  secure: { fontSize: "12px", color: "#4caf50", marginTop: "5px" },
};

export default AdminLoginPage;
