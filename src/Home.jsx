import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home({ task, markDone, resetDay }) {
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    setHighlight(true);
    const timer = setTimeout(() => setHighlight(false), 500);
    return () => clearTimeout(timer);
  }, [task]);

  return (
    <div className="home-container">
      <h2 className="home-heading"></h2>

      {task ? (
        <div className={`task-card ${task.done ? "done" : ""} ${highlight ? "highlight" : ""}`}>
          <p className="task-text">{task.text}</p>
          <p className="status-text">Status: {task.done ? "Completed" : "Pending"}</p>
          {!task.done && (
            <button
              className="mark-done-btn"
              onClick={() => markDone(task)}
            >
              Mark as Done
            </button>
          )}
        </div>
      ) : (
        <p className="no-task-text">No unfinished task!</p>
      )}

      <div className="button-container">
        <Link to="/add">
          <button className="btn add-btn">Add Task</button>
        </Link>
        <Link to="/history">
          <button className="btn history-btn">Show History</button>
        </Link>
        <button className="btn reset-btn" onClick={resetDay}>Reset Day</button>
      </div>
    </div>
  );
}
