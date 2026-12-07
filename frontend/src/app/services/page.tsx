"use client";

import React from "react";
import { CalendarCheck2, CheckCircle2, PlusCircle, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";
import { TECHNICAL_SERVICES } from "@/data/services";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FadeUp, InteractiveCard, StaggerGrid } from "@/components/MotionPrimitives";

export default function ServicesPage() {
  const { locale, openSurveyModal, addQuoteItem, isInQuote } = useApp();

  return (
    <div className="bg-slate-50 dark:bg-brand-dark min-h-screen">
      {/* Header */}
      <section className="bg-brand-dark text-white border-b-4 border-brand-red">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              {TRANSLATIONS.services.pageTitle[locale]}
            </h1>
            <p className="text-slate-300 mt-2 text-sm sm:text-base">
              {TRANSLATIONS.services.pageSubtitle[locale]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openSurveyModal()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm shrink-0 shadow-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <CalendarCheck2 className="w-5 h-5" />
            <span>{TRANSLATIONS.services.bookSurvey[locale]}</span>
          </button>
        </FadeUp>
      </section>

      {/* 7 Technical Services Column Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <StaggerGrid immediate className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECHNICAL_SERVICES.map((svc) => {
            const added = isInQuote(svc.id);
            return (
              <InteractiveCard
                key={svc.id}
                id={svc.id}
                className="scroll-mt-28 group bg-white dark:bg-brand-charcoal rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Service Image */}
                  <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                    <img
                      src={svc.image}
                      alt={svc.name[locale]}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-brand-dark/85 text-white text-xs font-mono font-bold">
                      SERVICE {svc.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 pb-0 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-red-light dark:bg-brand-red/15 text-brand-red flex items-center justify-center shrink-0 mt-0.5">
                        <CategoryIcon name={svc.iconName} className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                        {svc.name[locale]}
                      </h2>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {svc.summary[locale]}
                    </p>

                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                        {TRANSLATIONS.services.deliverables[locale]}
                      </h3>
                      <ul className="space-y-2">
                        {svc.deliverables.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-red shrink-0 mt-0.5" />
                            <span>{item[locale]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {svc.standards.map((std) => (
                        <span
                          key={std}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-50 dark:bg-brand-dark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => openSurveyModal(svc.name.en)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>{TRANSLATIONS.services.bookSurvey[locale]}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      addQuoteItem({
                        id: svc.id,
                        sku: `TTVL-SVC-${svc.number}`,
                        type: "service",
                        nameEn: svc.name.en,
                        nameBn: svc.name.bn,
                        category: "Technical Service",
                      })
                    }
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                      added
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white dark:bg-brand-dark border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-brand-red hover:text-brand-red hover:bg-brand-red-light dark:hover:bg-brand-red/15"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{TRANSLATIONS.products.addedToQuote[locale]}</span>
                      </>
                    ) : (
                      <>
                        <PlusCircle className="w-4 h-4 text-brand-red" />
                        <span>{TRANSLATIONS.services.addServiceToQuote[locale]}</span>
                      </>
                    )}
                  </button>
                </div>
              </InteractiveCard>
            );
          })}
        </StaggerGrid>
      </section>
    </div>
  );
}
