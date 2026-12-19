
import { TrafficChart, ScalingChart } from "@/components/Charts";

export default function ScalingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-3">
        Auto Scaling Simulator
      </h1>

      <p className="text-slate-400 mb-8">
        Understand traffic patterns and instance requirements.
      </p>

      <div className="space-y-6">
        <TrafficChart />
        <ScalingChart />
      </div>
    </main>
  );
}
