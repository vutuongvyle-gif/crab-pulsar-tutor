export interface TutorIntroRequestBody {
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
  sessionId: string;
  lessonId?: string;
  lessonTitle: string;
  subject: string;
  learningIntentions: string[];
  stage: string;
  history: TutorChatTurnDTO[];
  message: string;
}

export interface TutorChatResponseBody {
  success: boolean;
  reply?: string;
  error?: string;
}
