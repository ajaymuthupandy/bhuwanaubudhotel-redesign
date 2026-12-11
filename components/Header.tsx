"use client";
import { useEffect, useState } from "react";

import { NAV } from "./nav";

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("nav-close", close);
    return () => window.removeEventListener("nav-close", close);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3" aria-label="Bhuwana Ubud — home">
          <img src="/img/logo-icon-blue.png" alt="" width={44} height={44} className="h-11 w-11" />
          <span className="sc whitespace-nowrap text-[19px] leading-none text-[var(--blue)] sm:text-[22px]">Bhuwana Ubud</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="nav-link">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#home" className="btn btn-gold hidden sm:inline-flex !py-[.6em]">Book Now</a>
          <button
            className="relative grid h-11 w-11 place-items-center rounded-full border border-[var(--blue)]/25 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="absolute h-px w-5 bg-[var(--blue)] transition-transform duration-500" style={{ transform: open ? "rotate(45deg)" : "translateY(-4px)" }} />
            <span className="absolute h-px w-5 bg-[var(--blue)] transition-transform duration-500" style={{ transform: open ? "rotate(-45deg)" : "translateY(4px)" }} />
          </button>
        </div>
      </div>
      <nav
        aria-label="Mobile"
        className="absolute inset-x-0 top-full flex flex-col gap-1 bg-[var(--ivory)] px-[var(--gutter)] py-4 shadow-xl transition-all duration-500 lg:hidden"
        style={{ opacity: open ? 1 : 0, transform: open ? "none" : "translateY(-8px)", pointerEvents: open ? "auto" : "none", visibility: open ? "visible" : "hidden" }}
      >
        {NAV.map(([l, h]) => (
          <a key={h} href={h} className="nav-link py-2" onClick={() => setOpen(false)}>{l}</a>
        ))}
      </nav>
    </header>
  );
}
