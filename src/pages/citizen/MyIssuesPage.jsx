import React from "react";
import IssueCard from "../../components/IssueCard.jsx";

const MOCK_MY_ISSUES = [
  {
    id: "i1",
    title: "Street lights not working",
    description: "Street lights have been off for 3 nights in a row.",
    category: "Electricity",
    location: "Ward 3, MG Road",
    status: "Open",
    priority: "Medium",
    upvotes: 5,
  },
];

export default function MyIssuesPage() {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <span className="badge-soft">Your activity</span>
        <h1 className="text-xl font-semibold text-slate-50 tracking-tight">
          Issues you&apos;ve raised.
        </h1>
      </div>
      <div className="grid gap-3">
        {MOCK_MY_ISSUES.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
      </div>
    </div>
  );
}
