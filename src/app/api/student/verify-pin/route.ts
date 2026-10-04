import { NextRequest, NextResponse } from "next/server";
import { verifyStudentPasscode } from "@/lib/students";
import type { VerifyStudentPasscodeRequestBody } from "@/types/student";

/**
 * Public, no parent PIN — this is the student-facing login for the landing page's Student Access
 * portal (pick a profile, enter a 4-digit passcode). Distinct from /api/verify-pin, which gates
 * the Parent/Teacher Dashboard.
 */
export async function POST(req: NextRequest) {
  let body: VerifyStudentPasscodeRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body?.studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 400 });
  }
  if (!body?.passcode) {
    return NextResponse.json({ success: false, error: "Missing passcode." }, { status: 400 });
  }

  const result = await verifyStudentPasscode(body.studentId, body.passcode);
  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 401 });
  }
  return NextResponse.json({ success: true, student: result.student });
}
