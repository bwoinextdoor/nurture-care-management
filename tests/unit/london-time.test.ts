import { describe, expect, it } from "vitest";
import { getLondonDate, getLondonGreeting } from "@/lib/london-time";

describe("Europe/London dashboard time", () => {
  it("uses the correct salutation throughout the day", () => {
    expect(getLondonGreeting(new Date("2026-06-01T07:00:00Z"))).toBe("Good morning");
    expect(getLondonGreeting(new Date("2026-06-01T13:00:00Z"))).toBe("Good afternoon");
    expect(getLondonGreeting(new Date("2026-06-01T20:00:00Z"))).toBe("Good evening");
  });

  it("formats the current date in British English", () => {
    expect(getLondonDate(new Date("2026-12-04T12:00:00Z"))).toBe("Friday, 4 December 2026");
  });
});
