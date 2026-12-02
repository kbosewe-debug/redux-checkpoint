import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice.js";

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.description);
  const dispatch = useDispatch();

  const handleSave = () => {
    if (!editedText.trim()) return;
    dispatch(editTask({ id: task.id, description: editedText.trim() }));
    setIsEditing(false);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        {isEditing ? (
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            style={{ padding: "4px" }}
          />
        ) : (
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
              color: task.isDone ? "#888" : "#000",
            }}
          >
            {task.description}
          </span>
        )}
      </div>

      <div>
        {isEditing ? (
          <>
            <button onClick={handleSave} style={{ marginRight: "5px" }}>
              Save
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditedText(task.description);
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
      </div>
    </div>
  );
};

export default Task;
