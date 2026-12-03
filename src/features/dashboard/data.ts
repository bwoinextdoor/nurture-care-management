export const dashboardData = {
  stats: [
    { label: "Tasks due today", value: "7", note: "2 need attention", tone: "warning" as const },
    { label: "Awaiting approval", value: "3", note: "Daily logs and reviews", tone: "info" as const },
    { label: "Upcoming activities", value: "4", note: "Across the next 48 hours", tone: "success" as const },
    { label: "Overdue actions", value: "2", note: "Escalated to team lead", tone: "danger" as const },
  ],
  tasks: [
    { title: "Review morning daily log", context: "Saphiah Mensah · Daily logs", due: "Due 10:30", priority: "High", tone: "danger" as const },
    { title: "Prepare sensory activity materials", context: "Saphiah Mensah · Activities", due: "Due 13:00", priority: "Normal", tone: "info" as const },
    { title: "Acknowledge shift handover", context: "Saphiah Mensah · Handovers", due: "Due 14:00", priority: "Normal", tone: "neutral" as const },
  ],
  schedule: [
    { time: "09:30", title: "Daily team huddle", meta: "Maple House · 30 minutes" },
    { time: "11:00", title: "Therapeutic activity", meta: "Creative session · Saphiah Mensah" },
    { time: "15:30", title: "Professional review", meta: "Remote · Psychology team" },
  ],
} as const;
