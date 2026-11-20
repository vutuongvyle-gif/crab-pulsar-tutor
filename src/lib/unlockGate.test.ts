import { describe, expect, it } from "vitest";
import { canStartConceptCheck, missingRequirements, type UnlockInputs } from "./unlockGate";

const base: UnlockInputs = {
  hasVideo: true,
  videoWatched: false,
  simulatorRequired: true,
  simulatorEngaged: false,
  resourcesComplete: true,
  completedBefore: false,
};

describe("unlock gate", () => {
  it("stays locked until both the video and the simulator are done", () => {
    expect(canStartConceptCheck(base)).toBe(false);
    expect(missingRequirements(base)).toEqual(["video", "simulator"]);
    expect(missingRequirements({ ...base, videoWatched: true })).toEqual(["simulator"]);
    expect(missingRequirements({ ...base, simulatorEngaged: true })).toEqual(["video"]);
    expect(canStartConceptCheck({ ...base, videoWatched: true, simulatorEngaged: true })).toBe(true);
  });

  it("does not gate on a simulator the lesson does not require", () => {
    expect(canStartConceptCheck({ ...base, videoWatched: true, simulatorRequired: false })).toBe(true);
  });

  it("does not gate on video when the lesson has no embeddable video", () => {
    expect(canStartConceptCheck({ ...base, hasVideo: false, simulatorEngaged: true })).toBe(true);
  });

  it("still requires ticked resources when they are required", () => {
    const done = { ...base, videoWatched: true, simulatorEngaged: true };
    expect(missingRequirements({ ...done, resourcesComplete: false })).toEqual(["resources"]);
  });

  it("never re-locks a lesson that was completed before", () => {
    expect(canStartConceptCheck({ ...base, completedBefore: true, resourcesComplete: false })).toBe(true);
  });

  it("is open when nothing is required", () => {
    expect(
      canStartConceptCheck({ ...base, hasVideo: false, simulatorRequired: false }),
    ).toBe(true);
  });
});
