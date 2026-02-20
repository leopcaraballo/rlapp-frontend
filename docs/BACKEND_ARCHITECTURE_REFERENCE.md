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

* Requisitos# RLAPP — Backend Architecture Reference

**Documento técnico que explica cómo está construido el backend. Essai para que el frontend entienda las limitaciones, capacidades y puntos de integración.**

**Audiencia:** Frontend Architects, Senior Developers
**Duración de lectura:** 30 minutos

---

## 🏛️ Patrón Arquitectónico: Hexagonal (Ports & Adapters)

El backend está construido usando **Hexagonal Architecture** combinada con **Event Sourcing** y **CQRS**.

### Capas Concéntricas

```
┌─────────────────────────────────────────────────────────┐
│                 PRESENTATION LAYER                       │
│         (HTTP Endpoints, Middleware, DTOs)              │
│  - Mapeo HTTP → Commands                                 │
│  - CorrelationId injection                              │
│  - Error transformation → HTTP responses                 │
└────────────────────┬────────────────────────────────────┘
                     │ Comandos (Commands)
                     ▼
┌─────────────────────────────────────────────────────────┐
│              APPLICATION LAYER                           │
│          (Command Handlers, Orchestration)              │
│  - CheckInPatientCommandHandler                         │
│  - ValidatePaymentCommandHandler                        │
│  - NO business logic (solo orquestación)                │
│  - Pure service → Domain coordination                    │
└────────────────────┬────────────────────────────────────┘
                     │ Eventos (Domain Events)
                     ▼
┌─────────────────────────────────────────────────────────┐
│                  DOMAIN LAYER                            │
│         (Aggregates, Value Objects, Events)            │
│  ✓ WaitingQueue (aggregate root)                       │
│  ✓ PatientCheckedIn, PaymentValidated (events)         │
│  ✓ Zero external dependencies                           │
│  ✓ Pure .NET - no EF, no DB, no HTTP                   │
│  ✓ ALL business rules enforced here                     │
└────────────────────┬────────────────────────────────────┘
                     │ Persistencia + Mensajes
                     ▼
┌─────────────────────────────────────────────────────────┐
│            INFRASTRUCTURE LAYER                          │
│   (PostgreSQL, RabbitMQ, Serialization)                │
│  - PostgresEventStore (IEventStore)                     │
│  - PostgresOutboxStore (Outbox pattern)                 │
│  - RabbitMqEventPublisher (Message publisher)          │
│  - EventSerializer (JSON serialization)                 │
└─────────────────────────────────────────────────────────┘
```

### Principios Arquitectónicos Clave

1. **Domain es autónomo**: No depende de nada externo
2. **Application es orquestador puro**: No contiene lógica empresarial
3. **Infrastructure es intercambiable**: Podrías reemplazar PostgreSQL por MongoDB sin tocar Domain
4. **Presentation es un puro adaptador**: Solo transforma HTTP → Commands

---

## 🎯 Patrón Principal: Event Sourcing

### ¿Qué es Event Sourcing?

En lugar de guardar estado, el sistema guarda una **secuencia de eventos inmutables**:

**Enfoque Tradicional (CRUD):**

```
Estado en BD:
┌───────────────────────────────────┐
│ Queue {                            │
│   id: "QUEUE-01",                  │
│   currentCount: 3,                 │
│   patients: [PAT-001, PAT-002],    │
│   lastModified: "2026-02-20T14:00" │
│ }                                   │
└───────────────────────────────────┘
```

**Event Sourcing (RLAPP):**

```
Event Log en BD:
┌───────────────────────────────────────────────┐
│ Event 1: WaitingQueueCreated(                │
│   queueId: "QUEUE-01",                        │
│   name: "Reception A",                        │
│   maxCapacity: 50,                            │
│   occurredAt: "2026-02-20T13:50:00"           │
│ )                                              │
│                                                │
│ Event 2: PatientCheckedIn(                   │
│   queueId: "QUEUE-01",                        │
│   patientId: "PAT-001",                       │
│   patientName: "Juan Pérez",                  │
│   priority: "High",                           │
│   occurredAt: "2026-02-20T14:00:00"           │
│ )                                              │
│                                                │
│ Event 3: PatientCheckedIn(                   │
│   queueId: "QUEUE-01",                        │
│   patientId: "PAT-002",                       │
│   patientName: "María García",                │
│   priority: "Normal",                         │
│   occurredAt: "2026-02-20T14:05:00"           │
│ )                                              │
│ ...                                            │
└───────────────────────────────────────────────┘

// Reconstruir estado actual ejecutando secuencia:
var queue = new WaitingQueue();
queue.Apply(event1); // queue.id = "QUEUE-01"
queue.Apply(event2); // queue.patients += PAT-001
queue.Apply(event3); // queue.patients += PAT-002
// ... estado actual derivado de eventos
```

### Beneficios para el Frontend

- ✅ **Auditoría complete**: Todo cambio es un evento grabado
- ✅ **Replay**: Puedes reproducir historia de un paciente
- ✅ **Proyecciones**: Se pueden crear múltiples "vistas" de mismos datos
- ✅ **Resiliencia**: Si hay conflicto, se reintenta basándose en eventos

---

## 📊 Patrón Secundario: CQRS (Command Query Responsibility Segregation)

### Write Path (Comandos → Events)

```
┌──────────┐
│ HTTP POST│
└────┬─────┘
     │
     ▼
┌──────────────────────────┐
│ CheckInPatientCommand    │
│ {                         │
│   queueId: "QUEUE-01",   │
│   patientId: "PAT-001",  │
│   ...                     │
│ }                         │
└────┬─────────────────────┘
     │
     ▼
┌────────────────────────────────┐
│ CheckInPatientCommandHandler   │
│ - Load aggregate (replay)      │
│ - Call domain method           │
│ - Persist events               │
│ - Publish to Outbox            │
└────┬───────────────────────────┘
     │
     ▼
┌──────────────────────────────────┐
│ patientCheckedIn Event           │
│ saved to events table            │
│ +                                │
│ Outbox entry scheduled dispatch  │
└──────────────────────────────────┘
```

### Read Path (Queries → Proyecciones)

```
┌──────────┐
│ HTTP GET │
└────┬─────┘
     │
     ▼
┌────────────────────────────────┐
│ GET /queue-state               │
│ (Query endpoint)               │
└────┬───────────────────────────┘
     │
     ▼
┌──────────────────────────────────┐
│ In-Memory Projection             │
│ (rebuilt from events log)         │
│ QueueState {                      │
│   id: "QUEUE-01",               │
│   patients: [PAT-001, PAT-002], │
│   ...                            │
│ }                                │
└────┬───────────────────────────┘
     │
     ▼
┌──────────────────────────────────┐
│ HTTP 200 + JSON Response         │
└──────────────────────────────────┘
```

**Ventaja para Frontend:** No tienes que esperar a que se replique. Projection está siempre lista.

---

## 🔄 Patrón: Outbox Pattern (Garantía de Entrega)

### Problema Resuelto

¿Qué pasa si:

1. Guardamos el evento en DB ✅
2. Pero no lo publicamos a RabbitMQ ❌
3. Frontend nunca se enteras del cambio

### Solución: Outbox

```
PASO 1: Guardar evento + Outbox entry (ATOMICALLY)
┌─────────────────────────────────┐
│ PostgreSQL Transaction:          │
│  - INSERT INTO events (...)      │
│  - INSERT INTO outbox (...)      │
│ COMMIT (todo o nada)             │
└──────────────┬──────────────────┘
               │
          ✅ GARANTIZADO
               │
PASO 2: Worker Poll Outbox
┌──────────────────────────────────┐
│ OutboxWorker (background):       │
│ - SELECT * FROM outbox           │
│   WHERE status = 'pending'       │
│ - For each: publish to RabbitMQ  │
│ - UPDATE outbox SET status='done'│
└──────────────────────────────────┘
```

**Resultado:** Cada evento que entra a DB **SIEMPRE** se publica a RabbitMQ.

---

## 🗂️ Entidades Principales del Domain

### Agregado Root: WaitingQueue

```csharp
public sealed class WaitingQueue : AggregateRoot
{
    // Identity
    public string Id { get; private set; }              // QUEUE-01
    public long Version { get; private set; }            // Auto-increment

    // State
    public string QueueName { get; private set; }        // "Reception A"
    public int MaxCapacity { get; private set; }         // 50
    public List<WaitingPatient> Patients { get; private set; }
    public string? CurrentCashierPatientId { get; }      // En taquilla
    public string? CurrentAttentionPatientId { get; }    // En consulta
    public IReadOnlyCollection<string> ActiveConsultingRooms { get; }

    // Operaciones (métodos de dominio)
    public void CheckInPatient(CheckInPatientRequest request)
        → Genera PatientCheckedIn event

    public string CallNextAtCashier(CallNextCashierRequest request)
        → Genera PatientCalledAtCashier event

    public void ValidatePayment(...)
        → Genera PaymentValidated event

    // ... más métodos
}
```

### Entidad: WaitingPatient

```csharp
public sealed class WaitingPatient
{
    public PatientId PatientId { get; }
    public string PatientName { get; }
    public Priority Priority { get; }          // High, Medium, Low, Urgent
    public ConsultationType ConsultationType { get; }
    public DateTime CheckInTime { get; }
    public int QueuePosition { get; }          // Orden en cola
    public string? Notes { get; }
    public PatientStatus Status { get; }       // EnEsperaTaquilla, etc.
}
```

### Value Objects

```csharp
// PatientId.cs
public sealed record PatientId
{
    public string Value { get; }

    // Factory con validación
    public static PatientId Create(string value)
        // Si value es null/empty → throw DomainException
        // Más restricción: length <= 20, alphanumeric, etc.
}

// Priority.cs
public sealed record Priority
{
    public string Value { get; }  // "Low", "Medium", "High", "Urgent"

    public static Priority Create(string value)
        // Valida que sea uno de los 4 valores válidos
}

// ConsultationType.cs
public sealed record ConsultationType
{
    public string Value { get; }  // "General", "Cardio", "Pediátrica", etc.

    // Validación de longitud, caracteres, etc.
}
```

---

## 🎪 Eventos del Domain

### Eventos Publicados

| Evento | Payload | Cuándo |
|--------|---------|--------|
| `WaitingQueueCreated` | queueId, queueName, maxCapacity | Al crear la cola |
| `PatientCheckedIn` | patientId, name, priority, type | Recepción registra |
| `PatientCalledAtCashier` | patientId, queuePosition | Taquilla llama |
| `PaymentValidated` | patientId, transactionId, amount | Pago OK |
| `PaymentFailed` | patientId, attemptNumber | Pago fallido |
| `PatientMarkedPaymentPending` | patientId | Reintentar después |
| `PatientMarkedAbsentAtCashier` | patientId, attemptNumber | No llegó a taquilla |
| `PatientCalledAtConsultation` | patientId, stationId | Doctor llama |
| `ConsultationStarted` | patientId, stationId | Consulta inicia |
| `ConsultationCompleted` | patientId, outcome | Consulta termina |
| `PatientMarkedAbsentAtConsultation` | patientId, attemptNumber | No llegó a consulta |
| `PatientCancelled` | patientId, reason | Cancelado (pago/ausencia) |

**Estructura de Evento:**

```json
{
  "eventId": "e47ac10b-58cc-4372-a567-0e02b2c3d479",
  "eventName": "PatientCheckedIn",
  "aggregateId": "QUEUE-01",
  "version": 2,
  "data": {
    "patientId": "PAT-001",
    "patientName": "Juan Pérez",
    "priority": "High",
    "consultationType": "General"
  },
  "metadata": {
    "eventId": "e47ac10b-58cc-4372-a567-0e02b2c3d479",
    "correlationId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "causationId": "e47ac10b-58cc-4372-a567-0e02b2c3d479",
    "actor": "nurse-001",
    "occurredAt": "2026-02-20T14:00:00Z",
    "idempotencyKey": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
  }
}
```

---

## 💾 Persistencia: PostgreSQL

### Tabla: `waiting_room_events`

```sql
CREATE TABLE waiting_room_events (
    id BIGSERIAL PRIMARY KEY,                           -- Secuencia
    event_id UUID NOT NULL UNIQUE,                      -- Idempotencia
    aggregate_id VARCHAR(255) NOT NULL,                 -- QUEUE-01
    version BIGINT NOT NULL,                            -- Auto-increment
    event_name VARCHAR(255) NOT NULL,                   -- PatientCheckedIn
    occurred_at TIMESTAMP NOT NULL,                     -- UTC timestamp
    correlation_id UUID NOT NULL,                       -- Trazabilidad
    causation_id UUID NOT NULL,                         -- Causa
    actor VARCHAR(255) NOT NULL,                        -- nurse-001
    idempotency_key UUID NOT NULL UNIQUE,               -- Reintento seguro
    schema_version INT NOT NULL DEFAULT 1,              -- Versionado
    payload JSONB NOT NULL,                             -- Datos evento
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),

    -- Constraints
    UNIQUE (aggregate_id, version),

    -- Índices
    INDEX idx_aggregate_id (aggregate_id),
    INDEX idx_event_name (event_name),
    INDEX idx_occurrence_at (occurred_at)
);
```

### Tabla: `waiting_room_outbox`

```sql
CREATE TABLE waiting_room_outbox (
    id BIGSERIAL PRIMARY KEY,
    event_id UUID NOT NULL,
    status VARCHAR(50) NOT NULL,                    -- pending, dispatched, failed
    attempt_count INT NOT NULL DEFAULT 0,
    next_retry_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    dispatched_at TIMESTAMP
);
```

---

## 🐰 Message Broker: RabbitMQ

### Topics Publicados

Backend publica a estos topics:

```
rlapp.events.waiting-room.patient-checked-in
rlapp.events.waiting-room.payment-validated
rlapp.events.waiting-room.consultation-completed
rlapp.events.waiting-room.*
```

**Frontend puede escuchar:**

```typescript
const channel = connection.createChannel();
await channel.assertExchange('rlapp.events', 'topic', { durable: true });
await channel.assertQueue('frontend-queue', { exclusive: false });

// Subscribe a todos los eventos de waiting-room
await channel.bindQueue(
  'frontend-queue',
  'rlapp.events',
  'waiting-room.*'
);

channel.consume('frontend-queue', (msg) => {
  if (msg) {
    const event = JSON.parse(msg.content.toString());
    console.log('Event received:', event);
    // Actualizar UI
  }
});
```

---

## 🔌 Puntos de Integración Frontend

### Opción 1: REST Polling (Recomendado para iniciar)

**Ventaja:** Simple, sin dependencias extras
**Desventaja:** Latencia, carga en servidor

```typescript
setInterval(() => {
  fetch('/api/v1/waiting-room/QUEUE-01/queue-state')
    .then(r => r.json())
    .then(state => updateUI(state));
}, 5000);  // Poll cada 5 segundos
```

### Opción 2: WebSocket (Futuro)

**Ventaja:** Real-time, baja latencia
**Desventaja:** Más complejo

```typescript
const ws = new WebSocket('ws://localhost:5000/ws/queue/QUEUE-01');
ws.onmessage = (event) => {
  const queueState = JSON.parse(event.data);
  updateUI(queueState);
};
```

### Opción 3: RabbitMQ Direct (Avanzado)

Frontend se conecta directamente a RabbitMQ (con autenticación):

```typescript
const connection = await amqp.connect('amqp://user:pass@localhost');
// ... (ver arriba)
```

**Hoy:** Usa Polling. **Mañana:** Evoluciona a WebSocket.

---

## 📊 Proyecciones (Read Models)

Proyecciones son **reconstrucciones del estado** desde eventos:

```
Events Log:
[WaitingQueueCreated, PatientCheckedIn, PatientCheckedIn, ...]
                    ↓
              Rebuild process
                    ↓
QueueState Projection:
{
  queueId: "QUEUE-01",
  patients: [PAT-001, PAT-002],
  ...
}
```

Backend mantiene proyecciones **en-memoria durante la sesión** y las reconstruye desde eventos al iniciar.

---

## 🔐 Seguridad y Validación

### Validación en Domain

```csharp
public void CheckInPatient(CheckInPatientRequest request)
{
    // Invariantes del dominio
    if (this.CurrentCount >= this.MaxCapacity)
        throw new DomainException("Queue is full");

    if (this.Patients.Any(p => p.PatientId.Value == request.PatientId))
        throw new DomainException("Patient already in queue");

    if (string.IsNullOrEmpty(request.PatientName))
        throw new DomainException("Patient name is required");

    // Si todo OK, generar evento
    // ...
}
```

**Frontend NO debe duplicar esta lógica.** Confia en validación del backend.

---

## 🚀 Escalabilidad de Backend

Hoy:

- Single instance API
- PostgreSQL local
- RabbitMQ local

Mañana (para 10k+ pacientes/día):

- Load balancer + múltiples instancias
- PostgreSQL replicado
- RabbitMQ cluster
- Proyecciones distribuidas (Redis?)

**Impacto en Frontend:** Ninguno. Los endpoints siguen siendo los mismos.

---

## 🔗 Relacionado

- [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) — Contexto negocio
- [API_MANUAL.md](API_MANUAL.md) — Endpoints disponibles
- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) — Arquitectura frontend
- [../ARCHITECTURE.md](../ARCHITECTURE.md) — Arquitectura general backend

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
