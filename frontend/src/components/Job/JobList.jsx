import JobCard from "./JobCard";

export default function JobList({ jobs }) {
  if (jobs.length === 0) {
    return <div className="text-center py-16 text-gray-400">No se encontraron empleos con esos filtros</div>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map(job => <JobCard key={job.id} job={job} />)}
    </div>
  );
}
