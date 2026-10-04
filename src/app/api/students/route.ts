import { NextRequest, NextResponse } from "next/server";
import { getAllStudents, createStudent } from "@/lib/students";
import { isValidParentPin } from "@/lib/parentAuth";
import type { CreateStudentRequestBody } from "@/types/student";

/** Public, no-PIN — the landing page's Profile Switcher needs this to list who can learn today. */
export async function GET() {
  const { supabaseConfigured, students } = await getAllStudents();
  return NextResponse.json({ success: true, supabaseConfigured, students });
}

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

  const result = await createStudent({
    name: body.name,
    gradeLevel: body.gradeLevel ?? "Year 7",
    avatar: body.avatar ?? "🧑‍🎓",
  });

  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error }, { status: 502 });
  }
  return NextResponse.json({ success: true, student: result.student });
}
