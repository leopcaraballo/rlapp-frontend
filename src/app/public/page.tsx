/**
 * Public hospital screen (single view, no submenu)
 */

"use client";

import { useMemo } from "react";
import { Card, LoadingSpinner } from "@/components/ui";
import {
  usePublicQueueMonitor,
  usePublicQueueState,
} from "@/features/public/hooks";

const DEFAULT_QUEUE_ID = "default-queue";

export default function PublicPage() {
  const queueState = usePublicQueueState(DEFAULT_QUEUE_ID);
  const queueMonitor = usePublicQueueMonitor(DEFAULT_QUEUE_ID);

  const currentPatient = queueState.data?.patients?.[0];

  const instruction = useMemo(() => {
    if (!currentPatient) {
      return {
        title: "Espere su llamado",
        detail: "Por favor permanezca en sala de espera.",
      };
    }

    if (currentPatient.priority === "High") {
      return {
        title: "Diríjase a Taquilla Preferencial",
        detail: "Presente su documento para priorizar su atención.",
      };
    }

    if ((currentPatient.estimatedWaitTime ?? 0) <= 3) {
      return {
        title: "Diríjase a Consultorio 1",
        detail: "Su turno está próximo. Pase de inmediato.",
      };
    }

    return {
      title: "Diríjase a Taquilla General",
      detail: "Complete validación de ingreso mientras espera su llamado.",
    };
  }, [currentPatient]);

  if (queueState.isLoading && queueMonitor.isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="text-white text-xl mt-6">
            Cargando pantalla pública...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-blue-950 p-6 md:p-10">
      <header className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Hospital RLAPP
        </h1>
        <p className="text-blue-100 text-xl mt-2">
          Pantalla informativa para pacientes
        </p>
      </header>

      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3 mb-8">
        <Card className="md:col-span-2 p-8 bg-linear-to-r from-green-600 to-green-700 border border-green-400">
          <p className="text-green-100 text-lg">Paciente en llamado</p>
          <p className="text-white text-5xl font-bold font-mono mt-2">
            {currentPatient?.patientId ?? "---"}
          </p>
          <p className="text-green-50 text-2xl mt-2">
            {currentPatient?.patientName ?? "Sin paciente en llamado"}
          </p>
        </Card>

        <Card className="p-8 bg-white bg-opacity-10 border border-white border-opacity-30">
          <p className="text-blue-100">Pacientes en espera</p>
          <p className="text-white text-5xl font-bold font-mono mt-2">
            {queueState.data?.currentSize ?? 0}
          </p>
          <p className="text-blue-200 mt-2">
            Promedio: {queueMonitor.data?.averageWaitTime ?? 0} min
          </p>
        </Card>
      </div>

      <Card className="max-w-6xl mx-auto p-8 bg-linear-to-r from-blue-700 to-blue-800 border border-blue-400">
        <p className="text-blue-200 text-lg">Instrucción actual</p>
        <p className="text-white text-3xl md:text-4xl font-bold mt-2">
          {instruction.title}
        </p>
        <p className="text-blue-100 text-xl mt-2">{instruction.detail}</p>
      </Card>
    </div>
  );
}
