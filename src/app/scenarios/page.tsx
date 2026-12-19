
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Scenario {
  id: string;
  name: string;
  created_at: string;
}

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchScenarios() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load scenarios");
        }

        setScenarios(data.scenarios || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchScenarios();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">
          Saved Scenarios
        </h1>

        <p className="text-slate-400 mb-8">
          View and manage your saved cloud workload scenarios.
        </p>

        {loading && (
          <p className="text-slate-400">Loading scenarios...</p>
        )}

        {error && (
          <p className="text-red-400">{error}</p>
        )}

        {!loading && !error && scenarios.length === 0 && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">
              No scenarios saved yet.
            </h2>

            <p className="text-slate-400 mb-5">
              Create a workload and save it to see it here.
            </p>

            <Link
              href="/workload"
              className="inline-block bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg font-medium"
            >
              Create Workload
            </Link>
          </div>
        )}

        <div className="grid gap-4">
          {scenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <h2 className="text-lg font-semibold">
                  {scenario.name}
                </h2>

                <p className="text-sm text-slate-400 mt-2">
                  Created:{" "}
                  {new Date(scenario.created_at).toLocaleString()}
                </p>
              </div>

              <Link
                href={`/scenario/${scenario.id}`}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-center"
              >
                View Scenario
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
