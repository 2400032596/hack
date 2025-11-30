import React from "react";
import IssueCard from "../../components/IssueCard.jsx";

const MOCK_ASSIGNED = [
  {
    id: "i1",
    title: "Potholes on main road near bus stop",
    description:
      "There are multiple deep potholes on the main road making it unsafe, especially at night.",
    category: "Roads",
    location: "Ward 12, Main Road",
    status: "Open",
    priority: "High",
    upvotes: 23,
  },
];

export default function PoliticianDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="badge-soft">Representative view</span>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50 tracking-tight">
          What your constituents are saying.
        </h1>
      </div>

      <div className="panel p-4 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">
          High-impact issues
        </h2>
        <div className="grid gap-3">
          {MOCK_ASSIGNED.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      </div>
    </div>
  );
}
