# RLAPP — Integrated Architecture Overview

**Documento consolidat de arquitectura (backend + frontend) con relaciones, patrones y decisiones clave.**

**Audiencia:** Todos
**Duración de lectura:** 30 minutos

---

## 🏛️ Arquitectura Sistema Completo

```
┌────────────────────────────────────────────────────────────────┐
│                        PRESENTATION TIER                        │
│    (Next.js 14+ App Router + React 18 + TypeScript)            │
├────────────────────────────────────────────────────────────────┤
│  Dashboard Recepción | Dashboard Taquilla | Dashboard Médico     │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ - Components (UI, Presentación)                         │   │
│  │ - Custom Hooks (lógica de features)                      │   │
│  │ - Zustand Stores (estado local)                         │   │
│  │ - React Query (datos remotos + caché)                   │   │
│  └─────────────────────────────────────────────────────────┘   │
└────────────────────────┬─────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │ HTTP REST      │ Polling 3-5s   │ (Future: WebSocket)
        │ Axios          │ TanStack Query │
        │                │                │
        ▼                ▼                ▼
┌────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (HTTP REST)                       │
│            ASP.NET Core Minimal APIs (Port 5000)              │
├────────────────────────────────────────────────────────────────┤
│  Endpoints por Rol:                                             │
│  - POST /api/reception/register                                │
│  - POST /api/cashier/validate-payment                          │
│  - POST /api/medical/call-next                                 │
│  - GET /api/v1/waiting-room/{queueId}/queue-state             │
│  - ... (ver API_MANUAL.md para lista completa)                │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │ Commands       │ Events         │ Queries
        │ (Write)        │ (Publish)      │ (Read)
        │                │                │
        ▼                ▼                ▼
┌────────────────────────────────────────────────────────────────┐
│                   DOMAIN CORE LAYER                             │
│         (C# .NET - Hexagonal Architecture)                     │
├────────────────────────────────────────────────────────────────┤
│  ✓ Agregado: WaitingQueue                                      │
│  ✓ Value Objects: PatientId, Priority, PatientStatus          │
│  ✓ Eventos Dominio: PatientCheckedIn, PaymentValidated, ...   │
│  ✓ Invariantes: reglas de negocio strictas                    │
│  ✓ CERO dependencias externas                                  │
└────────────────────────┬────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │ Persistencia   │ Event          │ Proyecciones
        │ (Write)        │ Publishing     │ (Read)
        │                │                │
        ▼                ▼                ▼
┌────────────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE LAYER                          │
│           (PostgreSQL, RabbitMQ, Event Store)                 │
├────────────────────────────────────────────────────────────────┤
│  PostgreSQL:                                                    │
│  ├─ Table: waiting_room_events (Event Store)                  │
│  ├─ Table: waiting_room_outbox (Outbox Pattern)               │
│  └─ Table: waiting_room_lag_metrics (Observability)           │
│                                                                │
│  RabbitMQ:                                                      │
│  ├─ Topic: rlapp.events.waiting-room.* (Event Distribution)  │
│  └─ Worker: Outbox → RabbitMQ dispatch                        │
│                                                                │
│  Observability:                                                │
│  ├─ Prometheus (métricas)                                      │
│  └─ Grafana (dashboards)                                       │
└────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Patterns Implementados

### Backend (Server-Side)

| Pattern | Implementación | Beneficio |
|---------|---|----------|
| **Hexagonal** | Capas desacopladas | Domain aislado, testeable |
| **Event Sourcing** | Todos los cambios = eventos | Auditoría completa, replay |
| **CQRS** | Separación Write/Read | Optimización independiente |
| **Outbox Pattern** | Eventos atómicos + Outbox | Garantía de entrega |
| **Repository Pattern** | IEventStore interface | Implementación swappable |
| **Aggregate Pattern** | WaitingQueue como raíz | Consistencia local |

### Frontend (Client-Side)

| Pattern | Implementación | Beneficio |
|---------|---|----------|
| **Container/Presentation** | Lógica separada de UI | Reutilización, testing |
| **Custom Hooks** | useQueueState, useCashierAPI | Lógica encapsulada |
| **React Query (CQRS-like)** | Query ↔ Mutation | Caché, sincronización |
| **Zustand (State)** | Store para UI local | Simple, performant |
| **Mapper Pattern** | DTO ↔ Domain ↔ ViewModel | Capas desacopladas |
| **Validation Layer** | Zod schemas | Type-safe, reusable |

---

## 🔌 Integración Frontend ↔ Backend

### Flujo de Escribir (Write Path): Command

```
┌────────────────────────────────────────────────────┐
│ 1. User Interaction (UI Component)                 │
│    onClick={handleRegisterPatient}                 │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 2. Frontend Hook (useMutation)                      │
│    mutate({ patientName, priority, ... })         │
│    - Validación Zod ✓                             │
│    - Optimistic update                            │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 3. Axios POST                                       │
│    POST /api/reception/register                    │
│    { queueId, patientId, patientName, ... }       │
│    X-Correlation-Id: <uuid>   (trazabilidad)      │
│    Authorization: Bearer <token> (auth)           │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 4. Backend: API Endpoint                            │
│    Program.cs: MapPost("/api/reception/register")  │
│    - DTO validation                                │
│    - CorrelationId propagation                     │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 5. Backend: Command Handler                        │
│    CheckInPatientCommandHandler                    │
│    - Load aggregate (replay events)                │
│    - Call domain method                           │
│    - Save new events (atomic + outbox)             │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 6. Event Persistence                               │
│    INSERT waiting_room_events                      │
│    INSERT waiting_room_outbox                      │
│    (atomic transaction)                            │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 7. Event Publication (Async Worker)                │
│    OutboxWorker: SELECT * FROM outbox WHERE ...   │
│    → RabbitMQ topic: rlapp.events.waiting-room... │
│    → UPDATE outbox SET status='dispatched'        │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 8. Frontend: HTTP Response                         │
│    {                                                │
│      "success": true,                              │
│      "message": "Patient registered",              │
│      "correlationId": "...",                       │
│      "eventCount": 1                               │
│    }                                                │
└──────────────────┬─────────────────────────────────┘
                   │
┌──────────────────▼─────────────────────────────────┐
│ 9. Frontend: Update State                          │
│    - React Query: invalidate query                 │
│    - zustand: update UI state                      │
│    - Show success notification                    │
│    - Reset form                                    │
└────────────────────────────────────────────────────┘
```

### Flujo de Leer (Read Path): Query

```
┌─────────────────────────────────────────┐
│ 1. Frontend: Render (useQuery)           │
│    const { data: queue } =              │
│      useQueueState(queueId)             │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 2. Query Effect (React Query)            │
│    No caché o stale → request           │
│    Intervalo: 3-5 segundos (polling)    │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 3. Axios GET                             │
│    GET /api/v1/waiting-room/QUEUE-01/   │
│        queue-state                       │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 4. Backend: Query Endpoint               │
│    /queue-state endpoint (read-only)    │
│    No modifica estado                   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 5. Backend: Projection Query             │
│    In-Memory projection rebuilt from    │
│    events log en startup                │
│    (deterministic reconstruction)       │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 6. Backend: HTTP Response                │
│    {                                     │
│      "queueId": "QUEUE-01",             │
│      "patients": [...],                  │
│      "projectedAt": "2026-02-20T14:05"  │
│    }                                     │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 7. Frontend: Mapper                      │
│    DTO → Domain Model → ViewModel       │
│    - Convert strings to Dates           │
│    - Map status enum                    │
│    - Compute derived fields             │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 8. Frontend: React Query Cache           │
│    Almacenar response localmente        │
│    staleTime: 2000ms                    │
│    gcTime: 30000ms                      │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│ 9. Frontend: Render                      │
│    Pasar ViewModel a componentes        │
│    ┌─────────────────────────────┐      │
│    │ <QueueMonitor patients={} />│      │
│    └─────────────────────────────┘      │
└─────────────────────────────────────────┘
```

---

## 📊 Modelos de Datos: End-to-End

```
Backend (Domain Model)
├─ WaitingQueue
│  ├─ Id: "QUEUE-01"
│  ├─ QueueName: "Reception Area A"
│  ├─ MaxCapacity: 50
│  ├─ Version: 42
│  └─ Patients: [WaitingPatient, ...]
│

DTOs (API Contract)
├─ POST /api/reception/register
│  └─ Request: { queueId, patientId, patientName, priority, ... }
│     Response: { success, message, correlationId, eventCount }
│

Frontend (Domain Model)
├─ Queue
│  ├─ id: "QUEUE-01"
│  ├─ name: "Reception Area A"
│  ├─ maxCapacity: 50
│  ├─ patients: [Patient, ...]
│  └─ computed: { availableCapacity, isAtCapacity, utilPercent }
│

Frontend (ViewModel)
├─ ReceptionDashboardViewModel
│  ├─ queueLength: 12
│  ├─ maxCapacity: 50
│  ├─ utilizationPercent: 24
│  ├─ isNearCapacity: false
│  ├─ patientJustAdded: { name, turno, priority }
│  └─ ui: { isLoading, error, lastUpdated }
```

---

## 🔐 Seguridad y Validación

### Defense in Depth

```
Layer 1: Client Validation (UX, fast feedback)
└─ Zod schemas in frontend
   └─ Prevents obvious mistakes early
   └─ No server calls para invalid input

Layer 2: Backend Validation (Security)
└─ Domain invariants in C#
   └─ Enforces business rules
   └─ No way to bypass via API manipulation

Layer 3: Database Constraints (Data integrity)
└─ SQL UNIQUE, CONSTRAINTS
   └─ Prevents edge cases
   └─ Acts as final barrier

Result: Defense in depth = seguridad multicapa
```

---

## 📈 Escalabilidad Roadmap

### Hoy (MVP - Single Instance)

```
Frontend (localhost:3000)
    ↓
API (localhost:5000) — Single Instance
    ↓
PostgreSQL (localhost:5432)
RabbitMQ (localhost:5672)
```

**Características:**

- ✅ Polling cada 3-5 segundos
- ✅ In-memory projections
- ✅ Local PostgreSQL

**Límites:**

- ~100 usuarios simultáneos
- ~5000 transacciones/día

---

### Q2 2026 (Escalado Horizontal)

```
Frontend (CDN)
    ↓ Load Balancer (nginx)
    ├─→ API Instance 1:5000
    ├─→ API Instance 2:5000
    └─→ API Instance 3:5000
         ↓
   PostgreSQL Cluster
   RabbitMQ Cluster
```

**Cambios Necesarios:**

- [ ] Multiple API instances
- [ ] Shared event log (PostgreSQL)
- [ ] RabbitMQ clustering
- [ ] Load balancer configuration

**Impacto en Frontend:**

- ✅ Cero cambios: endpoints siguen siendo los mismos

---

### Q3 2026 (Real-Time)

```
Frontend (WebSocket)
    ↓ WS Load Balancer
    ├─→ API + WS Server 1
    ├─→ API + WS Server 2
    └─→ API + WS Server 3
         ↓
   Event Bus (Redis Pub/Sub)
   PostgreSQL Cluster
   RabbitMQ Cluster
```

**Cambios en Frontend:**

```typescript
// Replace polling with WebSocket
const ws = new WebSocket('wss://api.rlapp.com/ws/queue/QUEUE-01');
ws.onmessage = (event) => {
  const queueUpdate = JSON.parse(event.data);
  queryClient.setQueryData(['queue', queueId], queueUpdate);
};
```

---

## 🧪 Testing Strategy

### Frontend Testing Pyramid

```
        /\
       /  \
      /E2E \
     /      \
    /──────────\
   /Integration\
  /──────────────\
 /Unit & Component\
/──────────────────\

Unit:        70% (libs, hooks, utils)
Integration: 20% (feature workflows)
E2E:         10% (critical user paths)
```

### Backend Testing Pyramid

```
        /\
       /  \
      /E2E \
     /      \
    /──────────\
   /Integration\
  /──────────────\
 /Unit & Domain  \
/──────────────────\

Unit:        80% (domain logic, aggregates)
Integration: 15% (event persistence)
E2E:         5% (full API scenarios)
```

---

## 📋 Deployment Architecture

### Frontend Deployment

```
✅ Build: pnpm build
✅ Test: pnpm test:e2e
✅ Linting: pnpm lint
✅ Deploy to Vercel/Netlify:
   - Build output: .next/
   - Environment variables: NEXT_PUBLIC_API_BASE_URL
   - CDN: Global edge network
   - Zero-downtime deployments
```

### Backend Deployment

```
✅ Build: dotnet build --configuration Release
✅ Test: dotnet test
✅ Docker: docker build -t rlapp-api .
✅ Deploy to Kubernetes/Docker:
   - Container with .NET runtime
   - Health checks: /health/live, /health/ready
   - Environment: connection strings, RabbitMQ url
```

---

## 🎯 Golden Rules

### Reglas de Oro del Proyecto

1. ✅ **Domain es sagrado**
   - Nunca dependencies externas en Domain
   - Lógica de negocio SOLO aquí
   - Tests sin mocks

2. ✅ **Frontend y Backend no se hablan directo**
   - Solo vía HTTP API REST
   - No importar clases .NET
   - Contrato desacoplado

3. ✅ **Validación en dos capas**
   - Frontend: UX rápido
   - Backend: Seguridad definitiva

4. ✅ **Caché con límites claros**
   - React Query governa tiempos
   - Invalidate when conditions change
   - Polling is temporary transition

5. ✅ **Estados explícitos, nunca implícitos**
   - No hay "estado intermedio"
   - Máquina de estados validada
   - Prevención de transiciones inválidas

6. ✅ **Observabilidad desde día 1**
   - CorrelationId en todos lados
   - Logs estructurados
   - Métricas básicas

---

## 📚 Documentación Estructura

```
/docs/frontend/
├─ README.md                      ← Start here (5 min)
├─ ONBOARDING.md                  ← Setup (30 min)
├─ FRONTEND_PROJECT_GUIDE.md      ← Contexto negocio (20 min)
├─ API_MANUAL.md                  ← Endpoints (25 min)
├─ BACKEND_ARCHITECTURE_REFERENCE.md  ← Backend hashing (30 min)
├─ FRONTEND_ARCHITECTURE_PROPOSAL.md  ← Diseño FE (35 min)
├─ DEVELOPMENT_GUIDELINES.md      ← Cómo codificar (20 min)
├─ UI_DOMAIN_MODEL.md             ← DTOs & mappers (20 min)
├─ UI_STATE_MACHINE_MAPPING.md    ← Estados (20 min)
├─ RISK_AND_A LIGNMENT.md         ← Riesgos (20 min)
└─ ARCHITECTURE.md                ← Este archivo (30 min)
```

**Lectura Recomendada:**

1. README.md
2. ONBOARDING.md
3. FRONTEND_PROJECT_GUIDE.md
4. API_MANUAL.md
5. FRONTEND_ARCHITECTURE_PROPOSAL.md
6. Resto según necesidad

---

## 🚀 Go-Live Checklist

### Antes de Frontend Launch

- [ ] Backend en producción, estable
- [ ] API endpoints documentados y validados
- [ ] Estado máquina implementado y testado
- [ ] Validaciones cliente + servidor alineadas
- [ ] Error handling completo
- [ ] CorrelationId en todos requests
- [ ] Retry logic para transitorios
- [ ] Optimistic updates implementado
- [ ] Query invalidation logic clara
- [ ] 70%+ test coverage en paths críticos
- [ ] Observability/logging implementado
- [ ] Performance <2s para acciones visibles
- [ ] Seguridad: no secrets en código
- [ ] Accesibilidad WCAG 2.1 AA
- [ ] Documentación completa y actualizada

---

## 🔗 Quick Links

**Para Developers:**

- [API_MANUAL.md](API_MANUAL.md) — Endpoints
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar
- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) — Estados

**Para Architects:**

- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) — Stack
- [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) — Riesgos
- [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) — Backend

**Para PMs/Stakeholders:**

- [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) — Contexto

---

**Last Updated:** 2026-02-20
**Version:** 1.0
**Status:** ✅ Production Ready
