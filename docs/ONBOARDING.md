# RLAPP Frontend — Onboarding Completo

## 📌 Introducción

Esta guía te lleva **paso a paso** desde cero hasta teniendo un frontend funcional conectado a la API.

**Tiempo estimado:** 30-45 minutos
**Requisitos previos:** Node.js 18.17+, Docker, Git

---

## 1️⃣ Preparar el Backend

### 1.1 Clonar Repositorio

```bash
cd ~/projects
git clone <backend-repo-url> rlapp-backend
cd rlapp-backend
```

### 1.2 Verificar Estructura

```bash
ls -la
# Debería mostrar:
# - docker-compose.yml
# - src/
# - docs/
# - RLAPP.slnx
```

### 1.3 Iniciar Servicios con Docker Compose

```bash
# Verificar que Docker está corriendo
docker --version

# Iniciar PostgreSQL, RabbitMQ, API
docker-compose up -d

# Listar contenedores
docker-compose ps
```

**Esperado:**

```
NAME           STATUS        PORTS
postgres       Up 2 seconds  5432
rabbitmq       Up 2 seconds  5672, 15672
rlapp-api      Up 2 seconds  5000
```

### 1.4 Esperar a que la API esté lista

```bash
# Esperar ~10 segundos para inicialización
sleep 10

# Verificar salud
curl -s http://localhost:5000/health/ready | jq .

# Esperado:
# {
#   "status": "Healthy"
# }
```

Si falla, ver logs:

```bash
docker-compose logs rlapp-api
```

---

## 2️⃣ Crear Proyecto Next.js

### 2.1 Generar Proyecto

```bash
# En directorio hermano
cd ~/projects
npx create-next-app@latest rlapp-frontend \
  --typescript \
  --tailwind \
  --eslint \
  --app

# Responder a prompts:
# ✔ ESLint? Yes
# ✔ Src directory? No
# ✔ Import alias? Yes (usar @/*)
```

### 2.2 Ingresar al Proyecto

```bash
cd rlapp-frontend
```

### 2.3 Verificar Estructura

```bash
ls -la
# Debería mostrar:
# - app/
# - lib/
# - public/
# - next.config.ts
# - tsconfig.json
# - package.json
```

---

## 3️⃣ Instalar Dependencias

### 3.1 Dependencias de Producción

```bash
pnpm install \
  axios \
  zustand \
  @tanstack/react-query \
  zod \
  next-safe-action \
  clsx
```

| Paquete | Propósito |
|---------|----------|
| `axios` | Cliente HTTP |
| `zustand` | State management ligero |
| `@tanstack/react-query` | Caché y sincronización de datos remotos |
| `zod` | Validación de esquemas TypeScript |
| `next-safe-action` | Type-safe server actions |
| `clsx` | Utilidad para clases CSS |

### 3.2 Dependencias de Desarrollo

```bash
pnpm add -D \
  @types/node \
  @types/react \
  @types/react-dom \
  typescript \
  eslint-config-next \
  prettier
```

### 3.3 Verificar Instalación

```bash
pnpm list
# Debería mostrar todas las dependencias sin errores
```

---

## 4️⃣ Configurar Variables de Entorno

### 4.1 Crear `.env.local`

```bash
cat > .env.local << 'EOF'
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
NEXT_PUBLIC_API_VERSION=v1
NEXT_PUBLIC_ENVIRONMENT=development

# Feature Flags
NEXT_PUBLIC_ENABLE_PATIENT_DASHBOARD=true
NEXT_PUBLIC_ENABLE_ADMIN_PANEL=false
EOF
```

### 4.2 Crear `.env.example`

```bash
cat > .env.example << 'EOF'
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
NEXT_PUBLIC_API_VERSION=v1
NEXT_PUBLIC_ENVIRONMENT=development
NEXT_PUBLIC_ENABLE_PATIENT_DASHBOARD=true
NEXT_PUBLIC_ENABLE_ADMIN_PANEL=false
EOF
```

### 4.3 Verificar

```bash
echo $NEXT_PUBLIC_API_BASE_URL
# Debería imprimir: http://localhost:5000
```

---

## 5️⃣ Configurar TypeScript Estricto

### 5.1 Actualizar `tsconfig.json`

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedIndexedAccess": true,
    "allowSyntheticDefaultImports": true,
    "esModuleInterop": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```

---

## 6️⃣ Crear Cliente API

### 6.1 Crear Directorio

```bash
mkdir -p lib/api lib/hooks lib/store
```

### 6.2 Cliente HTTP (`lib/api/client.ts`)

```typescript
import axios, { AxiosInstance } from 'axios';

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para inyectar token JWT
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores global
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

### 6.3 Tipos API (`lib/api/types.ts`)

```typescript
// Status codes
export type ApiStatus = 'success' | 'error' | 'pending';

// Respuesta estándar
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  correlationId?: string;
}

// Error estándar
export interface ApiError {
  error: string;
  message: string;
  correlationId?: string;
}

// Paciente
export interface Patient {
  patientId: string;
  patientName: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  consultationType: string;
  checkInTime: string;
  notes?: string;
}

// Cola
export interface QueueState {
  queueId: string;
  queueName: string;
  maxCapacity: number;
  currentCount: number;
  patients: Patient[];
}
```

### 6.4 Hook para Queries (`lib/hooks/useApi.ts`)

```typescript
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { ApiError, ApiResponse } from '@/lib/api/types';

export function useApi<T = unknown>(
  key: string | string[],
  url: string,
  options?: Omit<UseQueryOptions<T, ApiError>, 'queryKey' | 'queryFn'>
) {
  return useQuery<T, ApiError>({
    queryKey: Array.isArray(key) ? key : [key],
    queryFn: async () => {
      const { data } = await apiClient.get<T>(url);
      return data;
    },
    ...options,
  });
}
```

---

## 7️⃣ Crear Primer Componente

### 7.1 Layout (`app/layout.tsx`)

```typescript
import { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'RLAPP - Sistema de Colas',
  description: 'Gestión de colas de espera para atención sanitaria',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### 7.2 Providers (`app/providers.tsx`)

```typescript
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
```

### 7.3 Home Page (`app/page.tsx`)

```typescript
'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api/client';

export default function Home() {
  const [status, setStatus] = useState<string>('Verificando...');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get('/health/ready')
      .then((res) => {
        setStatus('✅ API Conectada');
      })
      .catch((err) => {
        setStatus('❌ API No disponible: ' + err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">RLAPP</h1>
        <p className="text-gray-600">Sistema de Gestión de Colas</p>
      </header>

      <main className="bg-white rounded-lg shadow-md p-8 max-w-2xl">
        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Estado de la API
          </h2>
          <div className={`p-4 rounded ${
            status.includes('✅')
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {loading ? 'Cargando...' : status}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Próximos Pasos
          </h2>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Leer [API_MANUAL.md](../docs/API_MANUAL.md)</li>
            <li>✓ Crear componentes por features</li>
            <li>✓ Implementar autenticación</li>
            <li>✓ Añadir estado global con Zustand</li>
            <li>✓ Escribir tests con Jest/React Testing Library</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
```

---

## 8️⃣ Verificar Setup

### 8.1 Ejecutar Servidor de Desarrollo

```bash
pnpm dev

# Output esperado:
# > rlapp-frontend@0.1.0 dev
# > next dev
#
# - ready started server on 0.0.0.0:3000
# ✓ Ready in 1234ms
```

### 8.2 Abrir en Navegador

```bash
open http://localhost:3000
```

**Esperado:** Página de inicio con "✅ API Conectada"

### 8.3 Verificar Consola del Navegador

No debe haber errores de CORS ni conexión.

---

## 9️⃣ Git Setup

### 9.1 Inicializar Git

```bash
git init
git add .
git commit -m "Initial commit: Next.js + TypeScript setup"
```

### 9.2 Crear `.gitignore`

```bash
cat > .gitignore << 'EOF'
# Dependencies
node_modules
.pnp
.pnp.js

# Testing
coverage

# Next.js
.next
out

# Production
build
dist

# Environment
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
pnpm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# Editor
.vscode
.idea
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
EOF
```

---

## 🔟 Validación Final

### Checklist

- [ ] Docker Compose corriendo (PostgreSQL, RabbitMQ, API)
- [ ] Backend responsive en `http://localhost:5000/health/ready`
- [ ] Next.js creado con App Router
- [ ] Node.js 18.17+ instalado
- [ ] `pnpm install` completado sin errores
- [ ] `.env.local` configurado
- [ ] Cliente API funcional
- [ ] Home page mostrando "✅ API Conectada"
- [ ] `pnpm dev` sin errores
- [ ] Git inicializado

---

## 📚 Próximos Pasos en Documentación

1. **Lee:** [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md)
   - Contexto de negocio
   - Flujos de usuario
   - Casos de uso

2. **Lee:** [API_MANUAL.md](API_MANUAL.md)
   - Endpoints disponibles
   - Ejemplos de requests/responses
   - Manejo de errores

3. **Lee:** [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md)
   - Estados de pacientes
   - Transiciones válidas
   - Validaciones en UI

4. **Lee:** [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md)
   - Estructura de carpetas
   - Stack recomendado
   - Patrones de diseño

5. **Lee:** [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md)
   - Convenciones de código
   - Testing strategy
   - CI/CD

---

## 🆘 Troubleshooting

### Error: `ECONNREFUSED` al llamar API

**Causa:** Backend no está corriendo
**Solución:**

```bash
cd ../rlapp-backend
docker-compose ps
docker-compose up -d
```

### Error: `Module not found`

**Causa:** Dependencias no instaladas
**Solución:**

```bash
pnpm install
pnpm store prune
pnpm install
```

### Error: Port 3000 ya en uso

**Solución:**

```bash
pnpm dev -- -p 3001
```

### Error: TypeScript strict mode errors

**Solución:** Asegurar que `tsconfig.json` está actualizado según paso 5.1

---

**¡Listo para desarrollar! 🚀**

**Documentación Relacionada:**

- [README.md](README.md)
- [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md)
- [API_MANUAL.md](API_MANUAL.md)
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md)

**Last Updated:** 2026-02-20
**Version:** 1.0
