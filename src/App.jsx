import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import LoginPage from "./pages/auth/LoginPage.jsx";
import RoleLoginPage from "./pages/auth/RoleLoginPage.jsx";
import CitizenDashboard from "./pages/citizen/CitizenDashboard.jsx";
import CreateIssuePage from "./pages/citizen/CreateIssuePage.jsx";
import MyIssuesPage from "./pages/citizen/MyIssuesPage.jsx";
import PoliticianDashboard from "./pages/politician/PoliticianDashboard.jsx";
import ModeratorDashboard from "./pages/moderator/ModeratorDashboard.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import FeedPage from "./pages/shared/FeedPage.jsx";
import IssueDetailPage from "./pages/shared/IssueDetailPage.jsx";
import RoleGuard from "./components/RoleGuard.jsx";

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/feed" element={<FeedPage />} />

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/:roleKey" element={<RoleLoginPage />} />

        {/* Citizen */}
        <Route
          path="/citizen/dashboard"
          element={
            <RoleGuard allowedRoles={["citizen"]}>
              <CitizenDashboard />
            </RoleGuard>
          }
        />
        <Route
          path="/citizen/issues/new"
          element={
            <RoleGuard allowedRoles={["citizen"]}>
              <CreateIssuePage />
            </RoleGuard>
          }
        />
        <Route
          path="/citizen/issues"
          element={
            <RoleGuard allowedRoles={["citizen"]}>
              <MyIssuesPage />
            </RoleGuard>
          }
        />

        {/* Politician */}
        <Route
          path="/politician/dashboard"
          element={
            <RoleGuard allowedRoles={["politician"]}>
              <PoliticianDashboard />
            </RoleGuard>
          }
        />

        {/* Moderator */}
        <Route
          path="/moderator/dashboard"
          element={
            <RoleGuard allowedRoles={["moderator"]}>
              <ModeratorDashboard />
            </RoleGuard>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <RoleGuard allowedRoles={["admin"]}>
              <AdminDashboard />
            </RoleGuard>
          }
        />

        {/* Issues */}
        <Route path="/issues/:id" element={<IssueDetailPage />} />
      </Routes>
    </MainLayout>
  );
}
