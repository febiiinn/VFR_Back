import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Profile() {
  const location = useLocation();

  // ✅ Load data from localStorage or location.state or defaults
  const getInitialData = () => {
    const saved = localStorage.getItem("userData");
    if (saved) return JSON.parse(saved);
    return location.state || {
      name: "John Doe",
      email: "john@example.com",
      role: "User",
      joined: "Jan 2024",
    };
  };

  const [userData, setUserData] = useState(getInitialData());
  const [editMode, setEditMode] = useState(false);

  // ✅ Make sure it stays in sync if localStorage changes
  useEffect(() => {
    const saved = localStorage.getItem("userData");
    if (saved) {
      setUserData(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  const handleSave = () => {
    setEditMode(false);
    localStorage.setItem("userData", JSON.stringify(userData)); // Save to localStorage
    alert("Profile Updated Successfully!");
  };

  return (
    <div>
      <style>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #2c3e50;
          padding: 10px 20px;
          color: #fff;
        }
        .logo { font-size: 20px; font-weight: bold; }
        .nav a { margin: 0 10px; text-decoration: none; color: #ecf0f1; }
        .nav a.active { font-weight: bold; color: #f1c40f; }
        .profile { display: flex; align-items: center; gap: 10px; }
        .avatar {
          width: 35px; height: 35px; border-radius: 50%;
          background: #3498db; color: white; display: flex;
          align-items: center; justify-content: center; font-weight: bold;
        }
        .profile-container {
          max-width: 600px; margin: 40px auto; background: #fff;
          border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          padding: 30px; text-align: center; font-family: 'Segoe UI', sans-serif;
        }
        .profile-title { font-size: 26px; font-weight: bold; margin-bottom: 15px; color: #2c3e50; }
        .profile-avatar {
          width: 120px; height: 120px; border-radius: 50%; background: #ddd;
          display: block; margin: 0 auto 15px; object-fit: cover;
        }
        .profile-info { margin-top: 15px; text-align: left; }
        .profile-info p, .profile-info input {
          margin: 10px 0; font-size: 16px; color: #555;
          width: 100%; padding: 8px; border-radius: 5px; border: 1px solid #ddd;
        }
        .profile-info strong { color: #2c3e50; }
        .profile-btn {
          margin-top: 20px; padding: 10px 20px; border: none;
          background: #3498db; color: #fff; border-radius: 5px;
          cursor: pointer; font-size: 16px; transition: 0.3s;
        }
        .profile-btn:hover { background: #2980b9; }
      `}</style>

      {/* 🔹 Top Navigation */}
      <header className="header">
        <div className="logo">⭐ VAS Feedback & Ratings</div>
        <nav className="nav">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>Services</NavLink>
          <NavLink to="/reviews" className={({ isActive }) => isActive ? "active" : ""}>My Reviews</NavLink>
          <NavLink to="/aboutus" className={({ isActive }) => isActive ? "active" : ""}>About Us</NavLink>
          <NavLink to="/help" className={({ isActive }) => isActive ? "active" : ""}>Help</NavLink>
        </nav>
        <div className="profile">
          <span>{userData.name}</span>
          <div className="avatar">{userData.name[0]}</div>
        </div>
      </header>

      {/* 🔹 Profile Section */}
      <div className="profile-container">
        <h1 className="profile-title">User Profile</h1>
        <img src="components/profile.jpg" alt="Profile" className="profile-avatar" />

        <div className="profile-info">
          {editMode ? (
            <>
              <input type="text" name="name" value={userData.name} onChange={handleChange} />
              <input type="email" name="email" value={userData.email} onChange={handleChange} />
              <input type="text" name="role" value={userData.role} onChange={handleChange} />
              <input type="text" name="joined" value={userData.joined} onChange={handleChange} />
            </>
          ) : (
            <>
              <p><strong>Name:</strong> {userData.name}</p>
              <p><strong>Email:</strong> {userData.email}</p>
              <p><strong>Role:</strong> {userData.role}</p>
              <p><strong>Joined:</strong> {userData.joined}</p>
            </>
          )}
        </div>

        <button className="profile-btn" onClick={() => editMode ? handleSave() : setEditMode(true)}>
          {editMode ? "Save Profile" : "Edit Profile"}
        </button>
      </div>
    </div>
  );
}
