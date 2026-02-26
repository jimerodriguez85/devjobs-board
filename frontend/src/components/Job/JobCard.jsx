import { Link } from "react-router-dom";

const typeColors = { fulltime: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300", parttime: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300", remote: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300", contract: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" };
const levelColors = { junior: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300", mid: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300", senior: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" };
const logoColors = ["bg-blue-500", "bg-green-500", "bg-purple-500", "bg-orange-500", "bg-pink-500", "bg-cyan-500", "bg-red-500", "bg-indigo-500"];

export default function JobCard({ job }) {
  const color = logoColors[job.company.length % logoColors.length];

  return (
    <Link to={`/jobs/${job.id}`} className="block bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
          {job.company.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white">{job.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{job.company}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{job.location}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-2">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColors[job.type] || ""}`}>{job.type}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${levelColors[job.level] || ""}`}>{job.level}</span>
        </div>
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{job.salary}</span>
      </div>
    </Link>
  );
}
