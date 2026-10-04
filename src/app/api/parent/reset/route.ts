import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabaseClient";
import { isValidParentPin } from "@/lib/parentAuth";
import type { ResetRequestBody } from "@/types/settings";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function POST(req: NextRequest) {
  let body: ResetRequestBody;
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
  if (!["today", "week", "full"].includes(body?.scope)) {
    return NextResponse.json({ success: false, error: "Invalid reset scope." }, { status: 400 });
  }
  if (body.scope === "week" && (typeof body.week !== "number" || !body.weekStartISO || !body.weekEndISO)) {
    return NextResponse.json({ success: false, error: "Missing week number or date range." }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    // No cloud store to clear — the client still clears its own local state either way (see
    // src/components/parent/AdminControls.tsx), so this is a successful no-op, not an error.
    return NextResponse.json({ success: true, cloudSynced: false });
  }

  const studentId = body.studentId;

  try {
    if (body.scope === "full") {
      const results = await Promise.all([
        supabase.from("lesson_history").delete().eq("student_id", studentId),
        supabase.from("chat_messages").delete().eq("student_id", studentId),
        supabase.from("student_memory").delete().eq("student_id", studentId),
        supabase.from("weekly_evaluations").delete().eq("student_id", studentId),
        supabase.from("profiles").update({ xp: 0, streak: 0, badges: [] }).eq("id", studentId),
      ]);
      const failed = results.find((r) => r.error);
      if (failed?.error) throw new Error(failed.error.message);
    } else if (body.scope === "today") {
      const today = todayISO();
      const { error: historyError } = await supabase
        .from("lesson_history")
        .delete()
        .eq("student_id", studentId)
        .eq("lesson_date", today);
      if (historyError) throw new Error(historyError.message);

      // Chat turns aren't tagged with "today" directly — this deletes every chat_messages row
      // created today for this student, which approximates "the current session's chat" since
      // this app's timetable only runs one lesson per day.
      const { error: chatError } = await supabase
        .from("chat_messages")
        .delete()
        .eq("student_id", studentId)
        .gte("created_at", `${today}T00:00:00.000Z`)
        .lte("created_at", `${today}T23:59:59.999Z`);
      if (chatError) throw new Error(chatError.message);
    } else {
      const { error: historyError } = await supabase
        .from("lesson_history")
        .delete()
        .eq("student_id", studentId)
        .gte("lesson_date", body.weekStartISO!)
        .lte("lesson_date", body.weekEndISO!);
      if (historyError) throw new Error(historyError.message);

      const { error: evalError } = await supabase
        .from("weekly_evaluations")
        .delete()
        .eq("student_id", studentId)
        .eq("week_number", body.week!);
      if (evalError) throw new Error(evalError.message);
    }

    return NextResponse.json({ success: true, cloudSynced: true });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error resetting progress.";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 502 });
  }
}
