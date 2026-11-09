import type {
  CuratedMedia,
  Lesson,
  TeacherResource,
  VirtualLab,
  LessonImage,
  MultipleChoiceItem,
  OpenCheckItem,
  TextAnswerItem,
} from "@/types/curriculum";
import type {
  SourceConceptCheck,
  SourceImage,
  SourceLesson,
  SourcePracticeQuestion,
} from "@/types/sourceLesson";

/**
 * Loader for lessons authored as one JSON file per language (see src/types/sourceLesson.ts).
 * `validateSourceLesson` checks a parsed file at runtime (JSON imports are untyped), and
 * `sourcePairToLesson` merges an English + Vietnamese pair into one app `Lesson`, with the English
 * text in the main fields and the Vietnamese in the `*Vi` fields — so the global Language Switcher
 * (via src/lib/localizeLesson.ts) swaps the whole lesson, and ids stay identical in both languages.
 */

type Json = unknown;

const isObj = (v: Json): v is Record<string, Json> => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: Json): v is string => typeof v === "string" && v.trim().length > 0;
const isStrArr = (v: Json): v is string[] => Array.isArray(v) && v.length > 0 && v.every(isStr);

const CHECK_TYPES = ["mcq", "true_false", "scenario"] as const;
const PQ_TYPES = ["multiple_choice", "numerical"] as const;
const DIFFICULTIES = ["foundation", "application", "challenge"] as const;

/** Returns every problem found in `raw` (empty when it is a valid SourceLesson). */
export function sourceLessonErrors(raw: Json): string[] {
  const errors: string[] = [];
  const need = (ok: boolean, path: string, what: string) => {
    if (!ok) errors.push(`${path}: ${what}`);
  };
  const image = (v: Json, path: string) => {
    need(isObj(v), path, "must be an object {file, alt}");
    if (!isObj(v)) return;
    need(isStr(v.file) && (v.file as string).startsWith("/"), `${path}.file`, "must be an absolute public path");
    need(isStr(v.alt), `${path}.alt`, "must be non-empty alt text");
  };
  const answerInOptions = (q: Record<string, Json>, path: string) => {
    need(isStrArr(q.options), `${path}.options`, "must be a non-empty string array");
    need(isStr(q.correct_answer), `${path}.correct_answer`, "must be a string");
    if (isStrArr(q.options) && isStr(q.correct_answer)) {
      need(q.options.includes(q.correct_answer), `${path}.correct_answer`, "must exactly match one option");
    }
  };

  if (!isObj(raw)) return ["root: must be an object"];
  for (const key of ["subject", "topic_name", "lesson_ref", "concept_brief"]) need(isStr(raw[key]), key, "must be a string");
  need(typeof raw.year_level === "number", "year_level", "must be a number");
  need(raw.language === "en" || raw.language === "vi", "language", 'must be "en" or "vi"');
  need(isStrArr(raw.learning_goals), "learning_goals", "must be a non-empty string array");

  const vm = raw.visual_model;
  need(isObj(vm), "visual_model", "must be an object");
  if (isObj(vm)) {
    need(isStr(vm.title), "visual_model.title", "must be a string");
    need(isStr(vm.text), "visual_model.text", "must be a string");
    need(Array.isArray(vm.images), "visual_model.images", "must be an array");
    if (Array.isArray(vm.images)) vm.images.forEach((img, i) => image(img, `visual_model.images[${i}]`));
    need(Array.isArray(vm.bilingual_glossary), "visual_model.bilingual_glossary", "must be an array");
    if (Array.isArray(vm.bilingual_glossary)) {
      vm.bilingual_glossary.forEach((g, i) => {
        const p = `visual_model.bilingual_glossary[${i}]`;
        need(isObj(g) && isStr(g.term_en) && isStr(g.term_vi) && isStr(g.definition), p, "needs term_en, term_vi, definition");
      });
    }
  }

  need(Array.isArray(raw.curated_media), "curated_media", "must be an array");
  if (Array.isArray(raw.curated_media)) {
    raw.curated_media.forEach((m, i) => {
      const p = `curated_media[${i}]`;
      if (!isObj(m)) return need(false, p, "must be an object");
      for (const key of ["platform", "search_query_exact", "verification", "title", "visual_focus"]) need(isStr(m[key]), `${p}.${key}`, "must be a string");
      need(m.url === undefined || (isStr(m.url) && m.url.startsWith("https://")), `${p}.url`, "must be an https URL when present");
      need(
        m.timestamp_range === null || (isStr(m.timestamp_range) && /^\d{2}:\d{2} - \d{2}:\d{2}$/.test(m.timestamp_range)),
        `${p}.timestamp_range`,
        'must be null or "MM:SS - MM:SS"'
      );
    });
  }

  const isHttps = (v: Json) => isStr(v) && v.startsWith("https://");
  if (raw.virtual_lab !== undefined) {
    const vl = raw.virtual_lab;
    need(isObj(vl), "virtual_lab", "must be an object");
    if (isObj(vl)) {
      const sim = vl.internal_simulator;
      need(
        isObj(sim) && isStr(sim.path) && sim.path.startsWith("/") && sim.path.endsWith(".html") && isStr(sim.url_for_language),
        "virtual_lab.internal_simulator",
        "needs an absolute .html path and url_for_language"
      );
      if (isObj(sim) && isStr(sim.url_for_language)) {
        need(sim.url_for_language === `?lang=${raw.language}`, "virtual_lab.internal_simulator.url_for_language", `must be "?lang=${raw.language}"`);
      }
      need(Array.isArray(vl.external_simulators), "virtual_lab.external_simulators", "must be an array");
      if (Array.isArray(vl.external_simulators)) {
        vl.external_simulators.forEach((x, i) => {
          need(isObj(x) && isStr(x.name) && isHttps(x.url) && isStr(x.note), `virtual_lab.external_simulators[${i}]`, "needs name, https url, note");
        });
      }
      need(Array.isArray(vl.missions) && vl.missions.length > 0, "virtual_lab.missions", "must be a non-empty array");
      if (Array.isArray(vl.missions)) {
        vl.missions.forEach((m, i) => {
          need(isObj(m) && isStr(m.id) && isStr(m.task) && isStr(m.expected), `virtual_lab.missions[${i}]`, "needs id, task, expected");
        });
      }
      need(isStr(vl.model_assumptions), "virtual_lab.model_assumptions", "must be a string");
    }
  }
  if (raw.teacher_resources !== undefined) {
    need(Array.isArray(raw.teacher_resources), "teacher_resources", "must be an array");
    if (Array.isArray(raw.teacher_resources)) {
      raw.teacher_resources.forEach((r, i) => {
        need(
          isObj(r) && isStr(r.platform) && isStr(r.title) && isHttps(r.url) && isStr(r.note),
          `teacher_resources[${i}]`,
          "needs platform, title, https url, note"
        );
      });
    }
  }

  need(Array.isArray(raw.concept_checks), "concept_checks", "must be an array");
  if (Array.isArray(raw.concept_checks)) {
    raw.concept_checks.forEach((c, i) => {
      const p = `concept_checks[${i}]`;
      if (!isObj(c)) return need(false, p, "must be an object");
      for (const key of ["id", "question", "diagnostic_insight", "correct_answer"]) need(isStr(c[key]), `${p}.${key}`, "must be a string");
      need(CHECK_TYPES.includes(c.type as (typeof CHECK_TYPES)[number]), `${p}.type`, `must be one of ${CHECK_TYPES.join(", ")}`);
      image(c.image, `${p}.image`);
      if (c.type === "mcq" || c.type === "true_false") answerInOptions(c, p);
      if (c.type === "true_false") need(isStr(c.model_justification), `${p}.model_justification`, "must be a string");
    });
  }

  need(Array.isArray(raw.practice_questions), "practice_questions", "must be an array");
  if (Array.isArray(raw.practice_questions)) {
    raw.practice_questions.forEach((q, i) => {
      const p = `practice_questions[${i}]`;
      if (!isObj(q)) return need(false, p, "must be an object");
      for (const key of ["id", "question", "socratic_hint", "step_by_step_solution"]) need(isStr(q[key]), `${p}.${key}`, "must be a string");
      need(DIFFICULTIES.includes(q.difficulty as (typeof DIFFICULTIES)[number]), `${p}.difficulty`, `must be one of ${DIFFICULTIES.join(", ")}`);
      need(PQ_TYPES.includes(q.type as (typeof PQ_TYPES)[number]), `${p}.type`, `must be one of ${PQ_TYPES.join(", ")}`);
      image(q.image, `${p}.image`);
      answerInOptions(q, p);
      need(
        isObj(q.distractor_analysis) && isStr(q.distractor_analysis.why_wrong_answers_fail),
        `${p}.distractor_analysis.why_wrong_answers_fail`,
        "must be a string"
      );
    });
  }
  return errors;
}

export function validateSourceLesson(raw: Json, label: string): SourceLesson {
  const errors = sourceLessonErrors(raw);
  if (errors.length > 0) throw new Error(`${label} is not a valid lesson file:\n- ${errors.join("\n- ")}`);
  return raw as SourceLesson;
}

const correctIndex = (q: { options: string[]; correct_answer: string }) => q.options.indexOf(q.correct_answer);

/** Problems that would make an EN/VI pair disagree (ids, counts, types, correct option). */
export function sourcePairErrors(en: SourceLesson, vi: SourceLesson): string[] {
  const errors: string[] = [];
  if (en.language !== "en") errors.push(`EN file has language "${en.language}"`);
  if (vi.language !== "vi") errors.push(`VI file has language "${vi.language}"`);
  const pairs = [
    ["concept_checks", en.concept_checks, vi.concept_checks],
    ["practice_questions", en.practice_questions, vi.practice_questions],
  ] as const;
  for (const [name, a, b] of pairs) {
    if (a.length !== b.length) errors.push(`${name}: EN has ${a.length}, VI has ${b.length}`);
    a.forEach((qa, i) => {
      const qb = b[i];
      if (!qb) return;
      if (qa.id !== qb.id) errors.push(`${name}[${i}]: id ${qa.id} ≠ ${qb.id}`);
      if (qa.type !== qb.type) errors.push(`${name}[${i}] ${qa.id}: type differs`);
      if ("options" in qa && "options" in qb && correctIndex(qa) !== correctIndex(qb)) {
        errors.push(`${name}[${i}] ${qa.id}: correct option differs (EN ${correctIndex(qa)}, VI ${correctIndex(qb)})`);
      }
    });
  }
  if (en.visual_model.images.length !== vi.visual_model.images.length) errors.push("visual_model.images: count differs");
  if (en.visual_model.bilingual_glossary.length !== vi.visual_model.bilingual_glossary.length) errors.push("glossary: count differs");
  if (en.curated_media.length !== vi.curated_media.length) errors.push("curated_media: count differs");
  if (Boolean(en.virtual_lab) !== Boolean(vi.virtual_lab)) errors.push("virtual_lab: present in only one language");
  if (en.virtual_lab && vi.virtual_lab) {
    if (en.virtual_lab.internal_simulator.path !== vi.virtual_lab.internal_simulator.path) errors.push("virtual_lab: simulator path differs");
    const ids = (l: SourceLesson) => l.virtual_lab!.missions.map((m) => m.id).join(",");
    if (ids(en) !== ids(vi)) errors.push(`virtual_lab.missions: ids differ (${ids(en)} vs ${ids(vi)})`);
    const urls = (l: SourceLesson) => l.virtual_lab!.external_simulators.map((x) => x.url).join(",");
    if (urls(en) !== urls(vi)) errors.push("virtual_lab.external_simulators: urls differ");
  }
  const resUrls = (l: SourceLesson) => (l.teacher_resources ?? []).map((r) => r.url).join(",");
  if (resUrls(en) !== resUrls(vi)) errors.push("teacher_resources: urls differ");
  return errors;
}

const image = (en: SourceImage, vi: SourceImage): LessonImage => ({ src: en.file, srcVi: vi.file, alt: en.alt, altVi: vi.alt });

function conceptCheckToMc(en: SourceConceptCheck, vi: SourceConceptCheck): MultipleChoiceItem | null {
  if (en.type === "scenario" || vi.type === "scenario") return null;
  return {
    id: en.id,
    prompt: en.question,
    promptVi: vi.question,
    options: en.options,
    optionsVi: vi.options,
    correctIndex: correctIndex(en),
    explanation: en.type === "true_false" ? en.model_justification : "",
    explanationVi: vi.type === "true_false" ? vi.model_justification : "",
    image: image(en.image, vi.image),
    teacherNote: en.diagnostic_insight,
    teacherNoteVi: vi.diagnostic_insight,
  };
}

function conceptCheckToOpen(en: SourceConceptCheck, vi: SourceConceptCheck): OpenCheckItem | null {
  if (en.type !== "scenario") return null;
  return {
    id: en.id,
    question: en.question,
    questionVi: vi.question,
    answer: en.correct_answer,
    answerVi: vi.correct_answer,
    image: image(en.image, vi.image),
    freeText: true,
    teacherNote: en.diagnostic_insight,
    teacherNoteVi: vi.diagnostic_insight,
  };
}

function practiceToItem(en: SourcePracticeQuestion, vi: SourcePracticeQuestion): TextAnswerItem {
  return {
    id: en.id,
    prompt: en.question,
    promptVi: vi.question,
    options: en.options,
    optionsVi: vi.options,
    correctIndex: correctIndex(en),
    explanation: "",
    explanationVi: "",
    hint: en.socratic_hint,
    hintVi: vi.socratic_hint,
    image: image(en.image, vi.image),
    solution: en.step_by_step_solution,
    solutionVi: vi.step_by_step_solution,
    wrongAnswerNote: en.distractor_analysis.why_wrong_answers_fail,
    wrongAnswerNoteVi: vi.distractor_analysis.why_wrong_answers_fail,
  };
}

function mediaItem(en: SourceLesson["curated_media"][number], vi: SourceLesson["curated_media"][number]): CuratedMedia {
  return {
    language: "en",
    platform: en.platform,
    title: en.title,
    titleVi: vi.title,
    url: en.url ?? null,
    searchQuery: en.search_query_exact,
    timestampRange: en.timestamp_range ?? undefined,
    verified: Boolean(en.url),
    visualFocus: en.visual_focus,
    visualFocusVi: vi.visual_focus,
    verification: en.verification,
    verificationVi: vi.verification,
  };
}

function virtualLab(en: SourceLesson, vi: SourceLesson): VirtualLab | undefined {
  if (!en.virtual_lab || !vi.virtual_lab) return undefined;
  const v = vi.virtual_lab;
  return {
    src: en.virtual_lab.internal_simulator.path,
    missions: en.virtual_lab.missions.map((m, i) => ({
      id: m.id,
      task: m.task,
      taskVi: v.missions[i].task,
      expected: m.expected,
      expectedVi: v.missions[i].expected,
    })),
    assumptions: en.virtual_lab.model_assumptions,
    assumptionsVi: v.model_assumptions,
    extensions: en.virtual_lab.external_simulators.map((x, i) => ({
      name: x.name,
      url: x.url,
      note: x.note,
      noteVi: v.external_simulators[i].note,
    })),
  };
}

function teacherResources(en: SourceLesson, vi: SourceLesson): TeacherResource[] | undefined {
  if (!en.teacher_resources) return undefined;
  return en.teacher_resources.map((r, i) => ({ ...r, noteVi: vi.teacher_resources?.[i]?.note }));
}

/** Slot/scheduling fields that the JSON files don't carry. */
export type LessonSlot = Omit<
  Lesson,
  | "title"
  | "titleVi"
  | "learningIntentions"
  | "learningIntentionsVi"
  | "conceptBrief"
  | "conceptBriefVi"
  | "visualModel"
  | "conceptCheck"
  | "practice"
  | "media"
  | "yearLevel"
  | "virtualLab"
  | "teacherResources"
>;

/** Merges a validated EN + VI pair into one bilingual app Lesson. Throws if the pair disagrees. */
export function sourcePairToLesson(en: SourceLesson, vi: SourceLesson, slot: LessonSlot): Lesson {
  const errors = sourcePairErrors(en, vi);
  if (errors.length > 0) throw new Error(`EN/VI lesson files disagree:\n- ${errors.join("\n- ")}`);

  const checks = en.concept_checks.map((c, i) => [c, vi.concept_checks[i]] as const);
  return {
    ...slot,
    title: en.topic_name,
    titleVi: vi.topic_name,
    yearLevel: en.year_level,
    learningIntentions: en.learning_goals,
    learningIntentionsVi: vi.learning_goals,
    conceptBrief: en.concept_brief,
    conceptBriefVi: vi.concept_brief,
    visualModel: {
      description: en.visual_model.text,
      descriptionVi: vi.visual_model.text,
      images: en.visual_model.images.map((img, i) => image(img, vi.visual_model.images[i])),
      glossary: en.visual_model.bilingual_glossary.map((g, i) => ({
        en: g.term_en,
        vi: g.term_vi,
        note: g.definition,
        noteVi: vi.visual_model.bilingual_glossary[i].definition,
      })),
    },
    conceptCheck: {
      multipleChoice: checks.map(([a, b]) => conceptCheckToMc(a, b)).filter((x): x is MultipleChoiceItem => x !== null),
      flashcards: [],
      openChecks: checks.map(([a, b]) => conceptCheckToOpen(a, b)).filter((x): x is OpenCheckItem => x !== null),
    },
    practice: {
      kind: "textbook",
      description: "",
      items: en.practice_questions.map((q, i) => practiceToItem(q, vi.practice_questions[i])),
      showScore: true,
    },
    media: en.curated_media.map((m, i) => mediaItem(m, vi.curated_media[i])),
    virtualLab: virtualLab(en, vi),
    teacherResources: teacherResources(en, vi),
  };
}
