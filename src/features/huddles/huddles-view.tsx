import { ClipboardList, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/ui/panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { huddles } from "@/features/care-records/mock-data";

export function HuddlesView() {
  return <div className="mx-auto max-w-7xl space-y-6"><PageHeader eyebrow="Saphiah Mensah · Synthetic record" title="Daily huddles" description="A concise daily team briefing covering presentation, safety, medication, activity, staffing and assigned actions."/><div className="grid gap-4 lg:grid-cols-2">{[...huddles].reverse().map((huddle) => <Panel key={huddle.id} className="p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold text-primary">09:30 team huddle</p><h2 className="mt-1 text-lg font-semibold">{huddle.date}</h2></div><StatusBadge tone={huddle.actions > 1 ? "warning" : "success"}>{huddle.actions} action{huddle.actions === 1 ? "" : "s"}</StatusBadge></div><dl className="mt-5 space-y-3 text-sm"><HuddleItem label="Presentation" value={huddle.presentation}/><HuddleItem label="Safeguarding" value={huddle.safeguarding}/><HuddleItem label="Medication" value={huddle.medication}/><HuddleItem label="Therapeutic activity" value={huddle.activity}/><HuddleItem label="Staffing" value={huddle.staffing}/></dl><div className="mt-5 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground"><Users className="size-4" aria-hidden="true"/>Senior ISP, ISP, Assistant Psychologist and on-duty team</div></Panel>)}</div></div>;
}
function HuddleItem({ label, value }: { label: string; value: string }) { return <div className="grid grid-cols-[8rem_1fr] gap-3"><dt className="flex items-center gap-1 font-semibold"><ClipboardList className="size-3.5 text-primary" aria-hidden="true"/>{label}</dt><dd className="text-muted-foreground">{value}</dd></div>; }
