import { NextResponse } from "next/server";
import { getRobotBySlug } from "@/data/robots";

export async function GET(request, { params }) {
  const { slug } = await params;
  const robot = getRobotBySlug(slug);

  if (!robot) {
    return NextResponse.json({ error: "Robot not found" }, { status: 404 });
  }

  return NextResponse.json({ robot });
}
