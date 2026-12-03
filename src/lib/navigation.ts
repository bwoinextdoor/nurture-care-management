import { Bell, BookOpen, CalendarDays, ChartNoAxesCombined, ClipboardCheck, FileHeart, LayoutDashboard, ListChecks, MessagesSquare, Pill, Search, Settings, ShieldAlert, Users } from "lucide-react";
import type { NavigationItem } from "@/types/navigation";

export const primaryNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Patients", href: "/patients", icon: Users },
  { label: "Daily logs", href: "/daily-logs", icon: FileHeart },
  { label: "Safeguarding", href: "/safeguarding", icon: ShieldAlert },
  { label: "Medication Module", href: "/medication", icon: Pill },
  { label: "Huddles", href: "/huddles", icon: MessagesSquare },
  { label: "Handovers", href: "/handovers", icon: ClipboardCheck },
  { label: "Activities", href: "/activities", icon: CalendarDays },
  { label: "Care manual", href: "/care-manual", icon: BookOpen },
  { label: "Tasks", href: "/tasks", icon: ListChecks },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Analytics", href: "/analytics", icon: ChartNoAxesCombined },
  { label: "Search", href: "/search", icon: Search },
  { label: "Administration", href: "/administration", icon: Settings },
];

export const moduleDescriptions = Object.fromEntries(primaryNavigation.map((item) => [item.href.slice(1), {
  title: item.label,
  description: item.label === "Medication" ? "Electronic medication administration and prescription records." : `The ${item.label.toLowerCase()} workspace will be delivered in a later approved phase.`,
  icon: item.icon,
}])) as Record<string, { title: string; description: string; icon: NavigationItem["icon"] }>;
