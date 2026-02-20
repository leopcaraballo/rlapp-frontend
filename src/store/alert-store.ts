/**
 * Zustand store for alerts/notifications
 */

import { create } from "zustand";

export interface Alert {
  id: string;
  type: "success" | "error" | "info" | "warning";
  message: string;
  duration?: number;
}

interface AlertStoreState {
  alerts: Alert[];
  addAlert: (alert: Omit<Alert, "id">) => string;
  removeAlert: (id: string) => void;
  clearAlerts: () => void;
}

export const useAlertStore = create<AlertStoreState>((set) => ({
  alerts: [],

  addAlert: (alert) => {
    const id = Math.random().toString(36).substring(7);
    const fullAlert = { ...alert, id };

    set((state) => ({
      alerts: [...state.alerts, fullAlert],
    }));

    // Auto-remove after duration
    if (alert.duration) {
      setTimeout(() => {
        set((state) => ({
          alerts: state.alerts.filter((a) => a.id !== id),
        }));
      }, alert.duration);
    }

    return id;
  },

  removeAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== id),
    }));
  },

  clearAlerts: () => {
    set({ alerts: [] });
  },
}));
