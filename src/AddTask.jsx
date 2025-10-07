import React, { useState } from "react";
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

export default function AddTask({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    addTask({ text: input, done: false });
    setInput("");
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: "#333" }}>Add Task</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
          style={{
            padding: "10px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "70%",
            marginRight: "10px",
          }}
        />
        <button
          type="submit"
          style={{ ...buttonStyle, backgroundColor: "#28a745", color: "#fff" }}
        >
          Add
        </button>
      </form>
      <Link to="/">
        <button style={{ ...buttonStyle, backgroundColor: "#6c757d", color: "#fff", marginTop: "12px" }}>
          Back
        </button>
      </Link>
    </div>
  );
}
