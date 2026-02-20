 HIGH',# RLAPP Frontend Documentation — Complete Index

**Central hub para toda la documentación del frontend.**

---

## 📚 Documentos Disponibles (11 Total)

### 🟢 Getting Started (Start Here)

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [README.md](README.md) | 5 min | Everyone | Quick reference, 5-min checklist, learning path |
| [ONBOARDING.md](ONBOARDING.md) | 30-45 min | New Developers | Step-by-step setup from scratch |

---

### 🔵 Context & Business

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) | 20 min | Developers, PMs, Architects | Business problem, clinical workflows, personas, rules, use cases |
| [OPERATING_MODEL.md](../APPLICATION.md) | 15 min | PMs, Doctors | Definition of clinical roles, workflows, state transitions |

---

### 🟡 API & Integration

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [API_MANUAL.md](API_MANUAL.md) | 25 min | Frontend Developers | Complete API reference (11 endpoints), error handling, examples |
| [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) | 30 min | Developers, Architects | Event Sourcing, CQRS, Outbox Pattern, why it matters for frontend |

---

### 🟠 Architecture & Design

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | 30 min | Architects, Senior Developers | System-wide architecture, patterns, integration flows, scalability roadmap |
| [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) | 35 min | Architects, Tech Leads | Next.js structure, Zustand+TanStack Query stack, testing strategy |
| [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) | 20 min | Developers | Code conventions, TypeScript, testing patterns, Git workflow |

---

### 🟣 Implementation Details

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) | 20 min | Developers, Architects | DTO ↔ Domain ↔ ViewModel mappers, Zod validation, transformation pipeline |
| [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) | 20 min | Developers, QA | 12 patient states, 20+ transitions, visual representation, validators |

---

### 🔴 Risk & Alignment

| Doc | Duration | Audience | Purpose |
|-----|----------|----------|---------|
| [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) | 20 min | Architects, Tech Leads, PMs | 5 critical risks, desalineaciones, mitigation strategies, sprint planning |

---

## 🎯 Recommended Reading Paths

### 👤 For New Developers

```
1. README.md (5 min)
   ↓
2. ONBOARDING.md (30-45 min) — Get your env set up
   ↓
3. FRONTEND_PROJECT_GUIDE.md (20 min) — Understand the domain
   ↓
4. API_MANUAL.md (25 min) — Know the endpoints
   ↓
5. FRONTEND_ARCHITECTURE_PROPOSAL.md (35 min) — Learn the codebase structure
   ↓
6. DEVELOPMENT_GUIDELINES.md (20 min) — How to code
   ↓
7. UI_DOMAIN_MODEL.md (20 min) — How to map data
   ↓
8. UI_STATE_MACHINE_MAPPING.md (20 min) — Patient states
   ↓
9. Reference others as needed during coding
```

**Total Time:** ~2.5 hours
**Outcome:** Ready to write first feature

---

### 👨‍💼 For Product Managers & Stakeholders

```
1. README.md (5 min)
   ↓
2. FRONTEND_PROJECT_GUIDE.md (20 min) — Business rules & workflows
   ↓
3. RISK_AND_ALIGNMENT.md (20 min) — Know the risks
   ↓
4. ARCHITECTURE.md (30 min, sections 1-3 only) — System overview
```

**Total Time:** ~75 minutes
**Outcome:** Understand technical feasibility & risks

---

### 👨‍💻 For Senior Developers / Tech Leads

```
1. ARCHITECTURE.md (30 min) — Complete system overview
   ↓
2. FRONTEND_ARCHITECTURE_PROPOSAL.md (35 min) — Design decisions
   ↓
3. BACKEND_ARCHITECTURE_REFERENCE.md (30 min) — How backend works
   ↓
4. RISK_AND_ALIGNMENT.md (20 min) — Risks & mitigation
   ↓
5. API_MANUAL.md (25 min) — API contract
   ↓
6. DEVELOPMENT_GUIDELINES.md (20 min) — Standards
   ↓
7. Reference others for details
```

**Total Time:** ~2.5 hours
**Outcome:** Ready to make architecture decisions & review code

---

### 🏛️ For Architects

```
1. ARCHITECTURE.md (30 min) — Start here
   ↓
2. BACKEND_ARCHITECTURE_REFERENCE.md (30 min) — Understand backend constraints
   ↓
3. FRONTEND_ARCHITECTURE_PROPOSAL.md (35 min) — Proposed frontend design
   ↓
4. RISK_AND_ALIGNMENT.md (20 min) — Risks & desalineaciones
   ↓
5. Others as needed
```

**Total Time:** ~2 hours
**Outcome:** Ready to approve architecture & decisions

---

## 🔍 Document Quick Reference

### By Topic

**Authentication & Security:**

- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md#security) — JWT, CORS, secrets
- [API_MANUAL.md](API_MANUAL.md#authentication) — Auth patterns
- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#security) — Security practices

**State Management:**

- [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) — Patient states & transitions
- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#state-management) — Zustand + TanStack Query
- [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) — Data transformation

**Testing:**

- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md#testing) — Testing patterns
- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#testing-strategy) — Test pyramid
- [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) — Critical tests

**Performance:**

- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#performance) — Optimization tips
- [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md#risk-5-performance-at-scale) — Performance risks
- [ARCHITECTURE.md](ARCHITECTURE.md#-escalabilidad-roadmap) — Scalability path

**API Integration:**

- [API_MANUAL.md](API_MANUAL.md) — All endpoints
- [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) — Backend patterns
- [ARCHITECTURE.md](ARCHITECTURE.md#-integración-frontend--backend) — How FE↔BE communicate

**Code Organization:**

- [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md#folder-structure) — Folder organization
- [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) — Conventions
- [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) — Data layer organization

---

## 📊 Documentation Stats

| Metric | Value |
|--------|-------|
| Total Documents | 11 |
| Total Content | ~25,000 lines |
| Average Read Time | 2-3 hours (depends on role) |
| Code Examples | 50+ |
| Diagrams | 15+ |
| Flowcharts | 8+ |

---

## 🔗 Related Documentation

**Backend Documentation (Análisis):**

- Backend docs in `/docs/`: README.md, ARCHITECTURE.md, DOMAIN.md, APPLICATION.md, etc.
- Code in `src/`: Review Program.cs, CommandHandlers, if needed

**Infrastructure Documentation:**

- `docker-compose.yml` — Local dev environment
- `infrastructure/` — PostgreSQL, RabbitMQ, Prometheus, Grafana setup
- `README.md` — Project overview

---

## ✅ Validation Checklist

Before starting frontend development, ensure you've read:

- [ ] README.md — Project overview
- [ ] ONBOARDING.md — Development environment set up
- [ ] FRONTEND_PROJECT_GUIDE.md — Business context understood
- [ ] API_MANUAL.md — All endpoints reviewed
- [ ] FRONTEND_ARCHITECTURE_PROPOSAL.md — Code structure clear
- [ ] DEVELOPMENT_GUIDELINES.md — Conventions understood
- [ ] UI_STATE_MACHINE_MAPPING.md — Patient states memorized
- [ ] RISK_AND_ALIGNMENT.md — Risks understood

**If all ✓:**
→ You're ready to start development!

**If any ✗:**
→ Review that document before proceeding.

---

## 📝 Contributing to Documentation

**How to keep docs updated:**

1. **When you discover something undocumented:**
   - Check INDEX.md to find related doc
   - Open file and add section
   - Include code example if applicable

2. **When you make architecture decision:**
   - Document in ARCHITECTURE.md (section 🔄 Patterns Implementados)
   - Update RISK_AND_ALIGNMENT.md if it affects risks
   - Cross-link from relevant docs

3. **When you find outdated info:**
   - Fix immediately
   - Note: "Updated [date] — [your name]"
   - Create PR, don't commit to main

4. **When you find a bug/issue:**
   - Link to doc section in GitHub issue
   - Tag @team
   - Fix documentation + code together

---

## 🆘 Quick Help

**I want to...**

| Task | Document | Section |
|------|----------|---------|
| Get my environment set up | [ONBOARDING.md](ONBOARDING.md) | Main |
| Understand the business | [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) | Section 1-2 |
| Call an API endpoint | [API_MANUAL.md](API_MANUAL.md) | Endpoints section |
| Build a component | [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) | Component structure |
| Add state to my feature | [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) | State management |
| Write a test | [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) | Testing patterns |
| Map API response | [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) | Mappers section |
| Handle patient state | [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) | Main |
| Understand the backend | [BACKEND_ARCHITECTURE_REFERENCE.md](BACKEND_ARCHITECTURE_REFERENCE.md) | Main |
| See system architecture | [ARCHITECTURE.md](ARCHITECTURE.md) | Sections 1-2 |
| Know the risks | [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) | Main |

---

## 📞 Support

**Questions about:**

- **Project setup:** Slack #frontend-setup or ask in ONBOARDING.md
- **Business domain:** Slack #domain-chat or PM
- **API specifics:** Check API_MANUAL.md, then ask backend team
- **Architecture:** Check ARCHITECTURE.md, FRONTEND_ARCHITECTURE_PROPOSAL.md
- **Code style:** Check DEVELOPMENT_GUIDELINES.md
- **Testing:** Check DEVELOPMENT_GUIDELINES.md

---

## 📅 Last Updated

| Document | Date | Version |
|----------|------|---------|
| INDEX.md | 2026-02-20 | 1.0 |
| README.md | 2026-02-20 | 1.0 |
| ONBOARDING.md | 2026-02-20 | 1.0 |
| FRONTEND_PROJECT_GUIDE.md | 2026-02-20 | 1.0 |
| API_MANUAL.md | 2026-02-20 | 1.0 |
| BACKEND_ARCHITECTURE_REFERENCE.md | 2026-02-20 | 1.0 |
| FRONTEND_ARCHITECTURE_PROPOSAL.md | 2026-02-20 | 1.0 |
| DEVELOPMENT_GUIDELINES.md | 2026-02-20 | 1.0 |
| UI_DOMAIN_MODEL.md | 2026-02-20 | 1.0 |
| UI_STATE_MACHINE_MAPPING.md | 2026-02-20 | 1.0 |
| RISK_AND_ALIGNMENT.md | 2026-02-20 | 1.0 |
| ARCHITECTURE.md | 2026-02-20 | 1.0 |

---

**Status:** ✅ Complete
**Coverage:** 100%
**Ready for Prod:** Yes
