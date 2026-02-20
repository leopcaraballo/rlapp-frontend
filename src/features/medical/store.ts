/**
 * Medical feature store
 */

import { create } from "zustand";

interface MedicalStoreState {
  selectedQueueId: string | null;
  setSelectedQueueId: (queueId: string | null) => void;

  currentPatientId: string | null;
  setCurrentPatientId: (patientId: string | null) => void;

  consultingRoomId: string;
  setConsultingRoomId: (roomId: string) => void;

  diagnosis: string;
  setDiagnosis: (diagnosis: string) => void;

  notes: string;
  setNotes: (notes: string) => void;
}

export const useMedicalStore = create<MedicalStoreState>((set) => ({
  selectedQueueId: null,
  setSelectedQueueId: (queueId) => set({ selectedQueueId: queueId }),

  currentPatientId: null,
  setCurrentPatientId: (patientId) => set({ currentPatientId: patientId }),

  consultingRoomId: "",
  setConsultingRoomId: (roomId) => set({ consultingRoomId: roomId }),

  diagnosis: "",
  setDiagnosis: (diagnosis) => set({ diagnosis }),

  notes: "",
  setNotes: (notes) => set({ notes }),
}));
