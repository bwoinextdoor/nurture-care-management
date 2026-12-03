import { describe, expect, it } from "vitest";
import { primaryNavigation } from "@/lib/navigation";

describe("primary navigation", () => {
  it("uses unique routes and includes safety-critical modules", () => {
    const routes = primaryNavigation.map((item) => item.href);
    expect(new Set(routes).size).toBe(routes.length);
    expect(routes).toEqual(expect.arrayContaining(["/safeguarding", "/medication", "/tasks"]));
  });
});
