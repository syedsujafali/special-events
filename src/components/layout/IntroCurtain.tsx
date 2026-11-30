"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_CONTENT } from "@/data/homeContent";

type CurtainStage = "init" | "text" | "cut" | "crack" | "split" | "done";

function CurtainTitleLayer({
  anchor,
  splitY,
  showTitle,
  welcomeRef,
  channelRef,
}: {
  anchor: "top" | "bottom";
  splitY: string;
  showTitle: boolean;
  welcomeRef?: React.RefObject<HTMLSpanElement | null>;
  channelRef?: React.RefObject<HTMLSpanElement | null>;
}) {
  return (
    <div
      style={{ top: anchor === "top" ? 0 : `calc(-1 * ${splitY})` }}
      className="absolute inset-x-0 flex h-dvh w-full items-center justify-center pt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(121,185,132,0.14),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-5xl px-5 py-16 text-center sm:px-8 lg:py-24">
        <div className="mx-auto space-y-8">
          <div className="font-[family-name:var(--font-jakarta)] leading-[1.15] tracking-[0.02em] text-white">
            <span ref={welcomeRef} className="block">
              <span
                className={`block text-3xl leading-snug font-medium tracking-[0.04em] text-white sm:text-4xl lg:text-[3.1rem] ${
                  anchor === "top"
                    ? showTitle
                      ? "intro-title-slide-in"
                      : "opacity-0"
                    : "invisible"
                }`}
              >
                Welcome to the
              </span>
            </span>
            <span ref={channelRef} className="mt-3 block">
              <span
                style={{ animationDelay: "70ms" }}
                className={`block text-4xl leading-[1.15] font-bold tracking-[0.02em] text-white sm:text-6xl lg:text-[4.5rem] ${
                  anchor === "bottom"
                    ? showTitle
                      ? "intro-title-slide-in"
                      : "opacity-0"
                    : "invisible"
                }`}
              >
                Special Events Channel
              </span>
            </span>
            <span className="invisible mt-5 block font-[family-name:var(--font-jakarta)] text-2xl leading-tight font-bold tracking-[0.06em] uppercase sm:text-4xl lg:text-[2.85rem]">
              {HERO_CONTENT.tagline}
            </span>
          </div>

          <div className="invisible flex flex-wrap items-center justify-center gap-4 pt-2">
            <span className="inline-flex px-7 py-3.5 text-sm font-semibold">
              {HERO_CONTENT.primaryCta.label}
            </span>
            <span className="inline-flex px-7 py-3.5 text-sm font-semibold">
              {HERO_CONTENT.secondaryCta.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IntroCurtain() {
  const [stage, setStage] = useState<CurtainStage>("init");
  const [splitY, setSplitY] = useState<string>("42%");
  const welcomeRef = useRef<HTMLSpanElement | null>(null);
  const channelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const reduceTimer = window.setTimeout(() => setStage("done"), 0);
        return () => window.clearTimeout(reduceTimer);
      }
    } catch {
      // Proceed with default animation if matchMedia is unavailable.
    }

    if (welcomeRef.current && channelRef.current) {
      const welcomeRect = welcomeRef.current.getBoundingClientRect();
      const channelRect = channelRef.current.getBoundingClientRect();
      if (welcomeRect.height > 0 && channelRect.height > 0) {
        setSplitY(`${Math.round((welcomeRect.bottom + channelRect.top) / 2)}px`);
      }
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
        style={{ height: splitY }}
        className={`absolute inset-x-0 top-0 overflow-hidden bg-[#0B0D0C] transition-transform ${topTransformClass}`}
      >
        <CurtainTitleLayer
          anchor="top"
          splitY={splitY}
          showTitle={showTitle}
          welcomeRef={welcomeRef}
          channelRef={channelRef}
        />
        {showEdges && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#79B984]/80 shadow-[0_0_10px_rgba(121,185,132,0.85)]" />
        )}
      </div>

      <div
        style={{ top: splitY }}
        className={`absolute inset-x-0 bottom-0 overflow-hidden bg-[#0B0D0C] transition-transform ${bottomTransformClass}`}
      >
        <CurtainTitleLayer anchor="bottom" splitY={splitY} showTitle={showTitle} />
        {showEdges && (
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#79B984]/80 shadow-[0_0_10px_rgba(121,185,132,0.85)]" />
        )}
      </div>

      {showLine && (
        <div
          style={{ top: splitY }}
          className={`pointer-events-none absolute inset-x-0 z-20 -translate-y-1/2 overflow-x-hidden py-6 transition-opacity duration-120 ease-out ${
            isCracking ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="intro-line-slide-in h-[3px] w-full bg-gradient-to-r from-[#79B984]/40 via-[#E7F7EA] to-[#79B984] shadow-[0_0_20px_rgba(121,185,132,0.95),0_0_6px_#B9DFC1]" />
        </div>
      )}
    </div>
  );
}
