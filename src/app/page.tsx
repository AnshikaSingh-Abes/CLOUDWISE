
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">

        <p className="text-blue-400 font-semibold mb-5 tracking-widest">
          SMART CLOUD COST OPTIMIZATION
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Make Smarter Cloud Decisions
          <span className="text-blue-500"> with CloudWise</span>
        </h1>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
          Analyze your startup workload, compare cloud costs,
          choose the right cloud model and simulate automatic scaling
          — all in one platform.
        </p>

        <Link
          href="/workload"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
        >
          Analyze Your Workload →
        </Link>

      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 pb-24">

        <h2 className="text-3xl font-bold text-center mb-12">
          What CloudWise Offers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-slate-900 border border-slate-800 p-7 rounded-2xl">
            <div className="text-3xl mb-4">☁️</div>
            <h3 className="text-xl font-bold mb-3">
              Cloud Recommendations
            </h3>
            <p className="text-slate-400">
              Find the right service model and deployment model
              based on your startup requirements.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-7 rounded-2xl">
            <div className="text-3xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-3">
              Cost Comparison
            </h3>
            <p className="text-slate-400">
              Compare IaaS, Reserved IaaS, PaaS, SaaS and
              on-premise infrastructure costs.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-7 rounded-2xl">
            <div className="text-3xl mb-4">📈</div>
            <h3 className="text-xl font-bold mb-3">
              Auto Scaling Simulator
            </h3>
            <p className="text-slate-400">
              Simulate traffic patterns, instance requirements,
              resource utilization and SLA breaches.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center px-6 pb-20">
        <h2 className="text-3xl font-bold mb-4">
          Ready to optimize your cloud?
        </h2>

        <p className="text-slate-400 mb-7">
          Start analyzing your workload with CloudWise.
        </p>

        <Link
          href="/workload"
          className="inline-block border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl transition"
        >
          Get Started
        </Link>
      </section>

    </main>
  );
}
