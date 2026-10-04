import { NextResponse } from "next/server";
import { getAllStudents } from "@/lib/students";

/**
 * Public, no-PIN — the landing page's Profile Switcher needs this to list who can learn today.
 * Creating/removing a student is a parent-only action — see POST/DELETE /api/parent/students.
 */
export async function GET() {
  const { supabaseConfigured, students } = await getAllStudents();
  return NextResponse.json({ success: true, supabaseConfigured, students });
}
