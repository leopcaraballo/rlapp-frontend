/**
 * Cashier feature store
 */

import { create } from "zustand";

interface CashierStoreState {
  selectedQueueId: string | null;
  setSelectedQueueId: (queueId: string | null) => void;

  currentPatientId: string | null;
  setCurrentPatientId: (patientId: string | null) => void;

  paymentReference: string;
  setPaymentReference: (reference: string) => void;

  reason: string;
  setReason: (reason: string) => void;
}

export const useCashierStore = create<CashierStoreState>((set) => ({
  selectedQueueId: null,
  setSelectedQueueId: (queueId) => set({ selectedQueueId: queueId }),

  currentPatientId: null,
  setCurrentPatientId: (patientId) => set({ currentPatientId: patientId }),

  paymentReference: "",
  setPaymentReference: (reference) => set({ paymentReference: reference }),

  reason: "",
  setReason: (reason) => set({ reason }),
}));
