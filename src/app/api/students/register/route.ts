import { NextRequest, NextResponse } from "next/server";
import { formatGradeLevel, parseYearLevel, SUPPORTED_YEAR_LEVELS } from "@/lib/curriculumService";
import { hashPassword } from "@/lib/passwordHash";
import { getSupabaseAdminClient } from "@/lib/supabaseAdmin";
import { getSupabaseClient } from "@/lib/supabaseClient";

interface RegisterStudentBody {
  name?: string;
  username?: string;
  password?: string;
  passcode?: string;
  gradeLevel?: string | number;
  avatar?: string;
  parentEmail?: string;
}

function normalizeUsername(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "")
    .slice(0, 24);
}

/**
 * Self-service student registration for Years 4, 5, 6, and 7 with username + password.
 * Stores a scrypt-hashed password in `profiles.passcode` (never returned in the response).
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

  const username = normalizeUsername(body?.username ?? name);
  if (!/^[a-z0-9][a-z0-9._-]{2,23}$/.test(username)) {
    return NextResponse.json(
      {
        success: false,
        error: "Username must be 3–24 characters using letters, numbers, dots, underscores, or hyphens.",
      },
      { status: 400 }
    );
  }

  const rawPassword = String(body?.password ?? body?.passcode ?? "");
  if (rawPassword.length < 4 || rawPassword.length > 64) {
    return NextResponse.json(
      { success: false, error: "Password must be at least 4 characters." },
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

  // Check if username / id already exists
  const existing = await client
    .from("profiles")
    .select("id")
    .eq("id", username)
    .maybeSingle();

  if (existing.data) {
    return NextResponse.json(
      { success: false, error: "That username is already taken. Please pick another one." },
      { status: 409 }
    );
  }

  const passwordHash = hashPassword(rawPassword);

  // Try inserting with extended multi-year columns first; fall back cleanly if migration hasn't run yet.
  const fullInsert = await client
    .from("profiles")
    .insert({
      id: username,
      username,
      name,
      grade_level: gradeLevel,
      year_level: yearLevel,
      avatar,
      role: "student",
      passcode: passwordHash,
      parent_email: parentEmail,
      archived: false,
    })
    .select("id, name, grade_level, avatar")
    .single();

  let row = fullInsert.data;
  if (fullInsert.error) {
    if (/column .* does not exist/i.test(fullInsert.error.message)) {
      const legacyInsert = await client
        .from("profiles")
        .insert({
          id: username,
          name,
          grade_level: gradeLevel,
          avatar,
          role: "student",
          passcode: passwordHash,
          archived: false,
        })
        .select("id, name, grade_level, avatar")
        .single();
      if (legacyInsert.error || !legacyInsert.data) {
        return NextResponse.json(
          { success: false, error: legacyInsert.error?.message ?? "Failed to register student." },
          { status: 500 }
        );
      }
      row = legacyInsert.data;
    } else {
      return NextResponse.json(
        { success: false, error: fullInsert.error.message },
        { status: 500 }
      );
    }
  }

  if (!row) {
    return NextResponse.json({ success: false, error: "Failed to register student." }, { status: 500 });
  }

  return NextResponse.json(
    {
      success: true,
      student: {
        id: row.id,
        name: row.name,
        gradeLevel: row.grade_level,
        yearLevel,
        avatar: row.avatar,
      },
    },
    { status: 201 }
  );
}
