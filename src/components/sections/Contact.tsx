"use client";

import { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      message: String(form.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed");

      setStatus("Message sent ✅");
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setStatus(err?.message || "Contact API not set yet ❌");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="mt-10 mb-14 scroll-mt-24">
      <GlassCard className="p-6 md:p-8">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="mt-2 text-sm text-white/70">
          Send a message — I’ll reply as soon as possible.
        </p>

        <form onSubmit={onSubmit} className="mt-5 grid gap-3 md:max-w-xl">
          <input
            name="name"
            required
            placeholder="Your name"
            className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm outline-none placeholder:text-white/45 focus:border-white/25"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm outline-none placeholder:text-white/45 focus:border-white/25"
          />
          <textarea
            name="message"
            required
            placeholder="Your message"
            rows={5}
            className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3 text-sm outline-none placeholder:text-white/45 focus:border-white/25"
          />

          <button
         disabled={loading}
         className="btn-primary disabled:opacity-60"
         >
         {loading ? "Sending..." : "Send Message"}
         </button>

          {status && <p className="text-sm text-white/75">{status}</p>}
        </form>
      </GlassCard>
    </section>
  );
}