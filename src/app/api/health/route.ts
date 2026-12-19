import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    roll_no: process.env.ROLL_NUMBER ?? "YOUR_ROLL_NUMBER",
    problem: 2,
    commit: process.env.VERCEL_GIT_COMMIT_SHA
      ?? process.env.GIT_COMMIT_SHA
      ?? "0e68715",
  });
}