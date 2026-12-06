"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      // Solid background on purpose: backdrop-filter would make this header the containing
      // block for the fixed mobile menu and collapse it to the header's height.
      className={`sticky top-0 z-50 bg-ink text-white transition-shadow ${
        scrolled ? "shadow-lg shadow-black/30" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6">
        {/* Business name as plain text – no logo by design */}
        <Link href="/#top" className="text-xl font-extrabold tracking-tight sm:text-2xl" onClick={() => setOpen(false)}>
          {SITE.name}
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[0.95rem] font-semibold text-white/85 transition hover:bg-white/10 hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.telHref}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-3 py-2 font-bold text-ink transition hover:bg-brand-dark sm:px-4"
            aria-label={`اتصل الآن على ${SITE.phoneDisplay}`}
          >
            <Phone className="size-4" aria-hidden />
            <span dir="ltr" className="hidden sm:inline">
              {SITE.phoneDisplay}
            </span>
            <span className="sm:hidden">اتصل</span>
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div className="hazard h-1.5" aria-hidden />

      {open && (
        <nav
          id="mobile-nav"
          aria-label="قائمة الجوال"
          className="fixed inset-x-0 top-[4.375rem] bottom-0 overflow-y-auto bg-ink px-4 pb-10 pt-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3.5 text-lg font-bold text-white hover:bg-white/10 hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={SITE.telHref}
            className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand py-4 text-lg font-extrabold text-ink"
          >
            <Phone className="size-5" aria-hidden /> اتصل الآن – <span dir="ltr">{SITE.phoneDisplay}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
