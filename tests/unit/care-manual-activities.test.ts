import { describe, expect, it } from "vitest";
import { plannedActivities } from "@/features/activities/mock-activities";
import { careManual } from "@/features/care-manual/mock-care-manual";

describe("care manual and activity planning", () => {
  it("keeps family involvement consent-led", () => {
    expect(careManual.family.map((member) => member.relationship)).toEqual(["Mother", "Brother", "Father"]);
    expect(careManual.familyPrinciple).toMatch(/consent/i);
    expect(careManual.medicalHistory.summary).toMatch(/No diagnosis has been added/i);
  });

  it("plans fourteen activities using the agreed weekly anchors", () => {
    expect(plannedActivities).toHaveLength(14);
    expect(plannedActivities.filter((item) => item.day === "Monday").every((item) => item.title === "Horse riding")).toBe(true);
    expect(plannedActivities.filter((item) => item.day === "Wednesday").every((item) => item.title === "Swimming")).toBe(true);
    expect(plannedActivities.filter((item) => item.day === "Saturday").every((item) => item.title === "Cinema")).toBe(true);
  });
});
