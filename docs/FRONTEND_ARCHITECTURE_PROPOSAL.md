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

* Requisitos# RLAPP Frontend — Architecture Proposal

**Propuesta técnica arquitectónica para Next.js + TypeScript + estado global + API integration.**

**Audiencia:** Frontend Architects, Tech Leads
**Duración de lectura:** 35 minutos

---

## 🎯 Objetivo

Diseñar una frontend **escalable, mantenible y profesional** que:

- ✅ Espeje arquitectura hexagonal del backend
- ✅ Separe concerns claramente (UI, Domain, Infrastructure)
- ✅ Sea testeable y mantenible
- ✅ Facilite colaboración de equipo grande
- ✅ Soporte features complejas (múltiples roles, máquina de estados)

---

## 📚 Stack Recomendado

### Framework & Language

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **Framework** | Next.js 14+ (App Router) | Server components, SSR, built-in routing |
| **Language** | TypeScript 5.1+ | Type safety, IDE support, documentación |
| **React** | 18+ | Latest features, performance |

### State Management

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **Local State** | Zustand | Ligero, simple, excelente DevX |
| **Remote Data** | TanStack Query (React Query) | Caché, sync, refetch automático |
| **Async Ops** | TanStack Query mutations | Reemplaza Redux Thunk, más simple |

### API & Validation

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **HTTP Client** | Axios | Interceptors, retries, timeout |
| **Validation** | Zod | Type-safe, integrable con TypeScript |
| **Forms** | React Hook Form + Zod | Ligero, performant, validated |

### Styling

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **CSS Framework** | Tailwind CSS | Utility-first, configurable |
| **Component Lib** | Radix UI + Tailwind | Accesible, unstyled, completo control |

### Testing

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **Unit Tests** | Vitest | Fast, ESM native, Jest-compatible |
| **Component Tests** | React Testing Library | User-centric, best practices |
| **E2E Tests** | Playwright | Cross-browser, reliable |

### Dev Tools

| Componente | Recomendación | Razón |
|-----------|--------------|-------|
| **Linter** | ESLint 9+ | Code quality |
| **Formatter** | Prettier | Code consistency |
| **Git Hooks** | Husky + lint-staged | Enforce quality |

---

## 📁 Estructura de Carpetas

```
rlapp-frontend/
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   ├── (auth)/                    # Route group: Auth pages
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/               # Route group: Role-based dashboards
│   │   ├── reception/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── components/
│   │   ├── cashier/
│   │   │   └── ...
│   │   └── medical/
│   │       └── ...
│   ├── providers.tsx              # React Context, Query, Zustand
│   └── api/                       # API routes (si necesarios)
│
├── lib/
│   ├── api/
│   │   ├── client.ts              # Axios instance + interceptors
│   │   ├── types.ts               # DTO types
│   │   ├── endpoints/
│   │   │   ├── reception.ts       # Reception API calls
│   │   │   ├── cashier.ts         # Cashier API calls
│   │   │   └── medical.ts         # Medical API calls
│   │   └── errorHandler.ts        # Error handling
│   │
│   ├── store/
│   │   ├── authStore.ts           # Zustand: auth state
│   │   ├── uiStore.ts             # Zustand: UI state (notifications, etc)
│   │   └── types.ts               # Store types
│   │
│   ├── hooks/
│   │   ├── useApi.ts              # Generic react-query hook
│   │   ├── useReceptionApi.ts      # Reception-specific hooks
│   │   ├── useCashierApi.ts        # Cashier-specific hooks
│   │   ├── useQueue.ts             # Queue state hook
│   │   └── useAuth.ts              # Auth hook
│   │
│   ├── domain/
│   │   ├── models.ts              # Business models (Patient, Queue, etc)
│   │   ├── validators.ts          # Business validations
│   │   └── mappers.ts             # DTO ↔ Domain model
│   │
│   ├── utils/
│   │   ├── time.ts                # Date/time utilities
│   │   ├── string.ts              # String utilities
│   │   └── validators.ts          # General validators
│   │
│   └── constants.ts               # App-wide constants
│
├── components/
│   ├── ui/                        # Presentational (button, input, etc)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   │
│   ├── common/                    # App-wide components
│   │   ├── header.tsx
│   │   ├── navigation.tsx
│   │   ├── errorBoundary.tsx
│   │   └── loadingSpinner.tsx
│   │
│   ├── reception/                 # Reception feature components
│   │   ├── RegistrationForm.tsx
│   │   ├── PatientList.tsx
│   │   └── QueueMonitor.tsx
│   │
│   ├── cashier/                   # Cashier feature components
│   │   ├── PaymentForm.tsx
│   │   ├── NextPatientCard.tsx
│   │   └── PaymentHistory.tsx
│   │
│   └── medical/                   # Medical feature components
│       ├── ConsultingRoomActivator.tsx
│       ├── PatientClaimCard.tsx
│       └── ConsultationForm.tsx
│
├── public/                        # Static assets
│   ├── images/
│   └── icons/
│
├── styles/
│   ├── globals.css
│   └── variables.css
│
├── tests/
│   ├── unit/
│   │   ├── domain/
│   │   ├── hooks/
│   │   └── utils/
│   ├── integration/
│   │   ├── reception/
│   │   ├── cashier/
│   │   └── medical/
│   └── e2e/
│       ├── login.spec.ts
│       └── reception.spec.ts
│
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── package.json
├── vitest.config.ts
└── playwright.config.ts
```

---

## 🏗️ Capas Arquitectónicas (Espejo del Backend)

### 1. Presentation Layer (UI Components)

**Responsabilidades:**

- Renderizar UI
- Capturar input del usuario
- Mostrar datos

**Restricciones:**

- ❌ Sin lógica de negocio
- ❌ Sin llamadas API directas
- ❌ Sin estado global directo

**Ejemplo: RegistrationForm.tsx**

```typescript
// components/reception/RegistrationForm.tsx
'use client';

import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { registerPatientSchema, type RegisterPatientInput } from '@/lib/domain/models';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';

interface RegistrationFormProps {
  onSubmit: (data: RegisterPatientInput) => Promise<void>;
  isPending?: boolean;
  error?: string;
}

export default function RegistrationForm({
  onSubmit,
  isPending = false,
  error,
}: RegistrationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterPatientInput>({
    resolver: zodResolver(registerPatientSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name">Patient Name</label>
        <Input {...register('patientName')} placeholder="John Doe" />
        {errors.patientName && (
          <span className="text-red-500 text-sm">{errors.patientName.message}</span>
        )}
      </div>

      <div>
        <label htmlFor="type">Consultation Type</label>
        <Input {...register('consultationType')} placeholder="General" />
        {errors.consultationType && (
          <span className="text-red-500 text-sm">{errors.consultationType.message}</span>
        )}
      </div>

      {error && <div className="bg-red-100 p-3 rounded text-red-700">{error}</div>}

      <Button type="submit" disabled={isPending}>
        {isPending ? 'Registering...' : 'Register Patient'}
      </Button>
    </form>
  );
}
```

**Características:**

- ✅ Pure UI: recibe props, emite eventos
- ✅ Testeable: mockeables todas sus props
- ✅ Accesible: labels, error messages
- ✅ Sin dependencias: sin useQuery, sin fetch

---

### 2. Domain Layer (Modelos de Negocio)

**Responsabilidades:**

- Tipos de datos
- Validaciones de negocio
- Transformaciones (DTO ↔ Domain model)

**Ejemplo: models.ts**

```typescript
// lib/domain/models.ts
import { z } from 'zod';

// DTO (Data Transfer Object) - Del backend
export interface PatientDTO {
  patientId: string;
  patientName: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: string;
}

// Domain Model - En el frontend
export interface Patient {
  id: string;
  name: string;
  priority: Priority;
  status: PatientStatus;
  checkInTime: Date;
  waitDuration: number; // en minutos
}

// Value Objects
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type PatientStatus =
  | 'waiting-cashier'
  | 'in-cashier'
  | 'payment-validated'
  | 'waiting-consultation'
  | 'in-consultation'
  | 'completed'
  | 'cancelled';

// Validaciones
export const registerPatientSchema = z.object({
  queueId: z.string().min(1),
  patientId: z.string().min(1).max(20),
  patientName: z.string().min(2).max(100),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  consultationType: z.string().min(2).max(100),
  notes: z.string().optional(),
});

export type RegisterPatientInput = z.infer<typeof registerPatientSchema>;

// Mappers
export function mapDTOToModel(dto: PatientDTO): Patient {
  return {
    id: dto.patientId,
    name: dto.patientName,
    priority: dto.priority.toLowerCase() as Priority,
    status: mapStatusDTOToModel(dto.status),
    checkInTime: new Date(), // De evento
    waitDuration: 0, // Calculado
  };
}

function mapStatusDTOToModel(dtoStatus: string): PatientStatus {
  const mapping: Record<string, PatientStatus> = {
    EnEsperaTaquilla: 'waiting-cashier',
    EnTaquilla: 'in-cashier',
    PagoValidado: 'payment-validated',
    EnEsperaConsulta: 'waiting-consultation',
    EnConsulta: 'in-consultation',
    Finalizado: 'completed',
    Cancelado: 'cancelled',
  };
  return mapping[dtoStatus] || 'waiting-cashier';
}
```

**Características:**

- ✅ Tipo-seguro con Zod
- ✅ Separación DTO ↔ Domain
- ✅ Mappers reutilizables
- ✅ Sin dependencias externas

---

### 3. Application Layer (Casos de Uso)

**Responsabilidades:**

- Orquestar flujos (componente + API + estado)
- Manejo de errores
- Trazabilidad

**Ejemplo: useReceptionApi.ts**

```typescript
// lib/hooks/useReceptionApi.ts
import { useMutation, useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { registerPatientSchema, type RegisterPatientInput } from '@/lib/domain/models';
import { handleApiError } from '@/lib/api/errorHandler';
import { v4 as uuidv4 } from 'uuid';

export function useRegisterPatient() {
  return useMutation({
    mutationFn: async (input: RegisterPatientInput) => {
      const response = await apiClient.post('/api/reception/register', input, {
        headers: {
          'X-Correlation-Id': uuidv4(),
        },
      });
      return response.data;
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      if (apiError) {
        // Mostrar notificación
        console.error(apiError.message);
      }
    },
  });
}

export function useQueueState(queueId: string) {
  return useQuery({
    queryKey: ['queue', queueId],
    queryFn: async () => {
      const { data } = await apiClient.get(
        `/api/v1/waiting-room/${queueId}/queue-state`
      );
      return data;
    },
    refetchInterval: 5000, // Poll cada 5s
  });
}
```

**Características:**

- ✅ Encapsula logic de llamadas API
- ✅ Reutilizable en múltiples componentes
- ✅ Manejo de errores centralizado
- ✅ Caché automático con React Query

---

### 4. Infrastructure Layer (HTTP, State, etc)

**Responsabilidades:**

- Cliente HTTP (Axios)
- Estado global (Zustand)
- Persistencia local (localStorage)

**Ejemplo: apiClient.ts**

```typescript
// lib/api/client.ts
import axios, { AxiosInstance } from 'axios';
import { v4 as uuidv4 } from 'uuid';

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Inyectar token y correlation ID
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (!config.headers['X-Correlation-Id']) {
    config.headers['X-Correlation-Id'] = uuidv4();
  }

  return config;
});

// Response Interceptor: Manejar errores globales
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

**Características:**

- ✅ Interceptores para auth y correlation ID
- ✅ Manejo centralizado de 401
- ✅ Timeout configurable
- ✅ Fácil de extender

---

## 🎯 Patrones de Diseño Recomendados

### Patrón 1: Container/Presentational

**Container** (lógica):

```typescript
// components/reception/RegistrationContainer.tsx
'use client';

import { useRegisterPatient } from '@/lib/hooks/useReceptionApi';
import { useUIStore } from '@/lib/store/uiStore';
import RegistrationForm from './RegistrationForm';

export default function RegistrationContainer() {
  const { mutate, isPending, error } = useRegisterPatient();
  const { showNotification } = useUIStore();

  const handleSubmit = async (data) => {
    try {
      await mutate(data);
      showNotification('Patient registered successfully', 'success');
    } catch (err) {
      showNotification('Registration failed', 'error');
    }
  };

  return (
    <RegistrationForm
      onSubmit={handleSubmit}
      isPending={isPending}
      error={error?.message}
    />
  );
}
```

**Presentational** (UI):

```typescript
// components/reception/RegistrationForm.tsx
'use client';

interface RegistrationFormProps {
  onSubmit: (data: any) => Promise<void>;
  isPending?: boolean;
  error?: string;
}

export default function RegistrationForm({
  onSubmit,
  isPending = false,
  error,
}: RegistrationFormProps) {
  // Pure UI - Testeable sin mocks complejos
  return (...)
}
```

**Beneficios:**

- ✅ Separación de concerns
- ✅ Componentes presentacionales reutilizables
- ✅ Lógica fácil de testear

---

### Patrón 2: React Query + Zustand

**React Query:** Datos remotos (caché automático)
**Zustand:** Estado local de UI (tema, notifications)
**No necesitas:** Redux, Context complejo

```typescript
// Datos remotos (React Query)
const { data: patients } = useQueueState('QUEUE-01');

// Estado UI (Zustand)
const { notifications } = useUIStore();

// Lo mejor de ambos mundos
```

---

### Patrón 3: Custom Hooks para Lógica

```typescript
// lib/hooks/useCashierWorkflow.ts
export function useCashierWorkflow(queueId: string) {
  const { data: nextPatient } = useNextPatient(queueId);
  const { mutate: validatePayment } = useValidatePayment();
  const { showNotification } = useUIStore();

  const handlePaymentValidation = async () => {
    try {
      await validatePayment({
        queueId,
        patientId: nextPatient?.patientId,
      });
      showNotification('Payment validated', 'success');
    } catch (error) {
      showNotification('Payment failed', 'error');
    }
  };

  return {
    nextPatient,
    handlePaymentValidation,
  };
}
```

**Uso en componente:**

```typescript
const { nextPatient, handlePaymentValidation } = useCashierWorkflow('QUEUE-01');
```

---

## 🔄 Estado Global: Zustand vs Context

### Zustand (Recomendado)

```typescript
// lib/store/uiStore.ts
import { create } from 'zustand';

interface UIStore {
  notifications: Array<{ id: string; message: string; type: 'success' | 'error' }>;
  addNotification: (message: string, type: 'success' | 'error') => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  notifications: [],
  addNotification: (message, type) =>
    set((state) => ({
      notifications: [...state.notifications, { id: Date.now().toString(), message, type }],
    })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
```

**Ventajas:**

- ✅ Simple, sin boilerplate
- ✅ No requiere Provider
- ✅ Performant (no re-renders extraos)

### Context (Para autenticación)

```typescript
// app/providers.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/lib/context/authContext';

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </QueryClientProvider>
  );
}
```

---

## 📋 Validaciones: Backend + Frontend

**Patrón:** Validar en AMBOS lados

```typescript
// Backend (C#): Valida reglas de negocio complejas
// POST /api/reception/register debe validar:
// - Cola no sobrecapacidad
// - Paciente no duplicado
// - Prioridad válida

// Frontend (TypeScript): Valida entrada de usuario
const registerPatientSchema = z.object({
  patientName: z.string().min(2).max(100),
  consultationType: z.string().min(2).max(100),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
});

// Flujo:
// 1. Frontend valida ✓ input (fast, UX)
// 2. Backend valida ✓ reglas (seguridad, negocio)
// 3. Si backend falla: muestra error al usuario
```

---

## 🧪 Testing Strategy

### Unit Tests

```typescript
// lib/domain/models.test.ts
import { mapStatusDTOToModel } from '@/lib/domain/models';

describe('mapStatusDTOToModel', () => {
  it('maps EnEsperaTaquilla to waiting-cashier', () => {
    const result = mapStatusDTOToModel('EnEsperaTaquilla');
    expect(result).toBe('waiting-cashier');
  });

  it('returns waiting-cashier for unknown status', () => {
    const result = mapStatusDTOToModel('UnknownStatus');
    expect(result).toBe('waiting-cashier');
  });
});
```

### Component Tests

```typescript
// components/reception/RegistrationForm.test.tsx
import { render, screen } from '@testing-library/react';
import RegistrationForm from './RegistrationForm';

describe('RegistrationForm', () => {
  it('renders form fields', () => {
    render(<RegistrationForm onSubmit={jest.fn()} />);
    expect(screen.getByLabelText(/patient name/i)).toBeInTheDocument();
  });

  it('shows error message', () => {
    render(
      <RegistrationForm
        onSubmit={jest.fn()}
        error="Validation failed"
      />
    );
    expect(screen.getByText('Validation failed')).toBeInTheDocument();
  });
});
```

### E2E Tests

```typescript
// tests/e2e/reception.spec.ts
import { test, expect } from '@playwright/test';

test('receptionist can register patient', async ({ page }) => {
  await page.goto('http://localhost:3000/reception');

  await page.fill('input[placeholder="John Doe"]', 'Juan Pérez');
  await page.fill('input[placeholder="General"]', 'General');

  await page.click('button:has-text("Register Patient")');

  await expect(
    page.locator('text=Patient registered successfully')
  ).toBeVisible();
});
```

---

## 🔐 Seguridad

### JWT Token Handling

```typescript
// localStorage is OK for JWT in browser
// But consider httpOnly cookies para mejorar seguridad
localStorage.setItem('accessToken', response.data.token);

// Incluir en todos los requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Limpiar en logout
const handleLogout = () => {
  localStorage.removeItem('accessToken');
  window.location.href = '/login';
};
```

### CSRF Protection

Next.js lo maneja automáticamente con cookies y Server Actions.

### HTTPS Only (en producción)

Configurar en `.env.production`:

```
NEXT_PUBLIC_API_BASE_URL=https://api.rlapp.com
```

---

## 🚀 Performance

### Code Splitting Automático

Next.js lo hace por defecto con App Router:

```typescript
// Cada página es un bundle separado
app/reception/page.tsx  // Bundle separado
app/cashier/page.tsx    // Bundle diferente
```

### Image Optimization

```typescript
import Image from 'next/image';

export default function Logo() {
  return (
    <Image
      src="/logo.png"
      alt="RLAPP Logo"
      width={100}
      height={100}
      priority // Load first
    />
  );
}
```

### Lazy Loading Componentes

```typescript
import dynamic from 'next/dynamic';

const Payment = dynamic(() => import('@/components/cashier/PaymentForm'), {
  loading: () => <div>Loading...</div>,
});
```

---

## 📚 Dependencias Completas

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0",
    "@tanstack/react-query": "^5.0.0",
    "@tanstack/react-query-devtools": "^5.0.0",
    "zustand": "^4.4.0",
    "zod": "^3.22.0",
    "react-hook-form": "^7.48.0",
    "@hookform/resolvers": "^3.3.0",
    "uuid": "^9.0.0",
    "clsx": "^2.0.0",
    "tailwindcss": "^3.3.0",
    "@radix-ui/react-dialog": "^1.1.0",
    "@radix-ui/react-alert-dialog": "^1.0.0"
  },
  "devDependencies": {
    "typescript": "^5.2.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "eslint": "^8.50.0",
    "eslint-config-next": "^14.0.0",
    "prettier": "^3.0.0",
    "vitest": "^0.34.0",
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.1.0",
    "playwright": "^1.38.0"
  }
}
```

---

## 🔗 Relacionado

- [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) — Contexto negocio
- [API_MANUAL.md](API_MANUAL.md) — Endpoints disponibles
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar
- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) — Máquina de estados

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
**Justificación:** Espeja arquitectura backend, escalable, testeable, mantenible
