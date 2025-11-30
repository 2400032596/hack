import React, { useState } from "react";
import IssueForm from "../../components/IssueForm.jsx";

export default function CreateIssuePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (data) => {
    console.log("New issue:", data);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 items-start">
      <div className="panel p-6">
        <div className="space-y-1.5 mb-4">
          <span className="badge-soft">New issue</span>
          <h1 className="text-lg md:text-xl font-semibold text-slate-50 tracking-tight">
            Report a problem in your area.
          </h1>
        </div>
        <IssueForm onSubmit={handleSubmit} />
        {submitted && (
          <p className="mt-4 text-[11px] text-emerald-300">
            Issue submitted (mock only). Connect an API to persist this data.
          </p>
        )}
      </div>

      <aside className="panel p-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-50">
          Community guidelines
        </h2>
        <ul className="space-y-2 text-xs text-slate-200">
          <li>Focus on the issue, not the person.</li>
          <li>Do not share personal phone numbers or sensitive details.</li>
          <li>One issue per report works best.</li>
        </ul>
      </aside>
    </div>
  );
}
