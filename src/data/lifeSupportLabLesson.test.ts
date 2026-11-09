import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { sourceLessonErrors, sourcePairErrors, validateSourceLesson } from "@/lib/sourceLesson";
import { localizeLesson } from "@/lib/localizeLesson";
import { virtualLabUrl } from "@/lib/virtualLab";
import { LESSONS } from "./curriculum";
import { LIFE_SUPPORT_LAB_LESSON } from "./lifeSupportLabLesson";
import type { SourceLesson } from "@/types/sourceLesson";

const ROOT = process.cwd();
const read = (lang: "en" | "vi"): unknown =>
  JSON.parse(readFileSync(path.join(ROOT, `src/data/lessons/week5_saturday2_virtual_lab.${lang}.json`), "utf-8"));
const en = validateSourceLesson(read("en"), "en");
const vi = validateSourceLesson(read("vi"), "vi");
const publicFile = (urlPath: string) => path.join(ROOT, "public", urlPath.split("?")[0]);

describe("Week 5 Saturday Session 2 — life-support virtual lab JSON", () => {
  it("(a) both files are strict JSON that validate against the source lesson types", () => {
    expect(sourceLessonErrors(read("en"))).toEqual([]);
    expect(sourceLessonErrors(read("vi"))).toEqual([]);
    expect(en.virtual_lab?.missions).toHaveLength(4);
    expect(en.teacher_resources).toHaveLength(2);
  });

  it("(b) EN and VI share ids, counts (3 + 10) and the correct option per question", () => {
    expect(en.concept_checks).toHaveLength(3);
    expect(en.practice_questions).toHaveLength(10);
    expect(vi.practice_questions.map((q) => q.id)).toEqual(en.practice_questions.map((q) => q.id));
    expect(sourcePairErrors(en, vi)).toEqual([]);
  });

  it("(c) every referenced image exists on disk in the matching language folder", () => {
    for (const lesson of [en, vi] as SourceLesson[]) {
      const images = [
        ...lesson.visual_model.images,
        ...lesson.concept_checks.map((c) => c.image),
        ...lesson.practice_questions.map((q) => q.image),
      ];
      for (const img of images) {
        expect(img.file).toMatch(new RegExp(`^/images/week5-saturday2/${lesson.language}/[a-z_]+\\.svg$`));
        expect(existsSync(publicFile(img.file)), img.file).toBe(true);
        expect(img.alt.trim().length, img.file).toBeGreaterThan(0);
      }
    }
  });

  it("(d) every correct_answer exactly matches one of its options", () => {
    for (const lesson of [en, vi]) {
      for (const q of [...lesson.concept_checks, ...lesson.practice_questions]) {
        if (!("options" in q)) continue;
        expect(q.options.filter((o) => o === q.correct_answer), `${lesson.language}/${q.id}`).toHaveLength(1);
      }
    }
  });

  it("(e) the simulator exists and the iframe src resolves in both languages", () => {
    const lab = LIFE_SUPPORT_LAB_LESSON.virtualLab!;
    expect(virtualLabUrl(lab, "en")).toBe("/simulator/space_station_lab.html?lang=en");
    expect(virtualLabUrl(lab, "vi")).toBe("/simulator/space_station_lab.html?lang=vi");
    expect(existsSync(publicFile(virtualLabUrl(lab, "vi")))).toBe(true);
    const html = readFileSync(publicFile(lab.src), "utf-8");
    expect(html).toContain('get("lang")');
    // Self-contained: no external scripts, stylesheets or network calls.
    expect(html).not.toMatch(/<script[^>]+src=|<link[^>]+href=|fetch\(|XMLHttpRequest/);
  });
});

describe("Week 5 Saturday Session 2 — the lab's mission answers hold in its own model", () => {
  // Runs the simulator's own simulate() (our committed asset) in a sandbox — no DOM.
  const html = readFileSync(path.join(ROOT, "public/simulator/space_station_lab.html"), "utf-8");
  const code = html.slice(html.indexOf("const DAYS"), html.indexOf("window.simulate = simulate;"));
  const ctx: { simulate?: (p: object) => { o: number[]; wa: number[]; co: number[]; o2Out: number | null; wOut: number | null; cDanger: number | null } } = {};
  vm.runInNewContext(`${code}\nthis.simulate = simulate;`, ctx);
  const sim = ctx.simulate!;
  const base = { crew: 4, rec: 90, gen: 3.2, scrub: 4, reserve: 5, event: 0 };

  it("M1: 3.2 kg/day keeps oxygen steady for 4 astronauts", () => {
    const r = sim(base);
    // Flat until the supply ship tops it up on day 30, and never below the start (the lab's "Stable").
    expect(r.o[29]).toBeCloseTo(r.o[0], 6);
    expect(Math.min(...r.o)).toBeCloseTo(r.o[0], 6);
    // 3.1 kg/day is not enough: the stock falls.
    expect(sim({ ...base, gen: 3.1 }).o[29]).toBeLessThan(r.o[0]);
  });

  it("M2: about 83% is the lowest recycling rate that keeps water all 60 days", () => {
    const lowest = Array.from({ length: 99 }, (_, rec) => rec).find((rec) => sim({ ...base, rec }).wOut === null);
    expect(lowest).toBe(83);
  });

  it("M3: a 20-day reserve is the smallest that lasts until the ship on day 30", () => {
    const smallest = Array.from({ length: 31 }, (_, reserve) => reserve).find((reserve) => {
      const r = sim({ ...base, event: 1, reserve });
      return r.o2Out === null || r.o2Out > 30;
    });
    expect(smallest).toBe(20);
  });

  it("M4: 7 astronauts are stable with generator 5.6 and scrubber 7.0", () => {
    const r = sim({ ...base, crew: 7, gen: 5.6, scrub: 7.0 });
    expect(r.o2Out).toBeNull();
    expect(r.cDanger).toBeNull();
    expect(r.co[60]).toBeLessThanOrEqual(0.05);
    expect(r.o[60]).toBeGreaterThanOrEqual(r.o[0] - 0.05);
  });
});

describe("Week 5 Saturday Session 2 — app lesson", () => {
  it("fills the Week 5 Saturday session-2 slot exactly once", () => {
    const slot = LESSONS.filter((l) => l.week === 5 && l.day === "Saturday" && l.session === 2);
    expect(slot.map((l) => l.id)).toEqual([LIFE_SUPPORT_LAB_LESSON.id]);
  });

  it("swaps text, images and lab missions to Vietnamese with the same ids", () => {
    const viLesson = localizeLesson(LIFE_SUPPORT_LAB_LESSON, "vi");
    expect(viLesson.title).toBe(vi.topic_name);
    expect(viLesson.visualModel?.description).toBe(vi.visual_model.text);
    expect(viLesson.visualModel?.images?.every((img) => img.src.includes("/vi/"))).toBe(true);
    expect(viLesson.virtualLab?.missions.map((m) => m.task)).toEqual(vi.virtual_lab!.missions.map((m) => m.task));
    if (viLesson.practice.kind !== "textbook") throw new Error("expected textbook practice");
    expect(viLesson.practice.items.map((i) => i.id)).toEqual(en.practice_questions.map((q) => q.id));
  });

  it("never invents timestamps: only the chapter-verified range is set", () => {
    expect(LIFE_SUPPORT_LAB_LESSON.media?.map((m) => m.timestampRange)).toEqual([undefined, "03:52 - 05:08", undefined]);
  });
});
