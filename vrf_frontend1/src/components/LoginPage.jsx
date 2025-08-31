import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function LoginPage() {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState(""); // 👈 phone instead of username
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Backend API base (user login)
  const API_URL = "http://localhost:8080/api/auth/user-login";

  // Sign In handler
  const handleSignIn = async () => {
    try {
      const response = await axios.post(API_URL, {
        phoneNumber: phoneNumber, // backend expects phoneNumber
        password: password,
      });

      // Response example:
      // { token: "...", username: "John Doe", role: "USER", message: "User logged in successfully" }
      const { token, username: fullName, role } = response.data;

      console.log("Login successful:", response.data);

      // Store token in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("fullName", fullName); // 👈 storing full name instead of "username"
      localStorage.setItem("role", role);

      setError("");

      // Redirect user to dashboard
      navigate("/dashboard", { state: { fullName } });
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid phone number or password!");
    }
  };

  return (
    <div style={styles.container}>
      {/* Left Side */}
      <div style={styles.left}>
        <h2 style={styles.logo}>📊 VAS Rating</h2>
        <h1 style={styles.welcome}>Welcome Back!</h1>
        <p style={styles.text}>
          Access your VAS Feedback & Rating dashboard to manage your service
          ratings, collect customer feedback, and improve your business
          performance.
        </p>
        <ul style={styles.list}>
          <li>📑 Collect valuable customer feedback</li>
          <li>📊 Analyze service performance metrics</li>
          <li>💡 Improve customer satisfaction</li>
        </ul>
      </div>

      {/* Right Side */}
      <div style={styles.right}>
        {/* Admin Button at Top-Right */}
        <div style={styles.topBar}>
          <button style={styles.adminBtn} onClick={() => navigate("/admin")}>
            Admin
          </button>
        </div>

        <h2 style={styles.signinTitle}>Sign In to Your Account</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Phone Number</label>
          <input
            type="text"
            placeholder="Enter your phone number"
            style={styles.input}
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

        <div style={styles.options}>
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="/" style={styles.forgot}>
            Forgot Password?
          </a>
        </div>

        <button style={styles.button} onClick={handleSignIn}>
          Sign In
        </button>

        <p style={styles.register}>
          Don’t have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register Now
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100%",
    backgroundColor: "#f5f7fa",
    fontFamily: "Arial, sans-serif",
    flexWrap: "wrap",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #007bff, #0056d6)",
    color: "#fff",
    padding: "60px 40px",
    minWidth: "300px",
  },
  logo: { fontSize: "20px", marginBottom: "30px" },
  welcome: { fontSize: "28px", marginBottom: "15px" },
  text: { fontSize: "15px", lineHeight: "1.5", marginBottom: "30px" },
  list: { listStyle: "none", padding: 0, fontSize: "15px", lineHeight: "2" },
  right: {
    flex: 1,
    backgroundColor: "#fff",
    padding: "60px 40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minWidth: "300px",
    position: "relative",
  },
  topBar: {
    position: "absolute",
    top: "20px",
    right: "20px",
  },
  adminBtn: {
    padding: "8px 14px",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
  },
  signinTitle: {
    fontSize: "22px",
    marginBottom: "25px",
    color: "#333",
    marginTop: "50px",
  },
  formGroup: { marginBottom: "20px" },
  label: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
  },
  options: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    fontSize: "14px",
  },
  forgot: { color: "#007bff", textDecoration: "none" },
  button: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "15px",
  },
  register: { fontSize: "14px", textAlign: "center", color: "#555" },
};

export default LoginPage;
