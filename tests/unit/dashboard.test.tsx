import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DashboardView } from "@/features/dashboard/dashboard-view";

describe("DashboardView", () => {
  it("labels synthetic data and shows priority work", () => {
    render(<DashboardView />);
    expect(screen.getByRole("heading", { name: /saphiah mensah/i })).toBeInTheDocument();
    expect(screen.getByText(/synthetic patient/i)).toBeInTheDocument();
    expect(screen.getByText("Review morning daily log")).toBeInTheDocument();
  });
});
