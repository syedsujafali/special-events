"use client";

import { useEffect, useState } from "react";

type CurtainStage = "init" | "text" | "cut" | "crack" | "split" | "done";

export function IntroCurtain() {
  const [stage, setStage] = useState<CurtainStage>("init");

  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const reduceTimer = window.setTimeout(() => setStage("done"), 0);
        return () => window.clearTimeout(reduceTimer);
      }
    } catch {
      // Proceed with default animation if matchMedia is unavailable.
    }

    const rafId = window.requestAnimationFrame(() => {
      setStage("text");
    });

    const cutTimer = window.setTimeout(() => {
      setStage("cut");
    }, 380);

    const crackTimer = window.setTimeout(() => {
      setStage("crack");
    }, 780);

    const splitTimer = window.setTimeout(() => {
      setStage("split");
    }, 900);

    const doneTimer = window.setTimeout(() => {
      setStage("done");
    }, 1480);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(cutTimer);
      window.clearTimeout(crackTimer);
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (stage === "done") {
    return null;
  }

  const showTitle = stage !== "init";
  const showLine = stage === "cut" || stage === "crack";
  const isCracking = stage === "crack";
  const isSplitting = stage === "split";
  const showEdges = isCracking || isSplitting;

  const topTransformClass = isSplitting
    ? "-translate-y-full duration-550 ease-[cubic-bezier(0.77,0,0.175,1)]"
    : isCracking
      ? "-translate-y-[5px] duration-120 ease-out"
      : "translate-y-0 duration-120 ease-out";

  const bottomTransformClass = isSplitting
    ? "translate-y-full duration-550 ease-[cubic-bezier(0.77,0,0.175,1)]"
    : isCracking
      ? "translate-y-[5px] duration-120 ease-out"
      : "translate-y-0 duration-120 ease-out";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] overflow-hidden ${
        isSplitting ? "pointer-events-none" : ""
      }`}
    >
      <div
        className={`absolute inset-x-0 top-0 flex h-[44%] items-end justify-center overflow-hidden bg-[#0B0D0C] px-5 pb-2.5 text-center transition-transform sm:px-8 ${topTransformClass}`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_95%,rgba(121,185,132,0.14),transparent_65%)]"
          aria-hidden="true"
        />
        <span
          className={`relative block font-[family-name:var(--font-jakarta)] text-3xl leading-snug font-medium tracking-[0.04em] text-white sm:text-4xl lg:text-[3.1rem] ${
            showTitle ? "intro-title-slide-in" : "opacity-0"
          }`}
        >
          Welcome to the
        </span>
        {showEdges && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#79B984]/80 shadow-[0_0_10px_rgba(121,185,132,0.85)]" />
        )}
      </div>

      <div
        className={`absolute inset-x-0 top-[44%] bottom-0 flex items-start justify-center overflow-hidden bg-[#0B0D0C] px-5 pt-2.5 text-center transition-transform sm:px-8 ${bottomTransformClass}`}
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_5%,rgba(121,185,132,0.14),transparent_65%)]"
          aria-hidden="true"
        />
        <span
          style={{ animationDelay: "70ms" }}
          className={`relative block max-w-5xl font-[family-name:var(--font-jakarta)] text-4xl leading-[1.15] font-bold tracking-[0.02em] text-white sm:text-6xl lg:text-[4.5rem] ${
            showTitle ? "intro-title-slide-in" : "opacity-0"
          }`}
        >
          Special Events Channel
        </span>
        {showEdges && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#79B984]/80 shadow-[0_0_10px_rgba(121,185,132,0.85)]" />
        )}
      </div>

      {showLine && (
        <div
          className={`pointer-events-none absolute inset-x-0 top-[44%] z-20 -translate-y-1/2 overflow-x-hidden py-6 transition-opacity duration-120 ease-out ${
            isCracking ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="intro-line-slide-in h-[3px] w-full bg-gradient-to-r from-[#79B984]/40 via-[#E7F7EA] to-[#79B984] shadow-[0_0_20px_rgba(121,185,132,0.95),0_0_6px_#B9DFC1]" />
        </div>
      )}
    </div>
  );
}
