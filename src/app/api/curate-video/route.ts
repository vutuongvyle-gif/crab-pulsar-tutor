import { NextRequest, NextResponse } from "next/server";
import { curateVideo } from "@/lib/videoCuration";
import { extractYouTubeId } from "@/lib/youtube";

export async function GET(req: NextRequest) {
  const videoIdParam = req.nextUrl.searchParams.get("videoId");
  const urlParam = req.nextUrl.searchParams.get("url");

  const videoId = videoIdParam ? extractYouTubeId(videoIdParam) : urlParam ? extractYouTubeId(urlParam) : null;
  if (!videoId) {
    return NextResponse.json({ error: "Provide a videoId or url query param." }, { status: 400 });
  }

  const result = await curateVideo(videoId);
  return NextResponse.json(result);
}
