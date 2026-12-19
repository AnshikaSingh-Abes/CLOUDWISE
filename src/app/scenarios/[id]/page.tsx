
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Scenario {
  id: string;
  name: string;
  workload: any;
  recommendation: any;
  cost_breakdown: any;
  scaling_data: any;
  created_at: string;
}

export default function ScenarioDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchScenario() {
      try {
        const response = await fetch(`/api/scenarios/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Scenario not found");
        }

        setScenario(data.scenario);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchScenario();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-8">
        Loading scenario...
      </main>
    );
  }

  if (error || !scenario) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-8">
        <h1 className="text-2xl font-bold mb-3">
          Scenario not found
        </h1>

        <p className="text-red-400 mb-5">
          {error || "This scenario does not exist."}
        </p>

        <Link href="/scenarios" className="text-blue-400">
          Back to Saved Scenarios
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/scenarios"
          className="text-blue-400 hover:underline"
        >
          ← Back to Saved Scenarios
        </Link>

        <h1 className="text-3xl font-bold mt-6 mb-2">
          {scenario.name}
        </h1>

        <p className="text-slate-400 mb-8">
          Created: {new Date(scenario.created_at).toLocaleString()}
        </p>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Workload Details
          </h2>

          <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words overflow-x-auto">
            {JSON.stringify(scenario.workload, null, 2)}
          </pre>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Recommendation
          </h2>

          <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words overflow-x-auto">
            {JSON.stringify(scenario.recommendation, null, 2)}
          </pre>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">
            Cost Breakdown
          </h2>

          <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words overflow-x-auto">
            {JSON.stringify(scenario.cost_breakdown, null, 2)}
          </pre>
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">
            Scaling Data
          </h2>

          <pre className="text-sm text-slate-300 whitespace-pre-wrap break-words overflow-x-auto">
            {JSON.stringify(scenario.scaling_data, null, 2)}
          </pre>
        </section>
      </div>
    </main>
  );
}
