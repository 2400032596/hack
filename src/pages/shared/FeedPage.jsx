import React from "react";
import IssueCard from "../../components/IssueCard.jsx";

const MOCK_ISSUES = [
  {
    id: "i1",
    title: "Potholes on main road near bus stop",
    description:
      "There are multiple deep potholes on the main road making it unsafe, especially at night.",
    category: "Roads",
    location: "Ward 12, Main Road",
    status: "Open",
    priority: "High",
    upvotes: 23,
  },
];

const MOCK_POSTS = [
  {
    id: "p1",
    title: "Road repair work scheduled for Ward 12",
    author: "MLA Anil Kumar",
    content:
      "Road repair work will start from Monday and is expected to be completed within 10 days.",
    createdAt: "Today",
    tag: "Roads & transport",
  },
];

export default function FeedPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="badge-soft">Public space</span>
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50 tracking-tight">
          Live updates between citizens and representatives.
        </h1>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-6 items-start">
        <section className="space-y-4">
          {MOCK_POSTS.map((post) => (
            <article
              key={post.id}
              className="panel p-4 space-y-2 border-sky-500/20 bg-slate-950/70"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-sm font-semibold text-slate-50">
                    {post.title}
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    {post.author} • {post.createdAt}
                  </p>
                </div>
                <span className="text-[10px] rounded-full border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 text-sky-200 font-semibold uppercase tracking-wide">
                  {post.tag}
                </span>
              </div>
              <p className="text-xs text-slate-200">{post.content}</p>
            </article>
          ))}
        </section>

        <aside className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-100">
            Trending citizen issues
          </h2>
          <div className="space-y-3">
            {MOCK_ISSUES.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
