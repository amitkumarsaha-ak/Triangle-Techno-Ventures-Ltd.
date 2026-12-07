"use client";

import React, { useState } from "react";
import { MapPin, Building2, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";
import { PROJECTS } from "@/data/projects";
import { FadeUp, InteractiveCard, StaggerGrid } from "@/components/MotionPrimitives";

const SECTORS = [
  "All",
  "RMG & Textiles",
  "Pharmaceuticals",
  "Commercial Tower",
  "Warehouse & Logistics",
] as const;

export default function ProjectsPage() {
  const { locale, openSurveyModal } = useApp();
  const [sector, setSector] = useState<string>("All");

  const filtered =
    sector === "All" ? PROJECTS : PROJECTS.filter((p) => p.sector === sector);

  return (
    <div className="bg-slate-50 dark:bg-brand-dark min-h-screen">
      {/* Header */}
      <section className="bg-brand-dark text-white border-b-4 border-brand-red">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {TRANSLATIONS.projects.pageTitle[locale]}
          </h1>
          <p className="text-slate-300 mt-2 max-w-3xl text-sm sm:text-base">
            {TRANSLATIONS.projects.pageSubtitle[locale]}
          </p>
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Sector Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SECTORS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                sector === s
                  ? "bg-brand-red text-white shadow-sm"
                  : "bg-white dark:bg-brand-charcoal border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-red/50 hover:text-brand-red hover:bg-brand-red-light dark:hover:bg-brand-red/15"
              }`}
            >
              {s === "All" ? TRANSLATIONS.projects.allSectors[locale] : s}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <StaggerGrid
          key={sector}
          immediate
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((proj) => (
            <InteractiveCard
              key={proj.id}
              className="group bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title[locale]}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded bg-brand-dark/85 text-white text-xs font-mono font-bold">
                    {proj.year}
                  </span>
                </div>

                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-brand-red bg-brand-red-light dark:bg-brand-red/15 px-2.5 py-1 rounded">
                      {proj.sector}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {proj.title[locale]}
                  </h2>

                  <div className="mt-2 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <p className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                      <Building2 className="w-3.5 h-3.5 text-brand-red" />
                      <span>{proj.client}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{proj.location[locale]}</span>
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                    {proj.scope[locale]}
                  </p>
                </div>
              </div>

              <div className="m-6 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                {proj.highlights.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 dark:bg-brand-dark text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded"
                  >
                    <CheckCircle2 className="w-3 h-3 text-brand-red" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </InteractiveCard>
          ))}
        </StaggerGrid>

        {/* Bottom CTA */}
        <FadeUp className="mt-12 p-6 sm:p-8 rounded-2xl bg-brand-dark text-white flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="text-xl font-extrabold">
              {locale === "bn"
                ? "আপনার কারখানা বা ভবনের জন্য টার্নকি ফায়ার সেফটি সমাধান খুঁজছেন?"
                : "Planning a Fire Safety Upgrade or New Factory Compliance?"}
            </h3>
            <p className="text-slate-300 text-sm mt-1">
              {locale === "bn"
                ? "আমাদের ইঞ্জিনিয়ারদের সাথে ফ্রি সাইট সার্ভে বুক করুন।"
                : "Schedule an engineering site survey with our BFSCD & NFPA specialists."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openSurveyModal()}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm shrink-0 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            {TRANSLATIONS.services.bookSurvey[locale]}
          </button>
        </FadeUp>
      </section>
    </div>
  );
}
