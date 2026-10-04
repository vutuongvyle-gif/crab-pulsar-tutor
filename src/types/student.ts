/** A lightweight student profile — what the Profile Switcher and Parent Dashboard need to list/pick a student. */
export interface StudentProfile {
  id: string;
  name: string;
  gradeLevel: string;
  avatar: string;
  xp: number;
  streak: number;
}

export interface GetStudentsResponseBody {
  success: boolean;
  error?: string;
  /** False means there's no cloud student directory — callers fall back to a single local default. */
  supabaseConfigured: boolean;
  students: StudentProfile[];
}

export interface CreateStudentRequestBody {
  pin: string;
  name: string;
  gradeLevel: string;
  avatar: string;
  /** 4-digit login passcode for the Student Access portal. Defaults server-side to "1234". */
  passcode?: string;
}

export interface CreateStudentResponseBody {
  success: boolean;
  error?: string;
  student?: StudentProfile;
}

/** Soft-deletes (archives) a student profile — see supabase/schema.sql's `profiles.archived`. */
export interface ArchiveStudentRequestBody {
  pin: string;
  studentId: string;
}

export interface ArchiveStudentResponseBody {
  success: boolean;
  error?: string;
}

/** Parent-initiated passcode reset — see Parent Dashboard's "Manage Students" tab. */
export interface ResetStudentPasscodeRequestBody {
  pin: string;
  studentId: string;
  passcode: string;
}

export interface ResetStudentPasscodeResponseBody {
  success: boolean;
  error?: string;
}

/** The landing page's Student Access login — the student-facing counterpart to the parent PIN gate. */
export interface VerifyStudentPasscodeRequestBody {
  studentId: string;
  passcode: string;
}

export interface VerifyStudentPasscodeResponseBody {
  success: boolean;
  error?: string;
  student?: StudentProfile;
}
