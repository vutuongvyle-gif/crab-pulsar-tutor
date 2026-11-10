import { NextRequest, NextResponse } from "next/server";
import { isValidParentPin } from "@/lib/parentAuth";
import type { VerifyPinRequestBody } from "@/types/parent";

export async function POST(req: NextRequest) {
  let body: VerifyPinRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!process.env.PARENT_PIN) {
    return NextResponse.json({ success: false, error: "Server is missing PARENT_PIN configuration." }, { status: 500 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect password. Please try again." }, { status: 401 });
  }

  return NextResponse.json({ success: true });
}
