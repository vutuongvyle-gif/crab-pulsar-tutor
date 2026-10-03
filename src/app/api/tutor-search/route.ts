import { NextRequest, NextResponse } from "next/server";
import { searchWeb } from "@/lib/tavily";

const MAX_QUERY_LENGTH = 300;

export async function POST(req: NextRequest) {
  let body: { query?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const query = body?.query?.trim();
  if (!query) {
    return NextResponse.json({ success: false, error: "Missing query." }, { status: 400 });
  }
  if (query.length > MAX_QUERY_LENGTH) {
    return NextResponse.json({ success: false, error: "Query is too long." }, { status: 400 });
  }

  const result = await searchWeb(query);
  return NextResponse.json({ success: true, ...result });
}
