export type Workload = {
  cpu: number;
  ram: number;
  storage: number;
  hours?: number;
};

// Demo rates in USD, not real cloud provider prices.
const RATES = {
  cpu: 0.04,
  ram: 0.005,
  storage: 0.10,
};

export function calculateEstimate(workload: Workload) {
  const { cpu, ram, storage, hours = 730 } = workload;

  if (
    ![cpu, ram, storage, hours].every(
      (value) =>
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0
    )
  ) {
    throw new Error("All workload values must be positive numbers");
  }

  const cpuCost = cpu * RATES.cpu * hours;
  const ramCost = ram * RATES.ram * hours;
  const storageCost = storage * RATES.storage;

  const total = cpuCost + ramCost + storageCost;

  return {
    workload: { cpu, ram, storage, hours },
    recommendation: {
      cpu,
      ram,
      storage,
      message: "Demo configuration based on requested resources",
    },
    cost_breakdown: {
      cpu: Number(cpuCost.toFixed(2)),
      ram: Number(ramCost.toFixed(2)),
      storage: Number(storageCost.toFixed(2)),
      total: Number(total.toFixed(2)),
      currency: "USD",
    },
    scaling_data: {
      estimatedMonthlyHours: hours,
    },
  };
}