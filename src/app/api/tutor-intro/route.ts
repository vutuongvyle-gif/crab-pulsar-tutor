import { NextRequest, NextResponse } from "next/server";
import { generateTutorGreeting } from "@/lib/gemini";
import type { TutorIntroRequestBody } from "@/types/tutor";

export async function POST(req: NextRequest) {
  let body: TutorIntroRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body?.lessonTitle) {
    return NextResponse.json({ success: false, error: "Missing lessonTitle." }, { status: 400 });
  }

  try {
    const message = await generateTutorGreeting({
      studentName: body.studentName?.trim() || "the student",
      gradeLevel: body.gradeLevel?.trim() || "Year 7",
      locale: body.locale === "vi" ? "vi" : "en",
      lessonTitle: body.lessonTitle,
      subject: body.subject ?? "",
      learningIntentions: body.learningIntentions ?? [],
      performanceNotes: body.performanceNotes ?? [],
      weakTopics: body.weakTopics ?? [],
    });
    return NextResponse.json({ success: true, message });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error generating tutor greeting.";
    return NextResponse.json({ success: false, error: message }, { status: 502 });
  }
}
