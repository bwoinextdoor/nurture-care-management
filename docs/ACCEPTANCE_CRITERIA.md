# Acceptance criteria

## Phase 1

- Brand colours and supplied logo are consistently applied.
- `/login` is accessible and responsive but performs no real authentication.
- `/dashboard` uses synthetic data for next task, overdue work, approvals, responsibilities, and activity.
- Desktop navigation is collapsible and mobile navigation is keyboard/screen-reader operable.
- Every planned module has a navigable placeholder with clear empty-state messaging.
- Shared cards, badges, headings, empty states, and loading skeletons are reusable.
- App Router groups provide one shared dashboard shell.
- No real patient data, secrets, schema, service worker, or deployment is introduced.
- Documentation covers boundaries, security, workflows, backlog, ambiguities, and database direction.
- Types, lint, unit tests, and production build pass.
- Initial E2E tests cover login/dashboard navigation when browsers are installed.

Later clinical features require approved workflow rules, migrations, RLS, server authorisation, validation, audits, denial tests, accessibility review, synthetic fixtures, and updated documentation.
