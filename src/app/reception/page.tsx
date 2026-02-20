/**
 * Reception (Patient Check-in) Dashboard
 */

"use client";

import { useState } from "react";
import { useCheckInPatient, useQueueState } from "@/features/reception/hooks";
import { useReceptionStore } from "@/features/reception/store";
import { CheckInPatientSchema } from "@/lib/validators";
import {
  Card,
  Button,
  Input,
  Select,
  LoadingSpinner,
  ErrorDisplay,
} from "@/components/ui";
import { PRIORITY_LEVELS, CONSULTATION_TYPES } from "@/config/constants";
import Link from "next/link";

const DEFAULT_QUEUE_ID = "default-queue";

const createPatientId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");

  return `P-${timestamp}-${random}`;
};

export default function ReceptionPage() {
  const [patientId, setPatientId] = useState(createPatientId);
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const formData = useReceptionStore((s) => s.formData);
  const setFormData = useReceptionStore((s) => s.setFormData);
  const clearFormData = useReceptionStore((s) => s.clearFormData);

  const checkIn = useCheckInPatient();
  const queueState = useQueueState(DEFAULT_QUEUE_ID, {
    enabled: DEFAULT_QUEUE_ID.length > 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationErrors({});

    const validation = CheckInPatientSchema.safeParse({
      queueId: DEFAULT_QUEUE_ID,
      patientId,
      actor: "reception-user",
      ...formData,
    });

    if (!validation.success) {
      const errors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        errors[issue.path.join(".")] = issue.message;
      });
      setValidationErrors(errors);
      return;
    }

    checkIn.mutate(validation.data, {
      onSuccess: () => {
        setPatientId(createPatientId());
        clearFormData();
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              href="/"
              className="text-blue-600 hover:underline text-sm mb-2 block"
            >
              ← Back to Home
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">
              Reception Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Patient check-in and queue management
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">Check-in Patient</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Queue ID
                  </label>
                  <Input
                    value={DEFAULT_QUEUE_ID}
                    placeholder="default-queue"
                    readOnly
                  />
                  {validationErrors.queueId && (
                    <p className="text-red-600 text-sm mt-1">
                      {validationErrors.queueId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient ID *
                  </label>
                  <Input
                    value={patientId}
                    placeholder="Auto-generated"
                    readOnly
                    required
                  />
                  {validationErrors.patientId && (
                    <p className="text-red-600 text-sm mt-1">
                      {validationErrors.patientId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Name *
                  </label>
                  <Input
                    value={formData.patientName}
                    onChange={(e) =>
                      setFormData({ patientName: e.target.value })
                    }
                    placeholder="John Doe"
                    required
                  />
                  {validationErrors.patientName && (
                    <p className="text-red-600 text-sm mt-1">
                      {validationErrors.patientName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority *
                  </label>
                  <Select
                    value={formData.priority}
                    onChange={(e) => setFormData({ priority: e.target.value })}
                    required
                  >
                    {PRIORITY_LEVELS.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Consultation Type *
                  </label>
                  <Select
                    value={formData.consultationType}
                    onChange={(e) =>
                      setFormData({ consultationType: e.target.value })
                    }
                    required
                  >
                    {CONSULTATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Age
                  </label>
                  <Input
                    type="number"
                    value={formData.age || ""}
                    onChange={(e) =>
                      setFormData({
                        age: e.target.value
                          ? parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="Optional"
                  />
                </div>

                <div>
                  <label className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={formData.isPregnant || false}
                      onChange={(e) =>
                        setFormData({ isPregnant: e.target.checked })
                      }
                      className="rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Pregnant
                    </span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    value={formData.notes || ""}
                    onChange={(e) => setFormData({ notes: e.target.value })}
                    placeholder="Optional notes"
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  isLoading={checkIn.isPending}
                  className="w-full"
                >
                  Register Patient
                </Button>
              </form>
            </Card>
          </div>

          {/* Queue State */}
          <div className="lg:col-span-2">
            {queueState.isLoading ? (
              <div className="flex items-center justify-center h-96">
                <LoadingSpinner size="lg" />
              </div>
            ) : queueState.isError ? (
              <ErrorDisplay
                message="Failed to load queue state"
                onRetry={() => queueState.refetch()}
              />
            ) : queueState.data ? (
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4">Queue Status</h2>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-600 text-sm">Total Patients</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {queueState.data.currentSize}
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-600 text-sm">Capacity</p>
                    <p className="text-2xl font-bold text-green-600">
                      {queueState.data.capacity}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold mb-3">Patients in Queue</h3>
                  {queueState.data.patients.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {queueState.data.patients.map((patient) => (
                        <Card
                          key={patient.patientId}
                          className="p-3 border-l-4 border-blue-500"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">
                                {patient.patientName}
                              </p>
                              <p className="text-sm text-gray-600">
                                ID: {patient.patientId}
                              </p>
                            </div>
                            <div className="text-right">
                              <span
                                className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                                  patient.priority === "High"
                                    ? "bg-red-100 text-red-800"
                                    : patient.priority === "Medium"
                                      ? "bg-yellow-100 text-yellow-800"
                                      : "bg-green-100 text-green-800"
                                }`}
                              >
                                {patient.priority}
                              </span>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">
                      No patients in queue
                    </p>
                  )}
                </div>
              </Card>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
