import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice.js";

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    dispatch(addTask(description.trim()));
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Add a new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: "8px", width: "250px", marginRight: "8px" }}
      />
      <button type="submit" style={{ padding: "8px 16px" }}>
        Add Task
      </button>
    </form>
  );
};

export default AddTask;
