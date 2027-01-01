"use client";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

const options = [
  { who: "Car brand", plan: "Launch a new model with a campaign, a landing page and a car configurator.", services: ["Branding", "Web development", "Digital marketing"] },
  { who: "Dealership", plan: "Turn online visitors into test drives with a clear website and easy booking.", services: ["UI/UX design", "Web development", "Digital marketing"] },
  { who: "Garage or service centre", plan: "Look trustworthy and let customers book a service from their phone.", services: ["Branding", "UI/UX design"] },
];

export default function FitFinder() {
  const [choice, setChoice] = useState(options[0]);

  // Sends the choice to the contact form, then scrolls there
  function ask() {
    window.dispatchEvent(new CustomEvent("prefill", {
      detail: `Hi, I run a ${choice.who.toLowerCase()} and I'm interested in: ${choice.services.join(", ")}.`,
    }));
    document.getElementById("contact").scrollIntoView();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading title="Find your fit" text="Pick your business to see how we can help." />
      <div className="flex flex-wrap gap-3">
        {options.map((option) => (
          <button key={option.who} onClick={() => setChoice(option)} aria-pressed={choice === option}
            className="rounded-full border border-fg/25 px-5 py-2 font-bold aria-pressed:bg-accent aria-pressed:text-white">
            {option.who}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-card p-8">
        <p className="text-xl">{choice.plan}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {choice.services.map((s) => (
            <li key={s} className="rounded-md border border-fg/20 px-3 py-1 text-sm">{s}</li>
          ))}
        </ul>
        <button onClick={ask} className="mt-7 rounded-full bg-accent px-7 py-3 font-bold text-white">Ask about this plan</button>
      </div>
    </section>
  );
}
