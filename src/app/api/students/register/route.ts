import { NextRequest, NextResponse } from "next/server";
import { formatGradeLevel, parseYearLevel, SUPPORTED_YEAR_LEVELS } from "@/lib/curriculumService";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { getSupabaseClient } from "@/lib/supabaseClient";

interface RegisterStudentBody {
  name?: string;
  gradeLevel?: string | number;
  avatar?: string;
  passcode?: string;
  parentEmail?: string;
}

function slugifyName(name: string): string {
  const base = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "student"}-${suffix}`;
}

/**
 * Self-service student registration for Years 4, 5, 6, and 7.
 * Creates a student profile in Supabase `profiles` with a 4-digit passcode and `year_level`
 * (never returns the passcode in the HTTP response).
 */
export async function POST(req: NextRequest) {
  let body: RegisterStudentBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = (body?.name ?? "").trim();
  if (name.length < 2 || name.length > 40) {
    return NextResponse.json(
      { success: false, error: "Student name must be between 2 and 40 characters." },
      { status: 400 }
    );
  }

  const passcode = String(body?.passcode ?? "").trim();
  if (!/^\d{4}$/.test(passcode)) {
    return NextResponse.json(
      { success: false, error: "Passcode must be exactly 4 digits (e.g. 2468)." },
      { status: 400 }
    );
  }

  const yearLevel = parseYearLevel(body?.gradeLevel);
  if (!SUPPORTED_YEAR_LEVELS.includes(yearLevel)) {
    return NextResponse.json(
      { success: false, error: "Supported year levels are Year 4, Year 5, Year 6, and Year 7." },
      { status: 400 }
    );
  }

  const parentEmail = (body?.parentEmail ?? "").trim().toLowerCase() || null;
  if (parentEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)) {
    return NextResponse.json(
      { success: false, error: "Please enter a valid parent email address." },
      { status: 400 }
    );
  }

  const avatar = (body?.avatar ?? "🧑‍🚀").trim() || "🧑‍🚀";
  const gradeLevel = formatGradeLevel(yearLevel);

  const client = getSupabaseAdminClient() ?? getSupabaseClient();
  if (!client) {
    return NextResponse.json(
      {
        success: false,
        error: "Student registration requires Supabase configuration (NEXT_PUBLIC_SUPABASE_URL).",
      },
      { status: 503 }
    );
  }

  const id = slugifyName(name);
  const { data, error } = await client
    .from("profiles")
    .insert({
      id,
      name,
      grade_level: gradeLevel,
      year_level: yearLevel,
      avatar,
      role: "student",
      passcode,
      parent_email: parentEmail,
      archived: false,
    })
    .select("id, name, grade_level, year_level, avatar")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { success: false, error: error?.message ?? "Failed to register student." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      student: {
        id: data.id,
        name: data.name,
        gradeLevel: data.grade_level,
        yearLevel: data.year_level,
        avatar: data.avatar,
      },
    },
    { status: 201 }
  );
}
