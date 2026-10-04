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
}

export interface TutorChatResponseBody {
  success: boolean;
  reply?: string;
  error?: string;
}
