"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send, X } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    if (!status) return;

    const timeout = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message. Please try again.");
      }

      form.reset();
      setStatus({ type: "success", message: "Thanks! Your message has been sent." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-heading"><span><Send size={14} /> Send a quick inquiry</span><small>Message goes directly to my inbox</small></div>
      <label htmlFor="inquiry-name">Your name / company</label>
      <input id="inquiry-name" name="name" placeholder="e.g. Talent Acquisition Lead" maxLength={100} required />
      <label htmlFor="inquiry-email">Work email</label>
      <input id="inquiry-email" name="email" type="email" placeholder="you@company.com" maxLength={254} required />
      <label htmlFor="inquiry-company">Role / message topic</label>
      <input id="inquiry-company" name="company" placeholder="Frontend Developer role" maxLength={150} />
      <label htmlFor="inquiry-message">Message</label>
      <textarea id="inquiry-message" name="message" placeholder="Brief note about the opening or team requirements…" rows={4} maxLength={5000} required />
      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"} <ArrowUpRight size={14} /></button>
      {status ? (
        <div className="contact-toast" data-type={status.type} role={status.type === "error" ? "alert" : "status"} aria-live={status.type === "error" ? "assertive" : "polite"} aria-atomic="true">
          {status.type === "success" ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{status.message}</span>
          <button type="button" className="contact-toast-close" aria-label="Dismiss notification" onClick={() => setStatus(null)}><X size={17} /></button>
        </div>
      ) : null}
    </form>
  );
}
