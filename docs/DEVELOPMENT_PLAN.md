# Development plan and backlog

## Phase 1 — foundation

Documentation, brand tokens, responsive shell, sidebar, header, synthetic dashboard, login UI, reusable components, placeholders, and initial unit/E2E tests. No persistence or production authentication.

## Phase 2 — identity and access

After permission/identity approval: Supabase SSR auth, MFA policy, organisation context, roles, permissions, assignments, RLS helpers, auditing, and denial-path tests.

## Phase 3 — patients and daily logs

After daily-log approval: profiles, care plans, documents, autosave, reviews, revisions, sign-off, and access tests.

## Phase 4 — safeguarding and tasks

After escalation approval: taxonomy, urgent escalation, follow-ups, idempotent tasks, reminders, retries, and audit coverage.

## Phase 5 — medication

After medication governance approval: prescriptions, schedules, eMAR, PRN/refusal/omission, stock, and high-assurance tests.

## Phase 6 — therapeutic collaboration

Huddles, handovers, formulation, activities, manuals, reviews, versioning, and approvals.

## Phase 7 — search, analytics, and PWA

Permission-filtered search, non-causal analytics, shell-only offline behaviour, accessibility/performance hardening, and operational readiness. Production deployment is a separate approval gate.
