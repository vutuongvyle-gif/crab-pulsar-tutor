export interface TutorIntroRequestBody {
  studentName: string;
  gradeLevel: string;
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
