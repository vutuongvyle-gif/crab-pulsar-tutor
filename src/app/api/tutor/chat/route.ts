import { NextRequest, NextResponse } from "next/server";
import { generateExerciseSocraticReply } from "@/lib/gemini";
import type { TutorExerciseChatRequestBody } from "@/types/tutorExerciseChat";

export async function POST(req: NextRequest) {
  let body: TutorExerciseChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const exerciseId = body?.exerciseId?.trim();
  const questionEn = body?.questionEn?.trim();
  const studentInput = body?.studentInput?.trim();

  if (!exerciseId) {
    return NextResponse.json({ error: "Missing exerciseId." }, { status: 400 });
  }
  if (!questionEn) {
    return NextResponse.json({ error: "Missing questionEn." }, { status: 400 });
  }
  if (!studentInput) {
    return NextResponse.json({ error: "Missing studentInput." }, { status: 400 });
  }

  try {
    const reply = await generateExerciseSocraticReply({
      questionEn,
      hints: body.hints,
      answerKey: body.answerKey,
      history: body.chatHistory ?? [],
      studentInput,
    });
    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error generating tutor reply.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
