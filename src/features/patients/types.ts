export type WorkflowStatus = "complete" | "in-progress" | "attention" | "scheduled";

export type PatientWorkflowStep = {
  id: string;
  title: string;
  description: string;
  owner: string;
  status: WorkflowStatus;
  updated: string;
  href: string;
};

export type MockPatient = {
  id: string;
  name: string;
  preferredName: string;
  initials: string;
  photoUrl: string;
  dateOfBirth: string;
  age: number;
  pronouns: string;
  location: string;
  status: "Active";
  synthetic: true;
  communication: string;
  sensory: string;
  careSummary: string;
  assignedTeam: Array<{ name: string; role: string }>;
  workflow: PatientWorkflowStep[];
  recentActivity: Array<{ title: string; meta: string; module: string }>;
};
