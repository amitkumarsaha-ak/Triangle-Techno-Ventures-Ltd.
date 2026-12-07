"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Award, Users, Wrench, CheckCircle2, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";
import { COMPLIANCE_BADGES, SITE_INFO } from "@/data/site";
import { FadeUp, InteractiveCard, StaggerGrid } from "@/components/MotionPrimitives";

export default function AboutPage() {
  const { locale, openSurveyModal } = useApp();

  const capabilities = [
    {
      icon: ShieldCheck,
      title: { en: "Turnkey Fire Protection", bn: "টার্নকি ফায়ার প্রোটেকশন" },
      desc: {
        en: "From hydraulic design and BFSCD plan approval to UL/FM equipment supply, installation, and final commissioning.",
        bn: "হাইড্রোলিক ডিজাইন ও বিএফএসসিডি অনুমোদন থেকে শুরু করে ইউএল/এফএম সরঞ্জাম সরবরাহ ও কমিশনিং।",
      },
    },
    {
      icon: Award,
      title: { en: "International Certifications", bn: "আন্তর্জাতিক সার্টিফিকেশন" },
      desc: {
        en: "Authorized supply of UL Listed, FM Approved, EN 54, NFPA, and RSC/Nirapon-compliant fire safety products.",
        bn: "ইউএল লিস্টেড, এফএম অনুমোদিত, ইএন ৫৪, এনএফপিএ এবং আরএসসি/নিরাপন মানদণ্ডের পণ্য সরবরাহ।",
      },
    },
    {
      icon: Users,
      title: { en: "Certified Engineering Team", bn: "অভিজ্ঞ ইঞ্জিনিয়ারিং টিম" },
      desc: {
        en: "Dedicated mechanical, electrical, and fire safety engineers experienced in RMG factories, pharma, and high-rise towers.",
        bn: "গার্মেন্টস, ফার্মাসিউটিক্যালস ও বহুতল ভবনে অভিজ্ঞ মেকানিক্যাল, ইলেকট্রিক্যাল ও ফায়ার সেফটি ইঞ্জিনিয়ার।",
      },
    },
    {
      icon: Wrench,
      title: { en: "24/7 AMC & Testing Yard", bn: "২৪/৭ এএমসি ও টেস্টিং সুবিধা" },
      desc: {
        en: "Central warehouse in Tongi, Gazipur with extinguisher refilling, hydro-testing, and rapid emergency breakdown support.",
        bn: "টঙ্গী, গাজীপুরে কেন্দ্রীয় ওয়্যারহাউস, এক্সটিংগুইশার রিফিলিং, হাইড্রো-টেস্টিং ও ২৪/৭ জরুরি সাপোর্ট।",
      },
    },
  ];

  return (
    <div className="bg-white dark:bg-brand-dark min-h-screen">
      {/* Header */}
      <section className="bg-brand-dark text-white border-b-4 border-brand-red">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {TRANSLATIONS.about.pageTitle[locale]}
          </h1>
          <p className="text-slate-300 mt-2 max-w-3xl text-sm sm:text-base">
            {TRANSLATIONS.about.pageSubtitle[locale]}
          </p>
        </FadeUp>
      </section>

      {/* Who We Are & Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <FadeUp className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              {locale === "bn" ? "আমরা কারা" : "Who We Are"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {locale === "bn"
                ? "শিল্প ও বাণিজ্যিক সুরক্ষায় আপনার নির্ভরযোগ্য ইঞ্জিনিয়ারিং পার্টনার"
                : "Your Trusted B2B Partner for Life Safety & Industrial Fire Protection"}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {locale === "bn"
                ? "ট্রায়াঙ্গেল টেকনো ভেঞ্চারস লিমিটেড (TTVL) বাংলাদেশের একটি শীর্ষস্থানীয় ফায়ার সেফটি সরঞ্জাম সরবরাহকারী এবং টার্নকি ইঞ্জিনিয়ারিং প্রতিষ্ঠান। আমরা ফায়ার পাম্প, সাপ্রেশন সিস্টেম, অ্যাড্রেসেবল ডিটেকশন, হাইড্র্যান্ট, স্প্রিঙ্কলার এবং প্যাসিভ ফায়ার প্রোটেকশনসহ ১০টি মূল ক্যাটাগরিতে বিশ্বমানের পণ্য সরবরাহ করি।"
                : "Triangle Techno Ventures Ltd. (TTVL) is a premier B2B fire safety equipment supplier and turnkey MEP engineering company in Bangladesh. We stock and supply 10 core categories of UL/FM listed fire fighting equipment while delivering 7 specialized engineering services—from BFSCD plan approval and RSC/Nirapon audit remediation to BMS, HVAC, PAVA, and 24/7 AMC."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>{TRANSLATIONS.home.viewAllProducts[locale]}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openSurveyModal()}
                className="px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-brand-red hover:bg-brand-red-light dark:hover:bg-brand-red/15 hover:text-brand-red text-slate-800 dark:text-slate-200 text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                {TRANSLATIONS.services.bookSurvey[locale]}
              </button>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg aspect-[16/10] bg-slate-100 dark:bg-slate-800">
            <img
              src="/images/services/fire-protection-detection.jpg"
              alt={locale === "bn" ? "আমরা কারা - ফায়ার সেফটি ইঞ্জিনিয়ারিং" : "Who We Are - Fire Safety Engineering"}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </FadeUp>
        </div>

        <StaggerGrid className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <InteractiveCard
                key={idx}
                className="p-5 rounded-xl bg-slate-50 dark:bg-brand-charcoal border border-slate-200 dark:border-slate-800 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-red text-white flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">{cap.title[locale]}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{cap.desc[locale]}</p>
              </InteractiveCard>
            );
          })}
        </StaggerGrid>
      </section>

      {/* Certifications & Licenses */}
      <section className="bg-slate-50 dark:bg-brand-charcoal border-t border-slate-200 dark:border-slate-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">
              {TRANSLATIONS.home.complianceTitle[locale]}
            </h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPLIANCE_BADGES.map((badge) => (
              <InteractiveCard
                key={badge.code}
                className="p-5 rounded-xl bg-white dark:bg-brand-dark border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center gap-2 text-brand-red font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{badge.code}</span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">{badge.title[locale]}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{badge.subtitle[locale]}</p>
              </InteractiveCard>
            ))}
          </StaggerGrid>
        </div>
      </section>
      {/* Contact Us */}
      <section className="bg-white dark:bg-brand-dark border-t border-slate-200 dark:border-slate-800 py-14">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-brand-dark text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                {TRANSLATIONS.nav.contact[locale]}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {TRANSLATIONS.contact.pageTitle[locale]}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                {TRANSLATIONS.contact.pageSubtitle[locale]}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                  <span>{SITE_INFO.headOffice[locale]}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                  <a href={SITE_INFO.phoneHref} className="hover:text-white transition-colors">
                    {SITE_INFO.phone}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                  <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white transition-colors break-all">
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white text-sm font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>{TRANSLATIONS.nav.contact[locale]}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openSurveyModal()}
                className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-brand-red text-white text-sm font-bold text-center transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                {TRANSLATIONS.services.bookSurvey[locale]}
              </button>
            </div>
          </div>
        </FadeUp>
      </section>
    </div>
  );
}
