import type { Lesson } from "@/types/curriculum";
import { sourcePairToLesson, validateSourceLesson } from "@/lib/sourceLesson";
import enJson from "./lessons/week5_saturday2_virtual_lab.en.json";
import viJson from "./lessons/week5_saturday2_virtual_lab.vi.json";

/**
 * Week 5 – Saturday, Session 2 (Module 5: Aerospace): "Virtual Lab: Balancing Oxygen, Water &
 * CO₂". Content comes from the EN/VI JSON pair in ./lessons (the source of truth); images live in
 * public/images/week5-saturday2/{en,vi} and the self-contained lab in
 * public/simulator/space_station_lab.html. This file only adds the scheduling slot, which
 * replaces the earlier "Virtual Lab: Designing a Mars Rover" lesson in curriculum_modules_5_7.ts.
 */
export const LIFE_SUPPORT_EN = validateSourceLesson(enJson, "week5_saturday2_virtual_lab.en.json");
export const LIFE_SUPPORT_VI = validateSourceLesson(viJson, "week5_saturday2_virtual_lab.vi.json");

export const LIFE_SUPPORT_LAB_LESSON: Lesson = sourcePairToLesson(LIFE_SUPPORT_EN, LIFE_SUPPORT_VI, {
  id: "w5-sat-s2-life-support-lab",
  status: "ready",
  week: 5,
  day: "Saturday",
  weekLabel: "Week 5 · Term 4",
  date: "2026-11-07",
  subject: "stem",
  // No embedded video: the curated videos are optional and shown as cards (see MediaLinks).
  video: { title: "", videoUrlEn: "", videoUrlVi: "", durationMinutes: 0 },
  breakMinutes: 5,
  session: 2,
  role: "lab",
  roleVi: "Phòng thí nghiệm ảo",
  moduleName: "Module 5: Aerospace & Universe Engineering",
  topic: "Chủ đề 2: Kỹ thuật thiết kế tàu vũ trụ & Robot thăm dò",
  subjectLabel: "STEM Science – Aerospace, Space Weather & Energy",
});
