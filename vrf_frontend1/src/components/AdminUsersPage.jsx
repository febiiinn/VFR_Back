import React, { useState } from "react";

function AdminUsersPage() {
  const initialUsers = [
    {
      id: "USR-001",
      name: "John Smith",
      email: "john.smith@example.com",
      regDate: "2023-05-15",
      status: "Active",
      feedback: 12,
      phone: "9876543210",
      address: "123 Main Street, Hyderabad",
      lastUsed: "2025-08-20",
      lastFeedback: "2025-08-21",
      planType: "Premium",
      services: "VAS, CRBT",
    },
    {
      id: "USR-002",
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      regDate: "2023-04-22",
      status: "Active",
      feedback: 8,
      phone: "9123456780",
      address: "45 MG Road, Bangalore",
      lastUsed: "2025-08-18",
      lastFeedback: "2025-08-19",
      planType: "Standard",
      services: "VAS",
    },
    {
      id: "USR-003",
      name: "Michael Brown",
      email: "m.brown@example.com",
      regDate: "2023-03-10",
      status: "Inactive",
      feedback: 3,
      phone: "9812345678",
      address: "78 Oak Road, Pune",
      lastUsed: "2025-07-25",
      lastFeedback: "2025-07-10",
      planType: "Basic",
      services: "CRBT",
    },
    {
      id: "USR-004",
      name: "Emily Davis",
      email: "emily.d@example.com",
      regDate: "2023-06-01",
      status: "Active",
      feedback: 5,
      phone: "9898989898",
      address: "12 Lake View, Chennai",
      lastUsed: "2025-08-23",
      lastFeedback: "2025-08-23",
      planType: "Premium",
      services: "VAS, SMS",
    },
    {
      id: "USR-005",
      name: "Robert Wilson",
      email: "r.wilson@example.com",
      regDate: "2023-02-18",
      status: "Inactive",
      feedback: 2,
      phone: "9000000001",
      address: "6 Hill Street, Kolkata",
      lastUsed: "2025-06-30",
      lastFeedback: "2025-06-20",
      planType: "Basic",
      services: "None",
    },
    {
      id: "USR-006",
      name: "Jennifer Lee",
      email: "j.lee@example.com",
      regDate: "2023-05-05",
      status: "Active",
      feedback: 9,
      phone: "9000000002",
      address: "88 River Bank, Delhi",
      lastUsed: "2025-08-26",
      lastFeedback: "2025-08-26",
      planType: "Standard",
      services: "VAS, CRBT",
    },
    {
      id: "USR-007",
      name: "David Miller",
      email: "d.miller@example.com",
      regDate: "2023-04-12",
      status: "Active",
      feedback: 7,
      phone: "9000000003",
      address: "5 Palm Grove, Mumbai",
      lastUsed: "2025-08-24",
      lastFeedback: "2025-08-24",
      planType: "Premium",
      services: "VAS",
    },
  ];

  const [userList, setUserList] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [confirmId, setConfirmId] = useState(null);

  // New: modal states
  const [viewUser, setViewUser] = useState(null); // object | null
  const [editUser, setEditUser] = useState(null); // object | null

  // Toggle Status (kept)
  const toggleStatus = (id) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u
      )
    );
    setConfirmId(null);
  };

  // Reset List (kept, extended to also reset status filter)
  const resetList = () => {
    setUserList(initialUsers);
    setSearch("");
    setStatusFilter("All Status");
    setConfirmId(null);
  };

  // Delete user (new)
  const deleteUser = (id) => {
    if (window.confirm("Delete this user and all their information?")) {
      setUserList((prev) => prev.filter((u) => u.id !== id));
      if (viewUser?.id === id) setViewUser(null);
      if (editUser?.id === id) setEditUser(null);
    }
  };

  // Save edited user (new)
  const saveEditedUser = () => {
    setUserList((prev) => prev.map((u) => (u.id === editUser.id ? editUser : u)));
    setEditUser(null);
  };

  // Filtered Data (kept + status filter)
  const filtered = userList.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All Status" || u.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div style={styles.page}>
      {/* Controls (kept) */}
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search by name, email, or user ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.search}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={styles.select}
        >
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <button style={styles.resetBtn} onClick={resetList}>Reset</button>
      </div>

      {/* User Table (kept) */}
      <div style={styles.tableBox}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.tableTh}>User ID</th>
              <th style={styles.tableTh}>Name</th>
              <th style={styles.tableTh}>Email</th>
              <th style={styles.tableTh}>Registration Date</th>
              <th style={styles.tableTh}>Feedback Count</th>
              <th style={styles.tableTh}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td style={styles.tableTd}>{u.id}</td>
                <td style={styles.tableTd}>{u.name}</td>
                <td style={styles.tableTd}>{u.email}</td>
                <td style={styles.tableTd}>{u.regDate}</td>
                <td style={styles.tableTd}>{u.feedback}</td>
                <td style={styles.tableTd}>
                  <div style={styles.actionGroup}>
                    {/* 👁 View */}
                    <button style={styles.iconBtn} title="View" onClick={() => setViewUser(u)}>👁</button>
                    {/* ✏️ Edit */}
                    <button style={styles.iconBtn} title="Edit" onClick={() => setEditUser({ ...u })}>✏️</button>
                    {/* 🗑 Delete */}
                    <button style={styles.iconBtn} title="Delete" onClick={() => deleteUser(u.id)}>🗑</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination (kept) */}
        <div style={styles.pagination}>
          <button>{"<"}</button>
          <button>1</button>
          <button>2</button>
          <button>3</button>
          <button>{">"}</button>
        </div>
      </div>

      {/* View User Modal (new) */}
      {viewUser && (
        <div style={styles.modalOverlay} onClick={() => setViewUser(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>User Details</h3>
            <div style={{ lineHeight: 1.6 }}>
              <p><b>User ID:</b> {viewUser.id}</p>
              <p><b>Name:</b> {viewUser.name}</p>
              <p><b>Email:</b> {viewUser.email}</p>
              <p><b>Phone:</b> {viewUser.phone}</p>
              <p><b>Address:</b> {viewUser.address}</p>
              <p><b>Registration Date:</b> {viewUser.regDate}</p>
              <p><b>Last Used:</b> {viewUser.lastUsed}</p>
              <p><b>Last Feedback:</b> {viewUser.lastFeedback}</p>
              <p><b>Plan Type:</b> {viewUser.planType}</p>
              <p><b>Services in Use:</b> {viewUser.services}</p>
              <p><b>Status:</b> {viewUser.status}</p>
              <p><b>Feedback Count:</b> {viewUser.feedback}</p>
            </div>
            <div style={styles.modalActions}>
              <button style={styles.closeBtn} onClick={() => setViewUser(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal (new) */}
      {editUser && (
        <div style={styles.modalOverlay} onClick={() => setEditUser(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>Edit User</h3>

            {/* Only edit the fields you asked for (not id/status/feedback) */}
            <div style={styles.formRow}>
              <label style={styles.label}>Name</label>
              <input style={styles.input}
                value={editUser.name}
                onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Email</label>
              <input style={styles.input}
                value={editUser.email}
                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Phone</label>
              <input style={styles.input}
                value={editUser.phone}
                onChange={(e) => setEditUser({ ...editUser, phone: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Address</label>
              <input style={styles.input}
                value={editUser.address}
                onChange={(e) => setEditUser({ ...editUser, address: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Registration Date</label>
              <input style={styles.input}
                value={editUser.regDate}
                onChange={(e) => setEditUser({ ...editUser, regDate: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Last Used</label>
              <input style={styles.input}
                value={editUser.lastUsed}
                onChange={(e) => setEditUser({ ...editUser, lastUsed: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Last Feedback</label>
              <input style={styles.input}
                value={editUser.lastFeedback}
                onChange={(e) => setEditUser({ ...editUser, lastFeedback: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Plan Type</label>
              <input style={styles.input}
                value={editUser.planType}
                onChange={(e) => setEditUser({ ...editUser, planType: e.target.value })}
              />
            </div>

            <div style={styles.formRow}>
              <label style={styles.label}>Services in Use</label>
              <input style={styles.input}
                value={editUser.services}
                onChange={(e) => setEditUser({ ...editUser, services: e.target.value })}
              />
            </div>

            <div style={styles.modalActions}>
              <button style={styles.saveBtn} onClick={saveEditedUser}>Save</button>
              <button style={styles.closeBtn} onClick={() => setEditUser(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "20px", background: "#f5f7fa", minHeight: "100vh", fontFamily: "Segoe UI, sans-serif" },
  controls: { display: "flex", gap: "10px", marginBottom: "20px", background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" },
  addBtn: { background: "#007bff", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" },
  search: { flex: 1, padding: "8px", border: "1px solid #ccc", borderRadius: "6px" },
  select: { padding: "8px", border: "1px solid #ccc", borderRadius: "6px" },
  resetBtn: { background: "#6b7c7cff", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },

  tableBox: { background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
  tableTh: { padding: "12px", textAlign: "left", borderBottom: "2px solid #eee", fontWeight: "600", color: "#333" },
  tableTd: { padding: "12px", borderBottom: "1px solid #eee", verticalAlign: "middle", whiteSpace: "normal", wordBreak: "break-word" },

  actionGroup: { display: "flex", gap: "6px" },
  iconBtn: { border: "none", background: "transparent", fontSize: "16px", cursor: "pointer" },

  activeStatus: { background: "#d4edda", color: "green", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" },
  inactiveStatus: { background: "#f8d7da", color: "red", padding: "4px 8px", borderRadius: "6px", fontSize: "12px", cursor: "pointer" },
  confirmChange: { marginTop: "4px", fontSize: "11px", color: "#007bff", cursor: "pointer", textDecoration: "underline" },

  pagination: { display: "flex", justifyContent: "center", marginTop: "15px", gap: "8px" },

  // Modal styles
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", padding: 16, zIndex: 1000 },
  modal: { background: "#fff", padding: "20px", borderRadius: "10px", width: "480px", maxWidth: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" },
  modalTitle: { marginTop: 0, marginBottom: 12 },
  modalActions: { marginTop: 12, display: "flex", gap: 8, justifyContent: "flex-end" },
  closeBtn: { background: "#6c757d", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },
  saveBtn: { background: "#28a745", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },

  // Form bits
  formRow: { display: "flex", flexDirection: "column", marginBottom: 8 },
  label: { fontSize: 12, color: "#444", marginBottom: 4 },
  input: { padding: "8px", border: "1px solid #ddd", borderRadius: "6px" },
};

export default AdminUsersPage;
