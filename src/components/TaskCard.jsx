import { useState } from "react";
import { Pencil, Trash2, Clock, AlertTriangle } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import { useToast } from "../context/ToastContext";
import TaskModal from "./TaskModal";

export default function TaskCard({ task }) {
  const { deleteTask } = useTasks();
  const { addToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [dragging, setDragging] = useState(false);

  const date = new Date(task.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  const handleDelete = () => {
    deleteTask(task.id);
    addToast("Task deleted", "info");
    setConfirmDelete(false);
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", task.id.toString());
    e.dataTransfer.effectAllowed = "move";
    setDragging(true);
    // Add a slight delay so the drag ghost looks correct
    requestAnimationFrame(() => setDragging(true));
  };

  const handleDragEnd = () => setDragging(false);

  return (
    <>
      <div
        className={`task-card${dragging ? " dragging" : ""}`}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {/* Top row: priority + actions */}
        <div style={s.top}>
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <div className="card-actions" style={s.actions}>
            <button style={s.iconBtn} onClick={() => setEditing(true)} title="Edit task">
              <Pencil size={13} />
            </button>
            <button
              style={{ ...s.iconBtn, color: "#ff6584" }}
              onClick={() => setConfirmDelete(true)}
              title="Delete task"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        {/* Title */}
        <h4 style={s.title}>{task.title}</h4>

        {/* Description */}
        {task.description && (
          <p style={s.desc}>{task.description}</p>
        )}

        {/* Footer */}
        <div style={s.footer}>
          <Clock size={11} color="var(--muted)" />
          <span style={s.date}>{date}</span>
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <TaskModal task={task} onClose={() => setEditing(false)} />
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <div className="confirm-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="confirm-card" onClick={(e) => e.stopPropagation()}>
            <AlertTriangle size={36} color="#ff6584" style={{ marginBottom: "12px" }} />
            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
              Delete Task?
            </h3>
            <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "22px", lineHeight: 1.5 }}>
              "{task.title}" will be permanently removed. This action cannot be undone.
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                style={{
                  background: "var(--surface2)",
                  color: "var(--muted)",
                  border: "1px solid var(--border)",
                  borderRadius: "10px",
                  padding: "9px 20px",
                  fontSize: "13px",
                  fontWeight: 500,
                }}
                onClick={() => setConfirmDelete(false)}
              >
                Cancel
              </button>
              <button
                style={{
                  background: "#dc2626",
                  color: "#fff",
                  borderRadius: "10px",
                  padding: "9px 20px",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const s = {
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actions: {
    display: "flex",
    gap: "4px",
  },
  iconBtn: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    color: "var(--muted)",
    borderRadius: "6px",
    padding: "5px 7px",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    transition: "border-color 0.15s, color 0.15s",
  },
  title: {
    fontSize: "14px",
    fontWeight: 600,
    lineHeight: 1.45,
    fontFamily: "'DM Sans', sans-serif",
  },
  desc: {
    fontSize: "12px",
    color: "var(--muted)",
    lineHeight: 1.55,
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  footer: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    marginTop: "4px",
  },
  date: {
    fontSize: "11px",
    color: "var(--muted)",
  },
};