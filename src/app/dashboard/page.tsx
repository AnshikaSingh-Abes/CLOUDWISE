"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  TrafficChart,
  CostChart,
  ScalingChart,
} from "@/components/Charts";

type Workload = {
  users?: number;
  storage?: number;
  storage_gb?: number;
  dataOut?: number;
  data_transfer_out_gb?: number;
  osControl?: boolean | string;
  os_control_required?: boolean;
  campusData?: boolean | string;
  data_on_campus?: boolean;
  template?: string;
  traffic_template?: string;
  traffic?: number[];
  traffic_curve?: number[];
  peak_requests_per_second?: number;
  capacity_per_instance?: number;
};

export default function DashboardPage() {
  const [workload, setWorkload] = useState<Workload | null>(null);

  const [saving, setSaving] = useState(false);

  const [peakRps, setPeakRps] = useState(180);
  const [instanceCapacity, setInstanceCapacity] = useState(150);

  const [shareUrl, setShareUrl] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("cloudwise-workload");

    if (!saved) return;

    try {
      const parsed: unknown = JSON.parse(saved);

      if (
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed)
      ) {
        const data = parsed as Workload;

        setWorkload(data);

        if (
          typeof data.peak_requests_per_second === "number"
        ) {
          setPeakRps(data.peak_requests_per_second);
        }

        if (
          typeof data.capacity_per_instance === "number"
        ) {
          setInstanceCapacity(data.capacity_per_instance);
        }
      }
    } catch {
      setMessage("Saved workload could not be loaded.");
    }
  }, []);

  function toBoolean(
    value: boolean | string | undefined
  ): boolean {
    return (
      value === true ||
      (typeof value === "string" &&
        value.toLowerCase() === "yes")
    );
  }

  async function saveScenario() {
    if (!workload) {
      setMessage("Please enter workload details first.");
      return;
    }

    setMessage("");
    setShareUrl("");

    const users = workload.users;

    const storage =
      workload.storage_gb ?? workload.storage;

    const dataTransfer =
      workload.data_transfer_out_gb ?? workload.dataOut;

    const traffic =
      workload.traffic_curve ?? workload.traffic;

    // Validate workload before sending to API
    if (
      !Number.isSafeInteger(users) ||
      users === undefined ||
      users <= 0 ||
      typeof storage !== "number" ||
      !Number.isFinite(storage) ||
      storage < 0 ||
      typeof dataTransfer !== "number" ||
      !Number.isFinite(dataTransfer) ||
      dataTransfer < 0 ||
      !Array.isArray(traffic) ||
      traffic.length !== 24 ||
      !traffic.every(
        (value) =>
          typeof value === "number" &&
          Number.isFinite(value) &&
          value >= 0 &&
          value <= 100
      )
    ) {
      setMessage(
        "Please enter valid users, storage, transfer and 24-hour traffic."
      );
      return;
    }

    if (
      !Number.isFinite(peakRps) ||
      peakRps < 0 ||
      !Number.isFinite(instanceCapacity) ||
      instanceCapacity <= 0
    ) {
      setMessage(
        "Please enter valid Peak RPS and Instance Capacity."
      );
      return;
    }

    const normalizedWorkload = {
      users,
      storage_gb: storage,
      data_transfer_out_gb: dataTransfer,

      os_control_required: toBoolean(
        workload.os_control_required ?? workload.osControl
      ),

      data_on_campus: toBoolean(
        workload.data_on_campus ?? workload.campusData
      ),

      traffic_template:
        workload.traffic_template ?? workload.template ?? "Custom",

      traffic_curve: traffic,

      peak_requests_per_second: peakRps,

      capacity_per_instance: instanceCapacity,
    };

    setSaving(true);

    try {
      const response = await fetch("/api/scenarios", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: `CloudWise Scenario - ${new Date().toLocaleString()}`,
          workload: normalizedWorkload,
        }),
      });

      const responseText = await response.text();

      if (!responseText.trim()) {
        setMessage(
          `Server returned an empty response (HTTP ${response.status}).`
        );
        return;
      }

      let result;

      try {
        result = JSON.parse(responseText);
      } catch {
        setMessage("Server returned invalid JSON.");
        return;
      }

      if (!response.ok || !result.success) {
        setMessage(
          result.message ||
          result.error ||
          `Could not save scenario (HTTP ${response.status})`
        );
        return;
      }

      const id = result.scenario?.id;

      if (!id) {
        setMessage(
          "Scenario saved, but no scenario ID was returned."
        );
        return;
      }

      const url = `${window.location.origin}/scenarios/${id}`;

      setShareUrl(url);
      setMessage("Scenario saved successfully!");

      try {
        await navigator.clipboard.writeText(url);
      } catch {
        // Link remains visible if clipboard is unavailable.
      }

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">

      <h1 className="text-3xl font-bold">
        Workload Dashboard
      </h1>

      {!workload ? (
        <div className="mt-6">
          <p className="text-slate-400">
            No workload found. Please enter your workload details first.
          </p>

          <Link
            href="/workload"
            className="text-blue-400 underline"
          >
            Go to Workload Form
          </Link>
        </div>
      ) : (
        <>
          {/* Workload Summary */}

          <div className="mt-8 grid gap-5 md:grid-cols-3">

            <div className="rounded-xl bg-slate-900 p-6">
              <p className="text-slate-400">
                Expected Users
              </p>

              <h2 className="text-3xl font-bold">
                {workload.users ?? 0}
              </h2>
            </div>

            <div className="rounded-xl bg-slate-900 p-6">
              <p className="text-slate-400">
                Storage
              </p>

              <h2 className="text-3xl font-bold">
                {workload.storage_gb ??
                  workload.storage ??
                  0} GB
              </h2>
            </div>

            <div className="rounded-xl bg-slate-900 p-6">
              <p className="text-slate-400">
                Data Transfer
              </p>

              <h2 className="text-3xl font-bold">
                {workload.data_transfer_out_gb ??
                  workload.dataOut ??
                  0} GB
              </h2>
            </div>

            <div className="rounded-xl bg-slate-900 p-6 md:col-span-3">

              <h2 className="mb-3 text-xl font-bold">
                Infrastructure Requirements
              </h2>

              <p>
                OS Control:{" "}
                {toBoolean(
                  workload.os_control_required ??
                  workload.osControl
                )
                  ? "Yes"
                  : "No"}
              </p>

              <p>
                Campus Data:{" "}
                {toBoolean(
                  workload.data_on_campus ??
                  workload.campusData
                )
                  ? "Yes"
                  : "No"}
              </p>

              <p>
                Traffic Template:{" "}
                {workload.traffic_template ??
                  workload.template ??
                  "Custom"}
              </p>

              <p>
                Traffic Values:{" "}
                {(workload.traffic_curve ??
                  workload.traffic ??
                  []).length}{" "}
                hours configured
              </p>
            </div>
          </div>

          {/* Scaling Configuration */}

          <div className="mt-8 rounded-xl bg-slate-900 p-6">

            <h2 className="mb-5 text-xl font-bold">
              Auto-Scaling Configuration
            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label
                  htmlFor="peak-rps"
                  className="mb-2 block text-slate-300"
                >
                  Peak Requests / Second
                </label>

                <input
                  id="peak-rps"
                  type="number"
                  min="0"
                  step="any"
                  value={peakRps}
                  onChange={(e) =>
                    setPeakRps(Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                />

                <p className="mt-2 text-sm text-slate-400">
                  Maximum expected requests per second.
                </p>
              </div>

              <div>
                <label
                  htmlFor="instance-capacity"
                  className="mb-2 block text-slate-300"
                >
                  Capacity per Instance (req/s)
                </label>

                <input
                  id="instance-capacity"
                  type="number"
                  min="1"
                  step="any"
                  value={instanceCapacity}
                  onChange={(e) =>
                    setInstanceCapacity(Number(e.target.value))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
                />

                <p className="mt-2 text-sm text-slate-400">
                  Requests one instance can handle per second.
                </p>
              </div>

            </div>
          </div>

          {/* Save Button */}

          <button
            type="button"
            onClick={saveScenario}
            disabled={saving}
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {saving
              ? "Saving Scenario..."
              : "Save & Share Scenario"}
          </button>
        </>
      )}

      {/* Status Message */}

      {message && (
        <p
          role="status"
          className="mt-5 rounded-lg bg-slate-800 p-4"
        >
          {message}
        </p>
      )}

      {/* Shareable Link */}

      {shareUrl && (
        <div className="mt-4 rounded-lg border border-green-600 bg-slate-900 p-4">

          <p className="mb-2 font-semibold text-green-400">
            Shareable Scenario Link
          </p>

          <a
            href={shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-blue-400 underline"
          >
            {shareUrl}
          </a>
        </div>
      )}

      {/* Dashboard Charts */}

      <div className="mt-8 grid grid-cols-1 gap-6">
        <TrafficChart />
        <CostChart />
        <ScalingChart />
      </div>

    </main>
  );
}