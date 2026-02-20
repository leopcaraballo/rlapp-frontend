# RLAPP Frontend — UI Domain Model

**Especificación de DTOs, Value Objects, ViewModels y mappers entre API y UI.**

**Audiencia:** Frontend Developers, Architects
**Duración de lectura:** 20 minutos

---

## 📊 Arquitectura de Datos

```
Backend (Domain)
       ↓ Serializa
   [JSON: DTO]
       ↓ HTTP
   Frontend recv
       ↓ Mapea
Frontend Domain Model
       ↓ Transforma
ViewModel (para UI)
       ↓ Renderiza
   Component   UI
```

---

## 1️⃣ DTOs (Data Transfer Objects) - Del Backend

Son los datos que vienen del backend en HTTP responses.

### PatientDTO

```typescript
// lib/api/types.ts

/**
 * DTO del servidor - Estructura JSON que viene de API
 * NO manipular directamente en componentes
 */
export interface PatientDTO {
  patientId: string;           // "PAT-001"
  patientName: string;         // "Juan Pérez"
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  consultationType: string;    // "General"
  checkInTime: string;         // "2026-02-20T14:00:00Z"
  status: string;              // "EnEsperaTaquilla"
  queuePosition: number;       // Orden en cola: 1, 2, 3...
  notes?: string;              // "Dolor de cabeza"
  currentCashierAttempt?: number;
  medicalStationId?: string;   // "CONSULT-01"
}

/**
 * DTO Respuesta del servidor
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  correlationId: string;
  eventCount?: number;
}

/**
 * DTO Error del servidor
 */
export interface ApiErrorDTO {
  error: string;               // e.g., "DomainViolation"
  message: string;             // Descripción legible
  correlationId: string;
  details?: Record<string, unknown>;
}
```

---

## 2️⃣ Domain Models - Frontend

Versión enriquecida y transformada del DTO para uso en lógica.

### Patient (Domain Model)

```typescript
// lib/domain/models.ts

/**
 * Modelo de dominio frontend para Paciente
 * Enriquecido con:
 * - Tipos más específicos que DTO
 * - Métodos helper
 * - Computed properties
 */
export interface Patient {
  // Identity
  id: string;                // "PAT-001"

  // State
  name: string;              // "Juan Pérez"
  priority: Priority;        // 'high' | 'medium' | 'low' | 'urgent'
  consultationType: string;  // "General"
  notes?: string;

  // Timestamps (Date objects, no strings)
  checkInTime: Date;         // new Date("2026-02-20T14:00:00Z")

  // Derived
  status: PatientStatus;     // 'waiting-cashier' | 'in-cashier' | etc.
  queuePosition: number;     // 1, 2, 3, ...
  waitDurationMinutes: number; // Computed: now - checkInTime

  // Attempt tracking
  cashierAttempts: number;   // 0, 1, 2, 3...
  medicalStation?: string;   // "CONSULT-01"
}

// Value Objects del Domain
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type PatientStatus =
  | 'waiting-cashier'          // EnEsperaTaquilla
  | 'in-cashier'               // EnTaquilla
  | 'payment-pending'          // PagoPendiente
  | 'payment-validated'        // PagoValidado
  | 'waiting-consultation'     // EnEsperaConsulta
  | 'called-consultation'      // LlamadoConsulta
  | 'in-consultation'          // EnConsulta
  | 'completed'                // Finalizado
  | 'absent-cashier'           // AusenteTaquilla
  | 'absent-consultation'      // AusenteConsulta
  | 'cancelled-payment'        // CanceladoPorPago
  | 'cancelled-absent';        // CanceladoPorAusencia
```

### Queue (Domain Model)

```typescript
/**
 * Modelo de dominio para una cola de espera
 */
export interface Queue {
  // Identity
  id: string;                // "QUEUE-01"
  name: string;              // "Reception Area A"

  // State
  maxCapacity: number;       // 50
  currentCount: number;      // 12
  patients: Patient[];       // Ordenado por posición

  // Operational
  activeConsultingRooms: string[];  // ["CONSULT-01", "CONSULT-03"]

  // Derived
  availableCapacity: number; // maxCapacity - currentCount
  isAtCapacity: boolean;     // currentCount >= maxCapacity
  averageWaitMinutes: number;

  // Timestamps
  projectedAt: Date;         // Cuándo se actualizó
}
```

---

## 3️⃣ MapPers (DTO ↔ Domain)

Transformaciones bidireccionales.

### Recibir del Backend (DTO → Domain)

```typescript
// lib/domain/mappers.ts

/**
 * Transforma DTO del backend a Domain Model frontend
 */
export function mapPatientDTOToModel(dto: PatientDTO, now: Date = new Date()): Patient {
  return {
    id: dto.patientId,
    name: dto.patientName,

    // Mapear priority a formato frontend
    priority: mapPriorityDTOToModel(dto.priority),

    consultationType: dto.consultationType,
    notes: dto.notes,

    // Convertir string a Date
    checkInTime: new Date(dto.checkInTime),

    // Mapear status
    status: mapStatusDTOToModel(dto.status),
    queuePosition: dto.queuePosition,

    // Computed: duración en minutos
    waitDurationMinutes: calculateWaitDuration(
      new Date(dto.checkInTime),
      now
    ),

    cashierAttempts: dto.currentCashierAttempt ?? 0,
    medicalStation: dto.medicalStationId,
  };
}

function mapPriorityDTOToModel(
  dtoValue: 'Low' | 'Medium' | 'High' | 'Urgent'
): Priority {
  const mapping: Record<string, Priority> = {
    'Low': 'low',
    'Medium': 'medium',
    'High': 'high',
    'Urgent': 'urgent',
  };
  return mapping[dtoValue] || 'low';
}

function mapStatusDTOToModel(dtoStatus: string): PatientStatus {
  const mapping: Record<string, PatientStatus> = {
    'Registrado': 'waiting-cashier',
    'EnEsperaTaquilla': 'waiting-cashier',
    'EnTaquilla': 'in-cashier',
    'PagoPendiente': 'payment-pending',
    'PagoValidado': 'payment-validated',
    'EnEsperaConsulta': 'waiting-consultation',
    'LlamadoConsulta': 'called-consultation',
    'EnConsulta': 'in-consultation',
    'Finalizado': 'completed',
    'AusenteTaquilla': 'absent-cashier',
    'AusenteConsulta': 'absent-consultation',
    'CanceladoPorPago': 'cancelled-payment',
    'CanceladoPorAusencia': 'cancelled-absent',
  };

  return mapping[dtoStatus] || 'waiting-cashier';
}

function calculateWaitDuration(checkInTime: Date, currentTime: Date): number {
  const diffMs = currentTime.getTime() - checkInTime.getTime();
  return Math.floor(diffMs / (1000 * 60)); // convertir a minutos
}

/**
 * Transforma Domain Model a DTO para enviar al backend
 */
export function mapPatientModelToDTO(model: Patient): Partial<PatientDTO> {
  return {
    patientId: model.id,
    patientName: model.name,
    priority: mapPriorityModelToDTO(model.priority),
    consultationType: model.consultationType,
    notes: model.notes,
    checkInTime: model.checkInTime.toISOString(),
    status: mapStatusModelToDTO(model.status),
  };
}

function mapPriorityModelToDTO(priority: Priority): string {
  const mapping: Record<Priority, string> = {
    'low': 'Low',
    'medium': 'Medium',
    'high': 'High',
    'urgent': 'Urgent',
  };
  return mapping[priority];
}

function mapStatusModelToDTO(status: PatientStatus): string {
  const mapping: Record<PatientStatus, string> = {
    'waiting-cashier': 'EnEsperaTaquilla',
    'in-cashier': 'EnTaquilla',
    'payment-pending': 'PagoPendiente',
    'payment-validated': 'PagoValidado',
    'waiting-consultation': 'EnEsperaConsulta',
    'called-consultation': 'LlamadoConsulta',
    'in-consultation': 'EnConsulta',
    'completed': 'Finalizado',
    'absent-cashier': 'AusenteTaquilla',
    'absent-consultation': 'AusenteConsulta',
    'cancelled-payment': 'CanceladoPorPago',
    'cancelled-absent': 'CanceladoPorAusencia',
  };
  return mapping[status];
}

/**
 * Mapear respuesta de API a lista de Patients
 */
export function mapQueueDTOToModel(queueData: any): Queue {
  return {
    id: queueData.queueId,
    name: queueData.queueName,
    maxCapacity: queueData.maxCapacity,
    currentCount: queueData.currentCount,

    // Mapear cada paciente
    patients: (queueData.patients || []).map((patientDTO: PatientDTO) =>
      mapPatientDTOToModel(patientDTO)
    ),

    activeConsultingRooms: queueData.activeConsultingRooms || [],

    availableCapacity: queueData.maxCapacity - queueData.currentCount,
    isAtCapacity: queueData.currentCount >= queueData.maxCapacity,

    averageWaitMinutes: calculateAverageWait(
      (queueData.patients || []).map((p: PatientDTO) =>
        new Date(p.checkInTime)
      )
    ),

    projectedAt: new Date(queueData.projectedAt),
  };
}

function calculateAverageWait(checkInTimes: Date[]): number {
  if (checkInTimes.length === 0) return 0;

  const now = new Date();
  const durations = checkInTimes.map((time) =>
    calculateWaitDuration(time, now)
  );

  const sum = durations.reduce((a, b) => a + b, 0);
  return Math.floor(sum / durations.length);
}
```

---

## 4️⃣ ViewModels (Para UI)

Datos adaptados específicamente para cada vista.

### ReceptionDashboardViewModel

```typescript
// lib/domain/viewModels.ts

/**
 * ViewModel para Dashboard de Recepción
 * Contiene solo datos que la UI necesita
 */
export interface ReceptionDashboardViewModel {
  // Queue Info
  queueLength: number;
  maxCapacity: number;
  utilizationPercent: number;
  isNearCapacity: boolean;  // Computed: > 80%

  // Patche Summary
  patientJustAdded?: {
    name: string;
    turnoNumber: number;
    autoAssignedPriority: Priority;
  };

  // UI State
 isLoading: boolean;
  error?: string;
  lastUpdated: Date;
}

/**
 * Crear ViewModel a partir de Domain Model
 */
export function createReceptionDashboardViewModel(
  queue: Queue,
  lastPatientAdded?: Patient,
  isLoading = false,
  error?: string
): ReceptionDashboardViewModel {
  const utilizationPercent = Math.floor(
    (queue.currentCount / queue.maxCapacity) * 100
  );

  return {
    queueLength: queue.currentCount,
    maxCapacity: queue.maxCapacity,
    utilizationPercent,
    isNearCapacity: utilizationPercent > 80,

    patientJustAdded: lastPatientAdded ? {
      name: lastPatientAdded.name,
      turnoNumber: lastPatientAdded.queuePosition,
      autoAssignedPriority: lastPatientAdded.priority,
    } : undefined,

    isLoading,
    error,
    lastUpdated: new Date(),
  };
}
```

### CashierNextPatientViewModel

```typescript
/**
 * ViewModel para "Next Patient" en Taquilla
 */
export interface CashierNextPatientViewModel {
  patientId: string;
  name: string;
  priority: Priority;
  priorityLabel: string;           // 🔴 URGENT vs 🟡 HIGH
  consultationType: string;
  waitTime: string;                // "5 minutes"
  attemptCount: number;
  maxAttempts: number;
  isLastAttempt: boolean;          // Computed
  canValidatePayment: boolean;     // Validación
  actionButtonLabel: string;       // "Call" or "Retry"
}

export function createCashierNextPatientViewModel(
  patient: Patient,
  maxPaymentAttempts = 3
): CashierNextPatientViewModel {
  const attemptCount = patient.cashierAttempts ?? 0;
  const isLastAttempt = attemptCount >= maxPaymentAttempts - 1;

  return {
    patientId: patient.id,
    name: patient.name,
    priority: patient.priority,
    priorityLabel: getPriorityLabel(patient.priority),
    consultationType: patient.consultationType,
    waitTime: formatWaitTime(patient.waitDurationMinutes),
    attemptCount,
    maxAttempts: maxPaymentAttempts,
    isLastAttempt,
    canValidatePayment: patient.status === 'in-cashier',
    actionButtonLabel: attemptCount === 0 ? 'Call Patient' : 'Retry Call',
  };
}

function getPriorityLabel(priority: Priority): string {
  const labels: Record<Priority, string> = {
    'urgent': '🔴 URGENT',
    'high': '🟡 HIGH',
    'medium': '⚪ MEDIUM',
    'low': '⚫ LOW',
  };
  return labels[priority];
}

function formatWaitTime(minutes: number): string {
  if (minutes < 1) return 'Just arrived';
  if (minutes === 1) return '1 minute';
  if (minutes < 60) return `${minutes} minutes`;

  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}
```

---

## 5️⃣ Validaciones

### Validación con Zod

```typescript
// lib/domain/validators.ts
import { z } from 'zod';
import { Patient, Priority, PatientStatus } from './models';

/**
 * Esquema Zod para registro de paciente
 */
export const registerPatientSchema = z.object({
  queueId: z.string().min(1, 'Queue ID is required'),
  patientId: z.string().min(1).max(20, 'Patient ID too long'),
  patientName: z.string().min(2).max(100, 'Name must be 2-100 chars'),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  consultationType: z.string().min(2).max(100),
  notes: z.string().max(500).optional(),
  actor: z.string().min(1),
});

export type RegisterPatientInput = z.infer<typeof registerPatientSchema>;

/**
 * Validaciones de negocio (más allá de Zod)
 */
export function validatePatientForPayment(patient: Patient): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // No puede completar pago 2 veces
  if (patient.status === 'payment-validated') {
    errors.push('Patient already has validated payment');
  }

  // Ha fallado 3 veces
  if (patient.status === 'cancelled-payment') {
    errors.push('Patient cancelled due to payment failures');
  }

  // Status debe ser correcto
  if (patient.status !== 'in-cashier' && patient.status !== 'payment-pending') {
    errors.push('Patient is not in correct status for payment');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
```

---

## 🔗 Flujo Completo Ejemplo

```
1. Backend emite evento vía HTTP:
   {
     "eventName": "PatientCheckedIn",
     "data": {
       "patientId": "PAT-001",
       "patientName": "Juan Pérez",
       "priority": "High",
       "checkInTime": "2026-02-20T14:00:00Z",
       "status": "EnEsperaTaquilla"
     }
   }

2. Frontend API service recibe DTO:
   const dto: PatientDTO = response.data;

3. Mapper transforma:
   const patient: Patient = mapPatientDTOToModel(dto);
   // {
   //   id: "PAT-001",
   //   name: "Juan Pérez",
   //   priority: "high",
   //   checkInTime: Date(...),
   //   status: "waiting-cashier",
   //   waitDurationMinutes: 0,
   //   ...
   // }

4. ViewModel prepara para UI:
   const vm = createCashierNextPatientViewModel(patient);
   // {
   //   patientId: "PAT-001",
   //   name: "Juan Pérez",
   //   priorityLabel: "🟡 HIGH",
   //   waitTime: "Just arrived",
   //   actionButtonLabel: "Call Patient",
   //   ...
   // }

5. Componente renderiza con ViewModel:
   <PatientCard
     name={vm.name}
     priority={vm.priorityLabel}
     waitTime={vm.waitTime}
     onCall={handleCallPatient}
   />
```

---

## 📋 Checklist de Implementación

- [ ] Todos los DTOs documentados con tipos TypeScript
- [ ] Mappers bidireccionales para cada entidad
- [ ] Value Objects (Priority, PatientStatus, etc.) tipados
- [ ] ViewModels para cada pantalla
- [ ] Validaciones Zod para inputs
- [ ] Helper functions para transformaciones (formatWaitTime, etc.)
- [ ] Tests unitarios para mappers
- [ ] Tests de integración DTO → Domain → ViewModel

---

## 🔗 Relacionado

- [API_MANUAL.md](API_MANUAL.md) — Qué DTOs vienen de API
- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) — Estados válidos
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
