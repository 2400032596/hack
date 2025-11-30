import React from "react";
import { Link } from "react-router-dom";

export default function IssueCard({ issue }) {
  const statusStyles = {
    Open: "bg-red-500/10 text-red-300 border border-red-500/30",
    "In Progress": "bg-amber-500/10 text-amber-200 border border-amber-500/30",
    Resolved: "bg-emerald-500/10 text-emerald-200 border border-emerald-500/30",
    Closed: "bg-slate-500/10 text-slate-200 border border-slate-500/30",
  };

  return (
    <div className="panel p-4 hover:-translate-y-0.5 hover:border-sky-500/50 transition-transform transition-colors duration-150">
      <div className="flex justify-between items-start gap-3">
        <div className="space-y-1">
          <Link
            to={`/issues/${issue.id}`}
            className="font-semibold text-slate-50 hover:text-sky-300 transition-colors text-sm"
          >
            {issue.title}
          </Link>
          <p className="text-[11px] text-slate-400">
            {issue.category} • {issue.location}
          </p>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide ${
            statusStyles[issue.status] ||
            "bg-slate-700/40 text-slate-200 border border-slate-600/50"
          }`}
        >
          {issue.status}
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-300 line-clamp-2">
        {issue.description}
      </p>
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
          Priority: {issue.priority}
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400/90" />
          {issue.upvotes} supporting
        </span>
      </div>
    </div>
  );
}
