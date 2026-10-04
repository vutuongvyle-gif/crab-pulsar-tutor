import { NextRequest, NextResponse } from "next/server";
import { generateWeeklyReportCard } from "@/lib/gemini";
import { saveWeeklyEvaluation } from "@/lib/weeklySync";
import type { WeeklySummaryRequestBody } from "@/types/weekly";

export async function POST(req: NextRequest) {
  let body: WeeklySummaryRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body?.weekTitle || typeof body.week !== "number") {
    return NextResponse.json({ success: false, error: "Missing week data." }, { status: 400 });
  }
  if (!body?.studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 400 });
  }

  let card;
  try {
    card = await generateWeeklyReportCard({
      studentName: body.studentName?.trim() || "the student",
      gradeLevel: body.gradeLevel?.trim() || "Year 7",
      weekTitle: body.weekTitle,
      weekTheme: body.weekTheme ?? "",
      completedCount: body.completedCount ?? 0,
      totalCount: body.totalCount ?? 7,
      totalXP: body.totalXP ?? 0,
      days: body.days ?? [],
    });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error generating the report card.";
    return NextResponse.json({ success: false, error: errorMessage }, { status: 502 });
  }

  // Best-effort cloud mirror (see src/lib/weeklySync.ts) — the AI-generated card above is what
  // actually gates "success" here, so a missing/failed Supabase sync never blocks the feature.
  const syncResult = await saveWeeklyEvaluation({
    studentId: body.studentId,
    week: body.week,
    weekStartISO: body.weekStartISO,
    badge: card.badge,
    strengths: card.strengths,
    focusArea: card.focusArea,
    totalXP: body.totalXP ?? 0,
    completedCount: body.completedCount ?? 0,
    totalCount: body.totalCount ?? 7,
  });
  if (!syncResult.synced) {
    console.warn("Weekly evaluation sync skipped/failed:", syncResult.error);
  }

  return NextResponse.json({
    success: true,
    pulsarBadge: card.badge,
    summaryEn: card.strengths,
    focusArea: card.focusArea,
    summaryVi: card.strengthsVi,
    focusAreaVi: card.focusAreaVi,
    masteryScore: card.masteryScore,
    cloudSynced: syncResult.synced,
  });
}
