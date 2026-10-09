/** One prior turn of the single-exercise Socratic chat (see /api/tutor/chat). */
export interface TutorExerciseChatTurn {
  role: "user" | "model";
  text: string;
}

export interface TutorExerciseChatRequestBody {
  exerciseId: string;
  questionEn: string;
  hints?: string[];
  /** Used only to steer the tutor's guidance server-side — never echoed back to the student. */
  answerKey?: string;
  chatHistory?: TutorExerciseChatTurn[];
  studentInput: string;
}

export interface TutorExerciseChatResponseBody {
  reply: string;
}
