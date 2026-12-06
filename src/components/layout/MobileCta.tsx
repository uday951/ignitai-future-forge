"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

/*
 * Rule 4 (thumb zone): on phones the main action sits at the bottom of the screen, where the thumb
 * rests. It appears after the first screen and hides over the footer, which has its own buttons.
 */
const HIDDEN_ON = ["/contact", "/jobs"];

export function MobileCta() {
  const path = usePathname() ?? "/";
  const [show, setShow] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    let footerVisible = false;
    const io = new IntersectionObserver(([e]) => {
      footerVisible = e.isIntersecting;
      update();
    });
    if (footer) io.observe(footer);
    function update() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !footerVisible);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path]);

  if (HIDDEN_ON.some((p) => path === p || path.startsWith(`${p}/`))) return null;

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="flex gap-3">
        <a
          href={company.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={show ? 0 : -1}
          aria-label="Chat on WhatsApp"
          className="btn btn-secondary px-4"
        >
          <MessageCircle size={18} aria-hidden="true" />
        </a>
        <Link href="/contact" tabIndex={show ? 0 : -1} className="btn btn-primary flex-1">
          Start a Project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
