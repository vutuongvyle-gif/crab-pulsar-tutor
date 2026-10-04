export interface TutorIntroRequestBody {
  studentName: string;
  gradeLevel: string;
  locale: "en" | "vi";
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  performanceNotes: string[];
  weakTopics: string[];
}

export interface TutorIntroResponseBody {
  success: boolean;
  message?: string;
  error?: string;
}

export interface TutorChatTurnDTO {
  role: "user" | "model";
  text: string;
}

/** One of today's practice questions — prompt/options only, never answer-bearing fields. */
export interface TutorChatExerciseDTO {
  prompt: string;
  options?: string[];
}

export interface TutorChatRequestBody {
  studentId: string;
  studentName: string;
  gradeLevel: string;
  /** The global Language Switcher's locale — see /api/tutor-chat for how this steers Gemini's reply language. */
  locale: "en" | "vi";
  sessionId: string;
  lessonId?: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
  history: TutorChatTurnDTO[];
  message: string;
  /** Used only when Supabase isn't configured — see /api/tutor-chat for the trust rationale. */
  customGuidanceFallback?: string;
  /** Today's practice questions, for grounded Socratic hints — see LessonSession's exercisesForChat. */
  exercises?: TutorChatExerciseDTO[];
  /**
   * The lesson's week/day, used by /api/tutor-chat to look up today's exercises directly from
   * the auto-generated dual-curriculum bank (src/data/curriculum_exercises.ts) rather than
   * trusting a client-sent list. Optional — older clients that only send `exercises` still work.
   */
  week?: number | null;
  day?: number | null;
}

export interface TutorChatResponseBody {
  success: boolean;
  reply?: string;
  error?: string;
}
