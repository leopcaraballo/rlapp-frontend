Actúa como **Arquitecto de Software Senior, DevOps Engineer y Technical Writer AI-First**.

Tu misión es preparar toda la documentación necesaria para habilitar el desarrollo profesional del frontend en **Next.js (App Router + TypeScript)**, garantizando que el equipo frontend pueda iniciar sin fricciones, dudas técnicas ni dependencias mal definidas.

---

# 🎯 OBJETIVO GENERAL

1. Crear la estructura `/docs/frontend`.
2. Analizar completamente el contenido del directorio `/.ai`.
3. Copiar la documentación relevante para frontend.
4. Reorganizarla y profesionalizarla.
5. Completar o generar documentación faltante.
6. Elevar todo a nivel enterprise listo para un equipo frontend profesional.

---

# 1️⃣ ESTRUCTURA DE DIRECTORIOS

Crear el directorio solicitado:

```bash
mkdir -p /docs/frontend
```

Toda la documentación generada debe vivir dentro de:

```
/docs/frontend
```

---

# 2️⃣ DOCUMENTACIÓN ESENCIAL A COPIAR DESDE `/.ai`

Dentro del directorio `/.ai`, localizar y copiar únicamente la documentación relevante para frontend, incluyendo:

* Documentación de endpoints API
* Guías de autenticación/autorización
* Especificaciones de integración con el agente de IA
* Flujos de usuario y casos de uso
* Contratos de integración
* Definiciones de eventos o estados

Ejemplo:

```bash
cp /.ai/api_usage.md /docs/frontend/
cp /.ai/ai_agent_integration.md /docs/frontend/
cp /.ai/authentication_guide.md /docs/frontend/
cp /.ai/user_flows.md /docs/frontend/
```

Si algún archivo:

* No existe
* Está incompleto
* Está desactualizado
* No tiene calidad profesional

Debes:

* Reescribirlo
* Estandarizarlo
* Mejorarlo
* Complementarlo
* O generarlo desde cero basándote en el código backend

---

# 3️⃣ DOCUMENTACIÓN OBLIGATORIA A GENERAR EN `/docs/frontend`

## 📘 FRONTEND_PROJECT_GUIDE.md

Debe incluir:

* Contexto del negocio
* Descripción del dominio
* Flujos principales
* Casos de uso
* Reglas de negocio que impactan UI
* Estados del sistema (si existe máquina de estados)
* Integración con el agente de IA

---

## 📗 API_MANUAL.md (Manual de Uso de la API)

Crear `/docs/frontend/api_manual.md` con mínimo:

### Autenticación

**Endpoint:** `POST /auth/login`

Request:

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

Response:

```json
{
  "token": "jwt_token"
}
```

---

### Consultar al Agente de IA

**Endpoint:** `POST /api/ai/query`

Headers:

```
Authorization: Bearer <token>
```

Request:

```json
{
  "message": "Texto de la consulta"
}
```

Response:

```json
{
  "response": "Respuesta del agente de IA"
}
```

---

### Manejo de Errores

* 400 → Bad Request
* 401 → Unauthorized
* 403 → Forbidden
* 500 → Internal Server Error

Formato estándar:

```json
{
  "message": "Descripción del error"
}
```

Debe incluir además:

* Versionado de API
* Base URL
* Timeouts
* Estrategia de reintentos
* Manejo de errores en UI
* Ejemplos reales extraídos del backend si existen

---

## 📙 BACKEND_ARCHITECTURE_REFERENCE.md

Documentar:

* Arquitectura utilizada (Clean, Hexagonal, Vertical Slice, etc.)
* Capas
* Responsabilidades
* Patrones aplicados
* Manejo de dependencias
* Estrategia de integración con IA
* Cómo impacta esto al frontend

---

## 📕 FRONTEND_ARCHITECTURE_PROPOSAL.md

Proponer arquitectura Next.js:

* App Router
* Arquitectura basada en features
* Separación dominio / infraestructura / UI
* Client vs Server Components
* Server Actions (si aplica)
* TanStack Query o SWR (justificar)
* Zustand o Redux Toolkit (justificar)
* Adapter pattern para API
* DTO vs ViewModel
* Estrategia de cache
* Manejo global de errores
* Manejo de sesiones seguras

Patrones recomendados:

* Atomic Design
* Custom Hooks para lógica
* Separación lógica / presentación
* Anti-Corruption Layer

---

## 📒 DEVELOPMENT_GUIDELINES.md

Debe incluir:

* Estructura de carpetas recomendada
* Convenciones de nombres
* Git Flow y convenciones de commits
* Estrategia de testing (Unit, Integration, E2E)
* Variables de entorno
* Manejo de secretos
* Configuración por entorno
* ESLint + Prettier
* TypeScript estricto

---

## 📓 UI_DOMAIN_MODEL.md

* Modelos frontend
* DTO vs ViewModel vs Domain Model
* Mappers necesarios
* Validaciones cliente
* Validaciones backend

---

## 📔 UI_STATE_MACHINE_MAPPING.md (si aplica)

Si existe máquina de estados:

* Estados
* Transiciones
* Eventos
* Restricciones
* Representación en UI
* Prevención de inconsistencias

---

## 📓 RISK_AND_ALIGNMENT.md

Identificar:

* Riesgos técnicos
* Riesgos de sincronización
* Problemas de cache
* Problemas de concurrencia
* Validación duplicada
* Desalineación backend/frontend
* Recomendaciones de mitigación

---

## 📄 README.md

Guía rápida de inicio:

* Requisitos# RLAPP Frontend — API Manual

**Manual técnico completo de consumo de API.**

**Audiencia:** Frontend Developers
**Duración de lectura:** 25 minutos

---

## 🔑 Autenticación

### Endpoint de Login

**Nota:** En fase inicial, RLAPP no implementa autenticación persistente pero se debe diseñar la UI para soportarla.

**Future endpoint:**

```
POST /api/auth/login
```

**Request:**

```json
{
  "username": "nurse-001",
  "password": "secure-password"
}
```

**Response (200):**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "refreshToken": "..."
}
```

**Response (401):**

```json
{
  "error": "Unauthorized",
  "message": "Invalid credentials",
  "correlationId": "abc-123"
}
```

### Uso del Token

**Enviar en todos los requests (después de implementar auth):**

```http
Authorization: Bearer <token>
```

**Implementación en axios:**

```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 🏥 Endpoints Principales

### 1. POST /api/reception/register

Registra un paciente en la cola de recepción.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "patientName": "Juan Pérez García",
  "priority": "High",
  "consultationType": "General",
  "actor": "nurse-001",
  "notes": "Dolor de cabeza intenso, fiebre"
}
```

**Validaciones:**

* `queueId`: requerido, no vacío
* `patientId`: requerido, no vacío, único en sistema
* `patientName`: requerido, min 2 chars
* `priority`: uno de `Low | Medium | High | Urgent`
* `consultationType`: requerido, 2-100 chars
* `actor`: requerido, identificador del personal
* `notes`: opcional, max 500 chars

**Response (200):**

```json
{
  "success": true,
  "message": "Patient registered successfully",
  "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "eventCount": 1
}
```

**Response (400) - Capacidad máxima:**

```json
{
  "error": "DomainViolation",
  "message": "Queue is at maximum capacity (50). Cannot add more patients.",
  "correlationId": "..."
}
```

**Response (400) - Paciente duplicado:**

```json
{
  "error": "DomainViolation",
  "message": "Patient PAT-001 is already in queue",
  "correlationId": "..."
}
```

**Response (404) - Cola no existe:**

```json
{
  "error": "AggregateNotFound",
  "message": "Queue QUEUE-01 not found",
  "correlationId": "..."
}
```

**cURL:**

```bash
curl -X POST http://localhost:5000/api/reception/register \
  -H "Content-Type: application/json" \
  -d '{
    "queueId": "QUEUE-01",
    "patientId": "PAT-001",
    "patientName": "Juan Perez",
    "priority": "High",
    "consultationType": "General",
    "actor": "nurse-001"
  }'
```

---

### 2. POST /api/cashier/call-next

Llama siguiente paciente en cola de taquilla (respeta prioridad + FIFO).

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "actor": "cashier-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Next patient called",
  "patientId": "PAT-001",
  "patientName": "Juan Pérez",
  "priority": "High",
  "correlationId": "...",
  "eventCount": 1
}
```

**Response (400) - Cola vacía:**

```json
{
  "error": "DomainViolation",
  "message": "No patients in queue",
  "correlationId": "..."
}
```

**Desde Frontend:**

```typescript
const callNextPatient = async (queueId: string) => {
  try {
    const response = await apiClient.post('/api/cashier/call-next', {
      queueId,
      actor: 'cashier-001',
    });
    return response.data;
  } catch (error) {
    console.error('Error calling next patient:', error);
    throw error;
  }
};
```

---

### 3. POST /api/cashier/validate-payment

Valida el pago del paciente.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "cashier-001",
  "paymentMethod": "card",
  "amount": 150.00
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Payment validated",
  "patientId": "PAT-001",
  "transactionId": "TXN-12345",
  "correlationId": "...",
  "eventCount": 1
}
```

**Response (400) - Pago fallido:**

```json
{
  "error": "DomainViolation",
  "message": "Payment validation failed",
  "correlationId": "..."
}
```

**Response (409) - Intento 3/3:**

```json
{
  "error": "DomainViolation",
  "message": "Patient cancelled due to payment failure (3 attempts)",
  "correlationId": "..."
}
```

---

### 4. POST /api/cashier/mark-payment-pending

Marca un pago como "pendiente de cobro" para reintentar después.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "cashier-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Payment marked as pending",
  "correlationId": "..."
}
```

---

### 5. POST /api/cashier/mark-absent

Marca a un paciente como "ausente" en taquilla.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "cashier-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Patient marked as absent. Retrying...",
  "attemptNumber": 1,
  "maxAttempts": 2,
  "correlationId": "..."
}
```

**Response (409) - Segunda ausencia (cancelado):**

```json
{
  "error": "DomainViolation",
  "message": "Patient cancelled due to 2 absences",
  "correlationId": "..."
}
```

---

### 6. POST /api/medical/consulting-room/activate

Activa un consultorio médico para que el doctor pueda reclamar pacientes.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "stationId": "CONSULT-03",
  "actor": "doctor-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Consulting room activated",
  "stationId": "CONSULT-03",
  "correlationId": "..."
}
```

---

### 7. POST /api/medical/consulting-room/deactivate

Desactiva consultorio (doctor se va del turno).

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "stationId": "CONSULT-03",
  "actor": "doctor-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Consulting room deactivated",
  "stationId": "CONSULT-03",
  "correlationId": "..."
}
```

---

### 8. POST /api/medical/call-next

Médico reclama siguiente paciente de la cola de consulta.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "stationId": "CONSULT-03",
  "actor": "doctor-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Patient claimed for consultation",
  "patientId": "PAT-001",
  "patientName": "Juan Pérez",
  "stationId": "CONSULT-03",
  "correlationId": "..."
}
```

**Response (400) - Consultorio no activo:**

```json
{
  "error": "DomainViolation",
  "message": "Consulting room CONSULT-03 is not active",
  "correlationId": "..."
}
```

---

### 9. POST /api/medical/start-consultation

Inicia la consulta (paciente ya llegó).

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "doctor-001",
  "stationId": "CONSULT-03"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Consultation started",
  "patientId": "PAT-001",
  "startedAt": "2026-02-20T14:30:00Z",
  "correlationId": "..."
}
```

---

### 10. POST /api/medical/finish-consultation

Finaliza la consulta.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "doctor-001",
  "outcome": "resolved",
  "notes": "Alta. Control en 48h"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Consultation completed",
  "patientId": "PAT-001",
  "outcome": "resolved",
  "completedAt": "2026-02-20T14:45:00Z",
  "correlationId": "..."
}
```

---

### 11. POST /api/medical/mark-absent

Marca a paciente como ausente en consulta.

**Request:**

```json
{
  "queueId": "QUEUE-01",
  "patientId": "PAT-001",
  "actor": "doctor-001"
}
```

**Response (200):**

```json
{
  "success": true,
  "message": "Patient marked as absent. Retrying...",
  "attemptNumber": 1,
  "maxAttempts": 2,
  "correlationId": "..."
}
```

---

## 📊 Query Endpoints (Lectura)

### GET /api/v1/waiting-room/{queueId}/queue-state

Obtiene estado actual completo de la cola.

**Request:**

```
GET /api/v1/waiting-room/QUEUE-01/queue-state
```

**Response (200):**

```json
{
  "queueId": "QUEUE-01",
  "queueName": "Reception Area A",
  "maxCapacity": 50,
  "currentCount": 12,
  "availableCapacity": 38,
  "patients": [
    {
      "patientId": "PAT-001",
      "patientName": "Juan Pérez",
      "priority": "High",
      "consultationType": "General",
      "checkInTime": "2026-02-20T14:00:00Z",
      "status": "EnEsperaTaquilla",
      "queuePosition": 1,
      "waitDuration": "5 minutes"
    },
    {
      "patientId": "PAT-002",
      "patientName": "María García",
      "priority": "Normal",
      "consultationType": "Cardio",
      "checkInTime": "2026-02-20T14:05:00Z",
      "status": "EnEsperaTaquilla",
      "queuePosition": 2,
      "waitDuration": "4 minutes"
    }
  ],
  "activeConsultingRooms": ["CONSULT-01", "CONSULT-03"],
  "projectedAt": "2026-02-20T14:05:30Z"
}
```

---

### GET /api/v1/waiting-room/{queueId}/monitor

Panel de monitoreo en tiempo real para supervisores.

**Request:**

```
GET /api/v1/waiting-room/QUEUE-01/monitor
```

**Response (200):**

```json
{
  "queueMetrics": {
    "totalPatients": 12,
    "averageWaitTime": "7 minutes",
    "maxWaitTime": "12 minutes",
    "minWaitTime": "1 minute"
  },
  "staffStatus": {
    "activeReceptionists": 2,
    "activeCashiers": 1,
    "activeDoctors": 2
  },
  "projectionStatus": "synchronized"
}
```

---

## ⚠️ Manejo de Errores

### Formato Estándar de Error

```json
{
  "error": "ErrorType",
  "message": "Descripción legible del error",
  "correlationId": "uuid-para-logs",
  "details": {}
}
```

### Códigos HTTP y Significados

| Código | SituaciónIntent | Acción en Frontend |
|--------|----------|----------|
| **200** | ✅ Éxito | Procesar response.data |
| **400** | ❌ Validación fallida (dominio) | Mostrar `message` al usuario |
| **401** | ❌ No autenticado | Redirigir a login |
| **403** | ❌ No autorizado (rol) | Mostrar "Acceso denegado" |
| **404** | ❌ Recurso no encontrado | Mostrar "No existe" |
| **409** | ❌ Conflicto (concurrencia) | Reintentar después de delay |
| **500** | ❌ Error interno servidor | Mostrar "Error técnico. Intente de nuevo" |

### Implementación de Manejo Global

```typescript
// lib/api/errorHandler.ts
import axios, { AxiosError } from 'axios';

export interface ApiErrorResponse {
  error: string;
  message: string;
  correlationId?: string;
}

export function handleApiError(error: AxiosError<ApiErrorResponse>) {
  const status = error.response?.status ?? 500;
  const data = error.response?.data;

  switch (status) {
    case 400:
      return {
        title: 'Validación fallida',
        message: data?.message ?? 'Datos inválidos',
        type: 'validation' as const,
      };
    case 401:
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
      return null;
    case 404:
      return {
        title: 'No encontrado',
        message: data?.message ?? 'El recurso no existe',
        type: 'notfound' as const,
      };
    case 409:
      return {
        title: 'Conflicto',
        message: data?.message ?? 'Hay un conflicto. Intente de nuevo.',
        type: 'conflict' as const,
      };
    default:
      return {
        title: 'Error técnico',
        message: data?.message ?? 'Algo salió mal. Intente de nuevo.',
        type: 'error' as const,
      };
  }
}
```

---

## 📍 Headers Recomendados

### Por Cambio Respuesta

```http
X-Correlation-Id: <uuid>
```

Se recomienda generar un UUID en el cliente y enviarlo en TODOS los requests para trazabilidad logarítmica.

```typescript
import { v4 as uuidv4 } from 'uuid';

const correlationId = uuidv4();
const response = await apiClient.post(
  '/api/reception/register',
  payload,
  {
    headers: {
      'X-Correlation-Id': correlationId,
    },
  }
);
```

---

## 🧪 Ejemplos Completos

### Ejemplo 1: Registrar Paciente (Desde React)

```typescript
import { useMutation } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { v4 as uuidv4 } from 'uuid';

interface RegistrationPayload {
  queueId: string;
  patientId: string;
  patientName: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  consultationType: string;
  actor: string;
  notes?: string;
}

export const useRegisterPatient = () => {
  return useMutation({
    mutationFn: async (payload: RegistrationPayload) => {
      const response = await apiClient.post(
        '/api/reception/register',
        payload,
        {
          headers: {
            'X-Correlation-Id': uuidv4(),
          },
        }
      );
      return response.data;
    },
    onError: (error) => {
      console.error('Registration failed:', error);
    },
  });
};

// En un componente:
export const RegistrationForm = () => {
  const { mutate, isPending, error } = useRegisterPatient();

  const handleSubmit = (formData: RegistrationPayload) => {
    mutate(formData);
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      handleSubmit({
        queueId: 'QUEUE-01',
        patientId: 'PAT-001',
        patientName: 'Juan Pérez',
        priority: 'High',
        consultationType: 'General',
        actor: 'nurse-001',
      });
    }}>
      <button type="submit" disabled={isPending}>
        {isPending ? 'Registrando...' : 'Registrar'}
      </button>
      {error && <p className="error">{(error as any)?.message}</p>}
    </form>
  );
};
```

### Ejemplo 2: Poll del Estado de Cola (Desde React)

```typescript
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';

interface QueueState {
  queueId: string;
  currentCount: number;
  patients: Array<{
    patientId: string;
    patientName: string;
    status: string;
    waitDuration: string;
  }>;
}

export const useQueueState = (queueId: string, pollInterval = 5000) => {
  return useQuery<QueueState>({
    queryKey: ['queue', queueId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        `/api/v1/waiting-room/${queueId}/queue-state`
      );
      return data;
    },
    refetchInterval: pollInterval,
  });
};

// En un componente:
export const QueueMonitor = ({ queueId }: { queueId: string }) => {
  const { data: queueState, isLoading } = useQueueState(queueId);

  if (isLoading) return <div>Cargando...</div>;

  return (
    <section>
      <h2>Pacientes en cola: {queueState?.currentCount}</h2>
      <ul>
        {queueState?.patients.map((patient) => (
          <li key={patient.patientId}>
            {patient.patientName} - {patient.waitDuration}
          </li>
        ))}
      </ul>
    </section>
  );
};
```

---

## 🔄 Reintentos y Backoff

Implementar **exponential backoff** para requests que fallen por timeout:

```typescript
import axios, { AxiosError } from 'axios';

async function retryableRequest<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  initialDelayMs = 1000
): Promise<T> {
  let attempt = 0;

  while (attempt < maxRetries) {
    try {
      return await fn();
    } catch (error) {
      const isAxiosError = axios.isAxiosError(error);
      const status = isAxiosError ? error.response?.status : undefined;

      // No reintentar en 4xx (excepto 409)
      if (status && status < 500 && status !== 409) {
        throw error;
      }

      attempt++;
      if (attempt >= maxRetries) throw error;

      const delayMs = initialDelayMs * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw new Error('Max retries exceeded');
}
```

---

## 📝 Resumen de Endpoints

| Método | Ruta | Rol | Propósito |
|--------|------|-----|----------|
| `POST` | `/api/reception/register` | Nurse | Registrar paciente |
| `POST` | `/api/cashier/call-next` | Cashier | Llamar siguiente |
| `POST` | `/api/cashier/validate-payment` | Cashier | Validar pago |
| `POST` | `/api/cashier/mark-payment-pending` | Cashier | Marcar pendiente |
| `POST` | `/api/cashier/mark-absent` | Cashier | Marcar ausencia |
| `POST` | `/api/medical/consulting-room/activate` | Doctor | Activar consultorio |
| `POST` | `/api/medical/consulting-room/deactivate` | Doctor | Desactivar consultorio |
| `POST` | `/api/medical/call-next` | Doctor | Reclamar paciente |
| `POST` | `/api/medical/start-consultation` | Doctor | Iniciar consulta |
| `POST` | `/api/medical/finish-consultation` | Doctor | Finalizar consulta |
| `POST` | `/api/medical/mark-absent` | Doctor | Marcar ausencia |
| `GET` | `/api/v1/waiting-room/{queueId}/queue-state` | All | Estado de cola |
| `GET` | `/api/v1/waiting-room/{queueId}/monitor` | Supervisor | Monitor |

---

## 🔗 Relacionado

* [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) — Contexto de negocio
* [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) — Modelos de datos
* [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
