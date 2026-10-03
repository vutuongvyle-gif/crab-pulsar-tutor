import { NextRequest, NextResponse } from "next/server";
import { fetchChatHistoryForLesson } from "@/lib/chatSync";

export async function GET(req: NextRequest) {
  const lessonId = req.nextUrl.searchParams.get("lessonId");
  if (!lessonId) {
    return NextResponse.json({ success: false, error: "Missing lessonId." }, { status: 400 });
  }

  const result = await fetchChatHistoryForLesson(lessonId);
  return NextResponse.json({ success: true, ...result });
}
