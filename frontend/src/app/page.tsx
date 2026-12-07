"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  CalendarCheck2,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";
import { COMPLIANCE_BADGES, CLIENT_PARTNERS } from "@/data/site";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { TECHNICAL_SERVICES } from "@/data/services";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FadeUp, InteractiveCard, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

const HERO_IMAGES = [
  "/images/hero/hero-1.webp",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.webp",
  "/images/hero/hero-4.webp",
  "/images/hero/hero-5.webp",
];

export default function HomePage() {
  const { locale, setQuoteOpen, openSurveyModal } = useApp();
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Banner with 5-Image 3s Auto Slider */}
      <section className="relative bg-brand-dark text-white overflow-hidden">
        {HERO_IMAGES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`Triangle Techno Ventures Fire Safety ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
              idx === heroIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 lg:py-24 relative z-10">
          <FadeUp className="max-w-3xl space-y-5 sm:space-y-6" yOffset={16} duration={0.5}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-red/15 border border-brand-red/40 text-red-200 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" />
              <span>{TRANSLATIONS.hero.badge[locale]}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              {TRANSLATIONS.hero.title[locale]}
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 leading-relaxed">
              {TRANSLATIONS.hero.subtitle[locale]}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm shadow-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>{TRANSLATIONS.hero.ctaProducts[locale]}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white text-brand-dark hover:bg-brand-red hover:text-white font-bold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer group"
              >
                <ShoppingBag className="w-4 h-4 text-brand-red group-hover:text-white transition-colors" />
                <span>{TRANSLATIONS.hero.ctaQuote[locale]}</span>
              </button>

              <button
                type="button"
                onClick={() => openSurveyModal()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 hover:border-brand-red hover:bg-brand-red/20 text-white font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <CalendarCheck2 className="w-4 h-4 text-brand-red" />
                <span>{TRANSLATIONS.hero.ctaSurvey[locale]}</span>
              </button>
            </div>
          </FadeUp>

          {/* Slide Indicators */}
          <div className="mt-8 flex items-center gap-2">
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Hero slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === heroIndex ? "w-8 bg-brand-red" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Badges */}
      <section className="bg-slate-50 dark:bg-brand-charcoal border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <FadeUp>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 text-center mb-5">
              {TRANSLATIONS.home.complianceTitle[locale]}
            </p>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {COMPLIANCE_BADGES.map((badge) => (
              <StaggerItem key={badge.code}>
                <div className="h-full p-4 rounded-xl bg-white dark:bg-brand-dark border border-slate-200 dark:border-slate-800 hover:border-brand-red/50 hover:shadow-md transition-all duration-200 flex items-start gap-3 shadow-2xs">
                  <div className="w-10 h-10 rounded-lg bg-brand-red-light dark:bg-brand-red/15 text-brand-red flex items-center justify-center shrink-0 font-extrabold text-xs">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{badge.title[locale]}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{badge.subtitle[locale]}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 10 Product Categories */}
      <section className="py-16 lg:py-20 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                10 Core Categories
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {TRANSLATIONS.home.categoriesTitle[locale]}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
                {TRANSLATIONS.home.categoriesSubtitle[locale]}
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:text-brand-red-dark shrink-0 transition-transform duration-200 hover:translate-x-0.5"
            >
              <span>{TRANSLATIONS.home.viewAllProducts[locale]}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <InteractiveCard
                key={cat.id}
                className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-charcoal overflow-hidden flex flex-col justify-between"
              >
                <Link
                  href={`/products?category=${cat.id}`}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                      <img
                        src={cat.image}
                        alt={cat.name[locale]}
                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                    </div>
                    <div className="p-4 pb-0">
                      <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-brand-red transition-colors text-base">
                        {cat.name[locale]}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-3 leading-relaxed">
                        {cat.shortDesc[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="m-4 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-brand-red">
                    <span>{cat.standards[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </InteractiveCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7 Technical Engineering Services Overview */}
      <section className="py-16 lg:py-20 bg-slate-50 dark:bg-brand-charcoal border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                7 Engineering Divisions
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {TRANSLATIONS.home.servicesTitle[locale]}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
                {TRANSLATIONS.home.servicesSubtitle[locale]}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:text-brand-red-dark shrink-0 transition-transform duration-200 hover:translate-x-0.5"
            >
              <span>{TRANSLATIONS.home.viewAllServices[locale]}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECHNICAL_SERVICES.map((svc) => (
              <InteractiveCard
                key={svc.id}
                className="group rounded-xl bg-white dark:bg-brand-dark border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between"
              >
                <Link href={`/services#${svc.id}`} className="block flex-1">
                  <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.name[locale]}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-brand-dark/85 text-white text-[11px] font-mono font-bold">
                      {svc.number}
                    </span>
                  </div>
                  <div className="p-5 pb-0">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-dark dark:bg-brand-charcoal text-white flex items-center justify-center shrink-0">
                        <CategoryIcon name={svc.iconName} className="w-4 h-4 text-brand-red" />
                      </div>
                      <h3 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-red transition-colors leading-snug">
                        {svc.name[locale]}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {svc.summary[locale]}
                    </p>
                  </div>
                </Link>

                <div className="m-5 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {svc.standards.slice(0, 2).join(" • ")}
                  </span>
                  <button
                    type="button"
                    onClick={() => openSurveyModal(svc.name.en)}
                    className="text-xs font-bold text-brand-red hover:text-brand-red-dark hover:underline transition-all duration-200 hover:scale-[1.03] cursor-pointer"
                  >
                    {TRANSLATIONS.services.bookSurvey[locale]} →
                  </button>
                </div>
              </InteractiveCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-14 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-8">
              {TRANSLATIONS.home.clientsTitle[locale]}
            </h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {CLIENT_PARTNERS.map((client) => (
              <StaggerItem key={client}>
                <div className="h-full px-4 py-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-brand-charcoal hover:border-brand-red/40 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm transition-all duration-200 flex items-center justify-center gap-2 text-center">
                  <Building2 className="w-4 h-4 text-brand-red shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {client}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Quick Quote CTA */}
      <section className="bg-brand-red text-white">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {TRANSLATIONS.home.quickQuoteTitle[locale]}
            </h2>
            <p className="text-red-100 mt-2 text-sm sm:text-base">
              {TRANSLATIONS.home.quickQuoteDesc[locale]}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full sm:w-auto justify-center">
            <Link
              href="/products"
              className="px-6 py-3.5 rounded-lg bg-white text-brand-red font-bold text-sm text-center hover:bg-slate-100 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              {TRANSLATIONS.home.viewAllProducts[locale]}
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-lg bg-brand-dark text-white font-bold text-sm text-center hover:bg-black transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              {TRANSLATIONS.nav.contact[locale]}
            </Link>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
