# System Architecture

## Stack
- **Core**: React 19, TypeScript, Vite, React Router DOM
- **Styling & UI**: Tailwind CSS v4, Radix UI primitives, Lucide React
- **Animation**: Motion (`framer-motion`) honoring `prefers-reduced-motion`
- **Data**: TanStack Query v5 + Axios with JWT Bearer interceptor
- **Tables & Charts**: TanStack Table v8 + Recharts
- **Forms & Validation**: React Hook Form + Zod + Sonner notifications

## Directory Layout
```
src/
├── app/ (providers, layouts, router)
├── components/ (ui, common, tables)
├── constants/ (role-based navigation)
├── features/ (authentication, super-admin, admin, students, drivers, buses, routes, company-management, admin-management, assignments, system-activity)
├── lib/ (utils, error formatting)
├── services/ (api client, endpoints, auth storage, adminApi)
└── types/ (exact backend DTO mirrors)
```

## Authentication Flow
1. User submits `uniqueID` + `password` to `POST /api/auth/login`.
2. Backend returns `{ token, id, fullName, role, uniqueID }`.
3. Token is kept primarily in memory (optional `sessionStorage` when "Keep session" is checked) to minimize exposure.
4. `ProtectedRoute` redirects unauthenticated users to `/login` and guards `/super-admin/*` vs `/admin/*`.
5. Axios response interceptor clears session on `401 Unauthorized` and triggers redirect to `/login`.
