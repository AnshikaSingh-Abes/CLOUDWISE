
export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-3xl font-bold">How We Decide</h1>

      <div className="mt-6 space-y-4 text-slate-300">
        <p>1. OS-level control required → IaaS recommendation.</p>
        <p>2. No OS-level control → evaluate managed PaaS or SaaS.</p>
        <p>3. Campus data restriction → Private or Hybrid deployment.</p>
        <p>4. No campus restriction → Public deployment may be suitable.</p>
        <p>5. Shared institutional workloads → consider Community deployment.</p>
      </div>
    </main>
  );
}
