
import { CostChart } from "@/components/Charts";

export default function CostsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-3">
        Cloud Cost Comparison
      </h1>

      <p className="text-slate-400 mb-8">
        Compare different cloud service pricing models.
      </p>

      <CostChart />
    </main>
  );
}
