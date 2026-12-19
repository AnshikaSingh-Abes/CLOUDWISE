import { NextResponse } from "next/server";

import {
  simulateScaling,
} from "@/lib/scaling";

export async function POST(request: Request) {
  try {

    const input = await request.json();

    const result = simulateScaling(input);

    return NextResponse.json({
      success: true,
      scaling: result,
    });

  } catch (error) {

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Invalid scaling input",
      },
      { status: 400 }
    );

  }
}