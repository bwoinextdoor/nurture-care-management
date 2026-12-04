"use client";

import type { RefObject } from "react";
import { useEffect, useMemo, useState } from "react";

type Leaf = {
  id: string;
  startX: number;
  startY: number;
  drift: number;
  fall: number;
  size: number;
  rotation: number;
  duration: number;
  delay: number;
  flutterDuration: number;
  flutter: "fl-a" | "fl-b" | "fl-c";
  color: string;
  burst: boolean;
  flip: boolean;
};

type Origin = { left: number; top: number; width: number; height: number };

const greens = ["#8CC63F", "#6FAE34", "#A6D45E", "#5C8E2A"];
const autumn = ["#E39A3B", "#C9692A", "#D8B03C", "#B8541F"];

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createLeaf(id: string, random: () => number, autumnTones: boolean, burst: boolean): Leaf {
  const useAutumn = autumnTones && random() < 0.45;
  const palette = useAutumn ? autumn : greens;
  return {
    id,
    startX: 0.38 + random() * 0.3,
    startY: 0.06 + random() * 0.4,
    drift: 4 + random() * 60,
    fall: 90 + random() * 20,
    size: 14 + random() * 14,
    rotation: random() * 360,
    duration: burst ? 5 + random() * 4 : 10 + random() * 9,
    delay: burst ? random() * 0.6 : random() * 16,
    flutterDuration: 1.4 + random() * 1.8,
    flutter: (["fl-a", "fl-b", "fl-c"] as const)[Math.floor(random() * 3)],
    color: palette[Math.floor(random() * palette.length)],
    burst,
    flip: random() < 0.3,
  };
}

export function FallingLeaves({ logoRef, burstSignal, enabled = true, density = 18, autumnTones = true }: {
  logoRef: RefObject<HTMLElement | null>;
  burstSignal: number;
  enabled?: boolean;
  density?: number;
  autumnTones?: boolean;
}) {
  const clampedDensity = Math.max(0, Math.min(40, density));
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [bursts, setBursts] = useState<Leaf[]>([]);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [paused, setPaused] = useState(false);

  const ambient = useMemo(() => {
    const random = seededRandom(20261203 + clampedDensity + (autumnTones ? 100 : 0));
    return Array.from({ length: clampedDensity }, (_, index) => {
      const leaf = createLeaf(`ambient-${index}`, random, autumnTones, false);
      if (index === 0) leaf.delay = 0.2;
      return leaf;
    });
  }, [autumnTones, clampedDensity]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const updateOrigin = () => {
      const rect = logoRef.current?.getBoundingClientRect();
      if (rect) setOrigin({ left: rect.left, top: rect.top, width: rect.width, height: rect.height });
    };
    updateOrigin();
    window.addEventListener("resize", updateOrigin);
    return () => window.removeEventListener("resize", updateOrigin);
  }, [logoRef]);

  useEffect(() => {
    const updateVisibility = () => setPaused(document.visibilityState === "hidden");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    if (!burstSignal || reducedMotion || !enabled) return;
    const random = seededRandom(9000 + burstSignal * 97);
    const next = Array.from({ length: 14 }, (_, index) => createLeaf(`burst-${burstSignal}-${index}`, random, autumnTones, true));
    const expiryTimers: number[] = [];
    const timer = window.setTimeout(() => {
      setBursts((current) => [...current, ...next].slice(-38));
      next.forEach((leaf) => {
        expiryTimers.push(window.setTimeout(() => setBursts((current) => current.filter((item) => item.id !== leaf.id)), (leaf.duration + leaf.delay) * 1000 + 100));
      });
    }, 0);
    return () => {
      window.clearTimeout(timer);
      expiryTimers.forEach((expiryTimer) => window.clearTimeout(expiryTimer));
    };
  }, [autumnTones, burstSignal, enabled, reducedMotion]);

  if (!enabled || reducedMotion || !origin) return null;

  const leaves = [...ambient, ...bursts];
  return (
    <div aria-hidden="true" className={`falling-leaves ${paused ? "falling-leaves--paused" : ""}`}>
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          data-testid={leaf.burst ? "burst-leaf" : undefined}
          data-burst-leaf={leaf.burst ? "true" : undefined}
          className={`falling-leaf__path ${leaf.flip ? "falling-leaf__path--flip" : ""} ${leaf.burst ? "falling-leaf__path--burst" : ""}`}
          onAnimationEnd={() => leaf.burst && setBursts((current) => current.filter((item) => item.id !== leaf.id))}
          style={{
            left: origin.left + origin.width * leaf.startX,
            top: origin.top + origin.height * leaf.startY,
            width: `${leaf.drift}vw`,
            height: `${leaf.fall}vh`,
          }}
        >
          <span
            className="falling-leaf__mover"
            style={{ animationDuration: `${leaf.duration}s`, animationDelay: `${leaf.delay}s`, animationIterationCount: leaf.burst ? 1 : "infinite" }}
          >
            <span style={{ display: "block", transform: `rotate(${leaf.rotation}deg)` }}>
              <span className={`falling-leaf__flutter ${leaf.flutter}`} style={{ width: leaf.size, height: leaf.size, animationDuration: `${leaf.flutterDuration}s` }} onAnimationEnd={(event) => event.stopPropagation()}>
                <svg viewBox="0 0 24 24" role="presentation">
                  <path d="M12 1.5C5 7 4.5 16 12 22.5 19.5 16 19 7 12 1.5Z" fill={leaf.color} />
                  <path d="M12 4v18M12 10l-3-2.5M12 14l3.2-2.6M12 17.5l-3-2.2" stroke="rgba(20,40,10,.28)" strokeWidth="1" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
