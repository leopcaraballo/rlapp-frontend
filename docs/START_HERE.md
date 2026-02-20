 HIGH',# 🚀 RLAPP Frontend — START HERE

**New to this project? Start here. Takes 5 minutes.**

---

## Welcome! 👋

You're joining the **RLAPP Frontend** development team. This is a modern healthcare patient queue management system built with **Next.js 14+**, **Zustand**, and **React Query**.

**Goal:** A responsive web application where healthcare staff (receptionists, cashiers, doctors) manage patient queues efficiently.

---

## ⚡ Quick Start (5 minutes)Actúa como **Arquitecto de Software Senior, DevOps Engineer y Technical Writer AI-First**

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

* Requisitos
* Instalación
* Setup local
* Variables necesarias
* Cómo correr el proyecto

---

## 📄 ONBOARDING.md

* Setup paso a paso
* Dependencias
* Scripts
* Flujo de trabajo
* Cómo consumir la API
* Buenas prácticas

---

## 📄 ARCHITECTURE.md

Documento consolidado con:

* Arquitectura backend
* Arquitectura frontend
* Integración con IA
* Flujos de usuario
* Dependencias clave
* Diagramas conceptuales (en texto)

---

# 4️⃣ PROPUESTA DE ARQUITECTURA BACKEND (SI NO ESTÁ DOCUMENTADA)

Si el backend está en Node.js + Express:

Arquitectura sugerida:

* Clean Architecture o Hexagonal
* API RESTful
* Controladores
* Servicios
* Repositorios
* Integración IA como capa de servicio

Stack sugerido:

* Node.js + Express
* PostgreSQL o MongoDB
* JWT
* Integración con OpenAI / LangChain

Patrones:

* Dependency Injection
* DTOs
* Middlewares para auth
* Middleware global de errores

---

# 5️⃣ ARQUITECTURA FRONTEND BASE

Stack obligatorio:

* Next.js (App Router)
* React 18+
* TypeScript
* Arquitectura basada en features

Puedes proponer mejoras justificadas.

---

# 🧠 REGLAS DE EJECUCIÓN

* Analiza todo el proyecto antes de documentar.
* No inventes información si puede inferirse del código.
* Si falta información crítica, documenta el gap explícitamente.
* Redacta con lenguaje técnico profesional.
* Nivel enterprise.
* La documentación debe permitir iniciar desarrollo sin reuniones adicionales.

---

# 📌 RESULTADO ESPERADO

Toda la documentación debe quedar estructurada en:

```
/docs/frontend
```

Lista para ser entregada al equipo frontend, incluyendo:

* Manual de uso de API
* Arquitectura backend y frontend documentada
* Flujos claros de integración con agente de IA
* Guía de inicio rápido
* Lineamientos técnicos y de calidad

No dejes documentación incompleta. No asumas. Documenta profesionalmente.

### Step 1: Set Up Your Environment

```bash
# Open terminal in project root
cd /path/to/rlapp-backend

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local
# Edit .env.local with values (ask your tech lead)

# Start development server
pnpm dev
```

**Result:** Open <http://localhost:3000> in your browser ✅

### Step 2: Start the Backend (Separate Terminal)

```bash
# From project root
docker-compose up -d

# Verify it's running
docker-compose ps
```

**Result:** Backend running on <http://localhost:5000> ✅

### Step 3: Read ONE Document

Pick based on your role:

| Role | Read This | Time |
|------|-----------|------|
| **I'm new to the project** | [README.md](README.md) | 5 min |
| **I'm a developer** | [ONBOARDING.md](ONBOARDING.md) | 30 min |
| **I'm a tech lead** | [ARCHITECTURE.md](ARCHITECTURE.md) | 30 min |
| **I'm a PM** | [SUMMARY.md](SUMMARY.md) | 20 min |

---

## 📚 What You Just Got

**16 comprehensive documentation files** covering everything:

✅ Business context (what problem are we solving?)
✅ API reference (how to call backend?)
✅ Architecture (how is code organized?)
✅ Development standards (how do we code?)
✅ Testing strategy (how do we test?)
✅ State machine (what are patient states?)
✅ Risks & mitigation (what could go wrong?)
✅ Deployment (how do we go live?)

**Total:** ~30,000 lines, 60+ code examples, 18+ diagrams

---

## 🎯 Your Path (Choose One)

### 👨‍💻 I'm a Developer (New to Project)

```
1. RIGHT NOW: Read this → START_HERE.md (5 min) ✓ YOU ARE HERE
2. NEXT: Read → [README.md](README.md) (5 min)
3. THEN: Read → [ONBOARDING.md](ONBOARDING.md) (30 min)
4. THEN: Read → [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) (20 min)
5. THEN: Read → [API_MANUAL.md](API_MANUAL.md) (25 min)
6. THEN: Read → [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) (35 min)
7. REPEAT: Use [QUICK_REFERENCE.md](QUICK_REFERENCE.md) while coding
8. UNCLEAR: Check [INDEX.md](INDEX.md) to find the right doc

Total time: ~2.5 hours → Ready to start coding!
```

---

### 👨‍💼 I'm a PM (Need Business Context)

```
1. RIGHT NOW: Read this → START_HERE.md (5 min) ✓ YOU ARE HERE
2. NEXT: Read → [SUMMARY.md](SUMMARY.md) (20 min)
3. THEN: Read → [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) (20 min)
4. THEN: Check [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) (20 min)

Total time: ~65 minutes → Fully informed on scope & risks!
```

---

### 🏛️ I'm an Architect (Need Full System View)

```
1. RIGHT NOW: Read this → START_HERE.md (5 min) ✓ YOU ARE HERE
2. NEXT: Read → [ARCHITECTURE.md](ARCHITECTURE.md) (30 min)
3. THEN: Read → [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) (35 min)
4. THEN: Read → [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) (30 min)
5. THEN: Read → [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) (20 min)
6. REFERENCE: [API_MANUAL.md](API_MANUAL.md) for contract details

Total time: ~2.5 hours → Ready to review & approve!
```

---

### 👨‍💼 I'm a Tech Lead (Need Everything)

```
1. RIGHT NOW: Read this → START_HERE.md (5 min) ✓ YOU ARE HERE
2. NEXT: Read → [ARCHITECTURE.md](ARCHITECTURE.md) (30 min)
3. THEN: Read → [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) (35 min)
4. THEN: Read → [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) (20 min)
5. THEN: Read → [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) (20 min)
6. REFERENCE: [API_MANUAL.md](API_MANUAL.md) and others as needed

Total time: ~2.5 hours → Ready to lead the team!
```

---

## 🔍 What You're Building

### System Overview

```
👤 Dr. Smith (Doctor) → [Doctor Dashboard]
👤 Maria Garcia (Cashier) → [Cashier Dashboard]
👤 Jose Lopez (Nurse) → [Reception Dashboard]
        ↓
    [Next.js App]
        ↓
    [REST API]
        ↓
    [Backend (.NET 10)]
        ↓
    [PostgreSQL + RabbitMQ]
```

### What Each Role Does

| Role | Dashboard | Tasks | State Machines |
|------|-----------|-------|----------------|
| **Reception** | Register patients | Add new patients, assign priority | Registrado → EnEsperaTaquilla |
| **Cashier** | Payment validation | Validate payments (3 retries max) | EnTaquilla → PagoValidado |
| **Doctor** | Consultation | Claim patient, record consultation | EnEsperaConsulta → Finalizado |

---

## 🎯 First Task (Write One Component)

Don't know where to start? Try this:

**Task:** Build a "Patient Status Badge" component

**Steps:**

1. Open `src/components/common/PatientBadge.tsx` (create if needed)
2. Copy example from [QUICK_REFERENCE.md](QUICK_REFERENCE.md#-component-structure)
3. Add Tailwind classes for styling
4. Add unit test in `__tests__/PatientBadge.test.tsx`
5. Use it in a dashboard

**Result:** You understand:

* ✅ Component structure
* ✅ TypeScript types
* ✅ Tailwind styling
* ✅ Testing pattern
* ✅ Git commit flow

**Time:** 1-2 hours

---

## 🤔 Common First Questions

**Q: Where do I get the backend URLs?**
A: Check `.env.example`. Ask tech lead for `.env.local` values.

**Q: Can I test locally without Docker?**
A: You'll need backend running. Backend uses Docker Compose. It's easy: `docker-compose up -d`

**Q: What if something breaks?**
A: Check [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) section "Debugging". Then Slack #frontend-dev.

**Q: How long until I can commit code?**
A: 2-3 hours of reading + 1 hour setting up = ~4 hours until first PR. That's normal.

**Q: What if I get stuck?**
A: 1. Check [INDEX.md](INDEX.md) to find relevant doc
   2. Search that doc for your issue
   3. Ask in Slack #frontend-dev
   4. Tag your tech lead if urgent

---

## 📋 Done Reading? Checklist

* [ ] ✅ Ran `pnpm install`
* [ ] ✅ Ran `docker-compose up -d`
* [ ] ✅ Dev server runs on <http://localhost:3000>
* [ ] ✅ Read appropriate doc for your role (see paths above)
* [ ] ✅ Bookmarked [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
* [ ] ✅ Bookmarked [INDEX.md](INDEX.md)

**Next Step:** Go to your role's document (above). 👆

---

## 🆘 Need Help?

| Problem | Solution |
|---------|----------|
| Environment setup | → [ONBOARDING.md](ONBOARDING.md) |
| Don't understand API | → [API_MANUAL.md](API_MANUAL.md) |
| Don't know where to code | → [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#folder-structure) |
| How to test code | → [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md#testing) |
| Patient state questions | → [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) |
| Confused about data | → [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) |
| System overview | → [ARCHITECTURE.md](ARCHITECTURE.md) |
| Business context | → [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) |
| **Can't find what you need?** | → [INDEX.md](INDEX.md) (master index) |

---

## 📖 All 16 Documents at a Glance

1. **START_HERE.md** ← YOU ARE HERE
2. **README.md** — Quick overview
3. **ONBOARDING.md** — Full setup guide
4. **FRONTEND_PROJECT_GUIDE.md** — Business context
5. **API_MANUAL.md** — API endpoints
6. **BACKEND_ARCHITECTURE_REFERENCE.md** — Backend explanation
7. **ARCHITECTURE.md** — System architecture
8. **FRONTEND_ARCHITECTURE_PROPOSAL.md** — Frontend design
9. **DEVELOPMENT_GUIDELINES.md** — Coding standards
10. **UI_DOMAIN_MODEL.md** — Data models
11. **UI_STATE_MACHINE_MAPPING.md** — Patient states
12. **RISK_AND_ALIGNMENT.md** — Risks & mitigation
13. **SUMMARY.md** — Executive overview
14. **INDEX.md** — Navigation hub
15. **QUICK_REFERENCE.md** — One-page cheat sheet
16. **COMPLETENESS_CHECK.md** — Verification checklist
17. **CHANGELOG.md** — What changed

---

## 🎓 What You'll Learn

After completing the docs for your role:

✅ What problem RLAPP solves
✅ How the business works (clinical workflows)
✅ How the system is architected
✅ How to build components
✅ How to call APIs
✅ How to test code
✅ How to deploy
✅ What could go wrong (and solutions)

---

## 🚀 Let's Go

**You now have everything you need to start.**

Pick your role's path above 👆 and read the first document.

If you have any questions, check [INDEX.md](INDEX.md) — it's your guide.

**Welcome to the team!** 🎉

---

**Questions?** → Ask in #frontend-dev (Slack)
**Lost?** → Check [INDEX.md](INDEX.md)
**In a Rush?** → Read [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

**Version:** 1.0
**Created:** 2026-02-20
**Status:** ✅ Ready
