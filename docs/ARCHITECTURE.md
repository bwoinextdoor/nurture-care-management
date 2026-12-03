# Architecture

The browser communicates with Next.js server boundaries, which validate input, authorise the actor, and call typed services. Services access Supabase/PostgreSQL with the user's session so Row-Level Security is the final enforcement layer. Scheduled work uses trusted server jobs and idempotent task keys.

## Boundaries

- `src/app`: routes, layouts, server entry points, API boundaries.
- `src/features`: domain UI, schemas, policies, and use cases.
- `src/components`: reusable presentation and accessible primitives.
- `src/lib`: auth, permissions, audit, validation, and infrastructure.
- `src/services`: server-side data access and adapters.
- `src/types`: dependency-light contracts.
- `supabase`: forward-only migrations, functions, and synthetic seed data.

Server Components are the default; Client Components are limited to interactive islands. Clinical data must not enter static pages, public caches, browser storage, analytics, or service-worker caches.

Every tenant-owned row carries `organisation_id`; patient-owned rows also carry `patient_id`. Requests resolve an authenticated profile, organisation context, role grants, patient assignment, and permission. Equivalent predicates are enforced with RLS.

## Decisions

- ADR-001: Route groups separate authentication UI from the shared application shell.
- ADR-002: Shared UI performs no data access; domains own their use cases.
- ADR-003: Clinical records use immutable revisions and explicit workflow states.
- ADR-004: Background tasks use source-derived idempotency keys.
- ADR-005: Phase 1 uses frozen synthetic view models and no persistence.
- ADR-006: Production builds use Next.js's supported Webpack flag because the managed build environment blocks Turbopack's internal CSS worker port.
