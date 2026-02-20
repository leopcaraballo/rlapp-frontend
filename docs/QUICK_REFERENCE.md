# RLAPP Frontend — Quick Reference Card

**One-page cheat sheet for developers. Print, laminate, keep on desk. 🚀**

---

## 🚀 Getting Started (5 minutes)

```bash
# 1. Clone repo (if not already)
git clone <repo-url>
cd rlapp-backend

# 2. Setup environment
cp .env.example .env.local
# Edit .env.local with your values

# 3. Install dependencies
pnpm install

# 4. Start development server
pnpm dev
# → Open http://localhost:3000

# 5. Start backend (separate terminal)
docker-compose up -d
# → PostgreSQL: localhost:5432
# → RabbitMQ: localhost:5672
# → API: localhost:5000
```

---

## 📚 Documentation Map

| Need | Read | Time |
|------|------|------|
| Quick overview | [README.md](README.md) | 5 min |
| Full setup | [ONBOARDING.md](ONBOARDING.md) | 30 min |
| Business context | [FRONTEND_PROJECT_GUIDE.md](FRONTEND_PROJECT_GUIDE.md) | 20 min |
| API endpoints | [API_MANUAL.md](API_MANUAL.md) | 25 min |
| Code structure | [FRONTEND_ARCHITECTURE_PROPOSAL.md](FRONTEND_ARCHITECTURE_PROPOSAL.md) | 35 min |
| Coding rules | [DEVELOPMENT_GUIDELINES.md](DEVELOPMENT_GUIDELINES.md) | 20 min |
| Patient states | [UI_STATE_MACHINE_MAPPING.md](UI_STATE_MACHINE_MAPPING.md) | 20 min |
| Data mapping | [UI_DOMAIN_MODEL.md](UI_DOMAIN_MODEL.md) | 20 min |
| System architecture | [ARCHITECTURE.md](ARCHITECTURE.md) | 30 min |
| Risks & issues | [RISK_AND_ALIGNMENT.md](RISK_AND_ALIGNMENT.md) | 20 min |
| Everything | [INDEX.md](INDEX.md) | Navigation hub |

---

## 📁 File Structure

```
src/
├─ app/
│  ├─ page.tsx              # Root layout
│  ├─ (auth)/               # Auth routes
│  ├─ reception/            # Reception dashboard
│  ├─ cashier/              # Cashier dashboard
│  └─ doctor/               # Doctor dashboard
│
├─ lib/
│  ├─ api/                  # API client (Axios)
│  │  └─ client.ts          # Configured instance
│  ├─ domain/               # Domain models
│  │  └─ models.ts          # Patient, Queue, etc.
│  ├─ services/             # Business logic
│  │  └─ queueService.ts    # Queue operations
│  ├─ validators/           # Zod schemas
│  │  └─ patientSchema.ts
│  └─ hooks/                # Custom hooks
│     └─ useQueueState.ts   # Hooks for each feature
│
├─ components/
│  ├─ common/               # Shared (Button, Modal)
│  ├─ reception/            # Feature components
│  ├─ cashier/
│  └─ doctor/
│
└─ styles/
   └─ globals.css           # Tailwind + globals
```

---

## 🔌 API Quick Reference

### Endpoints (11 Total)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| **POST** | `/api/reception/register` | Add patient to queue |
| **POST** | `/api/cashier/call-next` | Get next patient (payment validation) |
| **POST** | `/api/cashier/validate-payment` | Mark payment validated |
| **POST** | `/api/cashier/mark-absence` | Mark patient absent |
| **POST** | `/api/medical/activate-room` | Activate consulting room |
| **POST** | `/api/medical/call-next` | Get next patient (consultation) |
| **POST** | `/api/medical/claim-patient` | Doctor claims patient |
| **POST** | `/api/medical/finish-consultation` | Complete consultation |
| **GET** | `/api/v1/waiting-room/{id}/queue-state` | Get queue status |
| **GET** | `/api/v1/waiting-room/{id}/settings` | Get queue config |
| **GET** | `/health/*` | Health checks |

### Example: Register Patient

```typescript
import axios from '@/lib/api/client';

const registerPatient = async (data: {
  queueId: string;
  patientId: string;
  patientName: string;
  priority: 'Normal' | 'High';
  consultationType: 'General' | 'Specialist';
}) => {
  const response = await axios.post('/api/reception/register', data, {
    headers: {
      'X-Correlation-Id': crypto.randomUUID(),
      'Authorization': `Bearer ${token}`
    }
  });
  return response.data;
};

// Usage in component
const { mutate: register } = useMutation({
  mutationFn: registerPatient,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['queue'] });
  }
});
```

---

## 🎨 Component Structure

### Small Component (Single Responsibility)

```typescript
// components/common/PatientBadge.tsx
interface PatientBadgeProps {
  status: PatientStatus;
  priority: Priority;
}

export const PatientBadge: React.FC<PatientBadgeProps> = ({
  status,
  priority
}) => {
  const { color, icon, label } = getStatusVisuals(status);
  return (
    <div className={`badge badge-${color}`}>
      {icon} {label}
    </div>
  );
};
```

### Medium Component (Feature)

```typescript
// components/reception/RegisterPatientForm.tsx
export const RegisterPatientForm: React.FC = () => {
  const { register, handleSubmit } = useForm<RegisterPatientDTO>();
  const { mutate: submit } = useRegisterPatient();

  return (
    <form onSubmit={handleSubmit((data) => submit(data))}>
      <input {...register('patientName')} />
      <input {...register('priority')} />
      <button type="submit">Register</button>
    </form>
  );
};
```

### Large Component (Container)

```typescript
// components/reception/ReceptionDashboard.tsx
export const ReceptionDashboard: React.FC = () => {
  const { data: queue } = useQueueState();
  const [isFormOpen, setFormOpen] = useState(false);

  return (
    <div>
      <header>
        <h1>Reception Dashboard</h1>
        <QueueStats queue={queue} />
      </header>
      <section>
        <RegisterPatientForm onSuccess={() => setFormOpen(false)} />
      </section>
      <section>
        <PatientsList patients={queue?.patients} />
      </section>
    </div>
  );
};
```

---

## 🎯 State Management (Zustand + React Query)

### Hook Pattern (useQueueState)

```typescript
// lib/hooks/useQueueState.ts
export const useQueueState = (queueId: string) => {
  const queryClient = useQueryClient();

  // Remote state (from API)
  const { data, isLoading, error } = useQuery({
    queryKey: ['queue', queueId],
    queryFn: () => getQueueState(queueId),
    refetchInterval: 3000, // Poll every 3s
    staleTime: 2000,
    gcTime: 30000
  });

  // Local state (UI)
  const store = useQueueStore();

  return { queue: data, isLoading, error, ...store };
};
```

### Query vs Mutation

```typescript
// Query: GET (read-only)
const { data: queue } = useQuery({
  queryKey: ['queue', queueId],
  queryFn: () => api.getQueueState(queueId)
});

// Mutation: POST/PUT/DELETE (write)
const { mutate: register } = useMutation({
  mutationFn: (data) => api.registerPatient(data),
  onSuccess: () => {
    // Invalidate query to refetch
    queryClient.invalidateQueries({
      queryKey: ['queue']
    });
  }
});
```

---

## ✅ Testing Patterns

### Unit Test (Validator)

```typescript
// __tests__/validators.test.ts
import { patientSchema } from '@/lib/validators';

describe('patientSchema', () => {
  it('validates correct patient', () => {
    const data = {
      id: 'P-001',
      name: 'John Doe',
      priority: 'High'
    };
    expect(patientSchema.parse(data)).toBeDefined();
  });

  it('rejects invalid priority', () => {
    expect(() => patientSchema.parse({
      ...data,
      priority: 'Invalid'
    })).toThrow();
  });
});
```

### Component Test (RTL)

```typescript
// __tests__/PatientBadge.test.tsx
import { render, screen } from '@testing-library/react';
import { PatientBadge } from '@/components/common/PatientBadge';

describe('PatientBadge', () => {
  it('renders correct status color', () => {
    render(
      <PatientBadge status="Waiting" priority="High" />
    );
    expect(screen.getByText(/waiting/i)).toHaveClass('badge-warning');
  });
});
```

### E2E Test (Playwright)

```typescript
// e2e/reception-flow.spec.ts
test('End-to-end: Register & check patient', async ({ page }) => {
  await page.goto('/reception');
  await page.fill('input[name="patientName"]', 'John Doe');
  await page.click('button:has-text("Register")');
  await expect(page.locator('text=John Doe')).toBeVisible();
});
```

---

## 🔒 Security Checklist

- [ ] **JWT Token:** Stored in httpOnly cookie (not localStorage)
- [ ] **Environment Variables:** Secrets in `.env.local` (not committed)
- [ ] **API Keys:** Never in client-side code
- [ ] **CORS:** Configured for backend domain only
- [ ] **Validation:** Both client (UX) + server (security)
- [ ] **Error Messages:** Never expose internal details
- [ ] **Logs:** No PII (patient names) in browser logs
- [ ] **Dependencies:** Run `pnpm audit` regularly

---

## 🐛 Debugging

```typescript
// 1. Check network requests
// Browser DevTools → Network → Filter by XHR
// Look for headers, response, status

// 2. Check state
console.log(useQueueStore.getState());  // Zustand
console.log(queryClient.getQueryData(['queue']));  // React Query

// 3. Check component render
import { useWhyDidYouUpdate } from '@/lib/hooks/useWhyDidYouUpdate';
useWhyDidYouUpdate('ComponentName', props);

// 4. Check Redux DevTools (if using)
// Browser extension: Redux DevTools

// 5. Server logs
docker logs rlapp-api  // Backend logs
```

---

## 🚀 Deployment Commands

```bash
# Build for production
pnpm build

# Test build locally
pnpm start

# Run tests before deploy
pnpm test:unit
pnpm test:e2e

# Deploy to Vercel (automatic on git push)
git push origin main
# → Vercel auto-deploys

# Or manual deploy
vercel deploy --prod
```

---

## 📊 Patient States at a Glance

| State | Next State | Color | User Can | Notes |
|-------|-----------|-------|----------|-------|
| Registrado | EnEsperaTaquilla | 🔵 Gray | - | Just registered |
| EnEsperaTaquilla | EnTaquilla | 🔵 Blue | - | Waiting for cashier |
| EnTaquilla | PagoValidado/Cancelado | 🟡 Yellow | Pay/Skip | Payment validation |
| PagoValidado | EnEsperaConsulta | 🟢 Green | - | Ready for doctor |
| EnEsperaConsulta | LlamadoConsulta | 🔵 Blue | - | Waiting for doctor |
| LlamadoConsulta | EnConsulta | 🟡 Yellow | - | Doctor claimed |
| EnConsulta | Finalizado | 🟢 Green | Finish | In consultation |
| Finalizado | - | ⚫ Gray | - | Completed |

---

## 🛠️ Common Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Production build
pnpm start            # Run production build
pnpm lint             # Check code style
pnpm format           # Auto-fix formatting

# Testing
pnpm test             # Unit tests (Vitest)
pnpm test:watch       # Watch mode
pnpm test:ui          # UI mode
pnpm test:e2e         # E2E tests (Playwright)
pnpm test:coverage    # Coverage report

# Git
git checkout -b feat/my-feature
pnpm lint && pnpm test  # Before commit
git add .
git commit -m "feat: add patient registration"
git push origin feat/my-feature
# → Create PR

# Docker
docker-compose up -d     # Start services
docker-compose down      # Stop services
docker-compose logs -f   # View logs
```

---

## 📞 Common Questions

**Q: How do I call an API?**
A: Use the hook pattern: `const { data } = useQuery(...)` or `const { mutate } = useMutation(...)`. See API_MANUAL.md for examples.

**Q: Where do I put my component?**
A: `/components/<feature>/<ComponentName>.tsx`. Keep <500 lines, split if bigger.

**Q: How do I test?**
A: 70% unit tests (hooks, utils), 20% component, 10% E2E. See DEVELOPMENT_GUIDELINES.md.

**Q: Patient state is wrong!**
A: Check UI_STATE_MACHINE_MAPPING.md. Validate transition is allowed. Check server logs.

**Q: API call timing out?**
A: Backend not running? Check `docker-compose up -d`. API not accessible? Check CORS headers.

**Q: How often does data refresh?**
A: Every 3 seconds via polling (React Query staleTime). Adjust in useQueueState hook.

---

## 🎯 Sprint Checklist

- [ ] Read ONBOARDING.md (1st day)
- [ ] Read DEVELOPMENT_GUIDELINES.md (before coding)
- [ ] Read API_MANUAL.md (before API calls)
- [ ] Read UI_STATE_MACHINE_MAPPING.md (before state logic)
- [ ] PR includes tests (70%+ coverage)
- [ ] No console errors/warnings
- [ ] Code reviewed by tech lead
- [ ] Docs updated (if new patterns)

---

## 🔗 Links

- **GitHub Repo:** [link-to-repo]
- **Figma Design:** [link-to-figma]
- **Slack:** #frontend-development
- **Backend API Docs:** <http://localhost:5000/swagger> (when running)
- **Jira:** [link-to-jira-project]

---

**Print This Card!** 📋
**Updated:** 2026-02-20
**Version:** 1.0

---

**Tip:** Keep this in your second monitor or phone. Answer 90% of questions in 30 seconds. 🚀
