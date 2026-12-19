
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function WorkloadPage() {
  const router = useRouter();

  const [users, setUsers] = useState(100);
  const [storage, setStorage] = useState(100);
  const [dataOut, setDataOut] = useState(50);
  const [osControl, setOsControl] = useState("no");
  const [campusData, setCampusData] = useState("no");
  const [template, setTemplate] = useState("college");

  const [traffic, setTraffic] = useState(
    Array(24).fill(100)
  );

  const templates: Record<string, number[]> = {
    college: [
      20, 10, 10, 10, 10, 20, 50, 100,
      180, 200, 180, 150, 100, 120, 180,
      200, 150, 100, 80, 60, 40, 30, 20, 20
    ],
    food: [
      20, 10, 10, 10, 10, 20, 40, 60,
      80, 100, 120, 180, 220, 160, 100,
      80, 100, 180, 250, 300, 250, 150, 80, 40
    ],
    ecommerce: [
      30, 20, 10, 10, 20, 30, 50, 80,
      100, 120, 150, 180, 150, 120, 100,
      120, 180, 220, 300, 350, 280, 200, 100, 50
    ]
  };

  function selectTemplate(value: string) {
    setTemplate(value);
    if (value !== "custom") {
      setTraffic(templates[value]);
    }
  }

  function updateTraffic(index: number, value: number) {
    const updated = [...traffic];
    updated[index] = Math.max(0, value);
    setTraffic(updated);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const workload = {
      users,
      storage,
      dataOut,
      osControl,
      campusData,
      template,
      traffic
    };

    sessionStorage.setItem(
      "cloudwise-workload",
      JSON.stringify(workload)
    );

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">
          CloudWise Workload Analyzer
        </h1>

        <p className="text-slate-400 mb-8">
          Enter your startup workload details.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <section className="bg-slate-900 p-6 rounded-xl space-y-4">
            <h2 className="text-xl font-semibold">
              Basic Workload Details
            </h2>

            <label className="block">
              Expected number of users
              <input
                type="number"
                min="1"
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full mt-2 p-3 rounded bg-slate-800"
                required
              />
            </label>

            <label className="block">
              Storage required (GB)
              <input
                type="number"
                min="0"
                value={storage}
                onChange={(e) => setStorage(Number(e.target.value))}
                className="w-full mt-2 p-3 rounded bg-slate-800"
                required
              />
            </label>

            <label className="block">
              Monthly data transfer out (GB)
              <input
                type="number"
                min="0"
                value={dataOut}
                onChange={(e) => setDataOut(Number(e.target.value))}
                className="w-full mt-2 p-3 rounded bg-slate-800"
                required
              />
            </label>
          </section>

          <section className="bg-slate-900 p-6 rounded-xl space-y-4">
            <h2 className="text-xl font-semibold">
              Infrastructure Requirements
            </h2>

            <label className="block">
              Do you need OS-level control?
              <select
                value={osControl}
                onChange={(e) => setOsControl(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-slate-800"
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </label>

            <label className="block">
              Must data stay on campus?
              <select
                value={campusData}
                onChange={(e) => setCampusData(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-slate-800"
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </label>
          </section>

          <section className="bg-slate-900 p-6 rounded-xl space-y-4">
            <h2 className="text-xl font-semibold">
              24-Hour Traffic Pattern
            </h2>

            <label className="block">
              Select workload template
              <select
                value={template}
                onChange={(e) => selectTemplate(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-slate-800"
              >
                <option value="college">College ERP</option>
                <option value="food">Food Delivery</option>
                <option value="ecommerce">E-commerce</option>
                <option value="custom">Custom</option>
              </select>
            </label>

            <p className="text-sm text-slate-400">
              Enter expected requests per second for each hour.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {traffic.map((value, index) => (
                <label key={index} className="text-sm">
                  Hour {index}:00
                  <input
                    type="number"
                    min="0"
                    value={value}
                    onChange={(e) =>
                      updateTraffic(index, Number(e.target.value))
                    }
                    className="w-full mt-1 p-2 rounded bg-slate-800"
                    required
                  />
                </label>
              ))}
            </div>
          </section>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-xl font-semibold"
          >
            Analyze My Workload
          </button>

        </form>
      </div>
    </main>
  );
}
