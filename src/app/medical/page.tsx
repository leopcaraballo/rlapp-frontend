/**
 * Medical (Consultation) Dashboard
 */

"use client";

import { useState } from "react";
import {
  useClaimNext,
  useCompleteAttention,
  useNextTurn,
  useRecentHistory,
} from "@/features/medical/hooks";
import { useMedicalStore } from "@/features/medical/store";
import {
  Card,
  Button,
  Input,
  LoadingSpinner,
  ErrorDisplay,
} from "@/components/ui";
import Link from "next/link";

export default function MedicalPage() {
  const [queueId, setQueueId] = useState("default-queue");
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");

  const currentPatientId = useMedicalStore((s) => s.currentPatientId);
  const setCurrentPatientId = useMedicalStore((s) => s.setCurrentPatientId);

  const claimNext = useClaimNext();
  const completeAttention = useCompleteAttention();
  const nextTurn = useNextTurn(queueId);
  const recentHistory = useRecentHistory(queueId);

  const handleClaimNext = () => {
    claimNext.mutate({
      queueId,
      actor: "medical-user",
    });
  };

  const handleCompleteAttention = () => {
    if (!currentPatientId) return;

    completeAttention.mutate({
      queueId,
      patientId: currentPatientId,
      actor: "medical-user",
      diagnosis: diagnosis || undefined,
      notes: notes || undefined,
    });

    setDiagnosis("");
    setNotes("");
    setCurrentPatientId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:underline text-sm mb-2 block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">
            Medical Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Medical attention and consultation management
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="lg:col-span-1">
            <Card className="p-6 space-y-4">
              <h2 className="text-xl font-bold">Actions</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Queue ID
                </label>
                <Input
                  value={queueId}
                  onChange={(e) => setQueueId(e.target.value)}
                  placeholder="default-queue"
                />
              </div>

              {nextTurn.data?.patientId ? (
                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
                  <p className="font-semibold text-gray-900">Next Patient</p>
                  <p className="text-sm text-gray-600 mt-1">
                    {nextTurn.data.patientName || "Unknown"}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    ID: {nextTurn.data.patientId}
                  </p>
                </div>
              ) : (
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">No patient waiting</p>
                </div>
              )}

              <Button
                variant="primary"
                onClick={handleClaimNext}
                isLoading={claimNext.isPending}
                className="w-full"
              >
                👤 Claim Next Patient
              </Button>

              {currentPatientId && (
                <>
                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Complete Attention: {currentPatientId}
                    </p>
                    <Input
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      placeholder="Diagnosis (optional)"
                      className="mb-2"
                    />
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Notes (optional)"
                      rows={2}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                    />
                    <Button
                      variant="primary"
                      onClick={handleCompleteAttention}
                      isLoading={completeAttention.isPending}
                      className="w-full"
                    >
                      ✓ Complete Attention
                    </Button>
                  </div>
                </>
              )}
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Status */}
            {nextTurn.isLoading ? (
              <div className="flex items-center justify-center h-96">
                <LoadingSpinner size="lg" />
              </div>
            ) : nextTurn.isError ? (
              <ErrorDisplay
                message="Failed to load next turn"
                onRetry={() => nextTurn.refetch()}
              />
            ) : (
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Current Status</h2>

                {nextTurn.data ? (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-gray-600 text-sm">
                        Current Patient Status
                      </p>
                      <p className="text-lg font-semibold text-blue-600 mt-1">
                        {nextTurn.data.status}
                      </p>
                    </div>

                    {nextTurn.data.estimatedWaitTime && (
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm">
                          Estimated Wait Time
                        </p>
                        <p className="text-lg font-semibold text-yellow-600 mt-1">
                          {nextTurn.data.estimatedWaitTime} minutes
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    No queue data available
                  </p>
                )}
              </Card>
            )}

            {/* Recent History */}
            {recentHistory.data ? (
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Recent Attentions</h2>

                {recentHistory.data.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {recentHistory.data.map((record) => (
                      <Card
                        key={record.patientId}
                        className="p-3 border-l-4 border-green-500"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium">{record.patientName}</p>
                            <p className="text-xs text-gray-600 mt-1">
                              {record.consultationType} · {record.duration} min
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                              {record.status}
                            </span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    No completed attentions yet
                  </p>
                )}
              </Card>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
