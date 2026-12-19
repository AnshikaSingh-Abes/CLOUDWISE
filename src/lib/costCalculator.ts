import {
  CLOUD_RATES,
  BILLING_CONFIG,
  calculateOnPremiseMonthlyCost,
} from "./config";

export type CostInput = {
  users: number;
  storage_gb: number;
  data_transfer_out_gb: number;

  iaas_size?: "small" | "medium" | "large";
  hours_per_month?: number;
};

export type CostBreakdown = {
  option: string;
  compute: number;
  storage: number;
  dataTransfer: number;
  total: number;
  currency: "INR";
};

function round(value: number) {
  return Number(value.toFixed(2));
}

export function calculateMonthlyCosts(
  input: CostInput
): CostBreakdown[] {

  const {
    users,
    storage_gb,
    data_transfer_out_gb,
    iaas_size = "medium",
    hours_per_month = BILLING_CONFIG.hoursPerMonth,
  } = input;

  if (
    !Number.isSafeInteger(users) ||
    users <= 0 ||
    ![storage_gb, data_transfer_out_gb, hours_per_month].every(
      (value) =>
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0
    ) ||
    !["small", "medium", "large"].includes(iaas_size)
  ) {
    throw new Error("Invalid cost calculation input");
  }

  const storage =
    storage_gb * CLOUD_RATES.storage.perGBMonthly;

  const transfer =
    data_transfer_out_gb *
    CLOUD_RATES.dataTransfer.perGB;

  const iaasCompute =
    CLOUD_RATES.iaas[iaas_size] * hours_per_month;

  const reservedCompute =
    iaasCompute *
    (1 - CLOUD_RATES.iaas.reservedDiscount);

  const paasCompute =
    CLOUD_RATES.paas.hourly * hours_per_month;

  const saasCompute =
    users * CLOUD_RATES.saas.perUserMonthly;

  const onPremiseCompute =
    calculateOnPremiseMonthlyCost();

  function breakdown(
    option: string,
    compute: number,
    storageCost: number,
    transferCost: number
  ): CostBreakdown {
    return {
      option,
      compute: round(compute),
      storage: round(storageCost),
      dataTransfer: round(transferCost),
      total: round(compute + storageCost + transferCost),
      currency: "INR",
    };
  }

  return [
    breakdown(
      "On-demand IaaS",
      iaasCompute,
      storage,
      transfer
    ),

    breakdown(
      "Reserved IaaS",
      reservedCompute,
      storage,
      transfer
    ),

    breakdown(
      "PaaS",
      paasCompute,
      storage,
      transfer
    ),

    breakdown(
      "SaaS",
      saasCompute,
      0,
      0
    ),

    breakdown(
      "On-premise",
      onPremiseCompute,
      0,
      0
    ),
  ];
}