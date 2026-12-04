import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LoginView } from "@/features/auth/login-view";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("LoginView", () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });
  beforeEach(() => {
    push.mockClear();
    Object.defineProperty(window, "matchMedia", { writable: true, value: vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })) });
  });

  it("shows and hides the password with an accessible toggle", () => {
    render(<LoginView />);
    const password = screen.getByLabelText("Password") as HTMLInputElement;
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));
    expect(password.type).toBe("text");
    expect(screen.getByRole("button", { name: "Hide password" })).toHaveAttribute("aria-pressed", "true");
  });

  it("shows a generic error without sending credentials", async () => {
    vi.useFakeTimers();
    render(<LoginView />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "staff@example.test" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "not-a-real-password" } });
    fireEvent.submit(screen.getByRole("button", { name: "Sign in" }).closest("form")!);
    expect(screen.getByRole("button", { name: "Signing in…" })).toBeDisabled();
    await act(async () => vi.advanceTimersByTime(300));
    expect(screen.getByRole("alert")).toHaveTextContent("Email or password is incorrect.");
  });

  it("opens the dashboard for the synthetic demo account", async () => {
    vi.useFakeTimers();
    render(<LoginView />);
    fireEvent.change(screen.getByLabelText("Work email"), { target: { value: "joel.developer@nurture.test" } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: "NurtureDemo2026!" } });
    fireEvent.submit(screen.getByRole("button", { name: "Sign in" }).closest("form")!);
    await act(async () => vi.advanceTimersByTime(300));
    expect(push).toHaveBeenCalledWith("/dashboard");
  });
});
