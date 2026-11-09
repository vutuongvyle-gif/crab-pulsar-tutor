import type { Lesson } from "@/types/curriculum";
import { sourcePairToLesson, validateSourceLesson } from "@/lib/sourceLesson";
import enJson from "./lessons/week5_friday2_heat_shields.en.json";
import viJson from "./lessons/week5_friday2_heat_shields.vi.json";

/**
 * Week 5 – Friday, Lesson 2 (Module 5: Aerospace): "Heat-Resistant Materials & Spacecraft Heat
 * Shields". Content comes from the EN/VI JSON pair in ./lessons (the source of truth; images live
 * in public/images/week5-friday2/{en,vi}). This file only adds the scheduling slot, which keeps the
 * id and simulator of the lesson it replaced in curriculum_modules_5_7.ts.
 */
export const HEAT_SHIELD_EN = validateSourceLesson(enJson, "week5_friday2_heat_shields.en.json");
export const HEAT_SHIELD_VI = validateSourceLesson(viJson, "week5_friday2_heat_shields.vi.json");

export const HEAT_SHIELD_LESSON: Lesson = sourcePairToLesson(HEAT_SHIELD_EN, HEAT_SHIELD_VI, {
  id: "w5-fri-s2-heat-shield-materials",
  status: "ready",
  week: 5,
  day: "Friday",
  weekLabel: "Week 5 · Term 4",
  date: "2026-11-06",
  subject: "stem",
  // No embedded video: the three curated videos are optional and shown as cards (see MediaLinks).
  video: { title: "", videoUrlEn: "", videoUrlVi: "", durationMinutes: 0 },
  breakMinutes: 5,
  session: 2,
  role: "concept",
  roleVi: "Khám phá khái niệm",
  moduleName: "Module 5: Aerospace & Universe Engineering",
  topic: "Chủ đề 2: Kỹ thuật thiết kế tàu vũ trụ & Robot thăm dò",
  subjectLabel: "STEM Science – Aerospace, Space Weather & Energy",
  simulator: {
    kind: "external",
    name: "Energy Forms and Changes",
    platform: "PhET",
    url: "https://phet.colorado.edu/en/simulations/energy-forms-and-changes",
    verified: true,
    tasks: [
      "Tab Intro: đặt khối sắt và khối gạch lên bếp nóng.",
      "Quan sát khối nào nóng lên nhanh hơn (dẫn nhiệt tốt hơn).",
      "Thảo luận: vật liệu nào hợp làm tấm chắn nhiệt hơn?",
    ],
    urlVi: "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=vi",
    note: "Kiểm tra bản dịch tiếng Việt; nếu chưa có, giao diện sẽ hiện tiếng Anh.",
  },
});
