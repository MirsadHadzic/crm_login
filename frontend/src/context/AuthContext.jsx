import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("crm_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("crm_user");
    return raw ? JSON.parse(raw) : null;
  });

  const login = async (email, password) => {
    const response = await apiClient.login({ email, password });
    localStorage.setItem("crm_token", response.token);
    localStorage.setItem("crm_user", JSON.stringify(response.user));
    setToken(response.token);
    setUser(response.user);
  };

  const logout = () => {
    localStorage.removeItem("crm_token");
    localStorage.removeItem("crm_user");
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const onStorage = () => {
      const nextToken = localStorage.getItem("crm_token");
      const nextUser = localStorage.getItem("crm_user");
      setToken(nextToken);
      setUser(nextUser ? JSON.parse(nextUser) : null);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(
    () => ({ token, user, isAuthenticated: Boolean(token), login, logout }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
