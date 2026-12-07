"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag, Phone, Mail, Globe, Clock } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { SITE_INFO } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";

export function Header() {
  const { locale, toggleLocale, quoteItems, setQuoteOpen } = useApp();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 24;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  const totalQty = quoteItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: "/", label: TRANSLATIONS.nav.home[locale] },
    { href: "/about", label: TRANSLATIONS.nav.about[locale] },
    { href: "/products", label: TRANSLATIONS.nav.products[locale] },
    { href: "/services", label: TRANSLATIONS.nav.services[locale] },
    { href: "/projects", label: TRANSLATIONS.nav.projects[locale] },
    { href: "/contact", label: TRANSLATIONS.nav.contact[locale] },
  ];

  return (
    <>
      {/* Top Utility Bar (scrolls with page, not fixed) */}
      <div className="bg-brand-dark text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4 truncate">
            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-red" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-300">
            <Clock className="w-3.5 h-3.5 text-brand-red" />
            <span>Sat – Thu: 9:00 AM – 6:00 PM</span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-slate-200/90 shadow-md"
            : "bg-white border-slate-200 shadow-sm"
        }`}
      >
        {/* Main Navigation */}
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? "h-16 md:h-[72px]" : "h-20 md:h-24"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/images/logo.jpg"
              alt="Triangle Techno Ventures Ltd."
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? "h-11 md:h-12" : "h-14 md:h-16"
              }`}
            />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? "text-brand-red"
                      : "text-slate-700 hover:text-brand-red hover:bg-slate-50"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-brand-red-light -z-10"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              onClick={() => setQuoteOpen(true)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold shadow-sm transition-colors duration-200 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">{TRANSLATIONS.nav.quoteBasket[locale]}</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-brand-red text-xs font-bold">
                {totalQty}
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={toggleLocale}
              aria-label="Switch Language"
              title={locale === "en" ? "Switch to বাংলা" : "Switch to English"}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-brand-red-light hover:border-brand-red/40 hover:text-brand-red text-slate-700 text-sm font-semibold transition-colors duration-200 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-brand-red" />
              <span>{locale === "en" ? "EN" : "বাংলা"}</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
            >
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                        active
                          ? "text-brand-red bg-brand-red-light"
                          : "text-slate-700 hover:bg-slate-50 hover:text-brand-red"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
