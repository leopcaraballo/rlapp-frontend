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

* Requisitos# RLAPP Frontend — Development Guidelines

**Guía de convenciones, calidad de código, testing y mejores prácticas.**

**Audiencia:** Todos los developers
**Duración de lectura:** 20 minutos

---

## 📐 Convenciones de Código

### Nombres

#### Componentes (PascalCase)

```typescript
// ✅ Correcto
export default function PatientRegistrationForm() {}
export default function QueueMonitor() {}

// ❌ Incorrecto
export default function patientRegistrationForm() {}
export default function queue-monitor() {}
```

#### Variables, Funciones (camelCase)

```typescript
// ✅ Correcto
const isLoading = false;
const getPatientById = (id: string) => { };
let nextPatientId = 'PAT-001';

// ❌ Incorrecto
const IsLoading = false;
const get_patient_by_id = (id: string) => { };
let next_patient_id = 'PAT-001';
```

#### Archivos

**Componentes:** PascalCase

```
✅ PatientForm.tsx
✅ QueueMonitor.tsx
❌ patientForm.tsx
❌ queue_monitor.tsx
```

**Hooks, Utils, Store:** camelCase

```
✅ useQueueState.ts
✅ apiClient.ts
✅ uiStore.ts
❌ UseQueueState.ts
❌ ApiClient.ts
```

**Types:** Directorio `types/` o sufijo `.types.ts`

```
✅ lib/types/patient.ts
✅ lib/domain/models.ts
❌ lib/PatientTypes.ts
```

---

## 🎨 TypeScript Estricto

### tsconfig.json

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "allowSyntheticDefaultImports": true,
    "moduleResolution": "bundler",
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Tipos Explícitos

```typescript
// ✅ Correcto: tipos explícitos
interface User {
  id: string;
  name: string;
  email: string;
}

const getUser = (id: string): Promise<User> => {
  // ...
};

function calculateAge(birthYear: number): number {
  return new Date().getFullYear() - birthYear;
}

// ❌ Incorrecto: tipos implícitos
const getUser = (id) => {
  // ...
};

function calculateAge(birthYear) {
  return new Date().getFullYear() - birthYear;
}
```

### Evitar `any`

```typescript
// ❌ Nunca
const handleResponse = (data: any) => {
  // Perdiste seguridad de tipo
};

// ✅ Siempre
interface ApiResponse {
  success: boolean;
  data?: User;
}

const handleResponse = (data: ApiResponse) => {
  // Tipo-seguro
};
```

---

## 🧹 Linting & Formatting

### ESLint + Prettier

```bash
pnpm add -D eslint prettier eslint-config-next

npx eslint . --fix    # Arreglar automáticamente
npx prettier . --write # Formatear código
```

### .eslintrc.json

```json
{
  "extends": "next/core-web-vitals",
  "rules": {
    "no-unused-vars": "error",
    "no-console": "warn",
    "prefer-const": "error",
    "no-var": "error"
  }
}
```

### .prettierrc

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 88
}
```

### Git Hooks (Husky + lint-staged)

```bash
pnpm add -D husky lint-staged

npx husky install
npx husky add .husky/pre-commit "npx lint-staged"
```

**package.json:**

```json
{
  "lint-staged": {
    "**/*.{ts,tsx}": "eslint --fix",
    "**/*.{ts,tsx,json,css}": "prettier --write"
  }
}
```

---

## 📁 Estructura de Componentes

### Componente Pequeño

```typescript
// components/ui/button.tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'font-semibold rounded transition',
          variant === 'primary' && 'bg-blue-600 text-white hover:bggbg-blue-700',
          variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300',
          variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700',
          size === 'sm' && 'px-2 py-1 text-sm',
          size === 'md' && 'px-4 py-2',
          size === 'lg' && 'px-6 py-3 text-lg',
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? 'Loading...' : children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
```

### Componente Medio (Con Lógica)

```typescript
// components/reception/PatientRegistrationContainer.tsx
'use client';

import { useRegisterPatient } from '@/lib/hooks/useReceptionApi';
import { useUIStore } from '@/lib/store/uiStore';
import RegistrationForm from './RegistrationForm';

export default function PatientRegistrationContainer() {
  const { mutate, isPending, error } = useRegisterPatient();
  const { addNotification } = useUIStore();

  const handleSubmit = async (formData: any) => {
    try {
      await mutate(formData);
      addNotification('Patient registered successfully', 'success');
    } catch (err) {
      addNotification(`Registration failed: ${err.message}`, 'error');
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

### Componente Grande (Feature)

```typescript
// components/cashier/CashierDashboard.tsx
'use client';

import { useEffect, useState } from 'react';
import { useCashierWorkflow } from '@/lib/hooks/useCashierWorkflow';
import NextPatientCard from './NextPatientCard';
import PaymentForm from './PaymentForm';
import PaymentHistory from './PaymentHistory';

interface CashierDashboardProps {
  queueId: string;
  cashierId: string;
}

export default function CashierDashboard({ queueId, cashierId }: CashierDashboardProps) {
  const [currentPatientId, setCurrentPatientId] = useState<string | null>(null);
  const { nextPatient, handlePaymentValidation } = useCashierWorkflow(queueId);

  // Lógica específica del dashboard
  const handleCallNext = () => {
    if (nextPatient) {
      setCurrentPatientId(nextPatient.patientId);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4 p-6">
      <section>
        <h2 className="text-xl font-bold mb-4">Next Patient</h2>
        <NextPatientCard patient={nextPatient} onCall={handleCallNext} />
      </section>

      {currentPatientId && (
        <section>
          <h2 className="text-xl font-bold mb-4">Payment</h2>
          <PaymentForm
            patientId={currentPatientId}
            onValidated={() => handlePaymentValidation()}
          />
        </section>
      )}

      <section className="col-span-2">
        <h2 className="text-xl font-bold mb-4">History</h2>
        <PaymentHistory queueId={queueId} />
      </section>
    </div>
  );
}
```

---

## 🧪 Testing

### Unit Test (Utility Function)

```typescript
// lib/utils/time.test.ts
import { calculateWaitTime } from './time';

describe('calculateWaitTime', () => {
  it('returns minutes between two dates', () => {
    const arrivalTime = new Date('2026-02-20T14:00:00');
    const currentTime = new Date('2026-02-20T14:05:30');

    const result = calculateWaitTime(arrivalTime, currentTime);

    expect(result).toBe(5); // 5 minutos
  });

  it('returns 0 if same time', () => {
    const time = new Date('2026-02-20T14:00:00');
    const result = calculateWaitTime(time, time);

    expect(result).toBe(0);
  });
});
```

### Component Test

```typescript
// components/reception/RegistrationForm.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import RegistrationForm from './RegistrationForm';

describe('RegistrationForm', () => {
  it('renders all form fields', () => {
    const mockSubmit = jest.fn();
    render(<RegistrationForm onSubmit={mockSubmit} />);

    expect(screen.getByLabelText(/patient name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/consultation type/i)).toBeInTheDocument();
  });

  it('calls onSubmit with form data', async () => {
    const mockSubmit = jest.fn();
    render(<RegistrationForm onSubmit={mockSubmit} />);

    fireEvent.change(screen.getByLabelText(/patient name/i), {
      target: { value: 'Juan Pérez' },
    });
    fireEvent.change(screen.getByLabelText(/consultation type/i), {
      target: { value: 'General' },
    });

    fireEvent.click(screen.getByRole('button', { name: /register/i }));

    // Esperar a que se llame onSubmit
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          patientName: 'Juan Pérez',
          consultationType: 'General',
        })
      );
    });
  });

  it('shows error message when provided', () => {
    const mockSubmit = jest.fn();
    render(
      <RegistrationForm
        onSubmit={mockSubmit}
        error="Registration failed"
      />
    );

    expect(screen.getByText('Registration failed')).toBeInTheDocument();
  });
});
```

### Integration Test

```typescript
// tests/integration/reception.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { useRegisterPatient } from '@/lib/hooks/useReceptionApi';

describe('Reception Workflow', () => {
  it('registers patient successfully', async () => {
    const { result } = renderHook(() => useRegisterPatient());

    act(() => {
      result.current.mutate({
        queueId: 'QUEUE-01',
        patientId: 'PAT-001',
        patientName: 'Juan Pérez',
        priority: 'High',
        consultationType: 'General',
        actor: 'nurse-001',
      });
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
  });
});
```

### E2E Test (Playwright)

```typescript
// tests/e2e/reception.spec.ts
import { test, expect } from '@playwright/test';

test('receptionist can register and see patient in queue', async ({ page }) => {
  // Navigate to reception
  await page.goto('http://localhost:3000/reception');

  // Fill form
  await page.fill('input[placeholder*="patient name"]', 'Juan Pérez');
  await page.fill('input[placeholder*="consultation"]', 'General');

  // Submit
  await page.click('button:has-text("Register")');

  // Verify success message
  await expect(
    page.locator('text=Patient registered successfully')
  ).toBeVisible();

  // Verify patient in queue
  await expect(
    page.locator('text=Juan Pérez')
  ).toBeVisible();
});
```

---

## 🔍 Code Review Checklist

Al revisar un PR, verificar:

### Funcionalidad

* [ ] ¿Funciona como se esperaba?
* [ ] ¿Manejar bien los errores?
* [ ] ¿Se probó en múltiples navegadores?

### Código

* [ ] ¿TypeScript estricto (sin `any`)?
* [ ] ¿Nombres claros y descriptivos?
* [ ] ¿Funciones pequeñas y enfocadas (max 50 líneas)?
* [ ] ¿No hay código duplicado?
* [ ] ¿Comentarios donde es necesario (NOT obviós)?

### Testing

* [ ] ¿Tests para casos principales?
* [ ] ¿Tests para casos edge?
* [ ] ¿>70% de cobertura en rutas críticas?

### Performance

* [ ] ¿No hay re-renders innecesarios?
* [ ] ¿Imágenes optimizadas?
* [ ] ¿No hay console.logs en producción?

### Accesibilidad

* [ ] ¿Labels para inputs?
* [ ] ¿Navegación por teclado?
* [ ] ¿WCAG 2.1 AA mínimo?

### Seguridad

* [ ] ¿No hay secrets en código?
* [ ] ¿Validación en entrada?
* [ ] ¿Sanitizar HTML si es necesario?

---

## 📝 Ejemplo Componente Real (Completo)

```typescript
// components/cashier/PaymentValidationCard.tsx
'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { useUIStore } from '@/lib/store/uiStore';
import Button from '@/components/ui/button';
import { Patient } from '@/lib/domain/models';
import { handleApiError } from '@/lib/api/errorHandler';

interface PaymentValidationCardProps {
  patient: Patient;
  queueId: string;
  onSuccess?: () => void;
}

/**
 * Card para validación de pagos en taquilla
 * Maneja la entrada de usuario y orquestación de llamadas API
 */
export default function PaymentValidationCard({
  patient,
  queueId,
  onSuccess,
}: PaymentValidationCardProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const { addNotification } = useUIStore();

  // Query: obtener historial de intentos
  const { data: paymentHistory } = useQuery({
    queryKey: ['payment-history', patient.id],
    queryFn: async () => {
      const { data } = await apiClient.get(
        `/api/v1/waiting-room/${queueId}/patient/${patient.id}/payment-history`
      );
      return data;
    },
  });

  // Mutation: validar pago
  const { mutate: validatePayment, isPending } = useMutation({
    mutationFn: async () => {
      const response = await apiClient.post(
        '/api/cashier/validate-payment',
        {
          queueId,
          patientId: patient.id,
          paymentMethod,
          actor: 'cashier-001',
        }
      );
      return response.data;
    },
    onSuccess: () => {
      addNotification('Payment validated successfully', 'success');
      onSuccess?.();
    },
    onError: (error) => {
      const apiError = handleApiError(error);
      if (apiError) {
        addNotification(apiError.message, 'error');
      }
    },
  });

  const attemptNumber = paymentHistory?.attemptCount ?? 0;
  const maxAttempts = 3;
  const isLastAttempt = attemptNumber >= maxAttempts - 1;

  return (
    <div className="border rounded-lg p-4 bg-white shadow-md">
      <div className="mb-4">
        <h3 className="text-lg font-bold">{patient.name}</h3>
        <p className="text-sm text-gray-600">ID: {patient.id}</p>
      </div>

      <div className="mb-4 p-3 bg-gray-50 rounded">
        <p className="text-sm font-semibold">
          Attempt: <span className={isLastAttempt ? 'text-red-600 font-bold' : ''}>
            {attemptNumber + 1}/{maxAttempts}
          </span>
        </p>
        {isLastAttempt && (
          <p className="text-sm text-red-600 mt-2">⚠️ Last attempt before cancellation</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Payment Method</label>
        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value as 'card' | 'cash')}
          disabled={isPending}
          className="w-full border rounded px-3 py-2"
        >
          <option value="card">Card</option>
          <option value="cash">Cash</option>
        </select>
      </div>

      <div className="flex gap-2">
        <Button
          variant="primary"
          onClick={() => validatePayment()}
          disabled={isPending}
          isLoading={isPending}
          className="flex-1"
        >
          Validate Payment
        </Button>
        <Button variant="secondary" className="flex-1">
          Mark Pending
        </Button>
      </div>
    </div>
  );
}
```

---

## 📊 Git Workflow

### Commits

```
Format: <type>(<scope>): <subject>

✅ Correcto:
feat(reception): add patient registration form
fix(cashier): handle payment timeout correctly
docs(frontend): update API manual
chore(deps): upgrade react-query

❌ Incorrecto:
fixed bug
updated code
more stuff
```

**Tipos:**

* `feat`: Nueva feature
* `fix`: Corrección de bug
* `docs`: Documentación
* `test`: Tests
* `chore`: Cambios internos (deps, config)
* `refactor`: Refactorización sin cambios funcionales

### Branches

```
main
├── develop
├── feature/reception-form
├── fix/payment-timeout
└── docs/api-manual
```

### Pull Request Template

```markdown
## Description
Breve descripción de qué cambia

## Related Issue
Closes #123

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change

## Testing
Describe las pruebas realizadas

## Screenshots (si aplica)
```

---

## 🚀 Despliegue

### Build

```bash
pnpm build

# Verifica que no haya errores TypeScript
pnpm exec tsc --noEmit
```

### Testing Pre-deploy

```bash
pnpm test:unit
pnpm test:e2e
pnpm lint
```

### Environment

`.env.production`:

```
NEXT_PUBLIC_API_BASE_URL=https://api.rlapp.com
NEXT_PUBLIC_ENVIRONMENT=production
```

---

## 📚 Lectura Recomendada

* [React Best Practices](https://react.dev/learn)
* [TypeScript Handbook](https://www.typescriptlang.org/docs/)
* [Next.js Documentation](https://nextjs.org/docs)
* [Testing JavaScript](https://testingjavascript.com/)

---

## 🔗 Relacionado

* [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md)
* [README.md](README.md)
* [ONBOARDING.md](ONBOARDING.md)

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
