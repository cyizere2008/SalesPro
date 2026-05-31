import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("srms_user");
    return u ? JSON.parse(u) : null;
  });

  const login = async (username, password) => {
    const { data } = await api.post("/auth/login", { username, password });
    localStorage.setItem("srms_token", data.token);
    localStorage.setItem("srms_user", JSON.stringify({ username: data.username }));
    setUser({ username: data.username });
  };

  const logout = () => {
    localStorage.removeItem("srms_token");
    localStorage.removeItem("srms_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
