import ShowroomCar from "./ShowroomCar";

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-[radial-gradient(ellipse_at_top,#3d4654,#0c0d10_70%)] px-6 py-16 text-center text-white">
      <h1 className="text-6xl font-extrabold uppercase italic tracking-tighter sm:text-8xl">Torque Studio</h1>
      <p className="mx-auto mt-4 max-w-md text-xl text-white/80">A design agency for car brands. We build identities that move.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="#work" className="rounded-full bg-accent px-7 py-3 font-bold">View our work</a>
        <a href="#contact" className="rounded-full bg-white px-7 py-3 font-bold text-black">Start a project</a>
      </div>
      <ShowroomCar />
    </section>
  );
}
