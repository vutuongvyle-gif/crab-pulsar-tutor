import { NextRequest, NextResponse } from "next/server";
import { createStudent, archiveStudent, updateStudentPasscode, isValidPasscode } from "@/lib/students";
import { isValidParentPin } from "@/lib/parentAuth";
import type { ArchiveStudentRequestBody, CreateStudentRequestBody, ResetStudentPasscodeRequestBody } from "@/types/student";

/** PIN-gated — creates a new student profile (see Parent Dashboard's "Manage Students" tab). */
export async function POST(req: NextRequest) {
  let body: CreateStudentRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }
  if (!body?.name?.trim()) {
    return NextResponse.json({ success: false, error: "Missing student name." }, { status: 400 });
  }
  if (body.passcode !== undefined && !isValidPasscode(body.passcode)) {
    return NextResponse.json({ success: false, error: "Passcode must be exactly 4 digits." }, { status: 400 });
  }

  const result = await createStudent({
    name: body.name,
    gradeLevel: body.gradeLevel ?? "Year 7",
    avatar: body.avatar ?? "🧑‍🎓",
    passcode: body.passcode,
  });

  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 502 });
  }
  return NextResponse.json({ success: true, student: result.student });
}

/** PIN-gated — resets a student's Student Access passcode (see Parent Dashboard's "Manage Students" tab). */
export async function PATCH(req: NextRequest) {
  let body: ResetStudentPasscodeRequestBody;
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
  if (!isValidPasscode(body?.passcode)) {
    return NextResponse.json({ success: false, error: "Passcode must be exactly 4 digits." }, { status: 400 });
  }

  const result = await updateStudentPasscode(body.studentId, body.passcode);
  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}

/** PIN-gated — archives (soft-deletes) a student profile. See src/lib/students.ts's archiveStudent. */
export async function DELETE(req: NextRequest) {
  let body: ArchiveStudentRequestBody;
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

  const result = await archiveStudent(body.studentId);
  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: result.rejected ? 400 : 502 });
  }
  return NextResponse.json({ success: true });
}
