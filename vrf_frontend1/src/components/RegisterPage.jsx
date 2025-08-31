import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation function
  const validate = () => {
    const newErrors = {};

    // Full Name
    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
    } else if (formData.name !== formData.name.trim()) {
      newErrors.name = "No leading or trailing spaces allowed";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    // Password
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return; // stop if validation fails

    try {
      const response = await axios.post("http://localhost:8080/api/auth/register", {
        username: formData.name.trim(),
        email: formData.email.trim(),
        phoneNumber: formData.phone.trim(),
        password: formData.password
      });
      console.log("Registered:", response.data);

      // After successful registration → send OTP
      await axios.post("http://localhost:8080/api/auth/send-otp", {
        phoneNumber: formData.phone.trim()
      });

      navigate("/otp-verification", { state: { phone: formData.phone.trim() } });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f0f2f5"
    },
    form: {
      background: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      width: "350px",
      textAlign: "center"
    },
    heading: {
      marginBottom: "20px",
      color: "#333"
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      borderRadius: "5px",
      border: "1px solid #ccc"
    },
    error: {
      color: "red",
      fontSize: "12px",
      marginTop: "-8px",
      marginBottom: "8px",
      textAlign: "left"
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "15px",
      background: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    },
    link: {
      marginTop: "10px",
      display: "block",
      color: "#007bff",
      cursor: "pointer"
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Register</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          style={styles.input}
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          style={styles.input}
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p style={styles.error}>{errors.email}</p>}

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          style={styles.input}
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <p style={styles.error}>{errors.phone}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          style={styles.input}
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <p style={styles.error}>{errors.password}</p>}

        <button type="submit" style={styles.button}>Register</button>

        <span style={styles.link} onClick={() => navigate("/")}>
          Already have an account? Login
        </span>
      </form>
    </div>
  );
}
