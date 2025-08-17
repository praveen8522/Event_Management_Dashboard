import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function Events() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const user = JSON.parse(localStorage.getItem("currentUser"));

  // --- Default Events ---
  const defaultEvents = [
    { id: 1, name: "Tech Conference 2025", date: "2025-09-01", category: "Technology", description: "A conference about the latest in tech." },
    { id: 2, name: "Startup Pitch Night", date: "2025-09-05", category: "Business", description: "Pitch your startup to investors." },
    { id: 3, name: "AI Workshop", date: "2025-09-10", category: "Education", description: "Hands-on AI & ML session." },
    { id: 4, name: "Music Festival", date: "2025-09-12", category: "Entertainment", description: "Live performances from top artists." },
    { id: 5, name: "Hackathon", date: "2025-09-15", category: "Coding", description: "24-hour coding challenge." },
    { id: 6, name: "Design Meetup", date: "2025-09-18", category: "Design", description: "Networking for designers & creatives." },
    { id: 7, name: "Gaming Tournament", date: "2025-09-20", category: "Gaming", description: "Competitive gaming event." },
    { id: 8, name: "Marketing Summit", date: "2025-09-22", category: "Marketing", description: "Latest trends in marketing strategies." },
    { id: 9, name: "Health & Wellness Fair", date: "2025-09-25", category: "Health", description: "Focus on fitness and healthy living." },
    { id: 10, name: "Cultural Fest", date: "2025-09-28", category: "Culture", description: "Celebration of diverse cultures." },
    { id: 11, name: "Photography Exhibition", date: "2025-10-01", category: "Art", description: "Showcasing works from local photographers." },
    { id: 12, name: "Blockchain Summit", date: "2025-10-05", category: "Technology", description: "Future of blockchain and crypto adoption." },
    { id: 13, name: "Food Carnival", date: "2025-10-08", category: "Food", description: "Street food, gourmet dishes, and cooking demos." },
    { id: 14, name: "Yoga & Meditation Retreat", date: "2025-10-12", category: "Health", description: "Relax, recharge, and learn mindfulness techniques." },
    { id: 15, name: "Robotics Expo", date: "2025-10-15", category: "Technology", description: "Latest innovations in robotics & automation." },
    { id: 16, name: "Film Screening Night", date: "2025-10-18", category: "Entertainment", description: "Indie films and director talks." },
    { id: 17, name: "Book Fair", date: "2025-10-20", category: "Education", description: "Meet authors and explore new books." },
    { id: 18, name: "E-Sports League Finals", date: "2025-10-23", category: "Gaming", description: "Top teams battle for the championship." },
    { id: 19, name: "Fashion Week", date: "2025-10-26", category: "Fashion", description: "Runway shows from leading designers." },
    { id: 20, name: "Charity Run", date: "2025-10-30", category: "Sports", description: "5K and 10K runs for a good cause." },
    { id: 21, name: "Winter Coding Bootcamp", date: "2025-11-05", category: "Coding", description: "Intensive training program for aspiring developers." },
  ];

  useEffect(() => {
    // 🔥 Always use defaults
    setEvents(defaultEvents);

    // optional: still load registrations
    const savedRegs = JSON.parse(localStorage.getItem("registrations")) || [];
    setRegistrations(savedRegs);
  }, []);

  const saveRegs = (next) => {
    localStorage.setItem("registrations", JSON.stringify(next));
    setRegistrations(next);
  };

  const isRegistered = (eventId) =>
    registrations.some((r) => r.eventId === eventId && r.email === user?.email);

  const register = (eventId) => {
    if (isRegistered(eventId)) return;
    const next = [
      ...registrations,
      { id: Date.now(), eventId, email: user?.email, ts: Date.now() },
    ];
    saveRegs(next);
    alert("Registered!");
  };

  const unregister = (eventId) => {
    const next = registrations.filter(
      (r) => !(r.eventId === eventId && r.email === user?.email)
    );
    saveRegs(next);
  };

  return (
    <div className="min-h-screen text-gray-900 dark:text-white px-5 ml-5 bg-white dark:bg-gray-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="md:pl-72 p-4 sm:p-6">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
        <h1 className="text-2xl font-bold mb-4">Events</h1>

        {events.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">
            No events yet. Create some from the Dashboard → New Event.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="p-4 rounded border border-gray-300 dark:border-gray-700 bg-[#E5E7EB] dark:bg-gray-800"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {ev.name}
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-400">
                  {ev.date}
                </p>
                <p className="text-sm text-purple-600 dark:text-purple-400">
                  {ev.category}
                </p>
                {ev.description && (
                  <p className="mt-2 text-gray-800 dark:text-gray-300">
                    {ev.description}
                  </p>
                )}

                {isRegistered(ev.id) ? (
                  <button
                    onClick={() => unregister(ev.id)}
                    className="mt-3 bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                  >
                    Unregister
                  </button>
                ) : (
                  <button
                    onClick={() => register(ev.id)}
                    className="mt-3 bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-white"
                  >
                    Register
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
