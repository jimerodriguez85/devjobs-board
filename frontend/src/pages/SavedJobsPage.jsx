import { useState, useEffect } from "react";
import { fetchSaved } from "../services/jobService";
import JobList from "../components/Job/JobList";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchSaved().then(setJobs).finally(() => setLoading(false)); }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Empleos Guardados</h1>
      {loading ? <div className="text-center py-16 text-gray-400">Cargando...</div> : <JobList jobs={jobs} />}
    </div>
  );
}
