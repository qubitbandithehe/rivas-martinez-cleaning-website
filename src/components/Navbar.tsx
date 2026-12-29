"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-forest/10 bg-ivory/95 backdrop-blur-md"
          : "border-b border-transparent bg-ivory/90 backdrop-blur-sm"
      }`}
    >
      <div className="section-shell flex h-[4.75rem] items-center justify-between gap-4">
        {/* Brand monogram + wordmark */}
        <Link
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-sm"
          aria-label={`${BUSINESS.name} — Back to top`}
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-forest/25 bg-forest text-ivory transition-colors duration-300 group-hover:border-gold group-hover:bg-forest-dark"
          >
            <span className="font-serif text-lg font-semibold tracking-wider text-gold-soft">
              RM
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.18rem] font-semibold tracking-[-0.01em] text-forest sm:text-[1.32rem]">
              {BUSINESS.shortName}
            </span>
            <span className="mt-0.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-muted sm:text-[0.66rem]">
              {BUSINESS.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-[0.875rem] font-medium text-charcoal transition-colors hover:text-forest after:absolute after:bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 px-3 text-[0.85rem] font-medium text-forest transition-colors hover:text-sage"
          >
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-forest px-5 py-2.5 text-[0.85rem] font-medium tracking-[0.02em] text-ivory transition-colors duration-200 hover:bg-forest-dark"
          >
            Request a Quote
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.name} at ${BUSINESS.phoneDisplay}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-forest/20 text-forest transition-colors hover:bg-sage-mist"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-forest/20 text-forest transition-colors hover:bg-sage-mist"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-forest/10 bg-ivory lg:hidden"
          >
            <div className="section-shell flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[46px] items-center border-b border-forest/8 text-[0.98rem] font-medium text-forest-ink transition-colors hover:text-sage"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-sm bg-forest px-5 text-[0.92rem] font-medium text-ivory transition-colors hover:bg-forest-dark"
                >
                  Request a Quote
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm border border-forest/25 px-5 text-[0.92rem] font-medium text-forest transition-colors hover:bg-sage-mist"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
