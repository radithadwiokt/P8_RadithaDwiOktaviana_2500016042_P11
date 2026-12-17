import { useState } from "react";

function TodoForm({ onAddTask }) {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (taskText.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    onAddTask(taskText.trim());
    setTaskText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Masukkan tugas baru..."
        value={taskText}
        onChange={(event) => setTaskText(event.target.value)}
      />

      <button type="submit">Tambah</button>
    </form>
  );
}

export default TodoForm;