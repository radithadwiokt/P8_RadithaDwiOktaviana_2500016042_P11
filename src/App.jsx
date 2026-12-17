import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("Semua");

  const handleAddTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const handleRemoveTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const remainingTasks = totalTasks - completedTasks;

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "Aktif") {
      return !task.completed;
    }

    if (activeFilter === "Selesai") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="header">
          <h1>To-Do List</h1>
          <p>Atur dan selesaikan tugasmu setiap hari.</p>
        </header>

        <TodoForm onAddTask={handleAddTask} />

        <div className="statistics">
          <div className="stat-box">
            <h3>{totalTasks}</h3>
            <p>Total Tugas</p>
          </div>

          <div className="stat-box">
            <h3>{remainingTasks}</h3>
            <p>Belum Selesai</p>
          </div>

          <div className="stat-box">
            <h3>{completedTasks}</h3>
            <p>Selesai</p>
          </div>
        </div>

        <div className="filter-container">
          {["Semua", "Aktif", "Selesai"].map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? "filter-btn active" : "filter-btn"
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <TodoList
          tasks={filteredTasks}
          onToggleTask={handleToggleTask}
          onRemoveTask={handleRemoveTask}
        />

        {totalTasks > 0 && remainingTasks === 0 && (
          <p className="all-done">
            Semua tugas sudah selesai!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;