import type { TimetableEntry } from "@/types/curriculum";

/** The weekly rhythm (7.5 hrs/week) — Term 4, 2026. */
export const WEEKLY_TIMETABLE: TimetableEntry[] = [
  {
    day: "Monday",
    subject: "english",
    durationMinutes: 60,
    focus: "English Writing - Grammar Mechanics & Sentence Architecture",
  },
  {
    day: "Tuesday",
    subject: "english",
    durationMinutes: 60,
    focus: "English Writing - Paragraph Structure (PEEL) & Argumentation",
  },
  {
    day: "Wednesday",
    subject: "maths",
    durationMinutes: 60,
    focus: "Maths - Core Concepts & SGK Vietnam Grade 6 Foundation",
  },
  {
    day: "Thursday",
    subject: "maths",
    durationMinutes: 60,
    focus: "Maths - Real-world Word Problems & Equations (NZ Curriculum)",
  },
  {
    day: "Friday",
    subject: "stem",
    durationMinutes: 90,
    focus: "Deep Maths & STEM - Advanced Problem Solving, Logic & Coding (Python)",
  },
  {
    day: "Saturday",
    subject: "english",
    durationMinutes: 60,
    focus: "English Writing - Extended Composition & Polishing",
  },
  {
    day: "Sunday",
    subject: "maths",
    durationMinutes: 60,
    focus: "Review & Prep - 30m Visual Math Wrap-up + 30m Critical Reading",
  },
];
