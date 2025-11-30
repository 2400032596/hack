import React from "react";
import { Link } from "react-router-dom";

const ROLES = [
  {
    key: "citizen",
    label: "Citizen",
    description: "Report issues & track responses.",
  },
  {
    key: "politician",
    label: "Politician",
    description: "Respond & post official updates.",
  },
  {
    key: "moderator",
    label: "Moderator",
    description: "Monitor and keep discussions civil.",
  },
  {
    key: "admin",
    label: "Admin",
    description: "Manage roles & platform health.",
  },
];

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="panel max-w-lg w-full p-6 space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="text-xl font-semibold text-slate-50 tracking-tight">
            Choose how you want to sign in
          </h1>
          <p className="text-xs text-slate-400">
            Pick a role to continue. Password will be asked on the next page.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          {ROLES.map((role) => (
            <Link
              key={role.key}
              to={`/login/${role.key}`}
              className="text-left rounded-2xl border border-slate-700/80 bg-slate-900/70 p-3 hover:border-sky-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-50">
                  {role.label}
                </span>
                <span className="text-[10px] rounded-full bg-slate-800 px-2 py-0.5 text-slate-300">
                  Login
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {role.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
