import { NextResponse } from "next/server";

import {
  generateRecommendation,
} from "@/lib/recommendation";

export async function POST(request: Request) {
  try {
    const workload = await request.json();

    const recommendation =
      generateRecommendation(workload);

    return NextResponse.json({
      success: true,
      recommendation,
    });

  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Invalid workload",
      },
      { status: 400 }
    );

  }
}