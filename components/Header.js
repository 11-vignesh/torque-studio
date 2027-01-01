import ThemeToggle from "./ThemeToggle";

const links = ["Services", "Work", "AI", "Contact"];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <a href="#top" className="text-xl font-extrabold">Torque Studio</a>
        <div className="flex items-center gap-4 text-sm sm:gap-6">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:underline">{link}</a>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
