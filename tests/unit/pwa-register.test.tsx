import { render, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PwaRegister } from "@/components/pwa-register";

describe("PwaRegister", () => {
  it("registers the service worker when the page has already loaded", async () => {
    const register = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { register } });
    Object.defineProperty(document, "readyState", { configurable: true, value: "complete" });

    render(<PwaRegister />);

    await waitFor(() => expect(register).toHaveBeenCalledWith("/sw.js", { scope: "/", updateViaCache: "none" }));
  });
});
