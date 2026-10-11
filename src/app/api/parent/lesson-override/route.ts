import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";
import { isValidParentPin } from "@/lib/parentAuth";
import { syncProgressToSupabase } from "@/lib/supabaseSync";
import type { LessonOverrideRequestBody } from "@/types/parent";

/**
 * Lets a parent/teacher directly mark a lesson Done or undo that, for cases where the student
 * genuinely finished it offline (or the sync fix landed after the fact) — see Admin & Reset's
 * lesson checklist. "complete" reuses the same write path as a real Finish Session
 * (parent_signed_off: true, no quiz/duration since there was no actual session to measure).
 */
export async function POST(req: NextRequest) {
  let body: LessonOverrideRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }
  if (!body?.studentId || !body?.lessonId) {
    return NextResponse.json({ success: false, error: "Missing studentId or lessonId." }, { status: 400 });
  }
  if (body.action !== "complete" && body.action !== "undo") {
    return NextResponse.json({ success: false, error: "Invalid action." }, { status: 400 });
  }

  if (body.action === "complete") {
    const result = await syncProgressToSupabase({
      studentId: body.studentId,
      lessonId: body.lessonId,
      dateISO: new Date().toISOString(),
      subject: body.subject,
      topic: body.topic,
      quiz: null,
      flashcardsReviewed: 0,
      durationMinutes: 0,
      parentSignedOff: true,
    });
    if (!result.synced) {
      return NextResponse.json({ success: false, error: result.error ?? "Couldn't save." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ success: false, error: "Supabase isn't configured." }, { status: 502 });
  }
  const { error } = await supabase
    .from("lesson_history")
    .delete()
    .eq("student_id", body.studentId)
    .eq("lesson_id", body.lessonId);
  if (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 502 });
  }
  return NextResponse.json({ success: true });
}
