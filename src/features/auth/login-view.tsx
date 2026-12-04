"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Phone } from "lucide-react";
import { FallingLeaves } from "@/components/falling-leaves";
import { MarketingFooter } from "./marketing-footer";
import { SignInForm } from "./sign-in-form";

export function LoginView() {
  const originRef = useRef<HTMLDivElement>(null);
  const [burstSignal, setBurstSignal] = useState(0);
  const [wobbleClass, setWobbleClass] = useState<"a" | "b" | null>(null);

  function shakeTree() {
    setWobbleClass((value) => value === "a" ? "b" : "a");
    setBurstSignal((value) => value + 1);
  }

  return (
    <div className="split-login-page">
      <main className="split-login-main">
        <div className="split-login-modal" role="dialog" aria-modal="true" aria-label="Staff sign in">
          <section className="split-login-welcome">
            <div ref={originRef} className="split-logo-wrap">
              <button type="button" onClick={shakeTree} className={`split-logo ${wobbleClass ? `logo-tree-wobble-${wobbleClass}` : ""}`} aria-label="Nurture Health & Care – click to shake the tree" title="Nurture Health & Care – click to shake the tree">
                <Image src="/branding/nurture-logo.png" alt="Nurture Health & Care" width={220} height={126} priority />
              </button>
              <FallingLeaves logoRef={originRef} burstSignal={burstSignal} density={22} autumnTones enabled />
            </div>
            <div className="split-welcome-copy"><h1>Welcome back</h1><p>Every note you write helps someone receive safer, kinder care.</p></div>
            <p className="split-phone"><Phone aria-hidden="true" /><span>Trouble signing in? Call 24/7 – <a href="tel:08004647257">0800 4647 257</a></span></p>
          </section>
          <section className="split-login-form"><SignInForm /></section>
        </div>
      </main>
      <MarketingFooter />
    </div>
  );
}
