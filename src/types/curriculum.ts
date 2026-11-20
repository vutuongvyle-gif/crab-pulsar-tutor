export type Subject = "english" | "maths" | "stem";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type LessonStatus = "ready" | "coming-soon";

/** A bilingual (English / Vietnamese) glossary entry. */
export interface GlossaryTerm {
  en: string;
  vi?: string;
  note?: string;
  noteVi?: string;
}

/** A static diagram. `srcVi`/`altVi` swap in when the UI language is Vietnamese. */
export interface LessonImage {
  src: string;
  srcVi?: string;
  alt: string;
  altVi?: string;
}

/** One weekly row of the overall timetable (Section 2 of the spec). */
export interface TimetableEntry {
  day: DayOfWeek;
  subject: Subject;
  durationMinutes: number;
  focus: string;
}

/** A Maths curriculum module. Six are seeded; only some weeks are fully populated. */
export interface CurriculumModule {
  id: string;
  order: number;
  name: string;
  vietnameseName: string;
  nzLevel: string;
  description: string;
}

export interface VideoResource {
  title: string;
  titleVi?: string;
  /** Full YouTube URL (or bare video id) for the English-language video. */
  videoUrlEn: string;
  /** Full YouTube URL (or bare video id) for the Vietnamese-language video. */
  videoUrlVi: string;
  durationMinutes: number;
  /** Page to open in a new tab when the video cannot be embedded (not a YouTube URL). */
  externalUrl?: string;
}

export interface MultipleChoiceItem {
  id: string;
  /** Prompt text. May contain inline KaTeX delimited with $...$. */
  prompt: string;
  promptVi?: string;
  options: string[];
  optionsVi?: string[];
  correctIndex: number;
  explanation: string;
  explanationVi?: string;
  /** Optional nudge shown on request before the student answers (see MultipleChoiceCard). */
  hint?: string;
  hintVi?: string;
  image?: LessonImage;
  /** Teacher-only diagnostic note — shown in the parent/teacher view, never to the student. */
  teacherNote?: string;
  teacherNoteVi?: string;
}

/** An interactive Mafs-rendered number line, highlighting a subset of 0..max. */
export interface NumberLineVisual {
  kind: "number-line";
  max: number;
  highlighted: number[];
  caption?: string;
  captionVi?: string;
}

/** A colour-coded sentence diagram (subject / verb / object chunks). */
export interface SentenceDiagramVisual {
  kind: "sentence-diagram";
  sentence: string;
  parts: {
    text: string;
    role: "subject" | "verb" | "object";
  }[];
}

/** An interactive BEDMAS "operations staircase" with a worked example. */
export interface BedmasStaircaseVisual {
  kind: "bedmas-staircase";
  /** The worked example expression, e.g. "6 × (2 + 1)²". */
  expression: string;
  steps: {
    label: string;
    labelVi?: string;
    symbol: string;
    /** What the expression looks like immediately after this step is applied. */
    expressionAfter: string;
    note: string;
    noteVi?: string;
  }[];
}

/** The interactive "PEEL Paragraph Builder" — example breakdown + sandbox drafting tool. */
export interface PeelBuilderVisual {
  kind: "peel-builder";
}

/**
 * The interactive "Sets, Natural Numbers & Place Value Builder" — set notation sandbox, a
 * natural-number classifier sort, and a place-value comparison matrix. Bilingual via the global
 * Language Switcher (see src/lib/i18n.ts), not a self-contained standalone tool.
 */
export interface SetsPlaceValueVisual {
  kind: "sets-place-value-builder";
}

/**
 * The interactive "Real-World BEDMAS Simulator" — word-problem-to-equation translator, a
 * step-by-step collapsing solver, and a substitution verification check. Bilingual via the global
 * Language Switcher (see src/lib/i18n.ts).
 */
export interface BedmasSimulatorVisual {
  kind: "bedmas-simulator";
}

/**
 * The interactive "Robot Code Explorer" — a line-by-line Python stepper (Kiwi-Bot collecting
 * diamonds), an animated variable basket + room grid, a simplified trace table, and a
 * predict-the-output gate. Bilingual via the global Language Switcher (see src/lib/i18n.ts); the
 * Python code itself never translates.
 */
export interface RobotCodeExplorerVisual {
  kind: "robot-code-explorer";
}

/**
 * The static "Compound Sentence Structural Model" diagram — two independent-clause boxes joined
 * by a comma-plus-FANBOYS link, with the 3 rules that follow from it. Bilingual via the global
 * Language Switcher (see src/lib/i18n.ts).
 */
export interface CompoundSentenceModelVisual {
  kind: "compound-sentence-model";
}

/**
 * The interactive "Conditionals Simulator" — a line-by-line stepper over an if / elif / else grade
 * ladder with a variables panel, a condition checklist (shows skipped branches) and a console.
 * Bilingual via the global Language Switcher (see src/lib/i18n.ts); the Python code never translates.
 */
export interface ConditionalsSimulatorVisual {
  kind: "conditionals-simulator";
}

/** The "dog's owner's house" Apostrophe Simulator — One/Many toggles for dogs, owners and houses. */
export interface ApostropheSimulatorVisual {
  kind: "apostrophe-simulator";
}

/** The "Python Function Simulator" — print vs return for a greeting function with one parameter. */
export interface FunctionSimulatorVisual {
  kind: "function-simulator";
}

/** The "Active vs. Passive Voice Simulator" — voice toggle, passive→active wizard and sentence sandbox. */
export interface VoiceSimulatorVisual {
  kind: "voice-simulator";
}

/**
 * The "Loop Tracer" — steps through a for-loop over a list with an accumulator (sum / count /
 * biggest presets), showing the running-total table and a "forgot to initialise" NameError mode.
 * Driven by the deterministic generator in src/lib/loopTracer.ts; no student code is executed.
 */
export interface LoopTracerVisual {
  kind: "loop-tracer";
}

export type InteractiveVisual =
  | NumberLineVisual
  | SentenceDiagramVisual
  | BedmasStaircaseVisual
  | PeelBuilderVisual
  | SetsPlaceValueVisual
  | BedmasSimulatorVisual
  | RobotCodeExplorerVisual
  | CompoundSentenceModelVisual
  | ConditionalsSimulatorVisual
  | ApostropheSimulatorVisual
  | FunctionSimulatorVisual
  | VoiceSimulatorVisual
  | LoopTracerVisual;

export interface FlashcardItem {
  id: string;
  front: string;
  frontVi?: string;
  back: string;
  backVi?: string;
}

/** An ungraded "think, then reveal" check (no options to auto-grade). */
export interface OpenCheckItem {
  id: string;
  question: string;
  questionVi?: string;
  answer: string;
  answerVi?: string;
  /** What the check diagnoses — shown to the student after they reveal the answer. */
  insight?: string;
  image?: LessonImage;
  /** Give the student a box to write their own answer before revealing the model answer. */
  freeText?: boolean;
  /** Teacher-only diagnostic note — shown in the parent/teacher view, never to the student. */
  teacherNote?: string;
  teacherNoteVi?: string;
}

export interface ConceptCheck {
  multipleChoice: MultipleChoiceItem[];
  flashcards: FlashcardItem[];
  /** Optional ungraded reveal-style checks (e.g. Modules 5–7 scenario questions). */
  openChecks?: OpenCheckItem[];
}

/** A curated media suggestion. `url` stays null until a person finds and verifies one. */
export interface CuratedMedia {
  language: "en" | "vi";
  platform: string;
  title: string;
  url: string | null;
  searchQuery: string;
  timestampRange?: string;
  verified: boolean;
  visualFocus?: string;
  titleVi?: string;
  visualFocusVi?: string;
  /** Teacher/dev-only note on what was checked. When present, the student view shows every item as a card. */
  verification?: string;
  verificationVi?: string;
}

/**
 * A self-contained HTML lab under /public, shown in an iframe with "?lang=en|vi" appended, plus
 * missions to try in it. `expected` results are teacher-only.
 */
export interface VirtualLab {
  src: string;
  missions: { id: string; task: string; taskVi?: string; expected: string; expectedVi?: string }[];
  assumptions?: string;
  assumptionsVi?: string;
  /** Extension simulators on other sites (open in a new tab). */
  extensions: { name: string; url: string; note: string; noteVi?: string }[];
}

/** Teacher/dev-only background material (never shown to the student). */
export interface TeacherResource {
  platform: string;
  title: string;
  url: string;
  note: string;
  noteVi?: string;
}

/** A simulator for a lesson: an external site, or a custom in-app one that is still to be built. */
export interface Simulator {
  kind: "external" | "custom";
  name: string;
  platform: string;
  url: string | null;
  /** Vietnamese-locale URL (PhET only), used when the UI language is Vietnamese. */
  urlVi?: string;
  verified: boolean;
  tasks: string[];
  note?: string;
  /** Build spec for a custom simulator (not yet implemented). */
  spec?: Record<string, unknown>;
}

/** A single free-text practice question (Case A, textbook-referenced practice). */
export interface TextAnswerItem {
  id: string;
  /** Prompt text. May contain inline KaTeX delimited with $...$. */
  prompt: string;
  promptVi?: string;
  placeholder?: string;
  multiline?: boolean;
  /** Used only for client-side self-check feedback, not graded against a server. */
  sampleAnswer?: string;
  /**
   * When `options` is set the item renders as an interactive multiple-choice card (the same
   * MultipleChoiceCard the Concept Check uses) instead of a free-text box, and `correctIndex` /
   * `explanation` are required alongside it.
   */
  options?: string[];
  optionsVi?: string[];
  correctIndex?: number;
  explanation?: string;
  explanationVi?: string;
  hint?: string;
  hintVi?: string;
  image?: LessonImage;
  /** Worked solution, offered behind a "Show solution" button once the student has answered. */
  solution?: string;
  solutionVi?: string;
  /** Why the wrong options fail — shown only after a wrong answer. */
  wrongAnswerNote?: string;
  wrongAnswerNoteVi?: string;
}

/** A free, external practice site shown in the Practice stage's "Practice online" card. */
export interface PracticeLink {
  name: string;
  url: string;
  /** What to do there, e.g. "Do all 5 For Loops exercises". */
  task: string;
  taskVi?: string;
  minutes: number;
  /** True only when basic use was checked to need no account or sign-up. */
  noLogin: boolean;
  /** Caveat for the student/parent, e.g. "Shows ads". */
  note?: string;
  noteVi?: string;
}

/** A downloadable/printable file (e.g. a PDF worksheet under /public/worksheets). */
export interface PrintableResource {
  title: string;
  /** Public path to the file, e.g. "/worksheets/week5/saturday/Worksheet.pdf". */
  href: string;
  /** Descriptive link text, e.g. "Download student worksheet (PDF, A4, 2 pages)". */
  linkText: string;
  pages: number;
  fileSizeKb: number;
  /** "teacher" files (answer keys) are only shown in the parent/teacher view. */
  audience: "student" | "teacher";
  /** Adds a Print button that opens the file in a new tab for the browser's print dialog. */
  printable?: boolean;
  /** One-line summary, e.g. marks · time · curriculum level. */
  summary?: string;
  /** Short list shown under the summary, e.g. the worksheet's parts. */
  contents?: string[];
}

/** Case A: practice referenced from a physical/NZ textbook. */
export interface TextbookPractice {
  kind: "textbook";
  /**
   * Book/page/exercise citation — optional because it must only be shown when it's been
   * verified against a real scanned source (see pipeline_script's output_json). Omit all three
   * together rather than guessing a page number; the UI shows no workbook-reference banner when
   * they're absent, just the description + items.
   */
  textbookName?: string;
  pageNumber?: number;
  exerciseNumber?: string;
  description: string;
  descriptionVi?: string;
  items: TextAnswerItem[];
  /** External practice sites, shown instead of (or as well as) `items`. */
  onlineLinks?: PracticeLink[];
  /** Show a progress bar and final score over the multiple-choice `items`. */
  showScore?: boolean;
  /** Downloadable worksheets / answer keys, shown in a "Printable practice" section. */
  printables?: PrintableResource[];
  /**
   * One-page A4 Vietnam-curriculum question paper printed alongside the interactive practice
   * (required for maths lessons, see section 7 of CLAUDE.md or AGENTS.md). Printed bilingually: the Vietnamese
   * wording (`promptVi`) first with the English wording beneath it.
   */
  printableWorksheet?: Worksheet;
}

/** One problem on a printable A4 worksheet. */
export interface WorksheetProblem {
  id: string;
  /** Problem text. May contain inline KaTeX ($...$) or block KaTeX ($$...$$). */
  prompt: string;
  promptVi?: string;
  /** Number of dotted working lines to render beneath the problem. */
  workingLines: number;
  /** Render an empty square grid box for diagrams/graphs instead of (or in addition to) lines. */
  graphBox?: boolean;
  bilingualTag?: GlossaryTerm;
  /** Vietnamese-paper section: "mcq" = Phần I Trắc nghiệm, "written" = Phần II Tự luận. */
  section?: "mcq" | "written";
  /** Marks on the paper's 10-point scale. */
  marks?: number;
  /** Multiple-choice options printed under the prompt (mcq section). */
  options?: string[];
  /** Teacher-only model answer / marking note. Never rendered on the student's printed paper. */
  answer?: string;
  answerVi?: string;
}

export interface Worksheet {
  title: string;
  topicLabel: string;
  /** Time allowed in minutes, printed in the header of a Vietnamese-style paper. */
  timeMinutes?: number;
  /** Total marks (the Vietnamese 10-point scale). */
  totalMarks?: number;
  instructions: string;
  instructionsVi?: string;
  problems: WorksheetProblem[];
}

/** Case B: practice rendered onto a printable A4 worksheet (Vietnam SGK style). */
export interface WorksheetPractice {
  kind: "worksheet";
  worksheet: Worksheet;
}

export type PracticeExercise = TextbookPractice | WorksheetPractice;

/** Theme metadata for one week of the timetable (see src/data/curriculum.ts's WEEK_META). */
export interface WeekMeta {
  week: number;
  title: string;
  titleVi?: string;
  theme: string;
  themeVi?: string;
  /** YouTube video IDs for the week's introductory concept video, per language. */
  videos?: {
    en: string;
    vi: string;
  };
}

export interface Lesson {
  id: string;
  status: LessonStatus;
  /** 1-indexed week number — see WEEK_META for that week's title/theme. */
  week: number;
  day: DayOfWeek;
  weekLabel: string;
  date: string;
  subject: Subject;
  moduleId?: string;
  title: string;
  titleVi?: string;
  learningIntentions: string[];
  learningIntentionsVi?: string[];
  /** A short "big picture" explanation shown at the start of the lesson. */
  conceptBrief?: string;
  conceptBriefVi?: string;
  video: VideoResource;
  /** Absent for lessons with no Visual Model card (e.g. a worksheet-based English lesson). */
  visualModel?: {
    description: string;
    descriptionVi?: string;
    glossary: GlossaryTerm[];
    interactive?: InteractiveVisual;
    images?: LessonImage[];
  };
  conceptCheck: ConceptCheck;
  breakMinutes: number;
  practice: PracticeExercise;
  /** 1 (default) or 2 — a second session on the same day (Modules 5–7, Weeks 3–9 Fri/Sat/Sun). */
  session?: 1 | 2;
  /** concept | lab | application | capstone */
  role?: "concept" | "lab" | "application" | "capstone";
  roleVi?: string;
  /** Free-text module / topic labels (Modules 5–7 are not Maths `moduleId`s). */
  moduleName?: string;
  topic?: string;
  yearLevel?: number;
  subjectLabel?: string;
  /** All curated media suggestions, including ones with no URL yet (see `video` for the playable slot). */
  media?: CuratedMedia[];
  simulator?: Simulator;
  virtualLab?: VirtualLab;
  teacherResources?: TeacherResource[];
  /** Extra links that open in a new tab (e.g. a standalone page under /public). */
  links?: { label: string; labelVi?: string; href: string }[];
  /** Optional external practice/reading links shown in a "Go further (free resources)" card. */
  externalResources?: { label: string; url: string; description?: string }[];
  /** When true, each externalResources item gets a tick box and the Concept Check stays locked until all are ticked. */
  requireResources?: boolean;
  /**
   * When true, the Concept Check also stays locked until the student has engaged with this lesson's
   * simulator (`virtualLab` iframe reports interaction; an external `simulator` needs opening plus
   * every task ticked). Set it on every lesson that has a simulator and has been brought up to the
   * curriculum-rules standard (CLAUDE.md / AGENTS.md). See src/lib/unlockGate.ts.
   */
  requireSimulator?: boolean;
}
