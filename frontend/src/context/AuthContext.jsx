import { createContext, useContext, useState, useEffect } from "react";
import { getStoredUser, logout as doLogout } from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  function loginUser(userData) { setUser(userData); }
  function logout() { doLogout(); setUser(null); }
  function toggleDark() { setDark(d => !d); }

  return (
    <AuthContext.Provider value={{ user, loginUser, logout, dark, toggleDark }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
