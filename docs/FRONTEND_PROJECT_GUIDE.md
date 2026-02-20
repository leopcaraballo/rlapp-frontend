# RLAPP Frontend — Project Guide

## 📋 Sobre Este Documento

Esta guía proporciona contexto completo sobre el **proyecto, dominio de negocio, flujos de usuario y reglas** que impacta la UI. Debe ser leída antes de escribir cualquier línea de código frontend.

**Audiencia:** Product Managers, Architects, Developers
**Duración de lectura:** 20 minutos

---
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

* Requisitos
## 🏥 Contexto de Negocio

### El Problema

Una **institución sanitaria** (hospital, clínica) necesita gestionar **colas de espera** de manera eficiente y transparente:

- **Múltiples pacientes** llegan sin citas previas
- **Diferentes niveles de urgencia** requieren priorización
- **Capacidad limitada** en consultorios médicos
- **Reglas complejas** de pago, ausencias, reintentos
- **Trazabilidad total** para auditoría y compliance
- **Pantallas diferentes** por rol (recepción, taquilla, médico)

### La Solución

**RLAPP** es un **sistema event-driven** que:

- ✅ Gestiona colas con priorización automática
- ✅ Orquesta flujos multi-rol (recepción → taquilla → consulta)
- ✅ Valida reglas de negocio en tiempo real
- ✅ Proporciona visualización en tiempo real
- ✅ Mantiene auditoría completa
- ✅ Facilita reintentos y cambios de estado

---

## 🎯 Modelo Operativo Clínico

### Flujo Principal (Happy Path)

```
┌──────────────┐
│   Paciente   │
│   Llega      │
└──────┬───────┘
       │
       ▼
┌──────────────────────────────┐
│   RECEPCIÓN                  │
│ - Registra paciente          │
│ - Asigna prioridad automática│
│ - Emite número de turno      │
└──────┬───────────────────────┘
       │ Entra cola TAQUILLA
       ▼
┌──────────────────────────────┐
│   TAQUILLA (Pago)            │
│ - Llama paciente             │
│ - Valida pago                │
│ - Si falla: retry (máx 3)    │
│ - Si éxito: pasa a consulta  │
└──────┬───────────────────────┘
       │ Entra cola CONSULTA
       ▼
┌──────────────────────────────┐
│   MÉDICO (Consulta)          │
│ - Reclama siguiente paciente │
│ - Inicia consulta            │
│ - Finaliza consulta          │
│ - Emite diagnóstico/alta     │
└──────┬───────────────────────┘
       │
       ▼
    FINALIZADO
```

### Actores (Roles)

| Rol | Responsabilidades | Pantalla |
|-----|-------------------|----------|
| **Recepción (Nurse)** | Registrar pacientes | Dashboard entrada |
| **Taquilla (Cashier)** | Cobrar, validar pago | Dashboard taquilla |
| **Médico (Doctor)** | Atender, diagnosticar | Dashboard consulta |

---

## 🔄 Estados del Paciente (Máquina de Estados)

### Estados Principales

```
Registrado
    ↓
EnEsperaTaquilla
    ↓
EnTaquilla ←---- PagoPendiente (retry)
    ↓
PagoValidado
    ↓
EnEsperaConsulta
    ↓
LlamadoConsulta
    ↓
EnConsulta
    ↓
Finalizado
```

### Estados Alternativos

- **AusenteTaquilla** → Si paciente no va a taquilla cuando es llamado
  - Primer intento: se reintenta
  - Segundo intento: se cancela

- **CanceladoPorPago** → Si falla pago 3 veces

- **CanceladoPorAusencia** → Si falta 2 veces en taquilla o consulta

- **AusenteConsulta** → Si no présente en consulta

### Reglas de Transición Críticas

1. **No hay doble turno:** Un paciente NO puede estar simultáneamente en:
   - Taquilla Y Consulta
   - Dos taquillas
   - Dos consultas

2. **Prioridad obligatoria:** Siempre se atiende antes:
   - Gestantes
   - Menores de edad
   - Mayores de 65 años
   - Luego por FIFO

3. **Pago obligatorio:** NO se puede entrar a consulta sin `PagoValidado`

4. **Consultorio activo requerido:** NO se puede reclamer paciente sin estación activa

---

## 👥 Personas y Flujos de Usuario

### Persona 1: Recepcionista

**Meta:** Registrar pacientes nuevos rápidamente

**Flujo:**

1. Abre dashboard de recepción
2. Completa formulario con datos paciente
3. Sistema valida datos automáticamente
4. **Sistema asigna prioridad automáticamente** (gestante? menor? >65?)
5. Paciente entra en cola
6. Pantalla muestra confirmación + número de turno

**Frustración:** Errores en validación, no saber si se guardó bien

**Necesidad de UI:**

- Formulario simple, guiado (wizard)
- Validación en tiempo real
- Indicaciones visuales de obligatoriedad
- Confirmación clara

---

### Persona 2: Cajera de Taquilla

**Meta:** Procesar pagos rápidamente

**Flujo:**

1. Abre dashboard de taquilla
2. Sistema muestra **siguiente paciente prioritario**
3. Cajera llama paciente
4. Paciente llega a taquilla (o falta)
5. Si llegó: valida pago, marca como validado
6. Si falta: marca como ausente, sistema reintenta o cancela
7. Si pago falla: puede marcar como `pending` para reintentar

**Frustración:** No saber si paciente está llegando, transaciones lentas

**Necesidad de UI:**

- Panel con paciente prioritario destacado
- Countdown visual (ej: "llamado hace 2min")
- Botones grandes para acciones
- Confirmación de estado de pago
- Historial rápido de intentos

---

### Persona 3: Médico

**Meta:** Atender pacientes sin confusiones

**Flujo:**

1. Abre dashboard de consulta
2. **Activa su consultorio** (CONSULT-01)
3. Sistema muestra siguiente paciente en espera
4. Médico llama paciente
5. Espera a que paciente llegue
6. Paciente llega, médico inicia consulta
7. Durante consulta: escribe notas, diagnóstico
8. Finaliza consulta, emite alta/control

**Frustración:** Confusión de pacientes, no saber si alguien llegó

**Necesidad de UI:**

- Indicador de "consultorio activo" visual
- Botón de "activar consultorio" claro
- Siguiente paciente prioritario destacado
- Countdown desde que se llamó
- Botones para "marcar ausente" y "completar"

---

## 📊 Reglas de Negocio Críticas para UI

### Regla 1: Priorización Automática

**Al registrar paciente, sistema AUTOMÁTICAMENTE asigna:**

```ts
if (paciente.edad < 18) {
  prioridad = 'High';
} else if (paciente.esGestante) {
  prioridad = 'High';
} else if (paciente.edad > 65) {
  prioridad = 'High';
} else {
  prioridad = 'Normal';
}
```

**Impacto en UI:**

- No mostrar dropdown de prioridad para Recepción
- Mostrar automáticamente prioridad al confirmar
- Indicar en resumen "Prioridad asignada por sistema"

---

### Regla 2: Máximo 3 Intentos de Pago

**Si pago falla 3 veces → paciente cancelado automáticamente**

**Impacto en UI:**

- Mostrar "Intento 1/3", "Intento 2/3", "Intento 3/3"
- Color rojo en intento 3
- Mensaje de cancelación si falla
- NO permitir nuevo intento después de 3

---

### Regla 3: Máximo 2 Ausencias

**Si paciente falta 2 veces (taquilla O consulta) → CANCELADO**

**Impacto en UI:**

- Contador de ausencias visible
- Advertencia visual en segundo intento
- Mensaje final de cancelación definitiva

---

### Regla 4: Consultorio Activo Obligatorio

**Médico DEBE activar su consultorio antes de reclamar pacientes**

**Impacto en UI:**

- Botón grande de "Activar Consultorio" en home médico
- Estado visual claro: "🟢 Consultorio Activo" o "🔴 Inactivo"
- Si trata de reclamar sin activar → error: "Debe activar consultorio"

---

### Regla 5: Un Paciente = Un Turno Activo

**Mismo paciente NO puede estar en múltiples colas simultáneamente**

**Impacto en UI:**

- Si médico trata de reclamar mismo paciente 2 veces → error
- Búsqueda por ID de paciente debe mostrar "ya registrado"
- Prevención de duplicados en UI local

---

## 🔄 Casos de Uso Principales

### Caso de Uso 1: Check-In (Recepción)

**Precondición:** Paciente llega a clínica
**Actores:** Recepcionista, Sistema

**Pasos:**

1. Recepcionista abre app
2. Completa formulario con:
   - Nombre del paciente
   - Edad (o fecha nacimiento)
   - Tipo de consulta (General, Cardio, etc.)
   - Notas (síntomas)
3. Sistema valida y asigna prioridad automáticamente
4. **Evento:** `PatientCheckedIn` se genera
5. Paciente recibe número de turno
6. Sistema actualiza proyecciones (read models)
7. Pantalla de taquilla se actualiza en tiempo real

**Postcondición:** Paciente está en cola de taquilla

---

### Caso de Uso 2: Validar Pago (Taquilla)

**Precondición:** Paciente está en cola de taquilla

**Actores:** Cajera, Sistema, Pasarela de pago

**Pasos:**

1. Cajera abre dashboard de taquilla
2. Sistema muestra siguiente paciente prioritario
3. Cajera llama paciente (botón "LLAMAR SIGUIENTE")
4. **Evento:** `PatientCalledAtCashier` se genera
5. Cajera valida pago (tarjeta, efectivo, etc.)
6. Si pago OK:
   - Cajera marca como "validado"
   - **Evento:** `PaymentValidated` se genera
   - Paciente pasa a cola de consulta
7. Si pago FALLA:
   - Cajera marca como "intento fallido"
   - **Evento:** `PaymentFailed` se genera
   - Contador de intentos sube
   - Si intentos = 3 → Cancelado
   - Si intentos < 3 → Se reintenta después

**Postcondición:** Pago validado O Cancelado

---

### Caso de Uso 3: Atender Paciente (Médico)

**Precondición:** Paciente en cola de consulta con pago validado

**Actores:** Médico, Sistema

**Pasos:**

1. Médico abre dashboard de consulta
2. **Activa consultorio** (botón "ACTIVAR CONSULT-01")
   - **Evento:** `ConsultingRoomActivated`
3. Sistema muestra siguiente paciente en cola
4. Médico llama paciente (botón "RECLAMAR SIGUIENTE")
   - **Evento:** `PatientCalledAtConsultation`
5. Médico espera a que llegue
6. Si llega:
   - Médico inicia consulta (botón "INICIAR")
   - **Evento:** `ConsultationStarted`
   - Médico escribe notas, diagnóstico
7. Médico finaliza (botón "FINALIZAR")
   - Selecciona "Alta" o "Controlar en X días"
   - **Evento:** `ConsultationCompleted`
8. Si paciente no llega (ausencia):
   - Médico marca ausencia (botón "AUSENTE")
   - Sistema reintenta o cancela si es 2da ausencia

**Postcondición:** Consulta completada O Cancelada

---

## 📱 Vistas Requeridas

### View 1: Dashboard Recepción

```
┌────────────────────────────────────┐
│ RECEPCIÓN - Registrar Pacientes     │
├────────────────────────────────────┤
│                                     │
│  NUEVO PACIENTE               [+]  │
│                                     │
│  Nombre: [_____________]            │
│  Edad: [___]  ¿Gestante? [✓]       │
│  Tipo consulta: [dropdown]          │
│  Notas: [________]                  │
│                                     │
│  [REGISTRAR]                        │
│                                     │
├────────────────────────────────────┤
│  Cola Actual: 5 pacientes           │
│  Tiempo promedio: 12 min            │
└────────────────────────────────────┘
```

### View 2: Dashboard Taquilla

```
┌────────────────────────────────────┐
│ TAQUILLA - Cobros                   │
├────────────────────────────────────┤
│                                     │
│  ┌──────────────────────────────┐  │
│  │ SIGUIENTE PACIENTE:          │  │
│  │ Juan Pérez (PAT-001)         │  │
│  │ Prioridad: 🔴 ALTA           │  │
│  │ Tipo: General                │  │
│  │ Llamado hace: 2 min ⏱        │  │
│  └──────────────────────────────┘  │
│                                     │
│  [LLAMAR]  [VALIDAR PAGO]  [PENDIENTE]  │
│                                     │
│  Intento: 2/3  ⚠️                  │
│                                     │
├────────────────────────────────────┤
│  Historial rápido:                  │
│  ✓ PAT-002: Pagado hace 3 min      │
│  ✓ PAT-003: Pagado hace 8 min      │
│  ⏳ PAT-001: Esperando...           │
└────────────────────────────────────┘
```

### View 3: Dashboard Médico

```
┌────────────────────────────────────┐
│ MÉDICO - Consultas                  │
├────────────────────────────────────┤
│                                     │
│  Estado Consultorio:                │
│  🟢 CONSULT-01 - ACTIVO  [DESACTIVAR]│
│                                     │
│  ┌──────────────────────────────┐  │
│  │ SIGUIENTE PACIENTE:          │  │
│  │ María García (PAT-005)       │  │
│  │ Prioridad: 🔴 ALTA           │  │
│  │ Tipo: Cardio                 │  │
│  │ Llamado hace: 5 min ⏱        │  │
│  └──────────────────────────────┘  │
│                                     │
│  [RECLAMAR]  [INICIAR]  [AUSENTE]  │
│                                     │
├────────────────────────────────────┤
│  En Consulta: PAT-004 (8 min)       │
│  Cola: 3 pacientes esperando        │
└────────────────────────────────────┘
```

---

## 🔌 Integración con Backend

### Eventos Dominios → UI

El backend emite **Domain Events** vía **RabbitMQ → WebSocket/Polling**

```ts
interface DomainEvent {
  eventId: string;
  aggregateId: string;
  eventName: 'PatientCheckedIn' | 'PaymentValidated' | 'ConsultationStarted' | ...;
  data: Record<string, unknown>;
  occurredAt: string;
  version: number;
}
```

**La UI ESCUCHA eventos y actualiza estado en tiempo real:**

```ts
// App deben "subscribirse" a cambios
const unsubscribe = eventBus.on('PatientCheckedIn', (event) => {
  // Actualizar lista de pacientes en cola
  setPatients([...patients, event.data]);
});
```

---

## 📏 Reglas de Negocio Críticas (Checklist Implementación)

- [ ] Prioridad automática para menores, gestantes, >65
- [ ] Máximo 3 intentos de pago
- [ ] Máximo 2 ausencias
- [ ] Consultorio debe estar activo
- [ ] Un paciente = un turno activo
- [ ] FIFO dentro de cada nivel de prioridad
- [ ] Estados explícitos sin estados intermedios inválidos
- [ ] Prevención de race conditions (eg: mismo paciente 2 veces)

---

## 🎯 Requisitos No-Funcionales

| Requisito | Descripción |
|-----------|------------|
| **Responsiveness** | Debe funcionar en tablets 7" (taquilla/médico) |
| **Latencia** | Cambios de estado < 2 segundos |
| **Uptime** | 99.5% durante horario de operación |
| **Offline** | Obras en modo offline limitado (caché local) |
| **Accesibilidad** | WCAG 2.1 nivel AA |
| **Seguridad** | JWT, HTTPS, CSRF protection |

---

## 📚 Referencias

- [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) — Cómo está construido el backend
- [API_MANUAL.md](API_MANUAL.md) — Endpoints disponibles
- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) — Estados permitidos y transiciones
- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) — Cómo estructurar el frontend
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Cómo codificar

---

**Last Updated:** 2026-02-20
**Status:** ✅ Production Ready
