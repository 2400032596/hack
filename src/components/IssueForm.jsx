import React, { useState } from "react";

export default function IssueForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Roads",
    location: "",
    priority: "Medium",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;
    onSubmit(form);
    setForm({
      title: "",
      description: "",
      category: "Roads",
      location: "",
      priority: "Medium",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 text-sm text-slate-100"
    >
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
          Issue Title
        </label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500 shadow-inner shadow-slate-950/80"
          placeholder="Eg: Street lights not working in Ward 12"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none ring-0 focus:border-sky-400 focus:ring-1 focus:ring-sky-500 shadow-inner shadow-slate-950/80 min-h-[110px] resize-y"
          placeholder="Explain what’s happening, since when, and any relevant details."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
            Category
          </label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          >
            <option>Roads</option>
            <option>Water</option>
            <option>Electricity</option>
            <option>Health</option>
            <option>Education</option>
            <option>Other</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
            Priority
          </label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
          Location or Landmark
        </label>
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
          placeholder="Eg: Near Govt School, Ward 12"
        />
      </div>

      <button type="submit" className="btn-primary w-full mt-2">
        Submit Issue
      </button>
    </form>
  );
}
