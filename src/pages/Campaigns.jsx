import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { FaToggleOn, FaToggleOff, FaTrash } from "react-icons/fa";

export default function Campaigns() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [campaigns, setCampaigns] = useState([]);
  const [name, setName] = useState("");

  const defaultCampaigns = [
    { id: 1, name: "Google Ads", active: true },
    { id: 2, name: "Facebook Ads", active: false },
    { id: 3, name: "Instagram Stories", active: true },
    { id: 4, name: "LinkedIn Outreach", active: false },
    { id: 5, name: "Email Newsletter", active: true },
    { id: 6, name: "TikTok Ads", active: true },
    { id: 7, name: "SEO Optimization", active: true },
    { id: 8, name: "Referral Program", active: false },
    { id: 9, name: "Influencer Marketing", active: true },
    { id: 10, name: "Content Marketing", active: false },
    { id: 11, name: "Podcast Sponsorships", active: true },
    { id: 12, name: "YouTube Video Ads", active: false },
    { id: 13, name: "Twitter (X) Promotions", active: true },
    { id: 14, name: "Affiliate Partnerships", active: false },
    { id: 15, name: "Community Events", active: true },
  ];

  useEffect(() => {
    const storedCampaigns = JSON.parse(localStorage.getItem("campaigns"));
    setCampaigns(
      storedCampaigns && storedCampaigns.length
        ? storedCampaigns
        : defaultCampaigns
    );
  }, []);

  const save = (next) => {
    localStorage.setItem("campaigns", JSON.stringify(next));
    setCampaigns(next);
  };

  const add = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    save([...campaigns, { id: Date.now(), name: name.trim(), active: true }]);
    setName("");
  };

  const toggle = (id) => {
    save(campaigns.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  };

  const remove = (id) => save(campaigns.filter((c) => c.id !== id));

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-white px-5 ml-5">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="md:pl-72 p-4 sm:p-6">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <h1 className="text-2xl font-bold mb-4">Campaigns</h1>

        <form
          onSubmit={add}
          className="bg-gray-100 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700 flex flex-col sm:flex-row gap-3 mb-6"
        >
          <input
            className="flex-1 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded px-3 py-2 w-full"
            placeholder="Campaign name…"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded px-4 py-2 w-full sm:w-auto">
            Add
          </button>
        </form>

        {campaigns.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No campaigns yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {campaigns.map((c) => (
              <div
                key={c.id}
                className="bg-gray-100 dark:bg-gray-800 p-4 rounded border border-gray-300 dark:border-gray-700"
              >
                <p className="font-semibold">{c.name}</p>
                <p
                  className={`text-sm mt-1 ${
                    c.active
                      ? "text-green-600 dark:text-green-400"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {c.active ? "Active" : "Paused"}
                </p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => toggle(c.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded flex items-center gap-2"
                  >
                    {c.active ? <FaToggleOn /> : <FaToggleOff />} Toggle
                  </button>
                  <button
                    onClick={() => remove(c.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
