/**
 * Cashier (Payment Processing) Dashboard
 */

"use client";

import { useState } from "react";
import {
  useCallNext,
  useValidatePayment,
  useNextTurn,
} from "@/features/cashier/hooks";
import { useCashierStore } from "@/features/cashier/store";
import {
  Card,
  Button,
  Input,
  LoadingSpinner,
  ErrorDisplay,
} from "@/components/ui";
import Link from "next/link";

export default function CashierPage() {
  const [queueId, setQueueId] = useState("default-queue");
  const [paymentReference, setPaymentReference] = useState("");

  const currentPatientId = useCashierStore((s) => s.currentPatientId);
  const setCurrentPatientId = useCashierStore((s) => s.setCurrentPatientId);

  const callNext = useCallNext();
  const validatePayment = useValidatePayment();
  const nextTurn = useNextTurn(queueId);

  const handleCallNext = () => {
    callNext.mutate({
      queueId,
      actor: "cashier-user",
    });
  };

  const handleValidatePayment = (patientId: string) => {
    validatePayment.mutate({
      queueId,
      patientId,
      actor: "cashier-user",
      paymentReference: paymentReference || undefined,
    });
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
            Cashier Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Payment validation and processing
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
                onClick={handleCallNext}
                isLoading={callNext.isPending}
                className="w-full"
              >
                🔔 Call Next Patient
              </Button>

              {currentPatientId && (
                <>
                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Process Payment for: {currentPatientId}
                    </p>
                    <Input
                      value={paymentReference}
                      onChange={(e) => setPaymentReference(e.target.value)}
                      placeholder="Payment Reference"
                      className="mb-3"
                    />
                    <Button
                      variant="primary"
                      onClick={() => handleValidatePayment(currentPatientId)}
                      isLoading={validatePayment.isPending}
                      className="w-full"
                    >
                      ✓ Validate Payment
                    </Button>
                  </div>
                </>
              )}
            </Card>
          </div>

          {/* Queue Status */}
          <div className="lg:col-span-2">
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
                        Next Patient Status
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

                    <div className="bg-white border border-gray-200 p-4 rounded-lg">
                      <h3 className="font-bold mb-2">Patient Details</h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Patient ID:</dt>
                          <dd className="font-medium">
                            {nextTurn.data.patientId || "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Patient Name:</dt>
                          <dd className="font-medium">
                            {nextTurn.data.patientName || "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-gray-600">Position:</dt>
                          <dd className="font-medium">
                            {nextTurn.data.position || "—"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    No queue data available
                  </p>
                )}
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
