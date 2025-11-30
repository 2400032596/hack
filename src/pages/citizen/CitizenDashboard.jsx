import React from "react";
import { Link } from "react-router-dom";
import IssueCard from "../../components/IssueCard.jsx";

const MOCK_ISSUES = [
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
  {
    id: "i2",
    title: "Irregular water supply in the mornings",
    description:
      "Water supply is inconsistent between 6–8 AM, affecting daily routines.",
    category: "Water",
    location: "Ward 7, Krishna Nagar",
    status: "In Progress",
    priority: "Medium",
    upvotes: 11,
  },
];

export default function CitizenDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <span className="badge-soft">Citizen view</span>
          <h1 className="text-xl md:text-2xl font-semibold text-slate-50 tracking-tight">
            Your local issues, in one place.
          </h1>
          <p className="text-xs md:text-sm text-slate-300 max-w-lg">
            File new complaints and track how your representatives respond.
          </p>
        </div>
        <Link to="/citizen/issues/new" className="btn-primary text-xs">
          + Report New Issue
        </Link>
      </div>

      <div className="panel p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Recent Issues
          </h2>
          <Link
            to="/citizen/issues"
            className="text-[11px] text-sky-300 hover:text-sky-200"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-3">
          {MOCK_ISSUES.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      </div>
    </div>
  );
}
