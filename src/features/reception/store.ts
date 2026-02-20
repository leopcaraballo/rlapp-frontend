/**
 * Reception feature store (UI state)
 */

import { create } from "zustand";

interface ReceptionStoreState {
  selectedQueueId: string | null;
  setSelectedQueueId: (queueId: string | null) => void;

  formData: {
    patientName: string;
    priority: string;
    consultationType: string;
    age?: number;
    isPregnant?: boolean;
    notes?: string;
  };

  setFormData: (data: Partial<ReceptionStoreState["formData"]>) => void;
  clearFormData: () => void;
}

const INITIAL_FORM_DATA = {
  patientName: "",
  priority: "Medium",
  consultationType: "General",
  age: undefined,
  isPregnant: false,
  notes: "",
};

export const useReceptionStore = create<ReceptionStoreState>((set) => ({
  selectedQueueId: null,
  setSelectedQueueId: (queueId) => set({ selectedQueueId: queueId }),

  formData: INITIAL_FORM_DATA,
  setFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  clearFormData: () => set({ formData: INITIAL_FORM_DATA }),
}));
