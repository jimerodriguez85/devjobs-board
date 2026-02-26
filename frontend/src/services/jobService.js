import { api } from "./api";
export function fetchJobs(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => { if (v) qs.set(k, v); });
  return api.get(`/jobs?${qs}`);
}
export const fetchJob = id => api.get(`/jobs/${id}`);
export const toggleSave = jobId => api.post(`/jobs/${jobId}/save`);
export const fetchSaved = () => api.get("/jobs/saved");
