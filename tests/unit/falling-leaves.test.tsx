import { act, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FallingLeaves } from "@/components/falling-leaves";

describe("FallingLeaves", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
  });

  it("removes burst leaves after their path animations finish", async () => {
    const logo = document.createElement("button");
    document.body.appendChild(logo);
    vi.spyOn(logo, "getBoundingClientRect").mockReturnValue({ x: 20, y: 20, left: 20, top: 20, right: 220, bottom: 120, width: 200, height: 100, toJSON: () => ({}) });
    const logoRef = createRef<HTMLButtonElement>();
    logoRef.current = logo;

    const { rerender } = render(<FallingLeaves logoRef={logoRef} burstSignal={0} density={0} />);
    rerender(<FallingLeaves logoRef={logoRef} burstSignal={1} density={0} />);

    await act(async () => vi.advanceTimersByTime(1));
    expect(screen.getAllByTestId("burst-leaf")).toHaveLength(14);
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(screen.queryAllByTestId("burst-leaf")).toHaveLength(0);
    vi.useRealTimers();
  });
});
