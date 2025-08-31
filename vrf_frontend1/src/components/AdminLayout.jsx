import React, { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New feedback added for Cloud Storage Pro", time: "2m ago", read: false },
    { id: 2, message: "Team meeting at 3:00 PM", time: "1h ago", read: false },
    { id: 3, message: "System update scheduled tomorrow", time: "3h ago", read: true },
  ]);
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const pageTitles = {
    "/admin-dashboard": "Dashboard",
    "/admin-feedback": "Feedback Management",
    "/admin-services": "Service Management",
    "/admin-users": "User Management",
    "/admin-settings": "Settings",
  };

  /** Count unread */
  const unreadCount = notifications.filter((n) => !n.read).length;

  /** Mark all as read */
  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={{ ...styles.sidebar, width: sidebarOpen ? "220px" : "40px" }}>
        <div style={styles.sidebarHeader}>
          {sidebarOpen && <h2 style={styles.logo}>VAS Admin</h2>}
          <button style={styles.toggleBtn} onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "«" : "»"}
          </button>
        </div>

        <nav style={styles.nav}>
          <NavLink to="/admin-dashboard" style={({ isActive }) => isActive ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}>
            {sidebarOpen ? "📊 Dashboard" : "📊"}
          </NavLink>
          <NavLink to="/admin-feedback" style={({ isActive }) => isActive ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}>
            {sidebarOpen ? "💬 Feedback" : "💬"}
          </NavLink>
          <NavLink to="/admin-services" style={({ isActive }) => isActive ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}>
            {sidebarOpen ? "🛠 Services" : "🛠"}
          </NavLink>
          <NavLink to="/admin-users" style={({ isActive }) => isActive ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}>
            {sidebarOpen ? "👤 Users" : "👤"}
          </NavLink>
          <NavLink to="/admin-settings" style={({ isActive }) => isActive ? { ...styles.navLink, ...styles.activeLink } : styles.navLink}>
            {sidebarOpen ? "⚙️ Settings" : "⚙️"}
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ ...styles.main, marginLeft: sidebarOpen ? "220px" : "40px" }}>
        <header style={styles.topbar}>
          <h2 style={styles.pageTitle}>{pageTitles[location.pathname] || "Admin"}</h2>
          <div style={styles.topbarRight}>
            {/* 🔔 Notification Bell */}
            <div style={styles.notificationWrapper}>
              <span style={styles.icon} onClick={() => setShowDropdown(!showDropdown)}>
                🔔 {unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
              </span>
              {showDropdown && (
                <div style={styles.dropdown}>
                  <div style={styles.dropdownHeader}>
                    <span>Notifications</span>
                    <button onClick={markAllRead} style={styles.markReadBtn}>Mark all read</button>
                  </div>
                  <ul style={styles.dropdownList}>
                    {notifications.length === 0 ? (
                      <li style={styles.empty}>No notifications</li>
                    ) : (
                      notifications.map((n) => (
                        <li key={n.id} style={{ ...styles.dropdownItem, background: n.read ? "#f9f9f9" : "#e7f1ff" }}>
                          <p style={{ margin: "0 0 4px 0" }}>{n.message}</p>
                          <small style={{ color: "#555" }}>{n.time}</small>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}
            </div>

            {/* Avatar + User as Button */}
            <div
              style={styles.profileBtn}
              onClick={() => navigate("/admin-profile")}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={styles.avatar}>JD</div>
              <span style={styles.username}>
                John Doe <span style={styles.role}>(Admin)</span>
              </span>
            </div>
          </div>
        </header>

        <div style={styles.scrollContent}>
          {children}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: { display: "flex", fontFamily: "Segoe UI, sans-serif", height:"100vh", overflow: "hidden" },
  sidebar: {
    background: "#0d1b2a",
    color: "#fff",
    height:"100vh",
    padding: "20px 10px",
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    transition: "width 0.3s ease",
    overflowY: "auto"
  },
  sidebarHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  logo: { fontSize: "18px", marginBottom: "20px" },
  toggleBtn: { background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: "24px" },
  nav: { display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" },
  navLink: { color: "#ccc", textDecoration: "none", fontSize: "14px", padding: "8px", borderRadius: "6px" },
  activeLink: { color: "#fff", fontWeight: "bold", backgroundColor: "#007bff" },

  main: { flex: 1, backgroundColor: "#f5f7fa", height: "100vh", display: "flex", flexDirection: "column", transition: "margin-left 0.3s ease", overflow:"hidden" },
  topbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 20px", backgroundColor: "#fff", borderBottom: "1px solid #ddd" },
  pageTitle: { fontSize: "20px", fontWeight: "600", margin: "14px" },
  topbarRight: { display: "flex", alignItems: "center", gap: "15px", position: "relative" },

  notificationWrapper: { position: "relative" },
  icon: { fontSize: "18px", cursor: "pointer", position: "relative" },
  badge: { background: "red", color: "#fff", borderRadius: "50%", padding: "2px 6px", fontSize: "10px", position: "absolute", top: "-6px", right: "-10px" },

  dropdown: { position: "absolute", top: "30px", right: 0, background: "#fff", border: "1px solid #ddd", borderRadius: "6px", width: "280px", boxShadow: "0 2px 6px rgba(0,0,0,0.15)", zIndex: 10 },
  dropdownHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", borderBottom: "1px solid #ddd", background: "#f9f9f9" },
  markReadBtn: { background: "transparent", border: "none", fontSize: "12px", color: "#007bff", cursor: "pointer" },
  dropdownList: { listStyle: "none", margin: 0, padding: 0, maxHeight: "200px", overflowY: "auto" },
  dropdownItem: { padding: "10px", borderBottom: "1px solid #eee" },
  empty: { padding: "10px", textAlign: "center", color: "#666" },

  profileBtn: { display: "flex", alignItems: "center", gap: "8px", padding: "6px 10px", borderRadius: "6px", cursor: "pointer", transition: "background 0.2s" },
  avatar: { backgroundColor: "#007bff", color: "#fff", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" },
  username: { fontSize: "14px", color: "#333" },
  role: { color: "#777", fontSize: "12px" },

  scrollContent: { padding: "20px", overflowY: "auto", flex: 1 },
};

export default AdminLayout;
