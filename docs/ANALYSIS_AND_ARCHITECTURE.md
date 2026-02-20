# RLAPP Frontend — Análisis Exhaustivo y Arquitectura Recomendada

**Documento:** Análisis Backend + Propuesta de Arquitectura Frontend
**Fecha:** Febrero 2025
**Audiencia:** Equipo Frontend, Arquitectos

---

## 🎯 Ejecutivo

Se construirá una aplicación frontend moderna en **Next.js 16 (App Router) + TypeScript + pnpm** que:

- Consume 13 endpoints HTTP reales del backend (basados en análisis en vivo)
- Implementa 3 dashboards principales (Reception, Cashier, Medical)
- Maneja estado complejo con Zustand + TanStack Query
- Integra manejo de errores centralizado
- Utiliza validación con Zod
- Implementa autenticación con JWT (si el backend lo proporciona)

---

## 📊 Fase 1: Análisis Backend

### 1.1 Arquitectura Backend Identificada

**Patrón:** Hexagonal (Ports & Adapters) + Event Sourcing + CQRS

```
Request → API Endpoint → Command Handler → Aggregate → Events → EventStore
                                              ↓
                                         Outbox Pattern
                                              ↓
                                         RabbitMQ (distribuición asíncrona)
```

### 1.2 Stack Backend

| Componente | Tecnología | Versión |
|-----------|-----------|---------|
| Runtime | .NET | 10.0 |
| API | ASP.NET Core Minimal APIs | 10.0 |
| BD Write | PostgreSQL | 16 |
| BD Read | PostgreSQL | 16 (Proyecciones) |
| Messaging | RabbitMQ | 3.12 |

### 1.3 Endpoints Identificados

#### Commands (Write)

**Reception:**

- `POST /api/reception/register` → CheckInPatient
- `POST /api/waiting-room/check-in` → CheckInPatient (alias)

**Cashier:**

- `POST /api/cashier/call-next` → CallNextCashier
- `POST /api/cashier/validate-payment` → ValidatePayment
- `POST /api/cashier/mark-payment-pending` → MarkPaymentPending
- `POST /api/cashier/mark-absent` → MarkAbsentAtCashier
- `POST /api/cashier/cancel-payment` → CancelByPayment

**Medical:**

- `POST /api/medical/call-next` → ClaimNextPatient
- `POST /api/medical/consulting-room/activate` → ActivateConsultingRoom
- `POST /api/medical/consulting-room/deactivate` → DeactivateConsultingRoom
- `POST /api/medical/attending` → CallPatient (inferred)
- `POST /api/medical/complete-attention` → CompleteAttention (inferred)
- `POST /api/medical/mark-absent` → MarkAbsentAtConsultation (inferred)

#### Queries (Read)

**Waiting Room Queries:**

- `GET /api/v1/waiting-room/{queueId}/monitor` → WaitingRoomMonitorView
- `GET /api/v1/waiting-room/{queueId}/queue-state` → QueueStateView
- `GET /api/v1/waiting-room/{queueId}/next-turn` → NextTurnView
- `GET /api/v1/waiting-room/{queueId}/recent-history` → RecentAttentionRecords
- `POST /api/v1/waiting-room/{queueId}/rebuild` → Rebuild Projection (202 Accepted)

### 1.4 DTOs Identificados

```typescript
// TypeScript equivalents to build
interface CheckInPatientDto {
  queueId: string;
  patientId: string;
  patientName: string;
  priority: string;  // "High" | "Medium" | "Low"
  consultationType: string;  // "General" | "Dental" | "Surgery"
  age?: number;
  isPregnant?: boolean;
  notes?: string;
  actor: string;
}

interface CallNextCashierDto {
  queueId: string;
  actor: string;
  cashierDeskId?: string;
}

interface ValidatePaymentDto {
  queueId: string;
  patientId: string;
  actor: string;
  paymentReference?: string;
}

// ... (13 DTOs totales)
```

### 1.5 Features HTTP Identificadas

1. **CorrelationId:** Inyectado automáticamente para trazabilidad
2. **Arquitectura Minimal APIs:** Sin controladores tradicionales
3. **Health Checks:** `/health/live`, `/health/ready`
4. **Manejo de Errores:** Middleware global `ExceptionHandlerMiddleware`
5. **Desarrollo:** OpenAPI en `/openapi/v1.json`

### 1.6 Configuración de Ejecución

**Backend (Docker Compose):**

- API: `http://localhost:5000` (mapeado de 8080 interno)
- PostgreSQL: `localhost:5432`
- RabbitMQ: `localhost:15672` (management)

---

## 🏗️ Fase 2: Arquitectura Frontend Propuesta

### 2.1 Principios de Diseño

| Principio | Aplicación |
|-----------|-----------|
| **Separation of Concerns** | Features aisladas, Componentes sin lógica |
| **Type Safety** | TypeScript estricto, Zod para validación |
| **ISO/Client-aware** | Server Components para queries, Client para interacción |
| **API Layer** | Adapters centralizados, zero API calls en components |
| **State Management** | Zustand + TanStack Query (CQRS-like) |
| **Error Handling** | Capas centralizadas, no try-catch en componentes |
| **Accessibility** | Semantic HTML, ARIA labels, keyboard navigation |

### 2.2 Estructura de Carpetas

```
src/
 ├─ app/
 │   ├─ layout.tsx                        # Root layout (Providers)
 │   ├─ page.tsx                          # Home / Dashboard Selector
 │   ├─ reception/
 │   │   ├─ layout.tsx
 │   │   └─ page.tsx
 │   ├─ cashier/
 │   │   ├─ layout.tsx
 │   │   └─ page.tsx
 │   ├─ medical/
 │   │   ├─ layout.tsx
 │   │   └─ page.tsx
 │   └─ error.tsx, loading.tsx, not-found.tsx
 │
 ├─ components/
 │   ├─ ui/                               # Componentes de UI reutilizables (Shadcn-inspired)
 │   │   ├─ Button.tsx
 │   │   ├─ Input.tsx
 │   │   ├─ Card.tsx
 │   │   ├─ Badge.tsx
 │   │   ├─ Modal.tsx
 │   │   └─ ...
 │   ├─ common/                           # Componentes compartidos entre features
 │   │   ├─ Header.tsx
 │   │   ├─ Sidebar.tsx
 │   │   ├─ ErrorBoundary.tsx
 │   │   └─ LoadingSpinner.tsx
 │   └─ features/                         # Componentes específicos de dominio
 │       ├─ reception/
 │       │   ├─ PatientCheckInForm.tsx
 │       │   ├─ QueueMonitor.tsx
 │       │   └─ PatientList.tsx
 │       ├─ cashier/
 │       │   ├─ CashierCallNextButton.tsx
 │       │   ├─ PaymentValidator.tsx
 │       │   └─ CashierDashboard.tsx
 │       └─ medical/
 │           ├─ MedicalCallNextButton.tsx
 │           ├─ ConsultingRoomManager.tsx
 │           └─ MedicalDashboard.tsx
 │
 ├─ features/                             # Feature modules (lógica + types)
 │   ├─ reception/
 │   │   ├─ api.ts                        # API calls
 │   │   ├─ hooks.ts                      # Custom hooks (useMutation, useQuery)
 │   │   ├─ store.ts                      # Zustand store (local UI state)
 │   │   └─ types.ts                      # Types específicos de reception
 │   ├─ cashier/
 │   │   ├─ api.ts
 │   │   ├─ hooks.ts
 │   │   ├─ store.ts
 │   │   └─ types.ts
 │   └─ medical/
 │       ├─ api.ts
 │       ├─ hooks.ts
 │       ├─ store.ts
 │       └─ types.ts
 │
 ├─ services/
 │   ├─ api-client.ts                     # Axios instance (singleton)
 │   ├─ auth.ts                           # Authentication service
 │   ├─ error-handler.ts                  # Error handling centralizado
 │   └─ query-client.ts                   # TanStack Query config
 │
 ├─ lib/
 │   ├─ classnames.ts
 │   ├─ date-utils.ts
 │   ├─ format-utils.ts
 │   └─ validators.ts                     # Zod schemas
 │
 ├─ hooks/
 │   ├─ useAuth.ts
 │   ├─ useErrorHandler.ts
 │   ├─ useLoading.ts
 │   └─ usePolling.ts                     # Polling automático (3-5s)
 │
 ├─ types/
 │   ├─ common.ts                         # Tipos globales
 │   ├─ api.ts                            # Response/Request types
 │   ├─ domain.ts                         # Domain objects
 │   └─ errors.ts                         # Error types
 │
 ├─ config/
 │   ├─ env.ts                            # Variables de entorno tipadas
 │   ├─ constants.ts
 │   └─ api.config.ts                     # Endpoints, timeouts, etc.
 │
 ├─ store/                                # Estado global (Zustand)
 │   ├─ authStore.ts
 │   ├─ alertStore.ts                     # Notificaciones/alerts
 │   └─ errorStore.ts
 │
 └─ middleware/
     └─ apiErrorMiddleware.ts             # Request/Response interceptors
```

### 2.3 Patrones Implementados

#### API Adapter Layer

```typescript
// src/services/api-client.ts
export class ApiClient {
  private baseURL = process.env.NEXT_PUBLIC_API_URL;

  async post<T>(path: string, data: unknown): Promise<T> {
    // Inyecta CorrelationId
    // Maneja errores
    // Retorna tipo seguro
  }

  async get<T>(path: string): Promise<T> {
    // Polling inteligente
    // Caché automático
  }
}
```

#### Feature Pattern

```typescript
// src/features/reception/api.ts — API calls
export const receptionApi = {
  checkInPatient: (dto: CheckInPatientDto) =>
    apiClient.post<CheckInResponse>('/api/reception/register', dto),
};

// src/features/reception/hooks.ts — Custom hooks
export function useCheckInPatient() {
  return useMutation({
    mutationFn: receptionApi.checkInPatient,
    onSuccess: () => queryClient.invalidateQueries(...),
  });
}

// src/features/reception/store.ts — UI state (Zustand)
export const useReceptionStore = create((set) => ({
  selectedQueue: null,
  setSelectedQueue: (queueId) => set({ selectedQueue: queueId }),
}));
```

#### Server Component Pattern (for Queries)

```typescript
// src/app/reception/page.tsx
export default async function ReceptionPage() {
  // Polled query (3-5s interval)
  const queueState = await apiClient.get<QueueStateView>(
    `/api/v1/waiting-room/${queueId}/queue-state`
  );

  return (
    <>
      <QueueMonitor state={queueState} />
      <ClientInteractiveForm />  {/* Client component para mutations */}
    </>
  );
}
```

### 2.4 Stack Tecnológico (frontend)

| Propósito | Tecnología | Justificación |
|-----------|-----------|----------|
| **Framework** | Next.js 16 | Latest, App Router, Server Components |
| **Lenguaje** | TypeScript 5 | Strict mode, better IDE support |
| **UI** | Tailwind CSS 4 | Utility-first, production-ready |
| **Componentes** | Shadcn + custom | Accessible, composable |
| **State** | Zustand | Simple, performant para UI local |
| **Data Fetching** | TanStack Query v5 | CQRS-like, polling, caching |
| **HTTP Client** | Axios | Interceptors, type-safe |
| **Validation** | Zod | Type-safe runtime validation |
| **Forms** | React Hook Form | Lightweight integration con Zod |
| **Testing** | Vitest + RTL | Modern, fast |

---

## 🔐 Autenticación y Autorización

### 3.1 Análisis Backend

**Status:** No identificado autenticación en endpoints analizados
**Recomendación:**

1. Validar si backend requiere JWT
2. Si sí: Implementar login flow
3. Si no: Usar actor ID simple en payload

### 3.2 Implementación Propuesta

```typescript
// src/services/auth.ts
export async function login(username: string, password: string) {
  const response = await apiClient.post<{ token: string }>('/api/auth/login', {
    username,
    password,
  });

  // Store token en memory + cookie segura (httpOnly)
  setAuthToken(response.token);
  return response;
}

// src/middleware/apiErrorMiddleware.ts
export function createApiClient() {
  const instance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
  });

  // Inyectar token en cada request
  instance.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return instance;
}
```

---

## 🎯 Flujos Principales + UI States

### 4.1 Reception (Check-In)

**Flujo:**

1. Receptionist accede a `/reception`
2. Ve QueueMonitor (TanStack Query polling)
3. Completa forma CheckInPatient
4. Submit → useMutation → API POST
5. UI: loading → success/error

**States:**

- `idle` → `pending` → `success` | `error`
- Error recovery con retry automático
- Optimistic updates en lista

### 4.2 Cashier (Payment)

**Flujo:**

1. Cashier espera "next patient" (polling)
2. Hace click en CallNext → PatientId es retornado
3. Valida pago (ValidatePayment endpoint)
4. UI: pending payment → validated | pending | absent

**States:**

- `waiting_payment` → `validated` | `pending` | `absent`
- Retries configurables para pagos pendientes

### 4.3 Medical (Attention)

**Flujo:**

1. Doctor accede a `/medical`
2. Ve next-turn (polling)
3. Claim next patient → CompleteAttention
4. Mark consultation complete o absent

**States:**

- `waiting_consulting` → `calling` → `attending` | `absent`

---

## 🛡️ Manejo de Errores

### 5.1 Error Types

```typescript
// src/types/errors.ts
export type ApiError = {
  statusCode: number;
  message: string;
  details?: Record<string, unknown>;
};

export type ValidationError = {
  field: string;
  message: string;
};

export type NetworkError = {
  type: 'timeout' | 'connection' | 'cors';
};
```

### 5.2 Error Handling Strategy

```typescript
// src/services/error-handler.ts
export function handleApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;

    switch (status) {
      case 400: return 'Invalid input';
      case 401: return 'Please login again';
      case 403: return 'Access denied';
      case 404: return 'Resource not found';
      case 409: return 'Conflict (concurrent update?)';
      case 500: return 'Server error, try again later';
      default: return 'Unknown error occurred';
    }
  }

  if (error instanceof TypeError) {
    return 'Network error';
  }

  return 'Unknown error';
}
```

### 5.3 Error UI Component

```typescript
// src/components/common/ErrorBoundary.tsx
export function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [error, setError] = useState<Error | null>(null);

  return error ? (
    <ErrorDisplay
      error={error}
      onRetry={() => setError(null)}
    />
  ) : (
    <>
      {children}
      {/* ErrorToast en alert store */}
    </>
  );
}
```

---

## 📚 Validación (Zod)

```typescript
// src/lib/validators.ts
export const CheckInPatientSchema = z.object({
  queueId: z.string().min(1),
  patientId: z.string().min(1),
  patientName: z.string().min(2),
  priority: z.enum(['High', 'Medium', 'Low']),
  consultationType: z.enum(['General', 'Dental', 'Surgery']),
  age: z.number().optional(),
  isPregnant: z.boolean().optional(),
  notes: z.string().optional(),
  actor: z.string().min(1),
});

export type CheckInPatientInput = z.infer<typeof CheckInPatientSchema>;
```

---

## 🔄 Data Flow (Diagrama ASCII)

```
┌─────────────────────────────────────────────────────────────┐
│                   USER INTERACTION                           │
│                  (Click, Form submit)                        │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────────┐
│              CLIENT COMPONENT(S)                             │
│         (useCheckInPatient hook)                             │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────────┐
│         REACT HOOK FORM + ZOD VALIDATION                     │
│         (CheckInPatientSchema.parse)                         │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────────┐
│            TANSTACK QUERY MUTATION                           │
│         (useMutation.mutate)                                 │
└───────────────────┬─────────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────────┐
│             AXIOS POST REQUEST                               │
│    /api/reception/register (checked against config)         │
│    + CorrelationId header                                    │
│    + Authorization header (if auth)                          │
└───────────────────┬─────────────────────────────────────────┘
                    │
           ┌────────▼─────────┐
           │  BACKEND         │
           │  API RESPONSE    │
           └────────┬─────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
    ┌────▼────┐            ┌───▼────┐
    │ Success │            │ Error  │
    │ 200/201 │            │ 4xx/5x │
    └────┬────┘            └───┬────┘
         │                     │
    ┌────▼──────────────┐  ┌───▼──────────────┐
    │ Invalidate Queries│  │ Show error toast │
    │ Update UI state   │  │ Store error log  │
    │ Optimistic updates│  │ Retry option     │
    └───────────────────┘  └──────────────────┘
```

---

## 📝 Variables de Entorno

```bash
# .env.local (development)
NEXT_PUBLIC_API_URL=http://localhost:5000

# .env.production
NEXT_PUBLIC_API_URL=https://api.production.com
```

---

## ✅ Checklist de Implementación

- [ ] Estructura de carpetas creada
- [ ] Tipos TypeScript y DTOs completados
- [ ] API client (axios) configurado
- [ ] TanStack Query configurado (polling 3-5s)
- [ ] Zustand stores creados
- [ ] Error handling centralizado
- [ ] ✨ Reception dashboard + API integration
- [ ] ✨ Cashier dashboard + API integration
- [ ] ✨ Medical dashboard + API integration
- [ ] ✨ Landing/routing page
- [ ] Loading/error UI states
- [ ] Validación Zod en todas las formas
- [ ] README profesional
- [ ] Compilación sin errores
- [ ] Prueba con backend real (Docker)

---

## 🚀 Scripts Esperados (package.json)

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --ext .ts,.tsx",
    "type-check": "tsc --noEmit",
    "test": "vitest",
    "test:ui": "vitest --ui"
  }
}
```

---

## 📌 Notas Importantes

1. **No hay autenticación en backend actual** → Se asume JWT podría agregarse luego
2. **CorrelationId es mandatorio** → Inyectar en cada request para trazabilidad
3. **Polling activo (3-5s)** → Requerido para dashboards en tiempo real
4. **Future: WebSocket** → Implementar cuando backend lo soporte
5. **Arquitectura escalable** → Cada feature peut être testeable independientemente

---

**Próximo Paso:** Iniciar Fase 3 (Construcción)
