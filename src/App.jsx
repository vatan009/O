import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import AddTask from "./AddTask.jsx";
import History from "./History.jsx";

function App() {
  const [tasks, setTasks] = useState([]);

  const unfinishedTask = tasks.find((t) => !t.done);

  const addTask = (newTask) => setTasks((prev) => [...prev, newTask]);
  const markDone = (taskToMark) =>
    setTasks((prev) => prev.map((t) => (t === taskToMark ? { ...t, done: true } : t)));
  const resetDay = () => setTasks([]); // clears all tasks

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home task={unfinishedTask} markDone={markDone} resetDay={resetDay} />
        }
      />
      <Route path="/add" element={<AddTask addTask={addTask} />} />
      <Route path="/history" element={<History tasks={tasks} />} />
    </Routes>
  );
}

export default App;
