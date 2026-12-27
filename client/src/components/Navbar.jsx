import { useState } from "react";
import { Link } from "react-router";

const links = [
  { label: "Home", href: "#top" },
  { label: "Features", href: "#features" },
  {label: "How it works", href: "#how-it-works"}
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b border-accent/15 bg-surface px-6 py-4">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between">
        <a href="#top" className="text-xl font-bold">
          Career<span className="text-accent">Forge</span>
        </a>

        <button
          type="button"
          className="rounded border border-accent/30 px-3 py-1 md:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : undefined}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "Menu"}
        </button>

        <ul
          className={`${isOpen ? "flex" : "hidden"} mt-4 w-full flex-col gap-4 md:mt-0 md:flex md:w-auto md:flex-row`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted hover:text-accent"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link to="/login" className="text-muted hover:text-accent">Log in</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;