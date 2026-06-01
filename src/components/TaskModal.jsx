import { useState, useEffect, useRef } from "react";
import { X, Plus, Save } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import { useToast } from "../context/ToastContext";

const STAGES = ["Todo", "In Progress", "Done"];
const PRIORITIES = ["Low", "Medium", "High"];

export default function TaskModal({ task, defaultStage, onClose }) {
  const { addTask, updateTask } = useTasks();
  const { addToast } = useToast();
  const isEdit = !!task;
  const titleRef = useRef(null);

  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    stage: task?.stage || defaultStage || "Todo",
    priority: task?.priority || "Medium",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // Auto-focus title on mount
  useEffect(() => {
    const timer = setTimeout(() => titleRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }
    setSaving(true);
    // Brief delay for perceived responsiveness
    await new Promise((r) => setTimeout(r, 200));

    if (isEdit) {
      updateTask(task.id, form);
      addToast("Task updated successfully");
    } else {
      addTask(form);
      addToast("Task created successfully");
    }
    setSaving(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={s.header}>
          <h3 style={s.heading}>{isEdit ? "Edit Task" : "Create New Task"}</h3>
          <button style={s.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={s.form}>
          {/* Title */}
          <div style={s.field}>
            <label style={s.label} htmlFor="task-title">Title *</label>
            <input
              id="task-title"
              ref={titleRef}
              style={s.input}
              placeholder="What needs to be done?"
              value={form.title}
              onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(""); }}
              maxLength={120}
            />
          </div>

          {/* Description */}
          <div style={s.field}>
            <label style={s.label} htmlFor="task-desc">Description</label>
            <textarea
              id="task-desc"
              style={{ ...s.input, minHeight: "88px", resize: "vertical" }}
              placeholder="Add details or notes..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              maxLength={500}
            />
          </div>

          {/* Stage & Priority */}
          <div style={s.row}>
            <div style={{ ...s.field, flex: 1 }}>
              <label style={s.label} htmlFor="task-stage">Stage</label>
              <select
                id="task-stage"
                style={s.select}
                value={form.stage}
                onChange={(e) => setForm({ ...form, stage: e.target.value })}
              >
                {STAGES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
            <div style={{ ...s.field, flex: 1 }}>
              <label style={s.label} htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                style={s.select}
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={s.error}>
              {error}
            </div>
          )}

          {/* Actions */}
          <div style={s.actions}>
            <button type="button" style={s.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              style={{ ...s.submitBtn, opacity: saving ? 0.7 : 1 }}
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : isEdit
                  ? <><Save size={15} /> Update Task</>
                  : <><Plus size={15} /> Create Task</>
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  heading: {
    fontSize: "20px",
    fontWeight: 700,
  },
  closeBtn: {
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    color: "var(--muted)",
    borderRadius: "8px",
    padding: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.15s, border-color 0.15s",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    fontWeight: 500,
    color: "var(--muted)",
  },
  input: {
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    padding: "11px 14px",
    color: "var(--text)",
    fontSize: "14px",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  select: {
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    padding: "11px 14px",
    color: "var(--text)",
    fontSize: "14px",
    transition: "border-color 0.2s",
    cursor: "pointer",
  },
  row: {
    display: "flex",
    gap: "12px",
  },
  error: {
    background: "#2d1a1a",
    border: "1px solid #5a2020",
    color: "#ff7b7b",
    padding: "9px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    animation: "shake 0.4s ease-out",
  },
  actions: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
    marginTop: "6px",
  },
  cancelBtn: {
    background: "var(--surface2)",
    color: "var(--muted)",
    border: "1px solid var(--border)",
    borderRadius: "10px",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: 500,
    transition: "color 0.15s",
  },
  submitBtn: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "var(--accent)",
    color: "#fff",
    borderRadius: "10px",
    padding: "10px 22px",
    fontSize: "14px",
    fontWeight: 600,
    transition: "opacity 0.15s, transform 0.1s",
  },
};