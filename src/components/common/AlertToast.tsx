/**
 * Alert Toast Component
 */

"use client";

import { Fragment } from "react";
import { useAlertStore } from "@/store/alert-store";

export function AlertToast() {
  const { alerts, removeAlert } = useAlertStore();

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {alerts.map((alert) => (
        <Fragment key={alert.id}>
          <div
            className={`px-4 py-3 rounded-lg text-white font-medium shadow-lg animate-in fade-in slide-in-from-bottom-4 ${
              alert.type === "success"
                ? "bg-green-600"
                : alert.type === "error"
                  ? "bg-red-600"
                  : alert.type === "warning"
                    ? "bg-yellow-600"
                    : "bg-blue-600"
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{alert.message}</span>
              <button
                onClick={() => removeAlert(alert.id)}
                className="ml-4 font-bold hover:opacity-75"
              >
                ✕
              </button>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}
