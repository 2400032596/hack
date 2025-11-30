import React from "react";

const MOCK_USERS = [
  { id: "1", name: "Citizen User", role: "citizen", active: true },
  { id: "2", name: "Politician User", role: "politician", active: true },
  { id: "3", name: "Moderator User", role: "moderator", active: true },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="badge-soft">Admin view</span>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50 tracking-tight">
          Admin dashboard
        </h1>
      </div>

      <div className="panel p-4 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">User directory</h2>
        <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950/40">
          <table className="w-full text-[11px]">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="py-2 pl-3 pr-2 text-left font-medium">Name</th>
                <th className="py-2 px-2 text-left font-medium">Role</th>
                <th className="py-2 px-2 text-left font-medium">Active</th>
                <th className="py-2 pl-2 pr-3 text-right font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {MOCK_USERS.map((u, idx) => (
                <tr
                  key={u.id}
                  className={`border-t border-slate-800/80 ${
                    idx % 2 === 0 ? "bg-slate-900/40" : "bg-slate-900/20"
                  }`}
                >
                  <td className="py-2 pl-3 pr-2 text-slate-100">{u.name}</td>
                  <td className="py-2 px-2 text-slate-200">{u.role}</td>
                  <td className="py-2 px-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        u.active
                          ? "bg-emerald-500/10 text-emerald-200"
                          : "bg-slate-700/40 text-slate-200"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          u.active ? "bg-emerald-400" : "bg-slate-400"
                        }`}
                      />
                      {u.active ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="py-2 pl-2 pr-3 text-right space-x-2">
                    <button className="btn-secondary px-2 py-1">
                      Change Role
                    </button>
                    <button className="btn-secondary px-2 py-1">
                      Disable
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
