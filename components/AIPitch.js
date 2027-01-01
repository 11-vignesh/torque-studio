"use client";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

export default function AIPitch() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/pitch", { method: "POST", body: JSON.stringify({ idea }) });
      const data = await res.json();
      setResult(data.pitch || data.error);
    } catch {
      setResult("Something went wrong. Try again.");
    }
    setLoading(false);
  }

  return (
    <section id="ai" className="mx-auto max-w-2xl scroll-mt-16 px-6 py-20">
      <SectionHeading title="AI pitch generator" text="Describe your car business and get a tagline and a starting plan." />
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input value={idea} onChange={(e) => setIdea(e.target.value)} required maxLength={200}
          aria-label="Your car business" placeholder="Used electric cars in Chennai"
          className="flex-1 rounded-xl border border-fg/25 bg-card px-4 py-3" />
        <button disabled={loading} className="rounded-xl bg-accent px-6 py-3 font-bold text-white disabled:opacity-60">
          {loading ? "Thinking…" : "Get my pitch"}
        </button>
      </form>
      <div role="status">
        {result && <p className="mt-5 whitespace-pre-wrap rounded-xl bg-card p-5">{result}</p>}
      </div>
    </section>
  );
}
