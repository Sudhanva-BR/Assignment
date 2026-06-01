import { useState, useRef } from "react";
import { Plus, Search, SlidersHorizontal, Inbox } from "lucide-react";
import { useTasks } from "../context/TaskContext";
import { useToast } from "../context/ToastContext";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

const COLUMNS = [
  { id: "Todo", label: "Todo", color: "var(--todo)" },
  { id: "In Progress", label: "In Progress", color: "var(--prog)" },
  { id: "Done", label: "Done", color: "var(--done)" },
];

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };

export default function Board() {
  const { tasks, updateTask } = useTasks();
  const { addToast } = useToast();
  const [modal, setModal] = useState(null); // null | stage string
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [dragOverCol, setDragOverCol] = useState(null);
  const dragCounter = useRef({});

  // Filter tasks by search + priority
  const filteredTasks = tasks.filter((t) => {
    const matchSearch =
      !search ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()));
    const matchPriority = filterPriority === "All" || t.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  // Sort: High → Medium → Low within each column
  const sortedTasks = [...filteredTasks].sort(
    (a, b) => (PRIORITY_ORDER[a.priority] ?? 1) - (PRIORITY_ORDER[b.priority] ?? 1)
  );

  // Drag handlers for columns
  const handleDragEnter = (e, colId) => {
    e.preventDefault();
    dragCounter.current[colId] = (dragCounter.current[colId] || 0) + 1;
    setDragOverCol(colId);
  };

  const handleDragLeave = (e, colId) => {
    dragCounter.current[colId] = (dragCounter.current[colId] || 0) - 1;
    if (dragCounter.current[colId] <= 0) {
      dragCounter.current[colId] = 0;
      if (dragOverCol === colId) setDragOverCol(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, targetStage) => {
    e.preventDefault();
    setDragOverCol(null);
    dragCounter.current = {};

    const taskId = parseInt(e.dataTransfer.getData("text/plain"), 10);
    const task = tasks.find((t) => t.id === taskId);

    if (task && task.stage !== targetStage) {
      updateTask(taskId, { stage: targetStage });
      addToast(`Moved to ${targetStage}`);
    }
  };

  const totalTasks = tasks.length;
  const activeFilters = search || filterPriority !== "All";

  return (
    <>
      {/* Toolbar: Search + Filter */}
      <div className="board-toolbar">
        <div style={{ position: "relative", flex: 1, maxWidth: "340px" }}>
          <Search
            size={16}
            color="var(--muted)"
            style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
          />
          <input
            className="search-bar"
            placeholder={`Search ${totalTasks} task${totalTasks !== 1 ? "s" : ""}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <SlidersHorizontal size={14} color="var(--muted)" />
          {["All", "High", "Medium", "Low"].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              style={{
                ...s.filterBtn,
                ...(filterPriority === p ? s.filterActive : {}),
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="board-grid">
        {COLUMNS.map((col) => {
          const colTasks = sortedTasks.filter((t) => t.stage === col.id);
          const isOver = dragOverCol === col.id;

          return (
            <div
              key={col.id}
              className={`kanban-column${isOver ? " drag-over" : ""}`}
              onDragEnter={(e) => handleDragEnter(e, col.id)}
              onDragLeave={(e) => handleDragLeave(e, col.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column header */}
              <div style={s.colHeader}>
                <div style={s.colTitle}>
                  <span style={{ ...s.dot, background: col.color }} />
                  <span style={s.colLabel}>{col.label}</span>
                  <span style={s.count}>{colTasks.length}</span>
                </div>
                <button
                  style={s.addBtn}
                  onClick={() => setModal(col.id)}
                  title={`Add task to ${col.label}`}
                >
                  <Plus size={15} />
                </button>
              </div>

              {/* Cards */}
              <div style={s.cards}>
                {colTasks.length === 0 ? (
                  <div className="empty-column">
                    <Inbox size={24} strokeWidth={1.5} />
                    {activeFilters
                      ? "No matching tasks"
                      : "No tasks yet"
                    }
                  </div>
                ) : (
                  colTasks.map((t, i) => (
                    <div key={t.id} style={{ animationDelay: `${i * 0.04}s` }}>
                      <TaskCard task={t} />
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create task modal */}
      {modal && (
        <TaskModal defaultStage={modal} onClose={() => setModal(null)} />
      )}
    </>
  );
}

const s = {
  colHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "2px",
  },
  colTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    flexShrink: 0,
  },
  colLabel: {
    fontFamily: "Syne, sans-serif",
    fontSize: "15px",
    fontWeight: 700,
    letterSpacing: "-0.01em",
  },
  count: {
    background: "var(--surface2)",
    color: "var(--muted)",
    fontSize: "11px",
    fontWeight: 600,
    borderRadius: "20px",
    padding: "2px 8px",
    lineHeight: "16px",
  },
  addBtn: {
    background: "var(--surface2)",
    border: "1px solid var(--border)",
    color: "var(--muted)",
    borderRadius: "8px",
    padding: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.15s, border-color 0.15s, background 0.15s",
  },
  cards: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    flex: 1,
  },
  filterBtn: {
    background: "var(--surface2)",
    color: "var(--muted)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: 500,
    transition: "all 0.15s",
  },
  filterActive: {
    background: "var(--accent)",
    color: "#fff",
    borderColor: "var(--accent)",
  },
};