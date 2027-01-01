import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import FitFinder from "@/components/FitFinder";
import Process from "@/components/Process";
import AIPitch from "@/components/AIPitch";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FitFinder />
        <Services />
        <Portfolio />
        <Process />
        <AIPitch />
        <Contact />
      </main>
      <footer className="px-6 py-8 text-center text-sm opacity-70">Torque Studio, a demo project.</footer>
    </>
  );
}
