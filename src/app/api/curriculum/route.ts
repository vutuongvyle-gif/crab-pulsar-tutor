import { NextRequest, NextResponse } from "next/server";
import { getCurriculumForYear, parseYearLevel } from "@/lib/curriculumService";
import { isValidParentPin } from "@/lib/parentAuth";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";

/**
 * Server-side private curriculum endpoint.
 *
 * - Parent/teacher mode (`role=parent`): requires valid `x-parent-pin` header; can inspect any
 *   year level (4–7) including teacher notes and worksheet answer keys.
 * - Student mode (default): requires `studentId` query param. When Supabase is configured, the
 *   server looks up the student's enrolled `year_level` in `profiles` so a student can only
 *   fetch lessons for their own year level, and ALWAYS strips `teacherNote`, `expected`, and
 *   worksheet `answer`/`answerVi` before returning JSON.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const roleParam = searchParams.get("role") === "parent" ? "parent" : "student";
  const lessonId = searchParams.get("lessonId");
  const weekParam = searchParams.get("week");

  if (roleParam === "parent") {
    const pin = req.headers.get("x-parent-pin") ?? "";
    if (!isValidParentPin(pin)) {
      return NextResponse.json({ success: false, error: "Invalid parent PIN." }, { status: 401 });
    }
    const yearLevel = parseYearLevel(searchParams.get("year"));
    const data = await getCurriculumForYear(yearLevel, { role: "parent", includeUnpublished: true });
    return formatResponse(data, { lessonId, weekParam });
  }

  // Student mode
  const studentId = searchParams.get("studentId")?.trim();
  if (!studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 401 });
  }

  let yearLevel = parseYearLevel(searchParams.get("year"));
  const admin = getSupabaseAdminClient();
  if (admin) {
    const { data: profile, error } = await admin
      .from("profiles")
      .select("id, grade_level, year_level, archived")
      .eq("id", studentId)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ success: false, error: "Failed to verify student enrollment." }, { status: 500 });
    }
    if (!profile || profile.archived) {
      return NextResponse.json({ success: false, error: "Student profile not found or archived." }, { status: 403 });
    }
    // Enforce the student's enrolled year level from the database rather than trusting query params.
    yearLevel = parseYearLevel(profile.year_level ?? profile.grade_level);
  }

  const data = await getCurriculumForYear(yearLevel, { role: "student" });
  return formatResponse(data, { lessonId, weekParam });
}

function formatResponse(
  data: Awaited<ReturnType<typeof getCurriculumForYear>>,
  filter: { lessonId: string | null; weekParam: string | null }
) {
  if (filter.lessonId) {
    const lesson = data.lessons.find((l) => l.id === filter.lessonId);
    if (!lesson) {
      return NextResponse.json({ success: false, error: "Lesson not found for this year level." }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      yearLevel: data.yearLevel,
      source: data.source,
      lesson,
    });
  }

  const weekNum = filter.weekParam ? Number(filter.weekParam) : null;
  const lessons =
    weekNum && Number.isFinite(weekNum)
      ? data.lessons.filter((l) => l.week === weekNum)
      : data.lessons;

  return NextResponse.json({
    success: true,
    yearLevel: data.yearLevel,
    source: data.source,
    weeks: data.weeks,
    lessons,
  });
}
