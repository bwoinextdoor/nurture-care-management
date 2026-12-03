# Database design

Use UUID keys, `timestamptz` stored in UTC, explicit `organisation_id`, foreign keys, check constraints, and timestamps. Render user-facing times in Europe/London. Clinical content is versioned and archived/superseded rather than deleted.

## Domain groups

- Tenancy/access: organisations, locations, profiles, roles, permissions, user_roles, role_permissions, patient_assignments.
- Patient record: patients, care_plans, documents, professional_reviews.
- Daily care: daily_logs, daily_log_reviews, daily_huddles, huddle_actions, shift_handovers.
- Safety/medication: safeguarding_reports, safeguarding_categories, safeguarding_actions, medications, prescriptions, medication_schedules, medication_administrations.
- Therapeutic work: clinical_formulations, formulation_versions, therapeutic_activities, activity_outcomes, care_manuals, care_manual_versions.
- Coordination: tasks, task_templates, task_reminders, notifications, audit_logs.

Tenant/patient-scoped foreign keys prevent cross-tenant references. Partial unique indexes enforce active records; source keys prevent duplicate tasks. Search uses PostgreSQL `tsvector` indexes after tenant/patient RLS filtering.

RLS is enabled on every scoped table and requires active organisation membership, permission, and (for clinical content) patient assignment or approved access. Concrete SQL begins after the access matrix is approved.
