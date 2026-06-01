import { useAuth } from "../context/AuthContext";
import { CheckSquare, LogOut } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div style={s.logo}>
        <div style={s.iconWrap}>
          <CheckSquare size={20} color="#fff" />
        </div>
        <span style={s.title}>Taskboard</span>
      </div>
      <div style={s.right}>
        <div style={s.avatar}>
          {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
        </div>
        <span style={s.name}>{user?.name || user?.email}</span>
        <button style={s.btn} onClick={logout} title="Sign out">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </nav>
  );
}

const s = {
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  iconWrap: {
    width: "32px",
    height: "32px",
    borderRadius: "9px",
    background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: {
    fontFamily: "Syne, sans-serif",
    fontWeight: 800,
    fontSize: "18px",
    letterSpacing: "-0.02em",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  avatar: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "13px",
    fontWeight: 700,
    color: "#fff",
    flexShrink: 0,
  },
  name: {
    fontSize: "13px",
    color: "var(--text-dim)",
    fontWeight: 500,
  },
  btn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "var(--surface2)",
    color: "var(--muted)",
    border: "1px solid var(--border)",
    borderRadius: "9px",
    padding: "7px 14px",
    fontSize: "13px",
    fontWeight: 500,
    transition: "color 0.15s, border-color 0.15s",
  },
};