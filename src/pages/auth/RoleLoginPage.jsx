import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const ROLE_CONFIG = {
  citizen: {
    label: "Citizen",
    description: "Report local issues and track responses.",
    samplePassword: "citizen123",
    redirect: "/citizen/dashboard",
  },
  politician: {
    label: "Politician",
    description: "Respond to citizens and post updates.",
    samplePassword: "politician123",
    redirect: "/politician/dashboard",
  },
  moderator: {
    label: "Moderator",
    description: "Monitor content and resolve conflicts.",
    samplePassword: "moderator123",
    redirect: "/moderator/dashboard",
  },
  admin: {
    label: "Admin",
    description: "Manage roles and platform settings.",
    samplePassword: "admin123",
    redirect: "/admin/dashboard",
  },
};

export default function RoleLoginPage() {
  const { roleKey } = useParams();
  const role = ROLE_CONFIG[roleKey];
  const { login } = useAuth();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!role) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="panel max-w-md w-full p-6 space-y-4 text-center">
          <p className="text-sm text-slate-200">Invalid role.</p>
          <Link to="/login" className="btn-primary text-xs px-4 py-1.5">
            Back to login options
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = login(roleKey, password);
      navigate(role.redirect);
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="panel max-w-md w-full p-6 space-y-6">
        <div className="space-y-1 text-left">
          <p className="text-[11px] text-slate-400 uppercase tracking-wide">
            {roleKey} login
          </p>
          <h1 className="text-xl font-semibold text-slate-50 tracking-tight">
            {role.label} – Sign in
          </h1>
          <p className="text-xs text-slate-400">{role.description}</p>
        </div>

        <div className="rounded-xl bg-slate-950/80 border border-slate-700/80 p-3 text-[11px] text-slate-300 space-y-1">
          <p className="font-medium text-slate-100">Demo password</p>
          <p>
            Sample password for this role:{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700">
              {role.samplePassword}
            </code>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300 tracking-wide uppercase">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-500"
              placeholder="Enter password for this role"
              required
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 mt-1">{error}</p>
          )}

          <button type="submit" className="btn-primary w-full mt-2">
            Sign in as {role.label}
          </button>

          <div className="text-[11px] text-slate-400 text-right mt-2">
            <Link to="/login" className="hover:text-sky-300">
              ← Back to role selection
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
