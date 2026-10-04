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
}

export interface CreateStudentResponseBody {
  success: boolean;
  error?: string;
  student?: StudentProfile;
}
