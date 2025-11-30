import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const roleHome = {
  citizen: "/citizen/dashboard",
  politician: "/politician/dashboard",
  moderator: "/moderator/dashboard",
  admin: "/admin/dashboard",
};

export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <div className="app-shell flex flex-col min-h-screen">
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to={user ? roleHome[user.role] || "/" : "/"}
              className="inline-flex items-center gap-2"
            >
              <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-sky-900/50">
                <span className="text-xs font-black tracking-tight text-white">
                  CC
                </span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-semibold text-sm text-slate-100 tracking-tight">
                  CivicConnect
                </span>
                <span className="text-[11px] text-slate-400">
                  Citizens × Representatives
                </span>
              </div>
            </Link>
          </div>

          <nav className="flex items-center gap-4 text-sm">
            <Link
              to="/feed"
              className={`nav-link ${
                location.pathname === "/feed" || location.pathname === "/"
                  ? "text-white"
                  : ""
              }`}
            >
              Public Feed
            </Link>
            {user && (
              <Link
                to={roleHome[user.role] || "/"}
                className="nav-link hidden sm:inline-block"
              >
                My Dashboard
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="hidden sm:flex flex-col items-end leading-tight">
                  <span className="text-xs font-medium text-slate-100">
                    {user.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-wide text-slate-400">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="btn-secondary text-xs px-3 py-1.5"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-primary text-xs px-4 py-1.5">
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl w-full px-4 py-6">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-800/70 bg-slate-950/80">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} CivicConnect.</span>
          <span className="hidden sm:inline">React • Vite • Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
