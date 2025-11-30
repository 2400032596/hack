import React from "react";

const MOCK_REPORTS = [
  {
    id: "r1",
    commentSnippet: "This politician is useless...",
    reason: "Abusive language",
    issueTitle: "Potholes on main road near bus stop",
  },
];

export default function ModeratorDashboard() {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <span className="badge-soft">Moderator view</span>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50 tracking-tight">
          Keep the conversation constructive.
        </h1>
      </div>

      <div className="panel p-4 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">
          Incoming reports
        </h2>
        <div className="grid gap-3 text-sm">
          {MOCK_REPORTS.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4 space-y-2"
            >
              <p className="text-[11px] text-slate-400">
                Issue:{" "}
                <span className="font-medium text-slate-100">
                  {r.issueTitle}
                </span>
              </p>
              <p className="text-xs text-slate-200 italic border-l border-slate-600/70 pl-3">
                “{r.commentSnippet.substring(0, 140)}…”
              </p>
              <p className="text-[11px] text-amber-300">
                Reason: <span className="font-medium">{r.reason}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
