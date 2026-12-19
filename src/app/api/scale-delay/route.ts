import { NextResponse } from "next/server";

import {
  simulateScaleDelay,
} from "@/lib/scaleDelay";

export async function POST(request: Request) {
  try {
    const input = await request.json();

    const result = simulateScaleDelay(input);

    return NextResponse.json({
      success: true,
      simulation: result,
    });

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Invalid simulation input",
      },
      { status: 400 }
    );
  }
}