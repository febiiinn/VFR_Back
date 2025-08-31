import React, { useState } from "react";

function AdminFeedbackPage() {
  const initialFeedbacks = [
    { id: 1, service: "Cloud Storage Pro", user: "John D.", email: "john.doe@example.com", rating: 5, comment: "Excellent service", date: "Jun 12, 2023", plan: "Enterprise $29.99/mo", flagged: false },
    { id: 2, service: "Email Marketing Suite", user: "Sarah M.", email: "sarah.m@example.com", rating: 4, comment: "Great for outreach", date: "Jun 10, 2023", plan: "Standard $15.99/mo", flagged: false },
    { id: 3, service: "Payment Gateway", user: "Michael R.", email: "michael.r@example.com", rating: 3, comment: "Sometimes slow", date: "Jun 8, 2023", plan: "Pro $19.99/mo", flagged: false },
  ];

  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);
  const [selectedFeedback, setSelectedFeedback] = useState(feedbacks[0]);
  const [showRespondModal, setShowRespondModal] = useState(false);
  const [responseText, setResponseText] = useState("");

  /** DELETE */
  const handleDelete = (id) => {
    setFeedbacks(feedbacks.filter((fb) => fb.id !== id));
    setSelectedFeedback(null);
  };

  /** FLAG */
  const handleFlag = (id) => {
    setFeedbacks((prev) =>
      prev.map((fb) => fb.id === id ? { ...fb, flagged: !fb.flagged } : fb)
    );
  };

  /** RESPOND */
  const handleRespond = (id) => {
    alert(`Response sent to ${selectedFeedback.user}: ${responseText}`);
    setResponseText("");
    setShowRespondModal(false);
  };

  /** Sorted: flagged ones first */
  const sortedFeedbacks = [...feedbacks].sort((a, b) => b.flagged - a.flagged);

  return (
    <div style={styles.page}>
      {/* Analytics Cards */}
      <div style={styles.cardsRow}>
        {[
          { title: "Total Feedback", value: feedbacks.length },
          { title: "Average Rating", value: (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1) },
          { title: "This Month", value: "187" },
          { title: "Flagged", value: feedbacks.filter(f => f.flagged).length },
        ].map((card, i) => (
          <div key={i} style={styles.card}>
            <h4>{card.title}</h4>
            <h2>{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Feedback Content */}
      <div style={styles.contentRow}>
        <div style={styles.tableBox}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Service</th>
                <th>User</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedFeedbacks.map((fb) => (
                <tr key={fb.id} onClick={() => setSelectedFeedback(fb)} style={{ cursor: "pointer", background: fb.flagged ? "#fff3cd" : "inherit" }}>
                  <td>{fb.service}</td>
                  <td>{fb.user}</td>
                  <td>{"⭐".repeat(fb.rating)}</td>
                  <td>{fb.comment}</td>
                  <td>{fb.date}</td>
                  <td>{fb.flagged ? "🚩 Flagged" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Feedback Details */}
        <div style={styles.detailsBox}>
          <h4>Feedback Details</h4>
          {selectedFeedback && (
            <>
              <p><strong>User:</strong> {selectedFeedback.user} ({selectedFeedback.email})</p>
              <p><strong>Service:</strong> {selectedFeedback.service}</p>
              <p><strong>Plan:</strong> {selectedFeedback.plan}</p>
              <p><strong>Rating:</strong> {"⭐".repeat(selectedFeedback.rating)}</p>
              <p><strong>Comment:</strong> {selectedFeedback.comment}</p>
              <div style={styles.actions}>
                <button style={styles.respond} onClick={() => setShowRespondModal(true)}>Respond</button>
                <button style={styles.flag} onClick={() => handleFlag(selectedFeedback.id)}>
                  {selectedFeedback.flagged ? "Unflag" : "Flag"}
                </button>
                <button style={styles.delete} onClick={() => handleDelete(selectedFeedback.id)}>Delete</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Respond Modal */}
      {showRespondModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Respond to {selectedFeedback.user}</h3>
            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Type your response..."
              style={styles.textarea}
            />
            <div style={{ marginTop: "10px" }}>
              <button style={styles.respond} onClick={() => handleRespond(selectedFeedback.id)}>Send</button>
              <button style={styles.delete} onClick={() => setShowRespondModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "20px" },
  cardsRow: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "20px" },
  card: { background: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" },
  contentRow: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px" },
  tableBox: { background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)", overflowX: "auto" },
  detailsBox: { background: "#fff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "14px" },
  actions: { display: "flex", gap: "10px", marginTop: "15px" },
  respond: { background: "#007bff", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" },
  flag: { background: "#ffc107", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" },
  delete: { background: "#dc3545", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" },

  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center" },
  modal: { background: "#fff", padding: "20px", borderRadius: "10px", width: "400px", maxWidth: "90%" },
  textarea: { width: "100%", padding: "8px", minHeight: "80px", border: "1px solid #ccc", borderRadius: "6px" },
};

export default AdminFeedbackPage;
