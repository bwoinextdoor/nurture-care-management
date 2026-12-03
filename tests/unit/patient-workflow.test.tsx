import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getMockPatient } from "@/features/patients/mock-data";
import { PatientWorkspace } from "@/features/patients/patient-workspace";

describe("synthetic patient workflow", () => {
  it("shows Saphiah's workflow and synthetic-data warning", () => {
    const patient = getMockPatient("mock-patient-001");
    expect(patient).toBeDefined();
    render(<PatientWorkspace patient={patient!} />);
    expect(screen.getByRole("heading", { level: 1, name: "Saphiah Mensah" })).toBeInTheDocument();
    expect(screen.getByText("Synthetic patient")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Today’s care workflow" })).toBeInTheDocument();
    expect(screen.getByText("Shift handover")).toBeInTheDocument();
  });
});
