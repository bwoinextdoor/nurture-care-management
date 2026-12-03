# Requirements

The system supports therapeutic care across multiple organisations, locations, patients, and care teams. Initial delivery may serve one individual, but identifiers, authorisation, and data structures remain multi-tenant.

Planned modules are patient management, daily logs, safeguarding, eMAR, huddles, handovers, clinical formulation, therapeutic activities, individual therapeutic manuals, search, analytics, tasks, notifications, and administration. Phase 1 delivers navigation and synthetic presentation only.

Roles are ISP, Senior ISP, Assistant Psychologist, Psychologist, Social Worker, SALT, Registered Manager, and System Administrator. Access is the intersection of organisation membership, configured permissions, patient assignment, professional authority, and record state. Administrative access does not imply clinical access.

## Quality attributes

- Strict TypeScript, modular boundaries, and validation at trust boundaries.
- WCAG 2.2 AA target with keyboard access, visible focus, semantic structure, sufficient contrast, and clear errors.
- British English and Europe/London display conventions.
- Versioned clinical records and non-sensitive audit events.
- Responsive operation and Netlify-compatible Next.js deployment.

## Stakeholder confirmation required

1. Permission matrix by role, module, record state, and patient assignment.
2. Patient assignment, temporary access, and emergency access authority.
3. Daily-log deadlines, amendment loops, sign-off meaning, and late-entry rules.
4. Safeguarding taxonomy, recipients, response times, and out-of-hours escalation.
5. Medication competency, PRN, controlled-drug, stock, and correction workflows.
6. Formulation/manual approval quorum and publishing authority.
7. Handover acknowledgement and responsibility transfer semantics.
8. Task escalation channels, quiet hours, retry limits, and delegation.
9. Retention, legal hold, subject access, rectification, and erasure policies.
10. Clinical safety ownership, hazard log, incident response, and downtime procedures.
11. Identity provider, MFA recovery, session duration, and break-glass policy.
