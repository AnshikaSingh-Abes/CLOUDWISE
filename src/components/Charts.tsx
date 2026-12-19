
"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const trafficData = [
  { hour: "00:00", requests: 20 },
  { hour: "04:00", requests: 10 },
  { hour: "08:00", requests: 100 },
  { hour: "10:00", requests: 200 },
  { hour: "12:00", requests: 150 },
  { hour: "14:00", requests: 120 },
  { hour: "16:00", requests: 200 },
  { hour: "18:00", requests: 180 },
  { hour: "20:00", requests: 300 },
  { hour: "22:00", requests: 100 },
];

const costData = [
  { model: "IaaS", cost: 2880 },
  { model: "Reserved", cost: 1728 },
  { model: "PaaS", cost: 4320 },
  { model: "SaaS", cost: 15000 },
  { model: "On-Premise", cost: 9667 },
];

const scalingData = [
  { hour: "08:00", required: 1, fixed: 5 },
  { hour: "10:00", required: 2, fixed: 5 },
  { hour: "12:00", required: 2, fixed: 5 },
  { hour: "14:00", required: 1, fixed: 5 },
  { hour: "16:00", required: 2, fixed: 5 },
  { hour: "18:00", required: 2, fixed: 5 },
  { hour: "20:00", required: 3, fixed: 5 },
  { hour: "22:00", required: 1, fixed: 5 },
];

export function TrafficChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-5 text-white">
        24-Hour Traffic Pattern
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trafficData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="hour" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="requests"
            stroke="#3b82f6"
            strokeWidth={3}
            name="Requests / Second"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CostChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-5 text-white">
        Monthly Cloud Cost Comparison
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={costData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="model" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="cost"
            fill="#3b82f6"
            name="Monthly Cost (₹)"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ScalingChart() {
  return (
    <div className="bg-slate-900 p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-5 text-white">
        Auto Scaling vs Fixed Provisioning
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={scalingData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="hour" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="required"
            stroke="#22c55e"
            strokeWidth={3}
            name="Required Instances"
          />
          <Line
            type="monotone"
            dataKey="fixed"
            stroke="#f97316"
            strokeWidth={3}
            name="Fixed Peak Instances"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
