import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function OTPVerificationPage() {
  const navigate = useNavigate();
  const location = useLocation();   // moved inside component
  const phone = location.state?.phone;

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cooldown, setCooldown] = useState(0); // Countdown in seconds

  //  Dummy OTP

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f0f2f5",
    },
    form: {
      background: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      width: "350px",
      textAlign: "center",
    },
    heading: {
      marginBottom: "20px",
      color: "#333",
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      borderRadius: "5px",
      border: "1px solid #ccc",
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "15px",
      background: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
    },
    resendBtn: {
      marginTop: "12px",
      background: "none",
      border: "none",
      color: "#007bff",
      cursor: "pointer",
      textDecoration: "underline",
      fontSize: "14px",
    },
    resendDisabled: {
      marginTop: "12px",
      background: "none",
      border: "none",
      color: "#999",
      fontSize: "14px",
      cursor: "not-allowed",
    },
    error: {
      color: "red",
      marginTop: "10px",
    },
    success: {
      color: "green",
      marginTop: "10px",
    },
  };

  // Countdown effect
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post("http://localhost:8080/api/auth/verify-otp", {
        phoneNumber: phone,
        otp: otp.trim()  // ensure no whitespace
      });

      if (res.data === true) {
        alert("OTP verified successfully. Please login now.");
        navigate("/");  // go to login page
      } else {
        setError("Invalid or expired OTP");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Verification failed");
    }
  };


  const handleResend = async () => {
    if (cooldown > 0) return;
    setCooldown(15);

    try {
      await axios.post("http://localhost:8080/api/auth/send-otp", { phoneNumber: phone });
      setMessage("A new OTP has been sent to your registered phone number.");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend OTP");
    }
  };


  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleVerify}>
        <h2 style={styles.heading}>OTP Verification</h2>
        <input
          type="text"
          placeholder="Enter OTP"
          style={styles.input}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
        <button type="submit" style={styles.button}>
          Verify OTP
        </button>

        {/* Resend OTP button with cooldown */}
        <button
          type="button"
          style={cooldown > 0 ? styles.resendDisabled : styles.resendBtn}
          onClick={handleResend}
          disabled={cooldown > 0}
        >
          {cooldown > 0 ? `Resend OTP in ${cooldown}s` : "Resend OTP"}
        </button>

        {error && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}
      </form>
    </div>
  );
}
