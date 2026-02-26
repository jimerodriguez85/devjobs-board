import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout, dark, toggleDark } = useAuth();

  return (
    <nav className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-blue-600">DevJobs</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600">Empleos</Link>
          {user && <Link to="/saved" className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600">Guardados</Link>}
          <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400">
            {dark ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>
          {user ? (
            <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">Salir</button>
          ) : (
            <Link to="/login" className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
