import { PenTool, Code, Palette, Megaphone } from "lucide-react";

export const services = [
  { title: "UI/UX design", icon: PenTool, tone: "bg-signal text-[#2b1712]", text: "Car apps and configurators that are easy to use." },
  { title: "Web development", icon: Code, tone: "bg-steel text-white", text: "Fast showroom and dealership websites built with Next.js." },
  { title: "Branding", icon: Palette, tone: "bg-card", text: "Identity for car makers, dealers and garages." },
  { title: "Digital marketing", icon: Megaphone, tone: "bg-accent text-white", text: "Launch campaigns that bring buyers to the showroom." },
];

export const projects = [
  { title: "Volt EV launch site", image: "/projects/ev.svg", wide: true },
  { title: "DriveMate service app", image: "/projects/app.svg" },
  { title: "Apex Motors identity", image: "/projects/brand.svg" },
  { title: "Highway dealership website", image: "/projects/dealer.svg", wide: true },
];
