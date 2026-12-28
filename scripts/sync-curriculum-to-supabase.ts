#!/usr/bin/env npx tsx
/**
 * Syncs curriculum data from either:
 *   1. A private curriculum directory (`--dir ../crab-pulsar-curriculum/content/y4 --year 4`), OR
 *   2. The current local Year 7 dataset (`--source local-y7`)
 * into private Supabase tables (`curriculum_weeks`, `curriculum_lessons`).
 *
 * Usage:
 *   npx tsx scripts/sync-curriculum-to-supabase.ts --source local-y7 --dry-run
 *   npx tsx scripts/sync-curriculum-to-supabase.ts --source local-y7
 *   npx tsx scripts/sync-curriculum-to-supabase.ts --dir ../crab-pulsar-curriculum/content/y4 --year 4
 *
 * Requires env vars (when not --dry-run):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { LESSONS, WEEK_META } from "../src/data/curriculum";
import { parseYearLevel, type YearLevel } from "../src/lib/curriculumService";
import type { Lesson, WeekMeta } from "../src/types/curriculum";

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return undefined;
  return process.argv[idx + 1];
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

interface YearBundle {
  yearLevel: YearLevel;
  weeks: WeekMeta[];
  lessons: Lesson[];
}

function loadFromDirectory(dir: string, yearLevel: YearLevel): YearBundle {
  const absDir = path.resolve(dir);
  if (!fs.existsSync(absDir)) {
    throw new Error(`Directory not found: ${absDir}`);
  }
  const weeksPath = path.join(absDir, "weeks.json");
  const weeks: WeekMeta[] = fs.existsSync(weeksPath)
    ? (JSON.parse(fs.readFileSync(weeksPath, "utf-8")) as WeekMeta[])
    : [];

  const lessons: Lesson[] = [];
  for (const entry of fs.readdirSync(absDir)) {
    if (!entry.endsWith(".json") || entry === "weeks.json") continue;
    const raw = JSON.parse(fs.readFileSync(path.join(absDir, entry), "utf-8"));
    if (Array.isArray(raw)) {
      lessons.push(...(raw as Lesson[]));
    } else if (raw && typeof raw === "object" && "id" in raw) {
      lessons.push(raw as Lesson);
    }
  }
  return { yearLevel, weeks, lessons };
}

async function main() {
  const dryRun = hasFlag("--dry-run");
  const source = getArg("--source");
  const dir = getArg("--dir");
  const yearArg = getArg("--year");

  let bundle: YearBundle;
  if (source === "local-y7") {
    bundle = { yearLevel: 7, weeks: WEEK_META, lessons: LESSONS };
  } else if (dir) {
    const yearLevel = parseYearLevel(yearArg);
    bundle = loadFromDirectory(dir, yearLevel);
  } else {
    console.error("Specify either --source local-y7 or --dir <path> --year <4|5|6|7>");
    process.exit(1);
  }

  // Basic integrity check before writing
  const seenIds = new Set<string>();
  const seenSlots = new Set<string>();
  for (const l of bundle.lessons) {
    if (seenIds.has(l.id)) throw new Error(`Duplicate lesson id: ${l.id}`);
    seenIds.add(l.id);
    const slot = `${bundle.yearLevel}:${l.week}:${l.day}:${l.session ?? 1}`;
    if (seenSlots.has(slot)) throw new Error(`Duplicate timetable slot: ${slot}`);
    seenSlots.add(slot);
  }

  console.log(
    `[sync-curriculum] Year ${bundle.yearLevel}: ${bundle.weeks.length} weeks, ${bundle.lessons.length} lessons validated.`
  );

  if (dryRun) {
    console.log("[sync-curriculum] --dry-run enabled; skipping Supabase upsert.");
    return;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (bundle.weeks.length > 0) {
    const weekRows = bundle.weeks.map((w) => ({
      year_level: bundle.yearLevel,
      week: w.week,
      title: w.title,
      title_vi: w.titleVi ?? null,
      theme: w.theme,
      theme_vi: w.themeVi ?? null,
      published: true,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await supabase
      .from("curriculum_weeks")
      .upsert(weekRows, { onConflict: "year_level,week" });
    if (error) throw new Error(`Failed upserting curriculum_weeks: ${error.message}`);
  }

  // Batch lesson upserts in chunks of 25
  const lessonRows = bundle.lessons.map((l) => ({
    id: l.id,
    year_level: bundle.yearLevel,
    week: l.week,
    day: l.day,
    session: l.session ?? 1,
    subject: l.subject,
    status: l.status,
    published: true,
    payload: l,
    updated_at: new Date().toISOString(),
  }));

  for (let i = 0; i < lessonRows.length; i += 25) {
    const chunk = lessonRows.slice(i, i + 25);
    const { error } = await supabase
      .from("curriculum_lessons")
      .upsert(chunk, { onConflict: "id" });
    if (error) throw new Error(`Failed upserting curriculum_lessons chunk ${i}: ${error.message}`);
  }

  console.log(`[sync-curriculum] Successfully published Year ${bundle.yearLevel} to Supabase.`);
}

main().catch((err) => {
  console.error("[sync-curriculum] Error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
