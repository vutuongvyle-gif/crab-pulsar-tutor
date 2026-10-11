"use client";

import { create } from "zustand";

interface ParentViewState {
  /** Which student the Parent/Teacher Portal's dropdown currently has selected — read by the
   *  layout's Sidebar (a sibling of the parent-dashboard page, not a child) so it can show that
   *  student's lesson completion ticks instead of the logged-in student's own. */
  selectedStudentId: string | null;
  setSelectedStudentId: (id: string | null) => void;
}

export const useParentViewStore = create<ParentViewState>((set) => ({
  selectedStudentId: null,
  setSelectedStudentId: (id) => set({ selectedStudentId: id }),
}));
