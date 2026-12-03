# Security and governance

- Supabase Auth sessions use secure HTTP-only cookie handling on the server.
- Production requires MFA; recovery and break-glass rules need approval.
- Authorisation is checked at server boundaries and repeated by PostgreSQL RLS.
- Zod validates untrusted input; errors avoid sensitive detail.
- Private documents use short-lived signed access after permission checks.
- Mutations create audit events without copying clinical narrative.
- Rate limits apply by actor and operation, especially auth and search.
- Dependencies, secrets, security headers, backups, and restores are reviewed operationally.

Never put clinical content in logs, URLs, notification previews, analytics, error tracking, or public caches. A future PWA may cache shell assets but not patient responses. Synthetic data is mandatory outside approved production environments.

The design supports controls relevant to UK GDPR, Data Protection Act 2018, CQC expectations, and clinical safety practice, but does not establish compliance. Governance must approve retention, DPIA, processing records, suppliers, incident response, clinical safety case, backups, and access reviews.

Priority threats are cross-tenant access, excessive privilege, IDOR, session theft, unsafe document access, injection, sensitive telemetry, workflow bypass, audit tampering, and dependency compromise.
