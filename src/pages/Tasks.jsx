import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { FaTrash, FaCheck } from "react-icons/fa";

export default function Tasks() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [due, setDue] = useState("");

  const defaultTasks = [
    { id: 1, text: "Finish React project", due: "2025-08-20", done: false },
    { id: 2, text: "Prepare presentation", due: "2025-08-22", done: false },
    { id: 3, text: "Call client", due: "2025-08-23", done: false },
    { id: 4, text: "Submit assignment", due: "2025-08-24", done: false },
    { id: 5, text: "Team meeting", due: "2025-08-25", done: false },
    { id: 6, text: "Update portfolio", due: "2025-08-26", done: false },
    { id: 7, text: "Fix website bugs", due: "2025-08-27", done: false },
    { id: 8, text: "Plan weekend trip", due: "2025-08-28", done: false },
    { id: 9, text: "Read new book", due: "2025-08-29", done: false },
    { id: 10, text: "Workout session", due: "2025-08-30", done: false },
  ];

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks && storedTasks.length) {
      setTasks(storedTasks);
    } else {
      setTasks(defaultTasks);
      localStorage.setItem("tasks", JSON.stringify(defaultTasks)); // ✅ save defaults so they appear on reload
    }
  }, []);

  const save = (next) => {
    localStorage.setItem("tasks", JSON.stringify(next));
    setTasks(next);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    save([...tasks, { id: Date.now(), text: text.trim(), due, done: false }]);
    setText("");
    setDue("");
  };

  const toggle = (id) => {
    save(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const remove = (id) => save(tasks.filter((t) => t.id !== id));

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white px-5 ml-5">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="md:pl-72 p-4 sm:p-6">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <h1 className="text-2xl font-bold mb-4">Tasks</h1>

        <form
          onSubmit={addTask}
          className="bg-gray-100 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700 grid gap-3 sm:grid-cols-3 mb-6"
        >
          <input
            className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded px-3 py-2 sm:col-span-2"
            placeholder="Task…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="date"
            className="bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded px-3 py-2"
            value={due}
            onChange={(e) => setDue(e.target.value)}
          />
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded px-4 py-2 sm:col-span-3">
            Add Task
          </button>
        </form>

        {tasks.length === 0 ? (
          <p className="text-gray-400">No tasks yet.</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((t) => (
              <li
                key={t.id}
                className="bg-gray-100 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700 flex items-center justify-between"
              >
                <div>
                  <p
                    className={`font-medium ${
                      t.done ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {t.text}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {t.due ? `Due: ${t.due}` : "No due date"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggle(t.id)}
                    className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded flex items-center gap-1"
                  >
                    <FaCheck />
                    {t.done ? "Undone" : "Done"}
                  </button>
                  <button
                    onClick={() => remove(t.id)}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                  >
                    <FaTrash />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
