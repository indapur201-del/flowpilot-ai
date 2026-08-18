"use client";

import { useEffect, useState } from "react";

type Workflow = {
  id: number;
  name: string;
  description: string | null;
  status: string | null;
  runs: number | null;
};

const demoWorkflows: Workflow[] = [
  { id: 1, name: "Email Summarizer", description: "Summarizes emails and sends to Slack", status: "Active", runs: 156 },
  { id: 2, name: "Content Generator", description: "Generates blog posts and publishes to LinkedIn", status: "Active", runs: 89 },
  { id: 3, name: "Lead Analyzer", description: "Analyzes CRM leads and scores them", status: "Active", runs: 234 },
];

export default function Home() {
  const [workflows, setWorkflows] = useState<Workflow[]>(demoWorkflows);
  const [showModal, setShowModal] = useState(false);
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formStatus, setFormStatus] = useState("Active");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Load workflows from API in production
    // Demo data is loaded via initial state
  }, []);

  const createWorkflow = async () => {
    if (!formName.trim()) {
      alert("Please enter a workflow name");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/workflows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          description: formDescription || null,
          status: formStatus,
          runs: 0,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create workflow");
      }

      console.log("Workflow created successfully:", data);
      setFormName("");
      setFormDescription("");
      setFormStatus("Active");
      setShowModal(false);

      // Refresh workflows list
      const refreshResponse = await fetch("/api/workflows");
      const updatedData = await refreshResponse.json();
      if (Array.isArray(updatedData)) {
        setWorkflows(updatedData);
      }
    } catch (error: Error | unknown) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error("Error creating workflow:", error);
      alert("Failed to create workflow: " + errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const totalRuns = workflows.reduce((sum, w) => sum + (w.runs ?? 0), 0);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 border-r border-slate-800 bg-slate-900/70 p-5 md:block">
          <div className="mb-10 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-bold">
              F
            </div>
            <div>
              <div className="text-sm font-semibold">FlowPilot AI</div>
              <div className="text-xs text-slate-400">Automation Suite</div>
            </div>
          </div>

          <nav className="space-y-1 text-sm">
            <button className="flex w-full items-center justify-between rounded-lg bg-slate-800 px-3 py-2 text-left text-slate-100">
              <span>Dashboard</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </button>
            <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-slate-300 hover:bg-slate-800/60">
              <span>Workflows</span>
              <span className="rounded-full bg-slate-800 px-2 text-xs text-slate-400">
                {workflows.length}
              </span>
            </button>
            <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-slate-300 hover:bg-slate-800/60">
              <span>Executions</span>
              <span className="rounded-full bg-slate-800 px-2 text-xs text-slate-400">
                1.2k
              </span>
            </button>
            <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-slate-300 hover:bg-slate-800/60">
              <span>Integrations</span>
              <span className="rounded-full bg-slate-800 px-2 text-xs text-slate-400">
                4
              </span>
            </button>
            <button className="mt-4 flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-slate-400 hover:bg-slate-800/60">
              <span>Settings</span>
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <div className="flex flex-1 flex-col">
          {/* Top bar */}
          <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/60 px-5 py-4">
            <div>
              <h1 className="text-lg font-semibold">Automation Dashboard</h1>
              <p className="text-xs text-slate-400">
                Monitor and manage your AI workflows
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-500"
            >
              + New Workflow
            </button>
          </header>

          {/* Body */}
          <div className="flex-1 space-y-6 px-5 py-6">
            {/* Stats */}
            <section className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xs font-medium uppercase text-slate-400">
                  Active Workflows
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  {workflows.filter((w) => w.status === "Active").length}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Across marketing, sales, and support
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xs font-medium uppercase text-slate-400">
                  Total Runs
                </p>
                <p className="mt-2 text-2xl font-semibold">{totalRuns}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Recorded executions this month
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-xs font-medium uppercase text-slate-400">
                  Uptime
                </p>
                <p className="mt-2 text-2xl font-semibold">99.3%</p>
                <p className="mt-1 text-xs text-slate-500">
                  Last 30 days, all workflows
                </p>
              </div>
            </section>

            {/* Workflows + recent executions */}
            <section className="grid gap-6 lg:grid-cols-3">
              {/* Workflows list */}
              <div className="space-y-3 lg:col-span-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-slate-200">
                    Workflows
                  </h2>
                  <button className="text-xs text-blue-400 hover:text-blue-300">
                    View all
                  </button>
                </div>

                {workflows.length === 0 ? (
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 text-xs text-slate-400">
                    No workflows yet. Click &quot;New Workflow&quot; to create
                    one.
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-3">
                    {workflows.map((workflow) => (
                      <div
                        key={workflow.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-4"
                      >
                        <div>
                          <div className="mb-2 flex items-center justify-between">
                            <h3 className="text-sm font-semibold">
                              {workflow.name}
                            </h3>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-xs ${
                                workflow.status === "Active"
                                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                                  : "border-amber-500/40 bg-amber-500/10 text-amber-300"
                              }`}
                            >
                              {workflow.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">
                            {workflow.description}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                          <span>{workflow.runs ?? 0} runs</span>
                          <button className="text-blue-400 hover:text-blue-300">
                            View details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent executions – still demo data */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-medium text-slate-200">
                    Recent Executions
                  </h2>
                  <button className="text-xs text-blue-400 hover:text-blue-300">
                    View logs
                  </button>
                </div>

                <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/80 p-3 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                    <div>
                      <p className="font-medium text-slate-100">
                        Email Summarizer
                      </p>
                      <p className="text-[11px] text-slate-400">
                        2 min ago · Inbox &rarr; Slack
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                      Success
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                    <div>
                      <p className="font-medium text-slate-100">
                        Content Generator
                      </p>
                      <p className="text-[11px] text-slate-400">
                        18 min ago · Blog &rarr; LinkedIn
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
                      Success
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2">
                    <div>
                      <p className="font-medium text-slate-100">
                        Lead Analyzer
                      </p>
                      <p className="text-[11px] text-slate-400">
                        45 min ago · CRM &rarr; Scoring
                      </p>
                    </div>
                    <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] text-amber-300">
                      Warning
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* New Workflow Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold">New Workflow</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-lg leading-none text-slate-400 hover:text-slate-200"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <p className="mb-4 text-xs text-slate-400">
                Create a new workflow to get started with automation.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400">Name</label>
                  <input
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. Deal Qualification Assistant"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">Description</label>
                  <textarea
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="What should this workflow do?"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-100 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={createWorkflow}
                  disabled={submitting}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Creating..." : "Create Workflow"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}