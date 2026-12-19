import { NextResponse } from "next/server";
import { calculateEstimate } from "@/lib/estimate";

export async function POST(request: Request) {
  try {
    const workload = await request.json();

    const estimate = calculateEstimate(workload);

    return NextResponse.json({
      success: true,
      estimate,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Invalid request",
      },
      { status: 400 }
    );
  }
}
