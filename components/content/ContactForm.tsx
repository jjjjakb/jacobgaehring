"use client";

import { useEffect, useRef, useState } from "react";
import { BUDGET_RANGES, TIMING_OPTIONS, SERVICE_OPTIONS } from "@/lib/contact";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [services, setServices] = useState<string[]>([]);
  const [ts, setTs] = useState<string>("");
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    setTs(String(Date.now()));
  }, []);

  useEffect(() => {
    if (status === "success" || status === "error") statusRef.current?.focus();
  }, [status]);

  const toggleService = (s: string) =>
    setServices((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? ""),
      goal: String(fd.get("goal") ?? ""),
      services,
      budget: String(fd.get("budget") ?? ""),
      timing: String(fd.get("timing") ?? ""),
      referral: String(fd.get("referral") ?? ""),
      website: String(fd.get("website") ?? ""),
      ts,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
        setServices([]);
      } else if (res.status === 400 && data?.errors) {
        setErrors(data.errors);
        setStatus("error");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-graphite/30 p-10" role="status" tabIndex={-1} ref={statusRef as React.RefObject<HTMLDivElement>}>
        <p className="display-1 text-3xl text-accent">Message sent.</p>
        <p className="mt-4 max-w-md leading-relaxed text-paper/80">
          Thanks for reaching out. I&rsquo;ll get back to you within one to two business days.
        </p>
      </div>
    );
  }

  const field = "w-full border border-line bg-transparent px-3 py-2.5 text-sm text-paper placeholder:text-mid focus:border-accent";
  const err = (k: string) =>
    errors[k] ? (
      <p className="mt-1 text-xs text-accent" role="alert">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <p ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className="sr-only">
        {status === "error" ? "There was a problem sending your message. Please review the form." : ""}
      </p>

      {/* Honeypot — hidden from humans, bots fill it */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="ts" value={ts} />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block text-mid">
            Name <span className="text-accent">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} aria-invalid={!!errors.name} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block text-mid">
            Email <span className="text-accent">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} aria-invalid={!!errors.email} />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor="company" className="label mb-2 block text-mid">
          Company or organization
        </label>
        <input id="company" name="company" type="text" autoComplete="organization" className={field} />
      </div>

      <div>
        <label htmlFor="goal" className="label mb-2 block text-mid">
          What are you trying to accomplish? <span className="text-accent">*</span>
        </label>
        <textarea
          id="goal"
          name="goal"
          required
          rows={5}
          placeholder="What are you trying to build, improve, connect, or launch?"
          className={field}
          aria-invalid={!!errors.goal}
        />
        {err("goal")}
      </div>

      <fieldset>
        <legend className="label mb-3 text-mid">Relevant services</legend>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((s) => {
            const active = services.includes(s);
            return (
              <button
                key={s}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(s)}
                className={`label border px-3 py-2 transition-colors ${
                  active ? "border-accent bg-accent text-carbon" : "border-line text-mid hover:text-paper"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="label mb-2 block text-mid">
            Approximate budget range
          </label>
          <select id="budget" name="budget" className={field} defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {BUDGET_RANGES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timing" className="label mb-2 block text-mid">
            Desired timing
          </label>
          <select id="timing" name="timing" className={field} defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {TIMING_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="referral" className="label mb-2 block text-mid">
          How did you hear about me?
        </label>
        <input id="referral" name="referral" type="text" className={field} />
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={status === "submitting"} className="btn btn-solid disabled:opacity-60">
          {status === "submitting" ? "Sending…" : "Send inquiry ↗"}
        </button>
        {status === "error" && (
          <p className="text-sm text-accent" role="alert">
            Something went wrong. Please try again or email me directly.
          </p>
        )}
      </div>
      <p className="text-xs text-mid">
        No newsletters, no spam — your message goes straight to my inbox.
      </p>
    </form>
  );
}
