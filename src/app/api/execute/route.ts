// app/api/execute/route.ts (Next.js 13+ with App Router)
import { NextResponse } from "next/server";

const API_URL : string  = "https://emkc.org/api/v2/piston";

export async function POST(req: Request) {
  const body = await req.json();

  const res = await fetch(`${API_URL}/execute`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return NextResponse.json(data);
}
