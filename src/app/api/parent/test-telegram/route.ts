import { NextRequest, NextResponse } from "next/server";
import { sendTelegramMessage } from "@/lib/telegram";
import { isValidParentPin } from "@/lib/parentAuth";
import type { TestTelegramRequestBody } from "@/types/parent";

export async function POST(req: NextRequest) {
  let body: TestTelegramRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }

  try {
    await sendTelegramMessage("🔔 *Crab Pulsar Tutor* — this is a test notification from the Parent Dashboard.");
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error sending Telegram message.";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
