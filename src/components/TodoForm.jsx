import { useState } from "react";
import { useTodo } from "../context/TodoContext";

export function TodoForm() {
  const { addTodo } = useTodo();
  const [date, setDate] = useState("");
  const [activity, setActivity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !activity.trim()) return;

    addTodo(date, activity.trim());
    setDate("");
    setActivity("");
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3 align-items-end">
      <div className="col-12 col-md-4">
        <label className="form-label mb-1">Select Date</label>
        <input
          type="date"
          className="form-control western-input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="col-12 col-md-5">
        <label className="form-label mb-1">Activity</label>
        <input
          type="text"
          className="form-control western-input"
          placeholder="Place Your Activity Here"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        />
      </div>

      <div className="col-12 col-md-3 d-grid">
        <button type="submit" className="btn btn-western fw-semibold">
          Add Mission
        </button>
      </div>
    </form>
  );
}
