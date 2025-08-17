import { Link } from "react-router-dom";
import { FaTachometerAlt, FaCalendarAlt, FaTasks, FaBullhorn, FaTimes } from "react-icons/fa";

export default function Sidebar({ open, onClose }) {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const email = user?.email || "Guest";
  const firstLetter = email.charAt(0).toUpperCase();

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed z-40 top-0 left-0 h-full w-72 
        bg-[#F3F4F6] dark:bg-gray-800 
        border-r border-gray-200 dark:border-gray-700 
        transform transition-transform md:translate-x-0 
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:hidden p-2 rounded hover:bg-gray-500 dark:hover:bg-gray-700"
        >
          <FaTimes />
        </button>

        <div className="p-5">
          <h1 className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-8">
            EventDash
          </h1>

          <nav className="space-y-3">
            <Link
              to="/dashboard"
              className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <FaTachometerAlt />
              Dashboard
            </Link>
            <Link
              to="/events"
              className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <FaCalendarAlt />
              Events
            </Link>
            <Link
              to="/tasks"
              className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <FaTasks />
              Tasks
            </Link>
            <Link
              to="/campaigns"
              className="flex items-center gap-3 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <FaBullhorn />
              Campaigns
            </Link>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 overflow-hidden">
            <div>
              <div className="h-10 w-10 rounded-full bg-purple-600 dark:bg-purple-500 grid place-content-center text-white font-bold">
                {firstLetter}
              </div>
            </div>
            <div>
              <p className="font-semibold leading-tight text-gray-800 dark:text-white">
                {email}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
