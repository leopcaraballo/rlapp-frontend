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

 HIGH',
Guía rápida de inicio:

* Requisitos# RLAPP Frontend — Quick Start Guide

## 🎯 Propósito

Este directorio contiene toda la documentación necesaria para desarrollar el frontend en **Next.js (App Router + TypeScript)** de RLAPP, un sistema de gestión de colas de espera para atención sanitaria.

**Objetivo:** Permitir que el equipo frontend inicie sin fricción, con completitud técnica y alineación total con el backend.

---

## 📚 Documentación Disponible

| Documento | Propósito | Audiencia |
|-----------|----------|-----------|
| [ONBOARDING.md](ONBOARDING.md) | Setup local paso a paso | Todos |
| [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) | Contexto negocio + dominio | PMs, Architects, Devs |
| [API_MANUAL.md](API_MANUAL.md) | Endpoints, request/response, errores | Frontend Developers |
| [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) | Cómo está construido el backend | Architects, Senior Devs |
| [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) | Arquitectura recomendada Next.js | Architects |
| [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) | Convenciones, quality, testing | Devs, Tech Leads |
| [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) | DTOs, ViewModels, Mappers | Frontend Developers |
| [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) | Estados y transiciones en UI | Frontend Developers |
| [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) | Riesgos técnicos y mitigaciones | Architects, Tech Leads |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Resumen técnico integrado | Todos |

---

## 🚀 Quick Start (5 minutos)

### 1. Requisitos

* Node.js 24.0+ (instalado: v24.13.1)
* pnpm 10.0+ (recomendado 10.29.3+)
* PostgreSQL 16+ (para backend)
* Docker & Docker Compose (recomendado)

### 2. Clonar y Setup Backend

```bash
# Clonar repositorio
git clone <repo-url> rlapp-backend
cd rlapp-backend

# Iniciar servicios (PostgreSQL, RabbitMQ, API)
docker-compose up -d

# Verificar que API está lista
curl http://localhost:5000/health/ready
```

### 3. Crear Proyecto Next.js

```bash
# Crear proyecto con App Router + TypeScript
npx create-next-app@latest rlapp-frontend \
  --typescript \
  --tailwind \
  --eslint \
  --app

cd rlapp-frontend
```

### 4. Instalar Dependencias Recomendadas

```bash
pnpm install \
  axios \
  zustand \
  @tanstack/react-query \
  zod \
  next-safe-action

pnpm add -D \
  @types/node \
  typescript \
  eslint-config-next
```

### 5. Configurar Variable de Entorno

```bash
# .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000
NEXT_PUBLIC_API_VERSION=v1
```

### 6. Crear Adaptador Simple de API

```typescript
// lib/api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
```

### 7. Llamar a API

```typescript
// app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api/client';

export default function Home() {
  const [status, setStatus] = useState('Checking...');

  useEffect(() => {
    apiClient
      .get<{ status: string }>('/health/ready')
      .then((res) => setStatus(res.data.status))
      .catch(() => setStatus('API unavailable'));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">RLAPP Frontend</h1>
      <p className="mt-4">API Status: {status}</p>
    </div>
  );
}
```

### 8. Ejecutar

```bash
pnpm dev
# Abre http://localhost:3000
```

---

## 📋 Checklist de Inicio

* [ ] Backend corriendo en `http://localhost:5000`
* [ ] Proyecto Next.js creado con App Router
* [ ] Dependencias instaladas (@tanstack/react-query, zustand, axios)
* [ ] Variables de entorno configuradas
* [ ] Health check pasando
* [ ] Primer componente llamando a API

---

## 🔗 Enlaces Rápidos

* **API Contract:** [API_MANUAL.md](API_MANUAL.md)
* **Propuesta Arquitectura:** [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md)
* **Máquina de Estados:** [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md)
* **Riesgos:** [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md)

---

## 💬 Preguntas Frecuentes

### ¿Qué versión de Next.js usar?

**App Router 14+** con TypeScript 5.1+

### ¿Qué state management?

**Zustand** para estado local, **TanStack Query** para datos remotos. Ver [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md)

### ¿Cómo autenticar?

JWT vía localStorage. Detalles en [API_MANUAL.md](API_MANUAL.md#autenticación)

### ¿Hay ejemplo de componente real?

Ver [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md#ejemplo-componente-real)

---

## 🎓 Aprendizaje Recomendado

1. **Primero:** Lee [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) (contexto negocio)
2. **Segundo:** Lee [API_MANUAL.md](API_MANUAL.md) (endpoints disponibles)
3. **Tercero:** Lee [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) (estados UI)
4. **Cuarto:** Lee [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) (decisiones técnicas)
5. **Finalmente:** Lee [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) (cómo codificar)

---

## 📞 Soporte

* **Documentación:** Este directorio
* **Preguntas API:** [API_MANUAL.md](API_MANUAL.md)
* **Preguntas Arquitectura:** [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md)
* **Riesgos/Blockers:** [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md)

---

**Status:** ✅ Ready for Production
**Last Updated:** 2026-02-20
**Version:** 1.0
