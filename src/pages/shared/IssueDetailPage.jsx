import React from "react";
import { useParams } from "react-router-dom";

const MOCK_ISSUE = {
  id: "i1",
  title: "Potholes on main road near bus stop",
  description:
    "There are multiple deep potholes on the main road making it unsafe, especially at night. Please repair them as soon as possible.",
  category: "Roads",
  location: "Ward 12, Main Road",
  status: "Open",
  priority: "High",
  upvotes: 23,
};

const MOCK_COMMENTS = [
  {
    id: "c1",
    author: "Citizen User",
    role: "citizen",
    body: "This is a serious issue, especially during rains.",
  },
  {
    id: "c2",
    author: "Politician User",
    role: "politician",
    body: "We have forwarded this to the municipal department.",
  },
];

export default function IssueDetailPage() {
  const { id } = useParams();
  const issue = MOCK_ISSUE;

  return (
    <div className="space-y-5">
      <div className="panel p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="badge-soft">Issue #{id}</span>
            <h1 className="text-lg md:text-xl font-semibold text-slate-50 tracking-tight">
              {issue.title}
            </h1>
            <p className="text-[11px] text-slate-400">
              {issue.category} • {issue.location}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 text-[11px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 border border-slate-700/80 px-3 py-1 text-slate-100">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              Status: {issue.status}
            </span>
            <span className="text-slate-400">Priority: {issue.priority}</span>
          </div>
        </div>
        <p className="text-sm text-slate-200">{issue.description}</p>
      </div>

      <div className="panel p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">Discussion</h2>
        <div className="space-y-3 text-sm">
          {MOCK_COMMENTS.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-3"
            >
              <div className="flex justify-between text-[11px] text-slate-400 mb-1.5">
                <span className="font-medium text-slate-100">{c.author}</span>
                <span className="uppercase tracking-wide rounded-full border border-slate-600/70 px-2 py-0.5 text-[10px]">
                  {c.role}
                </span>
              </div>
              <p className="text-xs text-slate-200">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
