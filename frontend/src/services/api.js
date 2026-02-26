async function request(url, opts = {}) {
  const token = localStorage.getItem("token");
  const config = { headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }), ...opts.headers }, ...opts };
  const res = await fetch(`/api${url}`, config);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error");
  return data;
}
export const api = { get: u => request(u), post: (u, b) => request(u, { method: "POST", body: JSON.stringify(b) }) };
