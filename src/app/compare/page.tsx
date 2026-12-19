
"use client";

import { useEffect, useState } from "react";

interface Scenario {
  id: string;
  name: string;
  workload: any;
  recommendation: any;
  cost_breakdown: any;
  scaling_data: any;
}

export default function ComparePage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [id1, setId1] = useState("");
  const [id2, setId2] = useState("");
  const [comparison, setComparison] = useState<Scenario[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchScenarios() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load scenarios");
        }

        setScenarios(data.scenarios || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      }
    }

    fetchScenarios();
  }, []);

  async function compareScenarios() {
    if (!id1 || !id2) {
      setError("Please select both scenarios.");
      return;
    }

    if (id1 === id2) {
      setError("Please select two different scenarios.");
      return;
    }

    setLoading(true);
    setError("");
    setComparison(null);

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id1, id2 }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Comparison failed");
      }

      setComparison(data.scenarios);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  function showValue(value: any) {
    if (value === null || value === undefined) return "Not available";
    if (typeof value === "object") return JSON.stringify(value, null, 2);
    return String(value);
  }

  function ComparisonCard({ scenario }: { scenario: Scenario }) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-bold text-blue-400 mb-5">
          {scenario.name}
        </h2>

        <div className="space-y-5">
          <section>
            <h3 className="font-semibold mb-2">Workload</h3>
            <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
              {showValue(scenario.workload)}
            </pre>
          </section>

          <section>
            <h3 className="font-semibold mb-2">Recommendation</h3>
            <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
              {showValue(scenario.recommendation)}
            </pre>
          </section>

          <section>
            <h3 className="font-semibold mb-2">Cost Breakdown</h3>
            <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
              {showValue(scenario.cost_breakdown)}
            </pre>
          </section>

          <section>
            <h3 className="font-semibold mb-2">Scaling Data</h3>
            <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words">
              {showValue(scenario.scaling_data)}
            </pre>
          </section>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-3">
          Compare Cloud Scenarios
        </h1>

        <p className="text-slate-400 mb-8">
          Select two saved workloads to compare their cloud decisions.
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 text-sm text-slate-300">
                First Scenario
              </label>

              <select
                value={id1}
                onChange={(e) => setId1(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
              >
                <option value="">Select first scenario</option>
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm text-slate-300">
                Second Scenario
              </label>

              <select
                value={id2}
                onChange={(e) => setId2(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
              >
                <option value="">Select second scenario</option>
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={compareScenarios}
            disabled={loading || scenarios.length < 2}
            className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-6 py-3 rounded-lg font-semibold"
          >
            {loading ? "Comparing..." : "Compare Scenarios"}
          </button>

          {scenarios.length < 2 && (
            <p className="text-yellow-400 text-sm mt-4">
              Save at least two scenarios before comparing.
            </p>
          )}

          {error && (
            <p className="text-red-400 mt-4">{error}</p>
          )}
        </div>

        {comparison && (
          <div className="grid md:grid-cols-2 gap-6">
            {comparison.map((scenario) => (
              <ComparisonCard
                key={scenario.id}
                scenario={scenario}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
