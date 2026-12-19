import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { generateRecommendation } from "@/lib/recommendation";
import { calculateMonthlyCosts } from "@/lib/costCalculator";
import { simulateScaleDelay } from "@/lib/scaleDelay";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, workload } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.length > 255 ||
      !workload ||
      typeof workload !== "object" ||
      Array.isArray(workload)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid scenario input" },
        { status: 400 }
      );
    }

    const {
      users,
      storage_gb,
      data_transfer_out_gb,
      traffic_curve,
      peak_requests_per_second,
      capacity_per_instance,
    } = workload;

    if (
      !Number.isSafeInteger(users) ||
      users <= 0 ||
      !Number.isFinite(storage_gb) ||
      storage_gb < 0 ||
      !Number.isFinite(data_transfer_out_gb) ||
      data_transfer_out_gb < 0 ||
      !Array.isArray(traffic_curve) ||
      traffic_curve.length !== 24 ||
      !traffic_curve.every(
        (value: unknown) =>
          typeof value === "number" &&
          Number.isFinite(value) &&
          value >= 0 &&
          value <= 100
      ) ||
      !Number.isFinite(peak_requests_per_second) ||
      peak_requests_per_second < 0 ||
      !Number.isFinite(capacity_per_instance) ||
      capacity_per_instance <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Valid users, storage, transfer, 24-hour traffic, peak RPS and instance capacity are required",
        },
        { status: 400 }
      );
    }

    const recommendation = generateRecommendation(workload);

    const costBreakdown = calculateMonthlyCosts(workload);

    const scalingData = simulateScaleDelay({
      traffic_curve,
      peak_requests_per_second,
      capacity_per_instance,
      hourly_rate: 6,
    });

    const result = await pool.query(
      `INSERT INTO scenarios
       (name, workload, recommendation, cost_breakdown, scaling_data)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        name.trim(),
        JSON.stringify(workload),
        JSON.stringify(recommendation),
        JSON.stringify(costBreakdown),
        JSON.stringify(scalingData),
      ]
    );

    return NextResponse.json(
      {
        success: true,
        scenario: result.rows[0],
        shareUrl: `/scenarios/${result.rows[0].id}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Save scenario error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to calculate or save scenario",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const result = await pool.query(
      `SELECT id, name, created_at
       FROM scenarios
       ORDER BY created_at DESC
       LIMIT 100`
    );

    return NextResponse.json({
      success: true,
      scenarios: result.rows,
    });
  } catch (error) {
    console.error("Fetch scenarios error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch scenarios",
      },
      { status: 500 }
    );
  }
}