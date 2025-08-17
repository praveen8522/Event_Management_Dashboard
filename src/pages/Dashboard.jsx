import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatsCard from "../components/StatsCard";
import TrafficChart from "../components/TrafficChart";
import RevenueChart from "../components/RevenueChart";

function isThisWeek(ts) {
  const d = new Date(ts);
  const now = new Date();
  const day = now.getDay(); // 0 Sun ... 6 Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + diffToMonday
  );
  monday.setHours(0, 0, 0, 0);
  const nextMonday = new Date(monday);
  nextMonday.setDate(monday.getDate() + 7);
  return d >= monday && d < nextMonday;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    setEvents(JSON.parse(localStorage.getItem("events")) || []);
    setTasks(JSON.parse(localStorage.getItem("tasks")) || []);
    setCampaigns(JSON.parse(localStorage.getItem("campaigns")) || []);
    setRegistrations(JSON.parse(localStorage.getItem("registrations")) || []);
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
  };

  const pendingTasks = tasks.filter((t) => !t.done).length;
  const activeCampaigns = campaigns.filter((c) => c.active).length;
  const attendeesThisWeek = registrations.filter((r) =>
    isThisWeek(r.ts)
  ).length;

  return (
    <div className="min-h-screen text-gray-900 dark:text-white bg-white dark:bg-gray-900 px-5 ml-5">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="md:pl-72 p-2 sm:p-6">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />

        <div className="flex justify-between">
          <h1 className="text-2xl font-bold mb-4">Welcome, {user?.username}</h1>
        <button
          onClick={logout}
          className="mb-6 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white font-semibold"
        >
          Logout
        </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <StatsCard
            title="Upcoming Events"
            value={events.length}
            change="+5 vs last month"
            positive
          />
          <Link to="/tasks" className="block">
            <StatsCard
              title="Pending Tasks"
              value={pendingTasks}
              change="+12 vs last month"
              positive
            />
          </Link>
          <Link to="/campaigns" className="block">
            <StatsCard
              title="Active Campaigns"
              value={activeCampaigns}
              change="+4 vs last month"
              positive
            />
          </Link>
          <Link to="/events" className="block">
            <StatsCard
              title="Attendees this week"
              value={attendeesThisWeek.toLocaleString()}
              change="+120 vs last week"
              positive
            />
          </Link>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700 aspect-[2/1]">
            <TrafficChart />
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700 aspect-[2/1]">
            <RevenueChart />
          </div>
        </div>
      </div>
    </div>
  );
}
