import React from "react";
import { Link } from "react-router-dom";

const cardStyle = {
  maxWidth: "400px",
  margin: "30px auto",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  textAlign: "center",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#fff",
};

const buttonStyle = {
  padding: "10px 18px",
  margin: "8px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "all 0.2s ease",
};

export default function History({ tasks }) {
  const completedTasks = tasks.filter((t) => t.done);

  return (
    <div style={cardStyle}>
      <h2 style={{ color: "#333" }}>Completed Tasks</h2>
      {completedTasks.length === 0 ? (
        <p style={{ color: "#555" }}>No tasks finished yet!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {completedTasks.map((task, idx) => (
            <li
              key={idx}
              style={{
                padding: "10px",
                margin: "8px 0",
                backgroundColor: "#d4edda",
                borderRadius: "8px",
                color: "#155724",
              }}
            >
              {task.text}
            </li>
          ))}
        </ul>
      )}
      <Link to="/">
        <button style={{ ...buttonStyle, backgroundColor: "#6c757d", color: "#fff", marginTop: "10px" }}>
          Back
        </button>
      </Link>
    </div>
  );
}
