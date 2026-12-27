import type { ClassroomSummaryRes } from '@/api/generated';
import { create } from 'zustand';

type ClassroomStore = {
  currentClassroom: ClassroomSummaryRes | null;
  setCurrentClassroom: (classroom: ClassroomSummaryRes) => void;
};

export const useClassroomStore = create<ClassroomStore>((set) => ({
  currentClassroom: null,
  setCurrentClassroom: (classroom: ClassroomSummaryRes) => set({ currentClassroom: classroom }),
}));
