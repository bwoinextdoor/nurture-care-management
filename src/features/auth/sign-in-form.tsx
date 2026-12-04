"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Eye, EyeOff, House, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

export const DEMO_EMAIL = "joel.developer@nurture.test";
export const DEMO_PASSWORD = "NurtureDemo2026!";

export function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const formData = new FormData(event.currentTarget);
    const validDemoCredentials = formData.get("email") === DEMO_EMAIL && formData.get("password") === DEMO_PASSWORD;

    window.setTimeout(() => {
      setPending(false);
      if (validDemoCredentials) {
        router.push("/dashboard");
        return;
      }
      setError("Email or password is incorrect.");
    }, 300);
  }

  return (
    <div className="split-form-content">
      <h2>Staff sign in</h2>
      <p className="split-form-intro">Use your Nurture work account.</p>
      <div className="split-demo-credentials">
        <strong>Synthetic demo account</strong>
        <span>{DEMO_EMAIL}</span>
        <span>{DEMO_PASSWORD}</span>
      </div>

      <form onSubmit={handleSubmit} className="split-form">
        <label htmlFor="email">Work email</label>
        <div className="split-input"><Mail aria-hidden="true" /><input id="email" name="email" type="email" autoComplete="username" required placeholder="name@nurturehealthandcare.co.uk" /></div>

        <div className="split-label-row"><label htmlFor="password">Password</label><span title="Password reset is not connected in this demonstration">Forgot password?</span></div>
        <div className="split-input">
          <LockKeyhole aria-hidden="true" /><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required placeholder="Enter your password" />
          <button type="button" className="split-password-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>{showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}<span>{showPassword ? "Hide" : "Show"}</span></button>
        </div>

        <label className="split-remember"><input type="checkbox" name="remember" />Remember this device</label>
        {error && <p className="split-error" role="alert">{error}</p>}
        <button type="submit" className="split-submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
        <div className="split-divider"><span>or</span></div>
        <Link href="/dashboard" className="split-demo"><House aria-hidden="true" />View the Phase 1 demonstration</Link>
      </form>

      <p className="split-authorised"><ShieldCheck aria-hidden="true" />Authorised staff only · Access is monitored</p>
    </div>
  );
}
