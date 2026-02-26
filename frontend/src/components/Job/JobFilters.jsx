export default function JobFilters({ filters, onChange }) {
  function set(key, value) { onChange({ ...filters, [key]: value, page: 1 }); }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        value={filters.q || ""}
        onChange={e => set("q", e.target.value)}
        placeholder="Buscar por titulo, empresa..."
        className="flex-1 border dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select value={filters.type || ""} onChange={e => set("type", e.target.value)} className="border dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-800">
        <option value="">Todos los tipos</option>
        <option value="fulltime">Full-time</option>
        <option value="parttime">Part-time</option>
        <option value="remote">Remote</option>
        <option value="contract">Contract</option>
      </select>
      <select value={filters.level || ""} onChange={e => set("level", e.target.value)} className="border dark:border-gray-600 rounded-lg px-3 py-2.5 text-sm bg-white dark:bg-gray-800">
        <option value="">Todos los niveles</option>
        <option value="junior">Junior</option>
        <option value="mid">Mid</option>
        <option value="senior">Senior</option>
      </select>
    </div>
  );
}
