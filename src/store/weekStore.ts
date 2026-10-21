import { create } from "zustand";

/**
 * Shared "which week is currently being viewed" state.
 *
 * Both the left Sidebar and the parent-facing CurriculumExplorer read from this store so that
 * clicking `<` / `>` in the WeekSelector immediately re-renders the sidebar's day list, and
 * clicking a day in the sidebar highlights the matching lesson in the main pane.
 *
 * The student session view (src/app/(app)/student/page.tsx) intentionally keeps its own local
 * week state so progression gating is unaffected by parent/admin browsing.
 */
interface WeekState {
  selectedWeek: number;
  /** The furthest week the current viewer is allowed to open (student gating vs. parent/admin). */
  maxWeek: number;
  /**
   * The currently highlighted day within the selected week, as a lowercase weekday name
   * ("monday".."friday"). `null` means "no specific day selected" — the explorer then shows the
   * whole-week bank view. Shared between the Sidebar and CurriculumExplorer so parent-mode
   * day clicks stay in-page instead of routing to /lesson/[id].
   */
  selectedDay: string | null;
  setSelectedWeek: (week: number) => void;
  setMaxWeek: (week: number) => void;
  setSelectedDay: (day: string | null) => void;
}

export const useWeekStore = create<WeekState>((set) => ({
  selectedWeek: 1,
  maxWeek: 10,
  selectedDay: null,
  setSelectedWeek: (week) => set({ selectedWeek: week }),
  setMaxWeek: (week) => set({ maxWeek: week }),
  setSelectedDay: (day) => set({ selectedDay: day }),
}));
