import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Panel } from "@/components/ui/panel";
import { StatusBadge } from "@/components/ui/status-badge";
import { mockPatients } from "./mock-data";

export function PatientList() {
  return <div className="mx-auto max-w-7xl space-y-6">
    <PageHeader eyebrow="Patient management" title="Patients" description="View the people assigned to your care team. Phase 1 records are synthetic and are not connected to Supabase." />
    <div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{mockPatients.length} assigned patient</p><StatusBadge tone="info">Synthetic demo data</StatusBadge></div>
    <div className="grid gap-4 lg:grid-cols-2">{mockPatients.map((patient) => <Panel key={patient.id} className="overflow-hidden"><div className="flex gap-4 p-5"><Image src={patient.photoUrl} alt={patient.name} width={56} height={56} className="size-14 shrink-0 rounded-full object-cover object-top" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-semibold">{patient.name}</h2><StatusBadge tone="success">{patient.status}</StatusBadge></div><p className="mt-1 text-sm text-muted-foreground">Preferred name: {patient.preferredName} · {patient.pronouns}</p><p className="mt-3 flex items-center gap-2 text-sm"><MapPin className="size-4 text-primary" aria-hidden="true" />{patient.location}</p><p className="mt-1 flex items-center gap-2 text-sm"><Users className="size-4 text-primary" aria-hidden="true" />{patient.assignedTeam.length} assigned professionals</p></div></div><div className="border-t bg-muted/35 px-5 py-4"><Link href={`/patients/${patient.id}`} className="flex items-center justify-between text-sm font-semibold text-primary">Open patient workflow <ArrowRight className="size-4" aria-hidden="true" /></Link></div></Panel>)}</div>
  </div>;
}
