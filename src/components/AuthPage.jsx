import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { LogIn, UserPlus, CheckSquare, Eye, EyeOff } from "lucide-react";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulated network delay for realistic loading state
    await new Promise((r) => setTimeout(r, 500));

    const res =
      mode === "login"
        ? login(form.email, form.password)
        : register(form.email, form.password, form.name);

    if (res.error) {
      setError(res.error);
    }
    setLoading(false);
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setError("");
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <div style={s.logo}>
          <div style={s.iconWrap}>
            <CheckSquare size={22} color="#fff" />
          </div>
          <span style={s.logoText}>Taskboard</span>
        </div>

        {/* Heading */}
        <h2 style={s.heading}>
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h2>
        <p style={s.sub}>
          {mode === "login"
            ? "Sign in to access your tasks"
            : "Get started managing your work"}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} style={s.form}>
          {mode === "register" && (
            <div style={s.field}>
              <label style={s.label} htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                style={s.input}
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
          )}

          <div style={s.field}>
            <label style={s.label} htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              style={s.input}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => { setForm({ ...form, email: e.target.value }); setError(""); }}
              required
            />
          </div>

          <div style={s.field}>
            <label style={s.label} htmlFor="auth-password">Password</label>
            <div style={s.passwordWrap}>
              <input
                id="auth-password"
                style={{ ...s.input, paddingRight: "42px", width: "100%" }}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => { setForm({ ...form, password: e.target.value }); setError(""); }}
                required
                minLength={6}
              />
              <button
                type="button"
                style={s.eyeBtn}
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div style={s.error}>
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? (
              <span style={s.loadingDots}>Signing {mode === "login" ? "in" : "up"}...</span>
            ) : mode === "login" ? (
              <><LogIn size={16} /> Sign In</>
            ) : (
              <><UserPlus size={16} /> Create Account</>
            )}
          </button>
        </form>

        {/* Toggle link */}
        <p style={s.toggle}>
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          <button style={s.link} onClick={switchMode}>
            {mode === "login" ? "Register" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}

const s = {
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "28px",
  },
  iconWrap: {
    width: "38px",
    height: "38px",
    borderRadius: "11px",
    background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "Syne, sans-serif",
    fontSize: "22px",
    fontWeight: 800,
    color: "var(--text)",
    letterSpacing: "-0.02em",
  },
  heading: {
    fontSize: "26px",
    fontWeight: 700,
    marginBottom: "6px",
  },
  sub: {
    color: "var(--muted)",
    fontSize: "14px",
    marginBottom: "28px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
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
    padding: "12px 14px",
    color: "var(--text)",
    fontSize: "14px",
    transition: "border-color 0.2s, box-shadow 0.2s",
  },
  passwordWrap: {
    position: "relative",
  },
  eyeBtn: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    color: "var(--muted)",
    padding: "2px",
    display: "flex",
    alignItems: "center",
  },
  error: {
    background: "#2d1a1a",
    border: "1px solid #5a2020",
    color: "#ff7b7b",
    padding: "10px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    animation: "shake 0.4s ease-out",
  },
  btn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    background: "linear-gradient(135deg, var(--accent), #8b5cf6)",
    color: "#fff",
    borderRadius: "10px",
    padding: "13px",
    fontSize: "15px",
    fontWeight: 600,
    marginTop: "4px",
    transition: "opacity 0.2s, transform 0.1s",
  },
  loadingDots: {
    animation: "pulse 1.2s ease-in-out infinite",
  },
  toggle: {
    textAlign: "center",
    marginTop: "22px",
    fontSize: "13px",
    color: "var(--muted)",
  },
  link: {
    background: "none",
    color: "var(--accent)",
    fontWeight: 600,
    fontSize: "13px",
    textDecoration: "underline",
    textUnderlineOffset: "2px",
  },
};