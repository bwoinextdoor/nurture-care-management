import type { MockPatient } from "./types";

export const mockPatients: MockPatient[] = [
  {
    id: "mock-patient-001",
    name: "Saphiah Mensah",
    preferredName: "Saphiah",
    initials: "SM",
    photoUrl: "/branding/saphiah-mensah.png",
    dateOfBirth: "14 February 2001",
    age: 25,
    pronouns: "She/her",
    location: "Maple House",
    status: "Active",
    synthetic: true,
    communication: "Offer one question at a time, allow processing time, and confirm choices using plain language.",
    sensory: "Prefers quieter spaces during transitions and benefits from advance notice of changes.",
    careSummary: "Saphiah is supported through a structured therapeutic day that prioritises choice, predictable transitions, co-regulation, and learning from periods of stability.",
    assignedTeam: [
      { name: "Alex Morgan", role: "Senior ISP" },
      { name: "Priya Shah", role: "Assistant Psychologist" },
      { name: "Dr Rowan Hughes", role: "Psychologist" },
      { name: "Jordan Taylor", role: "SALT" },
    ],
    workflow: [
      { id: "huddle", title: "Morning huddle", description: "Presentation, appointments and responsibilities agreed.", owner: "Alex Morgan", status: "complete", updated: "Today, 09:12", href: "/huddles?patient=mock-patient-001" },
      { id: "medication", title: "Medication schedule", description: "Morning record complete; midday schedule remains due.", owner: "On-duty authorised staff", status: "in-progress", updated: "Today, 09:20", href: "/medication?patient=mock-patient-001" },
      { id: "activity", title: "Therapeutic activity", description: "Creative sensory session planned with participation outcome.", owner: "Priya Shah", status: "scheduled", updated: "Today, 11:00", href: "/activities?patient=mock-patient-001" },
      { id: "daily-log", title: "Daily therapeutic log", description: "Draft captures stability, observations and co-regulation learning.", owner: "Alex Morgan", status: "in-progress", updated: "Autosaved 10:04", href: "/daily-logs?patient=mock-patient-001" },
      { id: "review", title: "Senior review and sign-off", description: "Review becomes available after the daily log is submitted.", owner: "Senior ISP", status: "scheduled", updated: "Awaiting submission", href: "/daily-logs?patient=mock-patient-001" },
      { id: "handover", title: "Shift handover", description: "Outstanding responsibilities and important observations to be acknowledged.", owner: "Evening team", status: "attention", updated: "Due today, 19:30", href: "/handovers?patient=mock-patient-001" },
    ],
    recentActivity: [
      { title: "Morning huddle completed", meta: "Today at 09:12 · Alex Morgan", module: "Huddles" },
      { title: "Medication administration recorded", meta: "Today at 09:20 · Synthetic entry", module: "Medication" },
      { title: "Daily log draft autosaved", meta: "Today at 10:04 · Alex Morgan", module: "Daily logs" },
      { title: "Care manual version reviewed", meta: "Yesterday at 16:40 · Dr Rowan Hughes", module: "Care manual" },
    ],
  },
];

export function getMockPatient(id: string) {
  return mockPatients.find((patient) => patient.id === id);
}
