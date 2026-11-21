import { beforeEach, describe, expect, it, vi } from "vitest";
import { rowToRehydratedAttempt, percentTrue, type LessonHistoryRow } from "./lessonHistoryRows";

/**
 * A minimal stand-in for the supabase-js query builder: records every insert/update payload and
 * can be told to reject writes that mention a column (as PostgREST does before a migration runs).
 */
function fakeSupabase(opts: { existingRowId?: string; missingColumn?: string } = {}) {
  const writes: Array<{ op: "insert" | "update"; table: string; fields: Record<string, unknown> }> = [];
  const reject = (fields: Record<string, unknown>) =>
    opts.missingColumn && opts.missingColumn in fields
      ? { error: { message: `Could not find the '${opts.missingColumn}' column of 'lesson_history' in the schema cache` } }
      : { error: null };
  const client = {
    from(table: string) {
      const chain = {
        select: () => chain,
        eq: () => chain,
        maybeSingle: async () => ({ data: opts.existingRowId ? { id: opts.existingRowId } : null, error: null }),
        insert: async (fields: Record<string, unknown>) => {
          writes.push({ op: "insert", table, fields });
          return reject(fields);
        },
        update: (fields: Record<string, unknown>) => {
          writes.push({ op: "update", table, fields });
          return { eq: async () => reject(fields) };
        },
        upsert: async () => ({ error: null }),
      };
      return chain;
    },
  };
  return { client, writes };
}

const getSupabaseClient = vi.fn();
vi.mock("./supabaseClient", () => ({ getSupabaseClient: () => getSupabaseClient() }));

const basePayload = {
  studentId: "steve",
  lessonId: "w2-wed-powers-of-ten",
  dateISO: "2026-11-21T09:00:00.000Z",
  subject: "math",
  topic: "Powers of ten",
  quiz: { correct: 4, total: 5 },
  flashcardsReviewed: 3,
  durationMinutes: 25,
};

describe("syncProgressToSupabase: simulator_engaged", () => {
  beforeEach(() => getSupabaseClient.mockReset());

  it("is a no-op that reports synced: false when Supabase is not configured (local-first)", async () => {
    getSupabaseClient.mockReturnValue(null);
    const { syncProgressToSupabase } = await import("./supabaseSync");
    const result = await syncProgressToSupabase({ ...basePayload, simulatorEngaged: true });
    expect(result.synced).toBe(false);
  });

  it("writes simulator_engaged on insert", async () => {
    const fake = fakeSupabase();
    getSupabaseClient.mockReturnValue(fake.client);
    const { syncProgressToSupabase } = await import("./supabaseSync");
    const result = await syncProgressToSupabase({ ...basePayload, simulatorEngaged: true });
    expect(result).toEqual({ synced: true });
    const history = fake.writes.filter((w) => w.table === "lesson_history");
    expect(history).toHaveLength(1);
    expect(history[0]).toMatchObject({ op: "insert", fields: { simulator_engaged: true, lesson_id: basePayload.lessonId } });
  });

  it("writes null when the lesson had no simulator gate", async () => {
    const fake = fakeSupabase({ existingRowId: "row-1" });
    getSupabaseClient.mockReturnValue(fake.client);
    const { syncProgressToSupabase } = await import("./supabaseSync");
    await syncProgressToSupabase(basePayload);
    const history = fake.writes.filter((w) => w.table === "lesson_history");
    expect(history[0]).toMatchObject({ op: "update", fields: { simulator_engaged: null } });
  });

  it("retries without the column when the migration has not been run, so the rest still syncs", async () => {
    const fake = fakeSupabase({ missingColumn: "simulator_engaged" });
    getSupabaseClient.mockReturnValue(fake.client);
    const { syncProgressToSupabase } = await import("./supabaseSync");
    const result = await syncProgressToSupabase({ ...basePayload, simulatorEngaged: false });
    expect(result).toEqual({ synced: true });
    const history = fake.writes.filter((w) => w.table === "lesson_history");
    expect(history).toHaveLength(2);
    expect(history[1].fields).not.toHaveProperty("simulator_engaged");
    expect(history[1].fields).toMatchObject({ quiz_correct: 4, video_watch_pct: null });
  });

  it("still reports other write errors", async () => {
    const fake = fakeSupabase({ missingColumn: "quiz_correct" });
    getSupabaseClient.mockReturnValue(fake.client);
    const { syncProgressToSupabase } = await import("./supabaseSync");
    const result = await syncProgressToSupabase({ ...basePayload, simulatorEngaged: true });
    expect(result.synced).toBe(false);
    expect(result.error).toContain("quiz_correct");
  });
});

describe("lesson_history rows", () => {
  const row: LessonHistoryRow = {
    lesson_id: "w2-wed-powers-of-ten",
    lesson_date: "2026-11-21",
    subject: "math",
    topic: "Powers of ten",
    quiz_correct: 4,
    quiz_total: 5,
    flashcards_reviewed: 3,
    duration_minutes: 25,
    video_watch_pct: 90,
    visual_model_opened: null,
    simulator_engaged: true,
    is_on_schedule: true,
    parent_signed_off: true,
    answers: null,
    scratchpad_png: null,
    signed_off_at: "2026-11-21T09:00:00.000Z",
  };

  it("rehydrates simulator_engaged into the client attempt", () => {
    expect(rowToRehydratedAttempt(row).simulatorEngaged).toBe(true);
  });

  it("leaves it undefined for old rows and pre-migration selects", () => {
    expect(rowToRehydratedAttempt({ ...row, simulator_engaged: null }).simulatorEngaged).toBeUndefined();
    const { simulator_engaged: _dropped, ...legacy } = row;
    void _dropped;
    expect(rowToRehydratedAttempt(legacy).simulatorEngaged).toBeUndefined();
  });

  it("percentTrue ignores lessons with no simulator gate", () => {
    expect(percentTrue([true, false, undefined, null, true, true])).toBe(75);
    expect(percentTrue([undefined, null])).toBeNull();
  });
});
