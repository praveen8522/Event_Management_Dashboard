import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NewEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    date: "",
    category: "",
    description: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.date || !form.category) {
      return setError("Please fill in all required fields.");
    }

    if (new Date(form.date) < new Date()) {
      return setError("Event date cannot be in the past.");
    }

    const existingEvents = JSON.parse(localStorage.getItem("events")) || [];

    const newEvent = {
      id: Date.now(),
      ...form,
    };

    localStorage.setItem("events", JSON.stringify([...existingEvents, newEvent]));

    navigate("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white text-gray-900 dark:bg-gray-900 dark:text-white rounded-lg mt-6">
      <h2 className="text-2xl font-bold mb-6">Create New Event</h2>

      {error && <p className="bg-red-500 text-white p-2 rounded mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Event Name*</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1">Event Date*</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full p-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block mb-1">Category*</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:border-purple-500"
          >
            <option value="">Select Category</option>
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Webinar">Webinar</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="w-full p-2 rounded bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:border-purple-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 p-2 rounded font-bold"
        >
          Save Event
        </button>
      </form>
    </div>
  );
}
