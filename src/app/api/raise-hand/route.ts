import { NextRequest, NextResponse } from "next/server";
import { sendTelegramMessage } from "@/lib/telegram";
import { getLessonById } from "@/data/curriculum";

const COOLDOWN_MS = 60_000;
// Per server instance — a best-effort guard against repeated taps, not a security boundary.
const lastRaised = new Map<string, number>();

function escapeMarkdown(text: string): string {
  return text.replace(/([_*`[\]])/g, "\\$1");
}

export async function POST(req: NextRequest) {
  let body: { studentId?: string; studentName?: string; lessonId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = body.studentName?.trim().slice(0, 60);
  if (!name) {
    return NextResponse.json({ success: false, error: "Missing student name." }, { status: 400 });
  }

  const key = body.studentId ?? name;
  const now = Date.now();
  const last = lastRaised.get(key);
  if (last && now - last < COOLDOWN_MS) {
    return NextResponse.json({ success: false, error: "cooldown", retryAfterSeconds: Math.ceil((COOLDOWN_MS - (now - last)) / 1000) }, { status: 429 });
  }

  const lesson = body.lessonId ? getLessonById(body.lessonId) : undefined;
  const time = new Date().toLocaleTimeString("en-NZ", { hour: "numeric", minute: "2-digit", timeZone: "Pacific/Auckland" });
  const message = [
    "✋ *Raise Hand — Help Needed*",
    "",
    `*${escapeMarkdown(name)}* would like a parent to come to the room and help.`,
    lesson ? `📝 *Lesson:* ${escapeMarkdown(lesson.title)}` : null,
    `🕐 ${time}`,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  try {
    await sendTelegramMessage(message);
  } catch (err) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Could not send the Telegram message." },
      { status: 502 }
    );
  }

  lastRaised.set(key, now);
  return NextResponse.json({ success: true });
}
