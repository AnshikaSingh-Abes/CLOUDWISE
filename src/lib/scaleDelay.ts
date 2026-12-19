
import {
  simulateScaling,
  type ScalingInput,
} from "./scaling";

import { BILLING_CONFIG } from "./config";

export type DelaySimulationInput = ScalingInput & {
  hourly_rate?: number;
  hours_per_month?: number;
  initial_instances?: number;
};

export function simulateScaleDelay(
  input: DelaySimulationInput
) {
  const {
    hourly_rate = 6,
    hours_per_month = BILLING_CONFIG.hoursPerMonth,
    initial_instances = 1,
  } = input;

  if (
    !Number.isFinite(hourly_rate) ||
    hourly_rate < 0 ||
    !Number.isFinite(hours_per_month) ||
    hours_per_month <= 0 ||
    !Number.isSafeInteger(initial_instances) ||
    initial_instances < 1
  ) {
    throw new Error("Invalid scaling billing values");
  }

  const scaling = simulateScaling(input);
  const required = scaling.hourly.map(item => item.instances);
  const peakInstances = scaling.peakInstances;

  let available = initial_instances;

  const hourly = required.map((requiredInstances, hour) => {
    // Scale down immediately, but scale up only next hour.
    available = Math.min(available, requiredInstances);

    const availableInstances = available;
    const shortage = Math.max(
      0,
      requiredInstances - availableInstances
    );

    const result = {
      hour,
      requestsPerSecond:
        scaling.hourly[hour].requestsPerSecond,
      requiredInstances,
      availableInstances,
      slaBreach: shortage > 0,
      shortage,
      fixedPeakWaste: Math.max(
        0,
        peakInstances - requiredInstances
      ),
    };

    available = requiredInstances;

    return result;
  });

  const slaBreachHours = hourly.filter(
    item => item.slaBreach
  ).length;

  const fixedPeakInstanceHours = peakInstances * 24;

  const idealAutoScalingInstanceHours = required.reduce(
    (sum, value) => sum + value,
    0
  );

  const actualAutoScalingInstanceHours = hourly.reduce(
    (sum, item) => sum + item.availableInstances,
    0
  );

  const fixedPeakWasteInstanceHours =
    fixedPeakInstanceHours - idealAutoScalingInstanceHours;

  const monthlyFactor = hours_per_month / 24;

  const fixedPeakMonthlyCost =
    fixedPeakInstanceHours * monthlyFactor * hourly_rate;

  const autoScalingMonthlyCost =
    actualAutoScalingInstanceHours * monthlyFactor * hourly_rate;

  const idealAutoScalingMonthlyCost =
    idealAutoScalingInstanceHours * monthlyFactor * hourly_rate;

  const monthlySavings =
    fixedPeakMonthlyCost - autoScalingMonthlyCost;

  const savingsPercentage =
    fixedPeakMonthlyCost > 0
      ? (monthlySavings / fixedPeakMonthlyCost) * 100
      : 0;

  const round = (value: number) =>
    Number(value.toFixed(2));

  return {
    hourly,
    slaBreachHours,
    peakInstances,
    fixedPeakInstanceHours,
    idealAutoScalingInstanceHours,
    actualAutoScalingInstanceHours,
    fixedPeakWasteInstanceHours,
    fixedPeakMonthlyCost: round(fixedPeakMonthlyCost),
    autoScalingMonthlyCost: round(autoScalingMonthlyCost),
    idealAutoScalingMonthlyCost: round(idealAutoScalingMonthlyCost),
    monthlySavings: round(monthlySavings),
    savingsPercentage: round(savingsPercentage),
    currency: "INR" as const,
  };
}
