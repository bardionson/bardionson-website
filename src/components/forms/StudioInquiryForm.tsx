"use client";

import { useState } from "react";
import { STUDIO_EMAIL } from "@/lib/site";

interface StudioInquiryFormProps {
  defaultTopic?: string;
  defaultMessage?: string;
  topicOptions?: string[];
  heading?: string;
  description?: string;
  submitLabel?: string;
}

export function StudioInquiryForm({
  defaultTopic = "Studio Inquiry",
  defaultMessage = "",
  topicOptions,
  heading = "Send a studio inquiry",
  description = "Ask about artwork availability, prints, shipping, or commissions.",
  submitLabel = "Send inquiry",
}: StudioInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topicOptions?.[0] || defaultTopic);
  const [message, setMessage] = useState(defaultMessage);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "fallback" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [fallbackMailto, setFallbackMailto] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorText("");

    try {
      const res = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, website }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorText(data.error || "Please check your details and try again.");
        return;
      }

      if (data.delivered) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("fallback");
        setFallbackMailto(
          data.fallbackMailto ||
            `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(topic)}`,
        );
      }
    } catch {
      setStatus("error");
      setErrorText(`Network error. You can email ${STUDIO_EMAIL} directly.`);
    }
  };

  return (
    <div className="glassmorphism rounded-2xl p-6 sm:p-8 border border-white/10 text-left">
      <h3 className="text-2xl font-serif font-normal text-white mb-2">{heading}</h3>
      <p className="text-sm text-white/65 mb-6 leading-relaxed">{description}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="inquiry-website">Website</label>
          <input
            id="inquiry-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="inquiry-name" className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
              Name
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="inquiry-email" className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
              Email
            </label>
            <input
              id="inquiry-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {topicOptions && topicOptions.length > 0 && (
          <div>
            <label htmlFor="inquiry-topic" className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
              Interest
            </label>
            <select
              id="inquiry-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary"
            >
              {topicOptions.map((option) => (
                <option key={option} value={option} className="bg-[#0b0b18]">
                  {option}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="inquiry-message" className="block text-xs uppercase tracking-wider text-white/60 mb-1.5">
            Message
          </label>
          <textarea
            id="inquiry-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your shipping city/country, preferred work or print size, or question..."
            className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-primary hover:bg-primary-dark px-6 py-2.5 text-sm font-semibold text-white transition-colors disabled:opacity-50"
          >
            {status === "loading" ? "Sending..." : submitLabel}
          </button>
          <span className="text-xs text-white/50">
            Or email{" "}
            <a href={`mailto:${STUDIO_EMAIL}`} className="text-primary underline underline-offset-4 hover:text-white">
              {STUDIO_EMAIL}
            </a>
          </span>
        </div>

        <div role="status" aria-live="polite" className="text-sm">
          {status === "sent" && (
            <p className="text-green-400">
              Thank you — your inquiry has been sent to Bård Ionson Studio.
            </p>
          )}
          {status === "fallback" && (
            <p className="text-amber-300">
              Direct web relay is offline right now —{" "}
              <a href={fallbackMailto} className="underline underline-offset-4 text-white font-medium">
                open your pre-filled email to {STUDIO_EMAIL} →
              </a>
            </p>
          )}
          {status === "error" && <p className="text-red-400">{errorText}</p>}
        </div>
      </form>
    </div>
  );
}
