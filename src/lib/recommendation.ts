export type WorkloadInput = {
  users: number;
  traffic_curve: number[];
  storage_gb: number;
  data_transfer_out_gb: number;
  os_control_required: boolean;
  data_on_campus: boolean;
  traffic_template?: string;
  shared_institutional_workload?: boolean;
};

export type Recommendation = {
  serviceModel: "IaaS" | "PaaS" | "SaaS";
  deploymentModel: "Public" | "Private" | "Hybrid" | "Community";

  reasons: string[];

  alternatives: {
    model: string;
    reason: string;
  }[];

  trafficAnalysis: {
    averageTraffic: number;
    peakTraffic: number;
    peakHour: number;
  };
};

export function generateRecommendation(
  workload: WorkloadInput
): Recommendation {

  const reasons: string[] = [];

  const alternatives: {
    model: string;
    reason: string;
  }[] = [];

  // Traffic analysis

  if (
    !Number.isSafeInteger(workload.users) ||
    workload.users <= 0 ||
    !Number.isFinite(workload.storage_gb) ||
    workload.storage_gb < 0 ||
    !Number.isFinite(workload.data_transfer_out_gb) ||
    workload.data_transfer_out_gb < 0 ||
    !Array.isArray(workload.traffic_curve) ||
    workload.traffic_curve.length !== 24 ||
    !workload.traffic_curve.every(
      (value) =>
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 0 
    )
  ) {
    throw new Error("Invalid workload input");
  }

  const traffic = workload.traffic_curve;

  const averageTraffic =
    traffic.reduce((sum, value) => sum + value, 0) /
    traffic.length;

  const peakTraffic = Math.max(...traffic);

  const peakHour = traffic.indexOf(peakTraffic);

  // SERVICE MODEL RECOMMENDATION

  let serviceModel: "IaaS" | "PaaS" | "SaaS";

  if (workload.os_control_required) {

    serviceModel = "IaaS";

    reasons.push(
      "IaaS is recommended because OS-level control is required."
    );

  } else {

    // Demo suitability heuristic, not a definitive sizing rule.
    if (
      workload.users >= 1000 &&
      workload.traffic_template === "College ERP"
    ) {

      serviceModel = "SaaS";

      reasons.push(
        "SaaS is a candidate for a large institutional workload " +
        "if a suitable ready-made application meets the requirements."
      );

      alternatives.push({
        model: "PaaS",
        reason:
          "PaaS is suitable when the institution needs " +
          "to develop or customize its own application.",
      });

    } else {

      serviceModel = "PaaS";

      reasons.push(
        "PaaS is recommended because OS-level control " +
        "is not required and application hosting flexibility is useful."
      );

      alternatives.push({
        model: "SaaS",
        reason:
          "SaaS may be suitable if a ready-made application " +
          "meets the functional requirements.",
      });

    }
  }

  // DEPLOYMENT MODEL RECOMMENDATION

  let deploymentModel:
    | "Public"
    | "Private"
    | "Hybrid"
    | "Community";

  if (workload.data_on_campus) {

    deploymentModel = "Private";

    reasons.push(
      "Private on-campus deployment is recommended " +
      "because data must remain on campus."
    );

    alternatives.push({
      model: "Hybrid",
      reason:
        "Hybrid deployment may be suitable if restricted data " +
        "remains on campus and only permitted workloads run in public cloud.",
    });

  } else if (workload.shared_institutional_workload) {

    deploymentModel = "Community";

    reasons.push(
      "Community deployment is a candidate because " +
      "the workload is shared across institutions."
    );

    alternatives.push({
      model: "Public",
      reason:
        "Public deployment may offer simpler infrastructure management.",
    });

  } else {

    deploymentModel = "Public";

    reasons.push(
      "Public deployment is recommended because " +
      "there is no campus-only data restriction."
    );

    alternatives.push({
      model: "Community",
      reason:
        "Community deployment can be considered if multiple " +
        "institutions share governance and infrastructure requirements.",
    });

  }

  // TRAFFIC ANALYSIS

  if (peakTraffic - averageTraffic > 30) {
    reasons.push(
      "Traffic has significant peaks, so autoscaling " +
      "or capacity planning should be considered."
    );
  }

  return {
    serviceModel,
    deploymentModel,
    reasons,
    alternatives,

    trafficAnalysis: {
      averageTraffic: Number(averageTraffic.toFixed(2)),
      peakTraffic,
      peakHour,
    },
  };
}