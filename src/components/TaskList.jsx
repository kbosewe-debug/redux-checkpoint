import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/todoSlice.js";
import Task from "./Task";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "DONE") return task.isDone;
    if (filter === "NOT_DONE") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div style={{ marginBottom: "15px", display: "flex", gap: "8px" }}>
        <button
          onClick={() => dispatch(setFilter("ALL"))}
          style={{ fontWeight: filter === "ALL" ? "bold" : "normal" }}
        >
          All
        </button>
        <button
          onClick={() => dispatch(setFilter("DONE"))}
          style={{ fontWeight: filter === "DONE" ? "bold" : "normal" }}
        >
          Done
        </button>
        <button
          onClick={() => dispatch(setFilter("NOT_DONE"))}
          style={{ fontWeight: filter === "NOT_DONE" ? "bold" : "normal" }}
        >
          Not Done
        </button>
      </div>

      {filteredTasks.length === 0 ? (
        <p>No tasks found for this filter.</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
};

export default ListTask;
