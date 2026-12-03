import { notFound } from "next/navigation";
import { getMockPatient, mockPatients } from "@/features/patients/mock-data";
import { PatientWorkspace } from "@/features/patients/patient-workspace";

export const instant = false;

export function generateStaticParams() {
  return mockPatients.map((patient) => ({ patientId: patient.id }));
}

export default async function PatientPage({ params }: PageProps<"/patients/[patientId]">) {
  const { patientId } = await params;
  const patient = getMockPatient(patientId);
  if (!patient) notFound();
  return <PatientWorkspace patient={patient} />;
}
