/**
 * The decision for "may the student start the Concept Check?". Kept as a pure function so it can
 * be unit-tested without rendering LessonSession. A requirement that does not apply to a lesson
 * (no embeddable video, no simulator, no required resources) never blocks it.
 */
export interface UnlockInputs {
  /** The lesson has an embeddable video that gates progress. */
  hasVideo: boolean;
  /** The student reached the watch threshold (default 80%, parent-adjustable). */
  videoWatched: boolean;
  /** The lesson has a simulator and is flagged `requireSimulator`. */
  simulatorRequired: boolean;
  /** The student engaged with the simulator (built-in: real interaction; external: opened + tasks ticked). */
  simulatorEngaged: boolean;
  /** "Go further" resources are required and all ticked (or not required at all). */
  resourcesComplete: boolean;
  /** The student already completed this lesson once: never re-lock it. */
  completedBefore: boolean;
}

export type MissingRequirement = "video" | "simulator" | "resources";

export function missingRequirements(i: UnlockInputs): MissingRequirement[] {
  if (i.completedBefore) return [];
  const missing: MissingRequirement[] = [];
  if (i.hasVideo && !i.videoWatched) missing.push("video");
  if (i.simulatorRequired && !i.simulatorEngaged) missing.push("simulator");
  if (!i.resourcesComplete) missing.push("resources");
  return missing;
}

export function canStartConceptCheck(i: UnlockInputs): boolean {
  return missingRequirements(i).length === 0;
}
