import { api } from "./api";
export async function login(email, password) { const d = await api.post("/auth/login", { email, password }); localStorage.setItem("token", d.token); localStorage.setItem("user", JSON.stringify(d.user)); return d; }
export async function register(name, email, password) { const d = await api.post("/auth/register", { name, email, password }); localStorage.setItem("token", d.token); localStorage.setItem("user", JSON.stringify(d.user)); return d; }
export function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); }
export function getStoredUser() { const r = localStorage.getItem("user"); return r ? JSON.parse(r) : null; }
