
export const TARGET_UTILIZATION = 0.70;

export type ScalingInput = {
  traffic_curve: number[];
  peak_requests_per_second: number;
  capacity_per_instance: number;
};

export type HourlyScaling = {
  hour: number;
  requestsPerSecond: number;
  instances: number;
};

export type ScalingResult = {
  hourly: HourlyScaling[];
  peakInstances: number;
  minimumInstances: number;
  averageInstances: number;
  totalInstanceHoursPerDay: number;
  targetUtilization: number;
};

export function calculateRequiredInstances(
  requestsPerSecond: number,
  capacityPerInstance: number
): number {
  if (
    !Number.isFinite(requestsPerSecond) ||
    requestsPerSecond < 0 ||
    !Number.isFinite(capacityPerInstance) ||
    capacityPerInstance <= 0
  ) {
    throw new Error("Invalid scaling parameters");
  }

  return Math.max(
    1,
    Math.ceil(
      requestsPerSecond /
      (capacityPerInstance * TARGET_UTILIZATION)
    )
  );
}

export function simulateScaling(
  input: ScalingInput
): ScalingResult {
  const { traffic_curve, capacity_per_instance } = input;

  if (
    !Array.isArray(traffic_curve) ||
    traffic_curve.length !== 24 ||
    !traffic_curve.every(
      value =>
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0
    )
  ) {
    throw new Error("Traffic curve must contain 24 non-negative RPS values");
  }

  const hourly = traffic_curve.map((requestsPerSecond, hour) => ({
    hour,
    requestsPerSecond: Number(requestsPerSecond.toFixed(2)),
    instances: calculateRequiredInstances(
      requestsPerSecond,
      capacity_per_instance
    ),
  }));

  const counts = hourly.map(item => item.instances);

  const totalInstanceHoursPerDay = counts.reduce(
    (sum, value) => sum + value,
    0
  );

  return {
    hourly,
    peakInstances: Math.max(...counts),
    minimumInstances: Math.min(...counts),
    averageInstances: Number(
      (totalInstanceHoursPerDay / 24).toFixed(2)
    ),
    totalInstanceHoursPerDay,
    targetUtilization: TARGET_UTILIZATION,
  };
}
