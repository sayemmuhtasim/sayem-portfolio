"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={[
          "mx-auto max-w-6xl px-4 py-3",
          scrolled
            ? "backdrop-blur-xl bg-slate-900/40 border-b border-white/10 ring-1 ring-blue-400/10"
            : "bg-transparent",
        ].join(" ")}
      >
        <nav className="flex items-center justify-between">
          <button
            onClick={() => scrollToId("home")}
            className="text-sm font-semibold tracking-wide hover:opacity-90"
          >
            Muhtasim<span className="opacity-60">.dev</span>
          </button>

          <div className="hidden gap-2 md:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollToId(l.id)}
                className="rounded-xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white transition"
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => scrollToId("contact")}
            className="btn-glass"
          >
            Hire me
          </button>
        </nav>
      </div>
    </header>
  );
}