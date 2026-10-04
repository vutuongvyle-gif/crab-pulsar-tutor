import { NextRequest, NextResponse } from "next/server";
import { getParentSettings } from "@/lib/parentSettings";
import { isValidParentPin } from "@/lib/parentAuth";

/**
 * PIN-gated read of the FULL parent_settings row (including ai_custom_guidance), for Admin
 * Controls to populate its edit form. The public GET /api/parent/settings deliberately omits
 * ai_custom_guidance (see src/lib/parentSettings.ts) — this route exists specifically so a parent,
 * not a student, can see and edit the current text.
 */
export async function POST(req: NextRequest) {
  let body: { pin?: string; studentId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }
  if (!body?.studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 400 });
  }

  const { supabaseConfigured, settings } = await getParentSettings(body.studentId);
  return NextResponse.json({ success: true, supabaseConfigured, ...settings });
}
