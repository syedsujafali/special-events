"use client";

import { useState, type FormEvent } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

function FieldIcon({ type }: { type: "user" | "mail" | "building" | "chat" | "shield" }) {
  const paths = {
    user: <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7 8a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />,
    mail: <path d="M4 6h16v12H4V6Zm0 1 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
    building: <path d="M5 20V5h9v15M14 10h5v10M8 9h2m-2 4h2m6 1h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />,
    chat: <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm4 5h.01M12 11h.01M15 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />,
    shield: <path d="M12 3 5 6v5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3Zm-2.5 9 1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0 text-[#5B655E]">
      {paths[type]}
    </svg>
  );
}

export function HomeContactSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  const labelClass = "block text-[11px] font-semibold tracking-[0.12em] text-[#171A18] uppercase";
  const fieldWrap = "mt-2 flex items-center gap-2.5 rounded-xl border border-[#D4DFD6] bg-[#F6F8F5]/80 px-3.5 py-2.5 transition-colors focus-within:border-[#79B984] focus-within:bg-white";
  const inputClass = "w-full bg-transparent text-sm text-[#171A18] placeholder:text-[#7A847D] outline-none";

  return (
    <section className="relative overflow-hidden border-t border-[#68A873] bg-[#79B984] py-16 text-[#171A18] sm:py-20 lg:py-24">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div className="circle-breathe pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/20" aria-hidden="true" />
        <div style={{ animationDelay: "1.5s" }} className="circle-breathe pointer-events-none absolute -top-10 right-10 h-56 w-56 rounded-full bg-white/30" aria-hidden="true" />
        <div style={{ animationDelay: "0.8s" }} className="circle-breathe pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-white/20" aria-hidden="true" />
        <div style={{ animationDelay: "2.2s" }} className="circle-breathe pointer-events-none absolute -bottom-16 left-12 h-48 w-48 rounded-full bg-white/30" aria-hidden="true" />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#171A18]/85 uppercase">
                    LET&apos;S CONNECT
                  </p>
                  <span className="h-px w-28 bg-[#171A18]/25" aria-hidden="true" />
                </div>
                <h2 className="font-[family-name:var(--font-jakarta)] text-4xl leading-[1.14] font-bold tracking-[0.03em] text-[#171A18] sm:text-5xl">
                  Connect with Special
                  <span className="block">Events Channel</span>
                </h2>
              </div>

              <hr className="border-[#171A18]/20" />

              <h3 className="font-[family-name:var(--font-jakarta)] text-3xl leading-snug font-bold tracking-[0.03em] text-[#171A18] sm:text-4xl">
                Every Connection
                <span className="block">Has a Beginning</span>
              </h3>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#E8EEE9] bg-white/90 p-7 shadow-[0_20px_50px_rgba(23,26,24,0.08)] backdrop-blur-sm sm:p-9">
                {sent ? (
                  <div className="space-y-4 py-10 text-center">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#79B984] uppercase">
                      Inquiry Received
                    </p>
                    <h3 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[#171A18]">
                      Thank you for reaching out
                    </h3>
                    <p className="text-sm text-[#47504A]">
                      Your note to Special Events Channel has been recorded.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-2 inline-flex items-center rounded-full bg-[#171A18] px-7 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#79B984] hover:text-[#171A18]"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className={labelClass}>
                        Name
                        <div className={fieldWrap}>
                          <FieldIcon type="user" />
                          <input type="text" required placeholder="Name" className={inputClass} />
                        </div>
                      </label>
                      <label className={labelClass}>
                        Email
                        <div className={fieldWrap}>
                          <FieldIcon type="mail" />
                          <input type="email" required placeholder="you@company.com" className={inputClass} />
                        </div>
                      </label>
                    </div>

                    <label className={labelClass}>
                      Company / Organization
                      <div className={fieldWrap}>
                        <FieldIcon type="building" />
                        <input type="text" placeholder="Optional" className={inputClass} />
                      </div>
                    </label>

                    <label className={labelClass}>
                      How Can We Help?
                      <div className="mt-2 flex items-start gap-2.5 rounded-xl border border-[#D4DFD6] bg-[#F6F8F5]/80 px-3.5 py-3 transition-colors focus-within:border-[#79B984] focus-within:bg-white">
                        <span className="mt-0.5"><FieldIcon type="chat" /></span>
                        <textarea
                          rows={3}
                          required
                          placeholder="Share details on advertising, sponsorships, or event coverage..."
                          className={inputClass}
                        />
                      </div>
                    </label>

                    <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <p className="flex max-w-xs items-start gap-2 text-[11px] leading-relaxed text-[#5B655E]">
                        <span className="mt-0.5 text-[#79B984]"><FieldIcon type="shield" /></span>
                        <span>By submitting, you agree to be contacted regarding your inquiry. We respect your privacy.</span>
                      </p>
                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#171A18] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#79B984] hover:text-[#171A18]"
                      >
                        <span>Send Message</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
