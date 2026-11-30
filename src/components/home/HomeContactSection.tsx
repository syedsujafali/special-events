"use client";

import { useState, type FormEvent } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const TOPICS = ["Advertising", "Sponsorship", "Special Event", "General"] as const;
const MAX_MESSAGE_CHARS = 50;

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
  const [selectedTopic, setSelectedTopic] = useState<(typeof TOPICS)[number]>("Advertising");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  const labelClass = "block text-[11px] font-semibold tracking-[0.12em] text-[#171A18] uppercase";
  const fieldWrap = "mt-2 flex items-center gap-2.5 rounded-xl border border-[#D4DFD6] bg-[#F6F8F5]/80 px-3.5 py-2.5 transition-colors focus-within:border-[#79B984] focus-within:bg-white";
  const inputClass = "w-full bg-transparent text-sm text-[#171A18] placeholder:text-[#7A847D] outline-none";

  return (
    <section className="relative overflow-hidden border-t border-[#E8EEE9] bg-gradient-to-t from-[#79B984] via-[#CFE9D4] to-white py-16 text-[#171A18] sm:py-20 lg:py-24">
      <RevealOnScroll className="pointer-events-none absolute inset-0" delayMs={80}>
        <div className="circle-breathe pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#79B984]/20" aria-hidden="true" />
        <div style={{ animationDelay: "1.5s" }} className="circle-breathe pointer-events-none absolute -top-10 right-10 h-56 w-56 rounded-full bg-[#B9DFC1]/35" aria-hidden="true" />
        <div style={{ animationDelay: "0.8s" }} className="circle-breathe pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-white/20" aria-hidden="true" />
        <div style={{ animationDelay: "2.2s" }} className="circle-breathe pointer-events-none absolute -bottom-16 left-12 h-48 w-48 rounded-full bg-white/30" aria-hidden="true" />
      </RevealOnScroll>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="rounded-3xl border border-[#E8EEE9] bg-white/95 p-7 shadow-[0_20px_50px_rgba(23,26,24,0.08)] backdrop-blur-sm sm:p-9">
                {sent ? (
                  <div className="space-y-4 py-10 text-center">
                    <p className="text-xs font-semibold tracking-[0.16em] text-[#277A4B] uppercase">
                      {selectedTopic} Inquiry Received
                    </p>
                    <h3 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-[#171A18]">
                      Thank you for reaching out
                    </h3>
                    <p className="text-sm text-[#47504A]">
                      Your note to Special Events Channel has been recorded.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setMessage("");
                      }}
                      className="mt-2 inline-flex items-center rounded-full bg-[#171A18] px-7 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#79B984] hover:text-[#171A18]"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <input type="hidden" name="topic" value={selectedTopic} />
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label htmlFor="contact-name" className={labelClass}>
                        Name
                        <div className={fieldWrap}>
                          <FieldIcon type="user" />
                          <input id="contact-name" name="name" type="text" required autoComplete="name" placeholder="Name" className={inputClass} />
                        </div>
                      </label>
                      <label htmlFor="contact-email" className={labelClass}>
                        Email
                        <div className={fieldWrap}>
                          <FieldIcon type="mail" />
                          <input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
                        </div>
                      </label>
                    </div>

                    <label htmlFor="contact-company" className={labelClass}>
                      Company / Organization
                      <div className={fieldWrap}>
                        <FieldIcon type="building" />
                        <input id="contact-company" name="company" type="text" autoComplete="organization" placeholder="Optional" className={inputClass} />
                      </div>
                    </label>

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor="contact-message" className={labelClass}>
                          How Can We Help? ({selectedTopic})
                        </label>
                        <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#5B655E] tabular-nums">
                          {message.length} / {MAX_MESSAGE_CHARS}
                        </span>
                      </div>
                      <div className="mt-2 flex items-start gap-2.5 rounded-xl border border-[#D4DFD6] bg-[#F6F8F5]/80 px-3.5 py-3 transition-colors focus-within:border-[#79B984] focus-within:bg-white">
                        <span className="mt-0.5"><FieldIcon type="chat" /></span>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={3}
                          required
                          maxLength={MAX_MESSAGE_CHARS}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share details on advertising, sponsorships, or event coverage..."
                          className={inputClass}
                        />
                      </div>
                    </div>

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

            <div className="order-1 space-y-7 lg:order-2 lg:col-span-6 lg:text-right">
              <div className="space-y-4">
                <div className="flex items-center gap-4 lg:flex-row-reverse">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#47504A] uppercase">
                    LET&apos;S CONNECT
                  </p>
                  <span className="h-px w-24 bg-[#171A18]/20" aria-hidden="true" />
                </div>
                <h2 className="font-[family-name:var(--font-jakarta)] text-3xl leading-[1.14] font-bold tracking-[0.03em] text-[#171A18] sm:text-4xl lg:text-[2.75rem]">
                  Connect with Special
                  <span className="block">Events Channel</span>
                </h2>
              </div>

              <hr className="border-[#171A18]/15" />

              <h3 className="font-[family-name:var(--font-jakarta)] text-3xl leading-snug font-bold tracking-[0.03em] text-[#171A18] sm:text-4xl">
                Every Connection
                <span className="block">Has a Beginning</span>
              </h3>

              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#47504A] uppercase">
                  Select Inquiry Topic
                </p>
                <div className="flex flex-wrap gap-2.5 lg:justify-end">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        selectedTopic === topic
                          ? "bg-[#171A18] text-white"
                          : "border border-[#171A18]/20 bg-white/80 text-[#171A18] hover:bg-white"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
