import { FaSearch, FaBars, FaPlus, FaDownload, FaSun, FaMoon } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Topbar({ onOpenSidebar }) {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark" ||
    (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="flex items-center justify-between gap-3 mb-6">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="md:hidden p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800"
          aria-label="Open Sidebar"
        >
          <FaBars />
        </button>
        <h2 className="text-xl font-semibold">Dashboard</h2>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 w-full max-w-xl ml-auto">
        <div className="flex items-center flex-1 bg-gray-200 dark:bg-gray-800 px-3 py-2 rounded">
          <FaSearch className="text-gray-500 dark:text-gray-400 mr-2 shrink-0" />
          <input
            type="text"
            placeholder="Search Anything..."
            className="bg-transparent outline-none text-gray-900 dark:text-white w-full"
          />
        </div>

        <button
          onClick={() => navigate("/new-event")}
          className="flex items-center gap-2 bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
        >
          <FaPlus /> <span className="hidden sm:inline">New Event</span>
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setDarkMode((v) => !v)}
          className="p-2 rounded bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700"
          aria-label="Toggle theme"
          title={darkMode ? "Switch to Light" : "Switch to Dark"}
        >
          {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-600" />}
        </button>
      </div>
    </div>
  );
}
