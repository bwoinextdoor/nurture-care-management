<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project guardrails

- Use British English, Europe/London display times, and synthetic patient data only.
- Never expose service-role credentials or clinical data in client code, logs, URLs, analytics, notifications, public caches, or service-worker caches.
- Enforce access on the server and with PostgreSQL Row-Level Security. UI visibility is not authorisation, and administrators do not receive clinical access by default.
- Clinical records are versioned and not silently overwritten or hard-deleted in normal workflows.
- Do not add autonomous clinical decisions, medication recommendations, or external AI to clinical workflows.
- Record decisions and unresolved clinical rules in `docs/`; do not invent them.
- Keep routes in `src/app`, domains in `src/features`, shared UI in `src/components`, infrastructure in `src/lib`, data access in `src/services`, and contracts in `src/types`.
- Read the installed Next.js guidance before changing framework conventions. Use forward-only migrations for database changes.
- Meet `docs/ACCEPTANCE_CRITERIA.md` and add proportionate tests for each phase.
