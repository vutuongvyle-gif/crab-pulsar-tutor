import { NextRequest, NextResponse } from "next/server";
import { getParentSettings, saveParentSettings } from "@/lib/parentSettings";
import { isValidParentPin } from "@/lib/parentAuth";
import type { SaveParentSettingsRequestBody } from "@/types/settings";

const MAX_GUIDANCE_LENGTH = 2000;

/**
 * Public, no-PIN read — Steve's own dashboard/lesson pages need this to apply the lock override
 * and video threshold. `ai_custom_guidance` is deliberately omitted: it's only ever consumed
 * server-side by /api/tutor-chat (see src/lib/parentSettings.ts).
 */
export async function GET() {
  const { supabaseConfigured, settings } = await getParentSettings();
  return NextResponse.json({
    success: true,
    supabaseConfigured,
    lessonLockOverride: settings.lessonLockOverride,
    videoWatchThreshold: settings.videoWatchThreshold,
  });
}

export async function POST(req: NextRequest) {
  let body: SaveParentSettingsRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!isValidParentPin(body?.pin)) {
    return NextResponse.json({ success: false, error: "Incorrect PIN. Please try again." }, { status: 401 });
  }

  const videoWatchThreshold = Math.min(100, Math.max(1, Math.round(body.videoWatchThreshold ?? 80)));
  const aiCustomGuidance = (body.aiCustomGuidance ?? "").slice(0, MAX_GUIDANCE_LENGTH);

  const result = await saveParentSettings({
    lessonLockOverride: Boolean(body.lessonLockOverride),
    videoWatchThreshold,
    aiCustomGuidance,
  });

  return NextResponse.json({
    success: true,
    cloudSynced: result.synced,
    error: result.synced ? undefined : result.error,
  });
}
