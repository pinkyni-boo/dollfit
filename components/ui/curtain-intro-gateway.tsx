"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export const CURTAIN_INTRO_KEY = "dollfit-curtain-intro";

type CurtainPhase = "idle" | "show" | "opening";

export function CurtainIntroGateway({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<CurtainPhase>("idle");

  useEffect(() => {
    const shouldOpen = window.sessionStorage.getItem(CURTAIN_INTRO_KEY) === "1";
    if (!shouldOpen) return;

    window.sessionStorage.removeItem(CURTAIN_INTRO_KEY);
    const showId = window.setTimeout(() => {
      setPhase("show");
    }, 0);

    const openId = window.setTimeout(() => {
      setPhase("opening");
    }, 40);

    const doneId = window.setTimeout(() => {
      setPhase("idle");
    }, 1040);

    return () => {
      window.clearTimeout(showId);
      window.clearTimeout(openId);
      window.clearTimeout(doneId);
    };
  }, []);

  return (
    <>
      {children}

      {phase !== "idle" ? (
        <div className="pointer-events-auto fixed inset-0 z-[140] overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(180deg,#6e4053_0%,#553040_100%)] shadow-[10px_0_30px_-16px_rgba(36,18,25,0.65)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              phase === "opening" ? "-translate-x-full" : "translate-x-0"
            }`}
          />
          <div
            className={`absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(180deg,#6e4053_0%,#553040_100%)] shadow-[-10px_0_30px_-16px_rgba(36,18,25,0.65)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              phase === "opening" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          <div
            className={`absolute top-0 left-1/2 h-full w-[3px] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,229,238,0.78)_0%,rgba(255,199,219,0.2)_100%)] transition-opacity duration-300 ${
              phase === "opening" ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      ) : null}
    </>
  );
}
