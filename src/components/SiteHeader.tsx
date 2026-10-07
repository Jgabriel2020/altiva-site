"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./ui";
import { nav } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className={`al-header${open ? " is-open" : ""}`}>
      <div className="al-container al-header__inner">
        <Link href="/" className="al-header__brand" aria-label="Altiva — início" onClick={() => setOpen(false)}>
          <Logo variant="horizontal" tone="navy" height={32} alt="" />
        </Link>
        <button className="al-header__toggle" aria-expanded={open} aria-controls="al-nav" onClick={() => setOpen(!open)}>
          {open ? "Fechar" : "Menu"}
        </button>
        <nav id="al-nav" className="al-header__nav" aria-label="Principal">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className={`al-header__link${path.startsWith(l.href) ? " is-current" : ""}`}
              aria-current={path.startsWith(l.href) ? "page" : undefined}>{l.label}</Link>
          ))}
          <Link href="/contato" className="al-btn al-btn--primary al-header__cta" onClick={() => setOpen(false)}>Falar com a Altiva</Link>
        </nav>
      </div>
    </header>
  );
}
