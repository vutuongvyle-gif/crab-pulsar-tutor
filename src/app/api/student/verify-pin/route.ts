import { NextRequest, NextResponse } from "next/server";
import { verifyStudentCredentials, verifyStudentPasscode } from "@/lib/students";

interface StudentLoginBody {
  username?: string;
  password?: string;
  // Legacy fields kept for backwards compatibility
  studentId?: string;
  passcode?: string;
}

/**
 * Student sign-in endpoint.
 * Accepts `{ username, password }` (primary username/password flow) as well as legacy
 * `{ studentId, passcode }` payloads.
 */
export async function POST(req: NextRequest) {
  let body: StudentLoginBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const identifier = (body?.username ?? body?.studentId ?? "").trim();
  const secret = String(body?.password ?? body?.passcode ?? "");

  if (!identifier) {
    return NextResponse.json({ success: false, error: "Please enter your username." }, { status: 400 });
  }
  if (!secret) {
    return NextResponse.json({ success: false, error: "Please enter your password." }, { status: 400 });
  }

  const result = body?.username
    ? await verifyStudentCredentials(identifier, secret)
    : await verifyStudentPasscode(identifier, secret);

  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 401 });
  }
  return NextResponse.json({ success: true, student: result.student });
}
