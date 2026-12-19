
import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { id1, id2 } = await request.json();

    if (!id1 || !id2 || id1 === id2) {
      return NextResponse.json(
        { success: false, message: "Select two different scenarios." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      "SELECT id, name, workload, created_at FROM scenarios WHERE id = ANY($1::uuid[])",
      [[id1, id2]]
    );

    if (result.rows.length !== 2) {
      return NextResponse.json(
        { success: false, message: "Both scenarios must exist." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      scenarios: result.rows,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Comparison failed." },
      { status: 500 }
    );
  }
}
