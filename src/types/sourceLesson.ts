/**
 * The authoring format for lessons delivered as one JSON file per language (e.g.
 * src/data/lessons/week5_friday2_heat_shields.{en,vi}.json). Both language files share the same
 * structure and ids; src/lib/sourceLesson.ts validates them and merges an EN + VI pair into one
 * app `Lesson` (see src/types/curriculum.ts).
 */

export interface SourceImage {
  /** Public path, e.g. "/images/week5-friday2/en/heat_flow.svg". */
  file: string;
  alt: string;
}

export interface SourceGlossaryTerm {
  term_en: string;
  term_vi: string;
  /** In the file's own language. */
  definition: string;
}

export interface SourceMedia {
  platform: string;
  search_query_exact: string;
  url?: string;
  /** "MM:SS - MM:SS", or null when not verified. */
  timestamp_range: string | null;
  /** Teacher/dev-only note on what was (and wasn't) verified. */
  verification: string;
  title: string;
  visual_focus: string;
}

interface SourceCheckBase {
  id: string;
  image: SourceImage;
  question: string;
  /** Teacher-only: what a wrong answer reveals about the student's thinking. */
  diagnostic_insight: string;
}

export interface SourceMcqCheck extends SourceCheckBase {
  type: "mcq";
  options: string[];
  correct_answer: string;
}

export interface SourceTrueFalseCheck extends SourceCheckBase {
  type: "true_false";
  options: string[];
  correct_answer: string;
  model_justification: string;
}

export interface SourceScenarioCheck extends SourceCheckBase {
  type: "scenario";
  /** The model answer, revealed on request. */
  correct_answer: string;
}

export type SourceConceptCheck = SourceMcqCheck | SourceTrueFalseCheck | SourceScenarioCheck;

export interface SourcePracticeQuestion {
  id: string;
  difficulty: "foundation" | "application" | "challenge";
  type: "multiple_choice" | "numerical";
  image: SourceImage;
  question: string;
  options: string[];
  /** Must match one of `options` exactly. Options are never shuffled. */
  correct_answer: string;
  distractor_analysis: { why_wrong_answers_fail: string };
  socratic_hint: string;
  step_by_step_solution: string;
}

/** A self-contained HTML lab plus missions for students to try in it. */
export interface SourceVirtualLab {
  internal_simulator: {
    /** Public path, e.g. "/simulator/space_station_lab.html". */
    path: string;
    /** Query string selecting the lab's language, e.g. "?lang=vi". */
    url_for_language: string;
    note: string;
  };
  /** Optional extension simulators on other sites. */
  external_simulators: {
    name: string;
    url: string;
    info_url?: string;
    lessons_url?: string;
    natgeo_url?: string;
    note: string;
  }[];
  missions: { id: string; task: string; /** Teacher-only expected result. */ expected: string }[];
  model_assumptions: string;
}

/** Teacher/dev-only background material. */
export interface SourceTeacherResource {
  platform: string;
  title: string;
  url: string;
  note: string;
}

export interface SourceLesson {
  subject: string;
  topic_name: string;
  year_level: number;
  language: "en" | "vi";
  /** Human-readable slot, e.g. "Week 5 - Friday (Lesson 2)". */
  lesson_ref: string;
  learning_goals: string[];
  concept_brief: string;
  visual_model: {
    title: string;
    text: string;
    images: SourceImage[];
    bilingual_glossary: SourceGlossaryTerm[];
  };
  curated_media: SourceMedia[];
  virtual_lab?: SourceVirtualLab;
  teacher_resources?: SourceTeacherResource[];
  concept_checks: SourceConceptCheck[];
  practice_questions: SourcePracticeQuestion[];
}
