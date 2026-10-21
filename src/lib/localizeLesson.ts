import type { Lesson, MultipleChoiceItem, FlashcardItem, PracticeExercise, InteractiveVisual, WeekMeta } from "@/types/curriculum";
import type { Locale } from "@/store/localeStore";

function pick(en: string, vi: string | undefined, locale: Locale): string {
  return locale === "vi" && vi ? vi : en;
}

/** Resolves a WeekMeta's title/theme for `locale`, falling back to English if untranslated. */
export function localizeWeekMeta(meta: WeekMeta, locale: Locale): { title: string; theme: string } {
  return { title: pick(meta.title, meta.titleVi, locale), theme: pick(meta.theme, meta.themeVi, locale) };
}

function localizeInteractive(visual: InteractiveVisual | undefined, locale: Locale): InteractiveVisual | undefined {
  if (!visual) return visual;
  if (visual.kind === "number-line") {
    return { ...visual, caption: visual.caption ? pick(visual.caption, visual.captionVi, locale) : visual.caption };
  }
  if (visual.kind === "bedmas-staircase") {
    return {
      ...visual,
      steps: visual.steps.map((step) => ({
        ...step,
        label: pick(step.label, step.labelVi, locale),
        note: pick(step.note, step.noteVi, locale),
      })),
    };
  }
  // "sentence-diagram": deliberately left untranslated — it's a worked example of English
  // sentence structure, so the example sentence itself must stay in English regardless of locale.
  return visual;
}

function localizeMultipleChoice(item: MultipleChoiceItem, locale: Locale): MultipleChoiceItem {
  return {
    ...item,
    prompt: pick(item.prompt, item.promptVi, locale),
    options: locale === "vi" && item.optionsVi ? item.optionsVi : item.options,
    explanation: pick(item.explanation, item.explanationVi, locale),
    hint: item.hint ? pick(item.hint, item.hintVi, locale) : item.hint,
  };
}

function localizeFlashcard(card: FlashcardItem, locale: Locale): FlashcardItem {
  return {
    ...card,
    front: pick(card.front, card.frontVi, locale),
    back: pick(card.back, card.backVi, locale),
  };
}

function localizePractice(practice: PracticeExercise, locale: Locale): PracticeExercise {
  if (practice.kind === "textbook") {
    return {
      ...practice,
      description: pick(practice.description, practice.descriptionVi, locale),
      items: practice.items.map((item) => ({
        ...item,
        prompt: pick(item.prompt, item.promptVi, locale),
        options: locale === "vi" && item.optionsVi ? item.optionsVi : item.options,
        explanation: item.explanation ? pick(item.explanation, item.explanationVi, locale) : item.explanation,
        hint: item.hint ? pick(item.hint, item.hintVi, locale) : item.hint,
      })),
    };
  }
  return {
    ...practice,
    worksheet: {
      ...practice.worksheet,
      instructions: pick(practice.worksheet.instructions, practice.worksheet.instructionsVi, locale),
      problems: practice.worksheet.problems.map((p) => ({ ...p, prompt: pick(p.prompt, p.promptVi, locale) })),
    },
  };
}

/**
 * Returns a copy of `lesson` with every translatable field resolved for `locale`, falling back to
 * English wherever a Vietnamese variant isn't authored yet (see src/types/curriculum.ts's `*Vi`
 * fields) — so content gracefully degrades to English rather than showing blanks. The returned
 * object has the exact same `Lesson` shape, so every existing rendering component (MultipleChoiceCard,
 * FlashcardDeck, TextAnswerField, WorksheetA4, the visual components) needs zero changes.
 */
export function localizeLesson(lesson: Lesson, locale: Locale): Lesson {
  if (locale === "en") return lesson;

  return {
    ...lesson,
    title: pick(lesson.title, lesson.titleVi, locale),
    learningIntentions:
      locale === "vi" && lesson.learningIntentionsVi ? lesson.learningIntentionsVi : lesson.learningIntentions,
    visualModel: {
      ...lesson.visualModel,
      description: pick(lesson.visualModel.description, lesson.visualModel.descriptionVi, locale),
      interactive: localizeInteractive(lesson.visualModel.interactive, locale),
    },
    conceptCheck: {
      ...lesson.conceptCheck,
      multipleChoice: lesson.conceptCheck.multipleChoice.map((item) => localizeMultipleChoice(item, locale)),
      flashcards: lesson.conceptCheck.flashcards.map((card) => localizeFlashcard(card, locale)),
    },
    practice: localizePractice(lesson.practice, locale),
  };
}
