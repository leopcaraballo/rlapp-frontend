# RLAPP Frontend — UI State Machine Mapping

**Especificación de máquina de estados de pacientes y representación en UI.**

**Audiencia:** Frontend Developers, Architects
**Duración de lectura:** 20 minutos

---

## 🎯 Propósito

Esta guía documenta:

- **Qué estados** puede estar un paciente
- **Qué transiciones** son válidas
- **Cómo representarlos** en UI
- **Cómo prevenir** estados inválidos

---

## 📊 Máquina de Estados Completa

### Diagrama

```
                     ┌─────────┐
                     │Registrado│
                     └────┬────┘
                          │
                          ▼
              ┌──────────────────────┐
              │EnEsperaTaquilla      │  (Esperando ser llamado)
              │(Waiting for Cashier) │
              └──────────┬───────────┘
                         │ Llamar
                         ▼
        ┌────────────────────────────────────┐
        │EnTaquilla (In Cashier)             │
        │- Intenta pagar                      │
        │- Puede fallar o validar            │
        └────^^^^^^────────^^^^^^^^─┬────────┘
         │                          │
      Falla  ┌────────────────┐  Éxito
         │   │PagoPendiente   │    │
         └──>│(Retry Later)   │<───┘
             └────────────────┘
                     │
                  Reintentar
                     │
                     ▼
      ┌─────────────────────────────────────┐
      │ Intento 3? ¿Fallido?                │
      │ SI → CanceladoPorPago               │
      │ NO → Vuelve a EnTaquilla            │
      └─────────────────────────────────────┘

        Si PagoValidado:
                     │
                     ▼
        ┌────────────────────────────┐
        │PagoValidado                │
        │(Payment Validated)         │
        └─────────────┬──────────────┘
                      │
                      ▼
        ┌────────────────────────────┐
        │EnEsperaConsulta            │  (Esperando consulta)
        │(Waiting for Consultation)  │
        └──────────┬─────────────────┘
                   │ Médico llama
                   ▼
        ┌────────────────────────────┐
        │LlamadoConsulta             │
        │(Called for Consultation)   │
        └──┬──────────────────────┬──┘
           │                      │
        Llega              No llega (1er intento)
           │                      │
           ▼                      ▼
        ┌─────────────────────────────────┐
        │EnConsulta                       │
        │(In Consultation)                │
        │- Médico examina                │
        └──┬──────────────────────┬──────┘
           │                      │
        Finaliza           No llega (2do intento)
           │                      │
           ▼                      ▼
        ┌──────────────┐    ┌─────────────────────┐
        │Finalizado    │    │CanceladoPorAusencia │
        │(Completed)   │    │(Cancelled: Absent)  │
        └──────────────┘    └─────────────────────┘
```

---

## 📋 Estados Disponibles

### Grupo 1: Flujo Principal (Happy Path)

| Estado | Código Backend | Descripción | Acciones Permitidas |
|--------|---|-----------|-----------------|
| **Registrado** | `Registrado` | Paciente acaba de entrar al sistema | - Ver en lista |
| **En Espera Taquilla** | `EnEsperaTaquilla` | Esperando ser llamado por cajero | - Ver pos en cola |
| **En Taquilla** | `EnTaquilla` | Siendo atendido por cajero | - Validar pago<br>- Marcar ausente<br>- Marcar pendiente |
| **Pago Validado** | `PagoValidado` | Pagó correctamente | - Ver nuevo estado |
| **En Espera Consulta** | `EnEsperaConsulta` | Esperando al médico | - Ver posición en cola |
| **Llamado Consulta** | `LlamadoConsulta` | Médico lo llamó | - Iniciar consulta (si llega)<br>- Marcar ausente |
| **En Consulta** | `EnConsulta` | Siendo atendido por médico | - Finalizar consulta<br>- Marcar ausente |
| **Finalizado** | `Finalizado` | Atención completada | - Ver resultado<br>- Archivar |

### Grupo 2: Estados Alternativos (Error Handling)

| Estado | Código Backend | Descripción | Automático? | Cómo Salir |
|--------|---|----------|---------|----------|
| **Pago Pendiente** | `PagoPendiente` | Pagó pero sin conclusión definitiva | Sí | Reintentar o marcar como fallo |
| **Ausente Taquilla** | `AusenteTaquilla` | No llegó cuando fue llamada en taquilla | Sí (1er intento) | Reintentar o cancelar |
| **Cancelado Por Pago** | `CanceladoPorPago` | Falló pago 3 veces | Sí (automático) | ❌ Terminal - No sale |
| **Ausente Consulta** | `AusenteConsulta` | No llegó a consulta | Sí (1er intento) | Reintentar o cancelar |
| **Cancelado Por Ausencia** | `CanceladoPorAusencia` | Faltó 2 veces (taquilla + consulta) | Sí (automático) | ❌ Terminal - No sale |

---

## 🚦 Transiciones Válidas

### Desde `Registrado`

```
Registrado
    ↓ (automático al registrar)
    → EnEsperaTaquilla
```

### Desde `EnEsperaTaquilla`

```
EnEsperaTaquilla
    ↓ (cajero llama con callNext)
    → EnTaquilla
```

### Desde `EnTaquilla`

```
EnTaquilla
    ├─ (validar pago OK)
    │   → PagoValidado
    │
    ├─ (pago falla, intento < 3)
    │   → PagoPendiente
    │
    ├─ (pago falla, intento = 3)
    │   → CanceladoPorPago ❌
    │
    └─ (marcar ausente)
        ├─ (1er intento)
        │   → AusenteTaquilla
        │
        └─ (2do intento)
            → CanceladoPorAusencia ❌
```

### Desde `PagoValidado`

```
PagoValidado
    ├─ (automático)
    │   → EnEsperaConsulta
    │
    └─ (puede permanecer si hay médicos desocupados)
```

### Desde `EnEsperaConsulta`

```
EnEsperaConsulta
    ├─ (doctor llama con claimNext)
    │   → LlamadoConsulta
    │
    └─ (puede esperar indefinidamente)
```

### Desde `LlamadoConsulta`

```
LlamadoConsulta
    ├─ (paciente llega, doctor inicia)
    │   → EnConsulta
    │
    ├─ (paciente no llega, 1er intento)
    │   → AusenteConsulta
    │   → Reintentar → LlamadoConsulta
    │
    └─ (paciente no llega, 2do intento)
        → CanceladoPorAusencia ❌
```

### Desde `EnConsulta`

```
EnConsulta
    ├─ (doctor finaliza consulta)
    │   → Finalizado ✓
    │
    └─ (marcar ausente)
        ├─ (1er intento)
        │   → AusenteConsulta
        │   → Reintentar → LlamadoConsulta
        │
        └─ (2do intento)
            → CanceladoPorAusencia ❌
```

### Desde `Finalizado` o Cancelados

```
Finalizado / Cancelado
    └─ ❌ Terminal - no hay más transiciones
```

---

## 🎨 Representación en UI

### Por Estado: Color, Icono, Etiqueta

```typescript
// lib/utils/stateRepresentation.ts

export const stateRepresentation = {
  'Registrado': {
    color: 'gray',
    icon: '📋',
    label: 'Registered',
    badge: '🆕',
  },
  'EnEsperaTaquilla': {
    color: 'blue',
    icon: '⏳',
    label: 'Waiting for Cashier',
    badge: '⏳',
  },
  'EnTaquilla': {
    color: 'yellow',
    icon: '💰',
    label: 'At Cashier',
    badge: '🟡',
  },
  'PagoPendiente': {
    color: 'orange',
    icon: '⏸️',
    label: 'Payment Pending',
    badge: '⚠️',
  },
  'PagoValidado': {
    color: 'green',
    icon: '✅',
    label: 'Payment OK',
    badge: '✓',
  },
  'EnEsperaConsulta': {
    color: 'blue',
    icon: '⏳',
    label: 'Waiting for Doctor',
    badge: '⏳',
  },
  'LlamadoConsulta': {
    color: 'yellow',
    icon: '📢',
    label: 'Called for Consultation',
    badge: '🟡',
  },
  'EnConsulta': {
    color: 'yellow',
    icon: '👨‍⚕️',
    label: 'In Consultation',
    badge: '🟡',
  },
  'Finalizado': {
    color: 'green',
    icon: '✅',
    label: 'Completed',
    badge: '✓',
  },
  'AusenteTaquilla': {
    color: 'orange',
    icon: '🚫',
    label: 'Absent (Cashier)',
    badge: '⚠️',
  },
  'AusenteConsulta': {
    color: 'orange',
    icon: '🚫',
    label: 'Absent (Doctor)',
    badge: '⚠️',
  },
  'CanceladoPorPago': {
    color: 'red',
    icon: '❌',
    label: 'Cancelled (Payment)',
    badge: '❌',
  },
  'CanceladoPorAusencia': {
    color: 'red',
    icon: '❌',
    label: 'Cancelled (Absent)',
    badge: '❌',
  },
} as const;

/**
 * Obtener representación visual de un estado
 */
export function getStateRepresentation(status: PatientStatus) {
  const key = mapStatusModelToDTOKey(status);
  return stateRepresentation[key] || stateRepresentation['Registrado'];
}
```

### Componente: Badge de Estado

```typescript
// components/ui/StatusBadge.tsx
'use client';

import { PatientStatus } from '@/lib/domain/models';
import { getStateRepresentation } from '@/lib/utils/stateRepresentation';

interface StatusBadgeProps {
  status: PatientStatus;
  className?: string;
}

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const { color, icon, label, badge } = getStateRepresentation(status);

  const colorClass = {
    'gray': 'bg-gray-100 text-gray-700',
    'blue': 'bg-blue-100 text-blue-700',
    'yellow': 'bg-yellow-100 text-yellow-700',
    'orange': 'bg-orange-100 text-orange-700',
    'green': 'bg-green-100 text-green-700',
    'red': 'bg-red-100 text-red-700',
  }[color];

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${colorClass} ${className}`}>
      {icon} {label}
    </span>
  );
}
```

---

## ⚡ Validaciones de Transición

### Prevenir Transiciones Inválidas

```typescript
// lib/domain/stateTransitions.ts

/**
 * Validar si una transición es permitida
 */
export function isTransitionValid(
  currentStatus: PatientStatus,
  targetStatus: PatientStatus
): boolean {
  const validTransitions: Record<PatientStatus, PatientStatus[]> = {
    'waiting-cashier': ['in-cashier'],
    'in-cashier': [
      'payment-validated',
      'payment-pending',
      'cancelled-payment',
      'absent-cashier',
    ],
    'payment-pending': ['in-cashier'],
    'payment-validated': ['waiting-consultation'],
    'waiting-consultation': ['called-consultation'],
    'called-consultation': ['in-consultation', 'absent-consultation'],
    'in-consultation': ['completed', 'absent-consultation'],
    'completed': [],
    'absent-cashier': ['in-cashier'], // reintentar
    'absent-consultation': ['called-consultation'],  // reintentar
    'cancelled-payment': [],
    'cancelled-absent': [],
  };

  const allowed = validTransitions[currentStatus] || [];
  return allowed.includes(targetStatus);
}

/**
 * Obtener razón por qué una transición es inválida
 */
export function getTransitionError(
  currentStatus: PatientStatus,
  targetStatus: PatientStatus
): string | null {
  if (isTransitionValid(currentStatus, targetStatus)) {
    return null;
  }

  const terminalStates: PatientStatus[] = [
    'completed',
    'cancelled-payment',
    'cancelled-absent',
  ];

  if (terminalStates.includes(currentStatus)) {
    return `Cannot transition from terminal state: ${currentStatus}`;
  }

  return `Invalid transition: ${currentStatus} → ${targetStatus}`;
}
```

### Usar Validaciones en Hooks

```typescript
// lib/hooks/usePatientStateManagement.ts
export function usePatientStateValidation(patient: Patient) {
  const canBeCalledAtCashier = patient.status === 'waiting-cashier';
  const canValidatePayment = patient.status === 'in-cashier';
  const canBeCalledAtConsultation =
    patient.status === 'waiting-consultation' ||
    patient.status === 'absent-consultation'; // reintentar
  const canCompleteConsultation = patient.status === 'in-consultation';

  const canTransitionTo = (targetStatus: PatientStatus): boolean => {
    return isTransitionValid(patient.status, targetStatus);
  };

  return {
    canBeCalledAtCashier,
    canValidatePayment,
    canBeCalledAtConsultation,
    canCompleteConsultation,
    canTransitionTo,
  };
}
```

---

## 📊 Contador de Intentos

### Intentos de Pago

```typescript
{
  patientId: 'PAT-001',
  status: 'in-cashier',
  cashierAttempts: 1,  // 1, 2, 3...
  maxPaymentAttempts: 3,

  // Computed
  isLastPaymentAttempt: 1 >= 3 - 1,  // true cuando intento = 3
  attemptsRemaining: 3 - 1,          // 2
}
```

### Intentos de Ausencia

```typescript
{
  patientId: 'PAT-001',
  absenceAttempts: 1,  // 1 o 2
  maxAbsenceAttempts: 2,

  // Computed
  canRetryAfterAbsence: 1 < 2,  // true en 1er intento
  shouldCancelAbsence: 1 >= 2,  // true en 2do intento
}
```

---

## 🧪 Tests de Estado

```typescript
// lib/domain/__tests__/stateTransitions.test.ts
import { isTransitionValid, getTransitionError } from '../stateTransitions';

describe('State Transitions', () => {
  test('allows transition from waiting to in-cashier', () => {
    expect(isTransitionValid('waiting-cashier', 'in-cashier')).toBe(true);
  });

  test('disallows transition from completed to any other state', () => {
    expect(isTransitionValid('completed', 'waiting-cashier')).toBe(false);
    expect(isTransitionValid('completed', 'in-cashier')).toBe(false);
  });

  test('allows reintentar ausencia in consulta', () => {
    // Ausencia en consulta → reintenta → llamado nuevamente
    expect(isTransitionValid('absent-consultation', 'called-consultation')).toBe(true);
  });

  test('rejects invalid transitions with descriptive error', () => {
    const error = getTransitionError('waiting-cashier', 'completed');
    expect(error).toBeTruthy();
    expect(error).toContain('Invalid transition');
  });
});
```

---

## 🎯 Checklist de Implementación

- [ ] Máquina de estados mapeada completamente
- [ ] Validaciones de transición implementadas
- [ ] Componentes visualizan estado correctamente
- [ ] No hay transiciones inválidas posibles (UI cierra puertas)
- [ ] Contador de intentos implementado
- [ ] Estados terminales impedidos
- [ ] Tests de transiciones válidas
- [ ] Tests de transiciones inválidas

---

## 🔗 Relacionado

- [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) — Fujo de negocio
- [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) — Modelos de datos
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
