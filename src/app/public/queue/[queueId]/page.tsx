/**
 * Public Queue Status Display
 * Waiting Room Screen - Large format display for patients
 */

"use client";

import { useState, useEffect } from "react";
import {
  usePublicQueueState,
  usePublicQueueMonitor,
} from "@/features/public/hooks";
import { Card, LoadingSpinner, Badge } from "@/components/ui";
import { formatTime } from "@/lib/ui-utils";

interface PublicQueuePageProps {
  params: {
    queueId: string;
  };
}

export default function PublicQueuePage({ params }: PublicQueuePageProps) {
  const { queueId } = params;
  const [currentTime, setCurrentTime] = useState<string>("");

  const queueState = usePublicQueueState(queueId);
  const queueMonitor = usePublicQueueMonitor(queueId);

  // Update current time every second
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString("es-ES"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (queueState.isLoading && queueMonitor.isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-blue-950 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="text-white text-xl mt-6">Cargando información...</p>
        </div>
      </div>
    );
  }

  const data = queueState.data;
  const monitor = queueMonitor.data;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-900 via-blue-800 to-blue-950 p-8">
      {/* Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-6xl font-bold text-white mb-2">ESTADO DE COLA</h1>
          <p className="text-2xl text-blue-100">{queueId}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-mono text-white font-bold">
            {currentTime}
          </p>
          <p className="text-lg text-blue-100 mt-2">
            {new Date().toLocaleDateString("es-ES")}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {/* Current patient */}
        <div className="col-span-2 row-span-2">
          <Card className="h-full p-8 bg-linear-to-br from-green-600 to-green-700 border-2 border-green-400 shadow-2xl">
            <p className="text-green-100 text-lg font-semibold uppercase">
              Atendiendo
            </p>
            {data?.patients?.[0] ? (
              <div className="my-6">
                <p className="text-green-50 text-5xl font-bold font-mono mb-4">
                  {data.patients[0].patientId}
                </p>
                <p className="text-green-100 text-2xl mb-2">
                  {data.patients[0].patientName}
                </p>
                <p className="text-green-200 text-lg">
                  {data.patients[0].consultationType}
                </p>
              </div>
            ) : (
              <div className="my-6">
                <p className="text-green-50 text-5xl font-bold font-mono mb-4">
                  ---
                </p>
                <p className="text-green-200 text-xl">Sin pacientes</p>
              </div>
            )}
          </Card>
        </div>

        {/* En espera */}
        <Card className="p-6 bg-linear-to-br from-purple-600 to-purple-700 border-2 border-purple-400 shadow-xl">
          <p className="text-purple-100 text-sm font-semibold uppercase">
            En Espera
          </p>
          <p className="text-white text-5xl font-bold font-mono mt-3">
            {data?.currentSize || 0}
          </p>
          <p className="text-purple-200 text-xs mt-2">en cola</p>
        </Card>

        {/* Tiempo promedio */}
        <Card className="p-6 bg-linear-to-br from-orange-600 to-orange-700 border-2 border-orange-400 shadow-xl">
          <p className="text-orange-100 text-sm font-semibold uppercase">
            Tiempo
          </p>
          <p className="text-white text-5xl font-bold font-mono mt-3">
            {monitor?.averageWaitTime || 0}
          </p>
          <p className="text-orange-200 text-xs mt-2">minutos</p>
        </Card>

        {/* Ocupación */}
        <Card className="p-6 bg-linear-to-br from-cyan-600 to-cyan-700 border-2 border-cyan-400 shadow-xl">
          <p className="text-cyan-100 text-sm font-semibold uppercase">
            Ocupación
          </p>
          <p className="text-white text-5xl font-bold font-mono mt-3">
            {monitor ? Math.round(monitor.occupancyRate * 100) : 0}%
          </p>
          <p className="text-cyan-200 text-xs mt-2">capacidad</p>
        </Card>
      </div>

      {/* Patients list */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">
          Próximos a Atender
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {data?.patients && data.patients.length > 0 ? (
            data.patients.slice(0, 8).map((patient, idx) => (
              <Card
                key={patient.patientId}
                className="p-4 bg-white bg-opacity-10 border border-white border-opacity-30"
              >
                <Badge
                  variant={idx === 0 ? "success" : idx < 3 ? "info" : "default"}
                >
                  {idx === 0 ? "Siguiente" : `Pos. ${idx + 1}`}
                </Badge>
                <p className="text-white font-mono font-bold text-lg mt-2 mb-2">
                  {patient.patientId}
                </p>
                <p className="text-blue-100 text-sm truncate">
                  {patient.patientName}
                </p>
                <p className="text-blue-200 text-xs">
                  {patient.consultationType}
                </p>
              </Card>
            ))
          ) : (
            <Card className="p-6 col-span-4 bg-white bg-opacity-5">
              <p className="text-blue-200 text-center">
                No hay pacientes en espera
              </p>
            </Card>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-blue-200 text-sm border-t border-blue-400 border-opacity-30 pt-6">
        <p>
          Actualización en tiempo real •{" "}
          {queueState.dataUpdatedAt
            ? formatTime(new Date(queueState.dataUpdatedAt))
            : "---"}
        </p>
      </div>
    </div>
  );
}
