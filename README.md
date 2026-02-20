# RLAPP Frontend

> **Healthcare Queue Management System** — Next.js 16 (App Router) with TypeScript, Tailwind CSS, and Type-Safe API Integration

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript) ![React](https://img.shields.io/badge/React-19-61dafb?logo=react) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwindcss) ![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Overview

RLAPP Frontend is a **production-ready Next.js application** for managing healthcare queue operations across three role-based dashboards:

- **👨‍💼 Reception**: Patient check-in, priority assignment, queue monitoring
- **💳 Cashier**: Payment validation, payment processing, patient call management
- **👨‍⚕️ Medical**: Consultation management, patient attention tracking, consulting room control

All features are **100% type-safe**, real-time enabled (polling), and validated against the backend API contract.

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** ≥ 18.17.0
- **pnpm** ≥ 8.0.0 (recommended over npm/yarn)
- **Backend running** at `http://localhost:5000` (by default)

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd rlapp-frontend

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Update .env.local with your backend URL
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Running the Application

```bash
# Development server (with hot reload)
pnpm dev

# Production build & start
pnpm build
pnpm start

# Type checking
pnpm type-check

# Code formatting
pnpm format

# Linting
pnpm lint
pnpm lint:fix
```

Access the application at **<http://localhost:3000>**

---

## 📁 Project Structure

```
rlapp-frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with providers
│   │   ├── page.tsx            # Home page (dashboard selector)
│   │   ├── reception/          # Reception dashboard
│   │   ├── cashier/            # Cashier dashboard
│   │   └── medical/            # Medical dashboard
│   ├── components/
│   │   ├── ui/                 # UI primitives (Button, Input, Card, etc.)
│   │   ├── common/             # Reusable components (AlertToast, Providers)
│   │   └── features/           # Feature-specific components
│   ├── features/               # Feature modules (API, hooks, stores)
│   │   ├── reception/
│   │   │   ├── api.ts          # Reception API endpoints
│   │   │   ├── hooks.ts        # React hooks (useCheckInPatient, etc.)
│   │   │   ├── store.ts        # Zustand store for local state
│   │   │   └── page.tsx        # Feature page
│   │   ├── cashier/            # (same structure)
│   │   └── medical/            # (same structure)
│   ├── services/               # Application services
│   │   ├── api-client.ts       # Axios instance with interceptors
│   │   ├── error-handler.ts    # Centralized error mapping
│   │   └── query-client.ts     # TanStack Query configuration
│   ├── types/                  # TypeScript type definitions
│   │   ├── common.ts           # Common types (AsyncState, Result, etc.)
│   │   ├── api.ts              # API request/response DTOs (13+ types)
│   │   └── errors.ts           # Error class hierarchy
│   ├── config/                 # Configuration
│   │   ├── env.ts              # Environment variables (typed)
│   │   └── constants.ts        # App constants (messages, endpoints, enums)
│   ├── lib/                    # Utility functions
│   │   ├── validators.ts       # Zod schemas for validation
│   │   └── ui-utils.ts         # UI formatting utilities
│   ├── store/                  # Global Zustand stores
│   │   └── alert-store.ts      # Alert notifications
│   └── hooks/                  # Shared React hooks
├── public/                     # Static assets
├── docs/                       # Documentation
│   └── ANALYSIS_AND_ARCHITECTURE.md
├── .env.example                # Environment template
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

---

## 🏗️ Architecture

### Design Principles

1. **Hexagonal Architecture** — Clear separation between domain, services, UI
2. **Type Safety** — All APIs, components, stores are fully typed with TypeScript strict mode
3. **Separation of Concerns** — Feature modules organize related API/hooks/stores
4. **DRY (Don't Repeat Yourself)** — Reusable services, utilities, and components
5. **Validation at Boundaries** — Zod for runtime type checking of API responses

### Key Technologies

- **Framework**: Next.js 16 App Router (Server & Client Components)
- **Language**: TypeScript 5 (strict mode)
- **Package Manager**: pnpm (workspace support)
- **HTTP Client**: Axios with request/response interceptors
- **State Management**:
  - Zustand for UI state (form data, selections)
  - TanStack React Query for remote data (caching, polling, refetch)
- **Form Handling**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS 4 with utility-first approach
- **UI Components**: Custom-built accessible components

### Request Flow

```
UI Component
    ↓
React Hook (useQuery/useMutation from TanStack Query)
    ↓
Feature API Module (features/*/api.ts)
    ↓
API Client Service (axios instance with interceptors)
    ↓
Request Interceptor (add CorrelationId, auth token)
    ↓
Backend API
    ↓
Response Interceptor (validate, map errors to AppError)
    ↓
Error Handler (convert to user-friendly ErrorInfo)
    ↓
UI Display (ErrorDisplay component or success toast)
```

### State Management Pattern

```
Remote State (Server)
├── TanStack React Query
├── Automatic caching (5s staleTime)
├── Polling enabled (5s interval)
└── Automatic retry (3x exponential backoff)

Local UI State (Client)
├── Zustand stores
├── Form data
├── Selected queue/patient
└── UI selections (open modals, etc.)
```

---

## 🔌 API Integration

### Endpoints

All 13 backend endpoints are integrated. See [ANALYSIS_AND_ARCHITECTURE.md](docs/ANALYSIS_AND_ARCHITECTURE.md#-backend-endpoints) for complete mapping.

### Authentication

- Token stored in `localStorage` with key `auth_token`
- Automatically injected in `Authorization: Bearer <token>` header
- On `401` response, user is redirected (future: refresh token flow)

### Real-Time Updates

All dashboards use **polling-based real-time updates**:

- Queue state refreshes every **5 seconds**
- Patient lists update automatically
- No WebSocket overhead for MVP

### Error Handling

Comprehensive error hierarchy:

- `NetworkError` — Connection issues
- `ApiError` — 5xx server errors
- `ValidationError` — 400 bad request
- `AuthenticationError` — 401 unauthorized
- `AuthorizationError` — 403 forbidden
- `ConflictError` — 409 conflict
- `TimeoutError` — Request timeout

All errors map to user-friendly messages in `constants.ts`.

---

## ✅ Type Safety

### Example: Reception Check-In

```typescript
// 1. Type-safe API call
const checkInPatient = async (data: CheckInPatientRequest) => {
  return await apiClient.post<CheckInPatientResponse>(
    "/patients/check-in",
    data
  );
};

// 2. Zod validation schema
const checkInPatientSchema = z.object({
  patientName: z.string().min(1),
  priority: z.enum(["STANDARD", "PRIORITY"]),
  consultationType: z.enum(["MEDICAL", "DENTAL"]),
  age: z.number().int().positive().optional(),
  isPregnant: z.boolean().optional(),
  notes: z.string().optional(),
});

// 3. React Hook Form integration
const form = useForm<CheckInPatientRequest>({
  resolver: zodResolver(checkInPatientSchema),
});

// 4. API hook with automatic refetch
const { mutate: checkIn, isPending } = useCheckInPatient();

// No strings, no magic, 100% type-checked end-to-end
```

---

## 🧪 Testing

```bash
# Run unit tests (Vitest)
pnpm test

# Run tests with UI
pnpm test:ui

# Generate coverage report
pnpm test:coverage
```

---

## 📦 Dependencies

### Core Dependencies

- `next` (16.1.6) — React framework
- `react` (19.x) — UI library
- `axios` (1.7.x) — HTTP client
- `zustand` (4.5.x) — State management
- `@tanstack/react-query` (5.x) — Server state
- `zod` (3.x) — Runtime type checking
- `react-hook-form` (7.x) — Form handling
- `tailwindcss` (4.x) — Styling

### Dev Dependencies

- `typescript` (5.x) — Type checking
- `eslint` — Linting
- `prettier` — Code formatting
- `vitest` — Unit testing
- `@testing-library/react` — Component testing

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Push to GitHub, connect repo to Vercel
# Set environment variables in Vercel dashboard:
NEXT_PUBLIC_API_URL=<your-backend-url>
NEXT_PUBLIC_API_TIMEOUT=15000
```

### Docker

```dockerfile
FROM node:18-alpine AS base
WORKDIR /app
COPY pnpm-lock.yaml .
RUN npm i -g pnpm && pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

EXPOSE 3000
CMD ["pnpm", "start"]
```

### Environment Variables

See [.env.example](.env.example) for all required variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_API_TIMEOUT=15000
NEXT_PUBLIC_POLLING_INTERVAL=5000
NEXT_PUBLIC_CACHE_TTL=300000
```

---

## 🔍 Troubleshooting

### Build fails with TypeScript errors

```bash
pnpm type-check    # Check for type errors
pnpm lint          # Check for linting issues
```

### API calls fail with CORS errors

- Ensure backend has CORS configured for your frontend origin
- Check `NEXT_PUBLIC_API_URL` matches backend URL

### Polling not working

- Verify backend is running and healthy
- Check browser DevTools → Network tab for polling requests
- Interval is configurable in `config/env.ts`

### Page takes long to load

- Check Network tab for slow API responses
- Consider increasing `pollIntervalMs` in `query-client.ts`
- Backend may need optimization

---

## 📚 Documentation

- **[Architecture & Analysis](docs/ANALYSIS_AND_ARCHITECTURE.md)** — Complete backend/frontend architecture mapping
- **[Development Guidelines](docs/DEVELOPMENT_GUIDELINES.md)** — Code standards and patterns
- **[API Manual](docs/API_MANUAL.md)** — All endpoints with examples

---

## 🎯 Roadmap

### v1.0.0 (Current) ✅

- ✅ Reception dashboard (check-in, queue monitoring)
- ✅ Cashier dashboard (payment processing)
- ✅ Medical dashboard (consultation management)
- ✅ Type-safe API integration
- ✅ Real-time polling
- ✅ Error handling

### Future Enhancements

- [ ] WebSocket for real-time updates (replace polling)
- [ ] Push notifications for staff alerts
- [ ] Analytics dashboard
- [ ] Patient portal (view queue status)
- [ ] Multi-language support (i18n)
- [ ] Dark mode toggle
- [ ] Offline queue backup

---

## 👥 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- Use TypeScript strict mode
- Add Zod validation for new APIs
- Unit test critical logic
- Update documentation

---

## 📄 License

This project is licensed under the MIT License — see [LICENSE](LICENSE) file for details.

---

## 📞 Support

For issues or questions:

1. Check [Troubleshooting](#-troubleshooting) section
2. Review [Architecture documentation](docs/ANALYSIS_AND_ARCHITECTURE.md)
3. Open an issue in the repository

---

**RLAPP v1.0.0** — Professional Healthcare Queue Management System built with ❤️ using Next.js 16 & TypeScript

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
