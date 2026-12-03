# Nurture Health & Care — Care Management System

An enterprise-oriented therapeutic care management application. Phase 1 contains the documented architecture, branded responsive shell, synthetic dashboard, login UI, future-module placeholders, and initial tests.

No real patient data or production authentication is connected.

## Local development

```bash
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The root redirects to the synthetic dashboard; the login UI is at `/login`.

## Netlify deployment

Deploy from the connected Git repository so Netlify can run its Next.js adapter. The checked-in `netlify.toml` sets the build command to `pnpm build` and the publish directory to `.next`.

Do not deploy `public`, `.next/server/app`, or an individual HTML folder with Netlify Drop. Those folders do not include the complete Next.js runtime and hashed CSS assets.

## Quality checks

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e
```

Playwright browsers must be installed before the first E2E run. See `docs/DEVELOPMENT_PLAN.md` for phased delivery.

## Safety

Do not use production credentials or identifiable health information in local, test, preview, or demonstration environments.
