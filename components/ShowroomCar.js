"use client";
import { useState } from "react";

const paints = [
  { name: "Racing red", hex: "#c81e1e" },
  { name: "Electric blue", hex: "#1d6fe0" },
  { name: "Pearl white", hex: "#e8eaee" },
  { name: "Lime", hex: "#7cb518" },
];

export default function ShowroomCar() {
  const [paint, setPaint] = useState(paints[0].hex);
  const [lightsOn, setLightsOn] = useState(false);

  return (
    <div className="mx-auto mt-10 max-w-3xl text-center">
      <svg viewBox="0 0 640 220" className="car w-full overflow-visible" role="img" aria-label="Sports car on a showroom floor">
        <path d="M560 128L700 95V190L560 142Z" fill="#ffd43b" className={`transition-opacity duration-500 ${lightsOn ? "opacity-60" : "opacity-0"}`} />
        <path d="M40 165V125Q55 108 130 102Q215 45 320 48Q400 50 455 102Q560 110 590 135Q600 150 590 165Z" fill={paint} className="transition-colors duration-500" />
        <path d="M175 100Q235 62 305 62V100ZM320 62Q385 65 425 100H320Z" fill="#aab4c4" />
        <rect x="550" y="125" width="30" height="12" rx="6" fill={lightsOn ? "#ffd43b" : "#f1f2f4"} />
        {[155, 470].map((x) => (
          <g key={x}>
            <circle cx={x} cy="165" r="40" fill="#08090b" stroke="#3d4654" strokeWidth="6" />
            <circle cx={x} cy="165" r="15" fill="#aab4c4" />
          </g>
        ))}
        <ellipse cx="320" cy="212" rx="300" ry="6" fill="#ffffff" opacity="0.12" />
      </svg>
      <div className="mt-4 flex justify-center gap-3">
        {paints.map(({ name, hex }) => (
          <button key={hex} onClick={() => setPaint(hex)} aria-label={name} aria-pressed={paint === hex}
            style={{ backgroundColor: hex }} className="size-8 rounded-full border-2 border-white/30 aria-pressed:border-white aria-pressed:scale-125" />
        ))}
      </div>
      <button onClick={() => setLightsOn(!lightsOn)} aria-pressed={lightsOn}
        className="mt-4 rounded-full border border-white/40 px-6 py-2 text-sm font-bold hover:bg-white/10">
        {lightsOn ? "Headlights off" : "Headlights on"}
      </button>
    </div>
  );
}
