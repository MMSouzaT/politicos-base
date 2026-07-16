"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Link as LinkIcon } from "lucide-react";
import { Container } from "./Container";
import { Monogram } from "./Monogram";
import { navLinks } from "@/lib/nav";
import { site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-navy-950/10 bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/75">
      <Container size="wide" className="flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Monogram className="h-10 w-10 text-base" />
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-lg font-semibold whitespace-nowrap text-navy-950">
              {site.nome}
            </span>
            <span className="text-xs font-medium tracking-wide whitespace-nowrap text-navy-700 uppercase">
              {site.cargo} · {site.cidade}/{site.uf}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Navegação principal">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "text-navy-800 hover:bg-navy-900/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link
            href="/links"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap text-navy-800 hover:bg-navy-900/5"
          >
            <LinkIcon className="h-4 w-4" />
            Links
          </Link>
          <Link
            href="/faca-parte"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-navy-950 shadow-card transition-colors hover:bg-gold-400"
          >
            Faça Parte do Mandato
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex shrink-0 items-center justify-center rounded-full border border-navy-950/15 p-2.5 text-navy-950 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div id="mobile-menu" className="border-t border-navy-950/10 bg-cream xl:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {[...navLinks, { href: "/links", label: "Links Rápidos" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-navy-900 hover:bg-navy-900/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/faca-parte"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-navy-950"
            >
              Faça Parte do Mandato
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
