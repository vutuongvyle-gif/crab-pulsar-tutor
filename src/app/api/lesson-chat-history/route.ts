import { NextRequest, NextResponse } from "next/server";
import { fetchChatHistoryForLesson } from "@/lib/chatSync";

export async function GET(req: NextRequest) {
  const lessonId = req.nextUrl.searchParams.get("lessonId");
  const studentId = req.nextUrl.searchParams.get("studentId");
  if (!lessonId) {
    return NextResponse.json({ success: false, error: "Missing lessonId." }, { status: 400 });
  }
  if (!studentId) {
    return NextResponse.json({ success: false, error: "Missing studentId." }, { status: 400 });
  }

  const result = await fetchChatHistoryForLesson(studentId, lessonId);
  return NextResponse.json({ success: true, ...result });
}
