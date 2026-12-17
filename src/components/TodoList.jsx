import TodoItem from "./TodoItem";

function TodoList({ tasks, onToggleTask, onRemoveTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-message">
        Belum ada tugas.
      </div>
    );
  }

  return (
    <div className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggleTask={onToggleTask}
          onRemoveTask={onRemoveTask}
        />
      ))}
    </div>
  );
}

export default TodoList;