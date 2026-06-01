import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("tm_user");
    return u ? JSON.parse(u) : null;
  });

  const register = (email, password, name) => {
    const users = JSON.parse(localStorage.getItem("tm_users") || "[]");
    if (users.find((u) => u.email === email)) {
      return { error: "Email already registered" };
    }
    const newUser = { id: Date.now(), email, password, name };
    users.push(newUser);
    localStorage.setItem("tm_users", JSON.stringify(users));
    const safeUser = { id: newUser.id, email: newUser.email, name: newUser.name };
    setUser(safeUser);
    localStorage.setItem("tm_user", JSON.stringify(safeUser));
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("tm_users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { error: "Invalid email or password" };
    const safeUser = { id: found.id, email: found.email, name: found.name };
    setUser(safeUser);
    localStorage.setItem("tm_user", JSON.stringify(safeUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tm_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);