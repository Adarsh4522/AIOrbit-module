import { NextResponse } from "next/server";
import { getAllRobots } from "@/data/robots";

export async function GET() {
  const data = getAllRobots();
  return NextResponse.json({ robots: data });
}
