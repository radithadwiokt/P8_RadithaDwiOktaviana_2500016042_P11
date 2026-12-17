function TodoItem({ task, onToggleTask, onRemoveTask }) {
  return (
    <div className="todo-item">
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />

        <span className={task.completed ? "completed" : ""}>
          {task.text}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => onRemoveTask(task.id)}
      >
        Hapus
      </button>
    </div>
  );
}

export default TodoItem;