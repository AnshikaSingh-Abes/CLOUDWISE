// ABES CloudWise Rate Card
// All prices are in Indian Rupees (INR).

export const CLOUD_RATES = {
  iaas: {
    small: 4,
    medium: 8,
    large: 16,
    reservedDiscount: 0.40,
  },

  paas: {
    hourly: 6,
  },

  saas: {
    perUserMonthly: 150,
  },

  storage: {
    perGBMonthly: 2,
  },

  dataTransfer: {
    perGB: 5,
  },

  onPremise: {
    hardwareCost: 240000,
    depreciationMonths: 36,
    monthlyPowerUpkeep: 3000,
  },
} as const;

// Monthly cost calculation assumptions
export const BILLING_CONFIG = {
  hoursPerMonth: 720,
  currency: "INR",
} as const;

// Helper functions

export function calculateIaaSCost(
  size: "small" | "medium" | "large",
  hours: number = BILLING_CONFIG.hoursPerMonth,
  reserved: boolean = false
) {
  const hourlyRate = CLOUD_RATES.iaas[size];

  const baseCost = hourlyRate * hours;

  return reserved
    ? baseCost * (1 - CLOUD_RATES.iaas.reservedDiscount)
    : baseCost;
}

export function calculatePaaSCost(
  hours: number = BILLING_CONFIG.hoursPerMonth
) {
  return CLOUD_RATES.paas.hourly * hours;
}

export function calculateSaaSCost(users: number) {
  return users * CLOUD_RATES.saas.perUserMonthly;
}

export function calculateStorageCost(storageGB: number) {
  return storageGB * CLOUD_RATES.storage.perGBMonthly;
}

export function calculateDataTransferCost(transferGB: number) {
  return transferGB * CLOUD_RATES.dataTransfer.perGB;
}

export function calculateOnPremiseMonthlyCost() {
  const hardwareDepreciation =
    CLOUD_RATES.onPremise.hardwareCost /
    CLOUD_RATES.onPremise.depreciationMonths;

  return (
    hardwareDepreciation +
    CLOUD_RATES.onPremise.monthlyPowerUpkeep
  );
}