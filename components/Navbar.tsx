"use client";
import { useState } from "react";
import { nav, site } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-paper/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-xl text-forest">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-marigold">द</span>
          {site.nameHi}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="मुख्य मेनू">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="font-medium text-ink/80 hover:text-forest">
              {n.label}
            </a>
          ))}
          <a href="#donate" className="btn btn-primary !py-2">दान करें</a>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-md border border-forest/20 md:hidden"
          aria-label="मेनू खोलें"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {open && (
        <nav className="container-x flex flex-col gap-1 pb-4 md:hidden" aria-label="मोबाइल मेनू">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-md px-2 py-3 font-medium hover:bg-forest/5">
              {n.label}
            </a>
          ))}
          <a href="#donate" onClick={() => setOpen(false)} className="btn btn-primary mt-2">दान करें</a>
        </nav>
      )}
    </header>
  );
}
