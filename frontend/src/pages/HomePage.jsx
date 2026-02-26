import { useState, useEffect } from "react";
import { fetchJobs } from "../services/jobService";
import JobFilters from "../components/Job/JobFilters";
import JobList from "../components/Job/JobList";

export default function HomePage() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ q: "", type: "", level: "", page: 1 });
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true);
      fetchJobs(filters).then(d => { setJobs(d.jobs); setTotalPages(d.totalPages); }).finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [filters]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Encuentra tu proximo empleo tech</h1>
        <p className="text-gray-500 dark:text-gray-400">Explora oportunidades en las mejores empresas</p>
      </div>
      <div className="mb-6"><JobFilters filters={filters} onChange={setFilters} /></div>
      {loading ? (
        <div className="text-center py-16 text-gray-400">Cargando...</div>
      ) : (
        <>
          <JobList jobs={jobs} />
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setFilters(f => ({ ...f, page: i + 1 }))}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium ${filters.page === i + 1 ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}
                >{i + 1}</button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
