# RLAPP Frontend — Risk & Alignment Assessment

**Identificación de riesgos técnicos, desalineaciones backend/frontend y estrategias de mitigación.**

**Audiencia:** Architects, Tech Leads, PMs
**Duración de lectura:** 20 minutos

---

## 🎯 Propósito

Este documento:

- 🚨 Identifica riesgos técnicos conocidos
- 🔄 Detecta desalineaciones entre backend y frontend
- 💡 Propone mitigaciones concretas
- 📊 Ayuda a planificar sprints sin sorpresas

---

## 🚨 Riesgos Técnicos Críticos

### RIESGO 1: Concurrencia - Mismo Paciente Reclamado 2 Veces

**Densidad:** 🔴 ALTA
**Impacto:** Usuario confuso, estados inválidos

**Escenario:**

```
Doctor 1 (CONSULT-01): Clic "RECLAMAR SIGUIENTE" → PAT-001
Doctor 2 (CONSULT-02): Clic "RECLAMAR SIGUIENTE" → PAT-001 (dos VECES)

Resultado: Ambos tienen mismo paciente → Caos
```

**Causa Raíz:**

- Backend valida en command handler (tarde)
- Frontend no chequea concurrencia en tiempo real
- Sin WebSocket: UI no sabe qué pasó en otros clientes

**Mitigación:**

✅ **Corto Plazo:**

```typescript
// Frontend: Optimistic update
const claimPatient = async (patientId) => {
  // Predecir el estado localmente primero
  setSelectedPatient(patientId);

  try {
    await mutate({ patientId });
  } catch (err) {
    // Si error: rollback
    setSelectedPatient(null);
    showNotification('Patient already claimed', 'error');
  }
};

// Backend: Retornar conflict 409 si paciente ya reclamado
// POST /medical/call-next → 409 "Patient PAT-001 already claimed"
```

✅ **Mediano Plazo:**

```typescript
// Implement polling más agresivo en dashboards
// Query: useQueueState refetchInterval: 2000 (en lugar de 5000)
```

✅ **Largo Plazo:**

```typescript
// WebSocket para cambios en tiempo real
const ws = new WebSocket('ws://...');
ws.onmessage = (event) => {
  const { eventName, patientId } = JSON.parse(event.data);
  if (eventName === 'PatientCalledAtConsultation') {
    // Actualizar UI inmediatamente
  }
};
```

**Dueño:** Frontend + Backend Architects
**Prioridad:** Sprint 1
**Effort:** 3-5 puntos

---

### RIESGO 2: Pérdida de Sincronización Estado

**Densidad:** 🔴 ALTA
**Impacto:** UI muestra estado antiguo, cajero intenta cobrar 2 veces

**Escenario:**

```
Cajero ve: PAT-001 en taquilla (status: EnTaquilla)
Pero backend: Ya en consulta (status: EnConsulta)
Resultado: Cajero intenta validar pago → Error 409
```

**Causa Raíz:**

- Polling cada 5 segundos = 5 segundos de lag máximo
- Si cambios rápidos: UI desincronizada

**Mitigación:**

✅ **Inmediato:**

```typescript
// Usar React Query staleTime/gcTime apropiado
useQuery({
  queryKey: ['queue', queueId],
  queryFn: fetchQueue,
  staleTime: 2000,     // Marcar como stale después de 2s
  gcTime: 30000,       // Mantener en caché por 30s
  refetchInterval: 3000, // Repoll cada 3s
});
```

✅ **Mediano Plazo:**

```typescript
// Escuchar eventos del backend
// Invalidar queries cuando se recire un evento
apiClient.interceptors.response.use((response) => {
  if (response.headers['x-event-published']) {
    // Nuevo evento publicado → invalida cache
    queryClient.invalidateQueries({ queryKey: ['queue'] });
  }
  return response;
});
```

✅ **Largo Plazo:**

```typescript
// WebSocket + Server-Sent Events
// Actualización push en lugar de polling
```

**Dueño:** Frontend Lead
**Prioridad:** Sprint 1
**Effort:** 2-3 puntos

---

### RIESGO 3: Validación Duplicada / Inconsistencia

**Densidad:** 🟡 MEDIA
**Impacto:** Comportamiento inesperado, UX confusa

**Escenario:**

```
Frontend valida: "Nombre debe tener 2+ chars"
Backend valida: "Nombre max 100 chars"
Usuario entra: 101 caracteres
Resultado: Frontend deja pasar, backend rechaza
```

**Causa Raíz:**

- Schema de Zod en FE no perfectamente alineado con backend
- Cambios en backend sin actualizar frontend

**Mitigación:**

✅ **Inmediato:**

- Crear esquema compartido en documentación
- Sincronización manual en PRs

✅ **Mediano Plazo:**

```typescript
// Centralizar esquemas en archivo de referencia
// lib/schemas/patient.ts
export const patientNameRules = {
  minLength: 2,
  maxLength: 100,
  pattern: /^[a-zA-Z\s]+$/,
};

export const registerPatientSchema = z.object({
  patientName: z
    .string()
    .min(patientNameRules.minLength)
    .max(patientNameRules.maxLength)
    .regex(patientNameRules.pattern),
});

// Documentar en wiki/README
```

✅ **Largo Plazo:**

```
// OpenAPI Codegen: generar TypeScript types desde OpenAPI spec
// pnpm add openapi-typescript
// npx openapi-typescript http://localhost:5000/openapi/v1.json -o types.ts
```

**Dueño:** Frontend + Backend Tech Leads
**Prioridad:** Sprint 1
**Effort:** 1-2 puntos

---

### RIESGO 4: Máquina de Estados - Estados Inválidos en UI

**Densidad:** 🟡 MEDIA
**Impacto:** Comportamiento lógico incorrecto, experiencia confusa

**Escenario:**

```
Máquina de estados dice: EnTaquilla → PagoValidado
Pero UI permite: EnTaquilla → Finalizado (por bug)
Resultado: Paciente saltea taquilla, no paga
```

**Causa Raíz:**

- Estados no validados en componentes
- Transiciones no verificadas

**Mitigación:**

✅ **Inmediato:**

```typescript
// Implementar validador de transiciones
import { isTransitionValid } from '@/lib/domain/stateTransitions';

const handleStatusChange = (targetStatus: PatientStatus) => {
  if (!isTransitionValid(patient.status, targetStatus)) {
    showNotification(`Invalid transition: ${patient.status} → ${targetStatus}`, 'error');
    return;
  }
  // Proceder...
};
```

✅ **Sprint 2:**

- Implementar state machine correctamente (XState?)
- Tests de cada transición

**Dueño:** Frontend Lead
**Prioridad:** Sprint 1
**Effort:** 3-5 puntos

---

### RIESGO 5: Performance - Real-time con Muchos Pacientes

**Densidad:** 🟡 MEDIA
**Impacto:** UI lenta, mala experiencia

**Escenario:**

```
Cola con 500 pacientes
Dashboard hace polling cada 3s
Cada poll: FULL lista de 500 pacientes
Result: 500 * 3/min = Network bottleneck
```

**Causa Raíz:**

- Polling naive sin paginación
- Fetching full state en lugar de deltas

**Mitigación:**

✅ **Inmediato:**

```typescript
// Paginación
GET /api/v1/waiting-room/QUEUE-01/queue-state?page=1&limit=50

// Backend debería soportar cursor-based pagination
interface QueueStateResponse {
  patients: Patient[];
  nextCursor?: string;
  hasMore: boolean;
}
```

✅ **Mediano Plazo:**

```typescript
// Virtualización: solo renderizar pacientes visibles
import { FixedSizeList } from 'react-window';

<FixedSizeList
  height={600}
  itemCount={patients.length}
  itemSize={50}
>
  {({ index, style }) => (
    <PatientRow patient={patients[index]} style={style} />
  )}
</FixedSizeList>
```

✅ **Largo Plazo:**

```
// WebSocket con delta updates solamente
// "Solo envía cambios, no estado completo"
```

**Dueño:** Frontend Lead
**Prioridad:** Sprint 3
**Effort:** 5-8 puntos

---

## 🔄 Desalineaciones Backend ↔ Frontend

### DESALINEACIÓN 1: Eventos vs REST (Communication Pattern)

| Aspecto | Backend | Frontend | Estado |
|---------|---------|----------|--------|
| **Notificaciones** | Event-driven (CQRS) | REST polling | ❌ Mismatch |
| **Real-time** | Outbox + RabbitMQ | No WebSocket | ❌ Brecha |
| **Sincronización** | Eventual guarantees | Immediate fetches | ⚠️ Tension |

**Brecha:** Backend usa eventos, frontend no consume eventos directamente

**Plan:**

```
Sprint 1: REST polling (estado actúal)
Sprint 2: Polling + invalidate queries al recibir eventos
Sprint 3: WebSocket con eventos
Sprint 4: Full event-driven frontend
```

---

### DESALINEACIÓN 2: Status Enum (Nombres)

| Backend | Frontend Actual | Frontend Ideal | Delta |
|---------|-----------------|----------------|-------|
| `EnEsperaTaquilla` | `?" (no mapeado) | `waiting-cashier` | ⚠️ Manual mapper |
| `EnTaquilla` | `?" | `in-cashier` | ⚠️ Manual mapper |
| `PagoValidado` | `?"  | `payment-validated` | ⚠️ Manual mapper |

**Brecha:** Nombres no coinciden 1:1, requiere mapper manual

**Plan:**

```typescript
// Añadir helper enum en API sync
enum PatientStatusBackend {
  EnEsperaTaquilla = 'EnEsperaTaquilla',
  EnTaquilla = 'EnTaquilla',
  // ...
}

// Mapper central (ya documentado)
```

---

### DESALINEACIÓN 3: Priority Values

| Backend | Frontend | Status |
|---------|----------|--------|
| `High` | `high` (lowercase) | ⚠️ Case mismatch |
| `Urgent` | `urgent` | ⚠️ Case mismatch |

**Brecha:** Backend PascalCase, Frontend lowercase

**Plan:**

```typescript
// Mapper ya existe en UI_DOMAIN_MODEL.md
// Necesita test coverage
```

---

### DESALINEACIÓN 4: Timestamps (ISO vs Date)

| Comunicación | Backend | Frontend | Issue |
|--------|---------|----------|-------|
| En tránsito | `"2026-02-20T14:00:00Z"` (string ISO) | Local Date parsing | ⚠️ Manual conversion |
| En código | No aplica | `new Date(...)` | ✅ OK |

**Plan:**

```typescript
// Centralizar parsing
const parseISODate = (isoString: string): Date => new Date(isoString);

// Asegurar tests de serialización/deserialización
```

---

### DESALINEACIÓN 5: Error Codes

| Backend Error | HTTP Status | Frontend Handling | Estado |
|--------|---------|------|-------|
| `DomainViolation` | 400 | ✓ Handled | ✅ OK |
| `AggregateNotFound` | 404 | ✓ Handled | ✅ OK |
| `ConcurrencyConflict` | 409 | ⚠️ No retry logic | ❌ Gap |
| `InternalServerError` | 500 | ✓ Generic error | ⚠️ Básico |

**Brecha:** No hay retry automático para 409

**Plan:**

```typescript
// Axios retry interceptor
apiClient.interceptors.response.use(
  null,
  async (error) => {
    if (error.response?.status === 409) {
      // Exponential backoff retry
      await sleep(1000 * 2 ** attempt);
      return apiClient.request(error.config);
    }
  }
);
```

---

## 📋 Matriz de Riesgos

| # | Riesgo | Severidad | Likelihood | Score | Sprint | Dueño |
|---|--------|-----------|-----------|-------|--------|-------|
| 1 | Concurrencia (double claim) | ALTA | ALTA | 20 | 1 | FE+BE |
| 2 | Sincronización estado | ALTA | MEDIA | 15 | 1 | FE |
| 3 | Validación duplicada | MEDIA | MEDIA | 12 | 1 | FE+BE |
| 4 | Máquina de estados inválida | MEDIA | MEDIA | 12 | 1 | FE |
| 5 | Performance (polling) | MEDIA | BAJA | 8 | 3 | FE |
| 6 | Auth no implementado | ALTA | NO | 0 | - | Both |
| 7 | Offline mode | MEDIA | BAJA | 6 | - | FE |

---

## ✅ Checklist de Mitigación

### Sprint 1 (Crítico)

- [ ] Implementar validación de transiciones en frontend
- [ ] Agregar optimistic updates para operaciones críticas
- [ ] Implementar retry logic para 409 Conflict
- [ ] Centralizar mappers (DTO ↔ Domain)
- [ ] Documentar y testear status enum mappings
- [ ] Setup correlationId en todos los requests

### Sprint 2

- [ ] Query invalidation en cambios de estado
- [ ] Timeouts apropiados en Axios
- [ ] Validaciones Zod completas vs Backend
- [ ] Error handling específico por código de error
- [ ] Logging de eventos para debugging

### Sprint 3

- [ ] WebSocket exploration
- [ ] Virtual scrolling para listas grandes
- [ ] Cursor-based pagination
- [ ] Request cancellation en route changes

### Sprint 4+

- [ ] Full WebSocket implementation
- [ ] Event-driven frontend
- [ ] Offline mode con Service Workers
- [ ] Push notifications

---

## 🎯 Criterios de Aceptación

### Para Frontend Go-Live

- [ ] ✅ No hay states inválidos posibles
- [ ] ✅ Transiciones validadas en UI
- [ ] ✅ Retry logic para transitorios
- [ ] ✅ Optimistic updates donde aplica
- [ ] ✅ Error messages específicos al usuario
- [ ] ✅ CorrelationId en todos los requests
- [ ] ✅ > 70% test coverage en critical paths
- [ ] ✅ < 2s latencia para cambios visibles

---

## 📊 Monitoreo Postproducción

### Métricas a Rastrear

```typescript
// Implementar en Sentry/DataDog

// 1. Concurrency issues
window.Sentry.captureMessage(
  'Double claim detected: same patient',
  'error'
);

// 2. State sync lag
performance.measure('stateUpdate');

// 3. Error rates por endpoint
// 4. Latency de operaciones críticas
// 5. Fallos de validación
```

---

## 🔗 Relacionado

- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md)
- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md)
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md)

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
**Next Review:** Sprint 2 Closure
