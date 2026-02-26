import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchJob, toggleSave } from "../services/jobService";
import { useAuth } from "../context/AuthContext";

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);

  useEffect(() => { fetchJob(id).then(setJob).catch(() => navigate("/")); }, [id]);

  async function handleSave() {
    if (!user) return navigate("/login");
    const { saved } = await toggleSave(job.id);
    setJob(j => ({ ...j, saved }));
  }

  if (!job) return <div className="text-center py-16">Cargando...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-700 mb-4">&larr; Volver</button>
      <div className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <p className="text-gray-500 mt-1">{job.company} &middot; {job.location}</p>
            <p className="text-lg font-semibold text-blue-600 mt-2">{job.salary}</p>
          </div>
          <button onClick={handleSave} className={`px-4 py-2 rounded-lg text-sm font-medium ${job.saved ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
            {job.saved ? "Quitar guardado" : "Guardar"}
          </button>
        </div>
        <div className="space-y-6">
          <div><h2 className="font-semibold mb-2">Descripcion</h2><p className="text-gray-600 dark:text-gray-300 leading-relaxed">{job.description}</p></div>
          <div><h2 className="font-semibold mb-2">Requisitos</h2><p className="text-gray-600 dark:text-gray-300 leading-relaxed">{job.requirements}</p></div>
        </div>
      </div>
    </div>
  );
}
