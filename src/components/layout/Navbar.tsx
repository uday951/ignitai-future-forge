"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { navigationConfig } from "@/lib/internal-links";
import { company } from "@/data/company";
import { getLenis } from "./SmoothScroll";
import { Wordmark } from "./Wordmark";
import { Magnetic } from "./Magnetic";

/* White sticky navigation. Gains a hairline once the page scrolls. */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tel = company.contact.phone.replace(/\s/g, "");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      getLenis()?.start();
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-[border-color] duration-200 ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="wrap-wide flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="relative z-10 text-[1.375rem]" aria-label={`${company.shortName}, home`}>
          <Wordmark dotProps={{ "data-spark-origin": "true" }} />
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {navigationConfig.primary.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-3.5 py-2 text-[0.9375rem] font-semibold transition-colors ${
                      active ? "text-ink" : "text-ink/70 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-ember" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-2 sm:gap-4">
          <a href={`tel:${tel}`} className="hidden items-center gap-2 text-[0.9375rem] font-semibold text-ink xl:inline-flex">
            <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
            {company.contact.phone}
          </a>
          <Magnetic>
            <Link href="/contact" className="btn btn-primary hidden min-h-[2.75rem] px-5 sm:inline-flex">
              Start a Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Magnetic>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-paper-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Full-screen menu on tablets and phones */}
      <div id="mobile-menu" ref={panelRef} hidden={!open} className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white lg:hidden">
        <nav className="wrap flex min-h-full flex-col pb-10 pt-8" aria-label="Mobile">
          <ul className="space-y-1">
            {navigationConfig.primary.map((item, i) => (
              <li key={item.href} className="menu-item" style={{ ["--d" as string]: `${60 + i * 50}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between border-b border-line py-4 font-display text-[2.25rem] leading-tight text-ink"
                >
                  {item.label}
                  <ArrowUpRight size={22} className="text-ember" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-12">
            <Link href="/contact" className="btn btn-primary w-full">
              Start a Project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a href={`tel:${tel}`} className="btn btn-secondary w-full">
              <Phone size={16} aria-hidden="true" /> {company.contact.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
