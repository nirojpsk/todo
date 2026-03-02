import { useTodo } from "../context/TodoContext";

export const TodoList = () => {
  const { todos, deleteTodo } = useTodo();

  if (todos.length === 0) {
    return <p className="mb-0 empty-state">No missions logged yet.</p>;
  }

  return (
    <ul className="list-group list-group-flush">
      {todos.map((todo) => (
        <li key={todo.id} className="list-group-item mission-item d-flex flex-column flex-md-row gap-2 justify-content-between align-items-start align-items-md-center">
          <div>
            <span className="badge text-bg-dark me-2">{todo.date}</span>
            <span className="fw-semibold">{todo.activity}</span>
          </div>
          <button onClick={() => deleteTodo(todo.id)} className="btn btn-sm btn-outline-danger">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
