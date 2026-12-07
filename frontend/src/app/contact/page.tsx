"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  Warehouse,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_INFO } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { FadeUp } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const { locale } = useApp();
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const whatsappUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    SITE_INFO.whatsappMessage
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(`${SITE_INFO.apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to send inquiry");
      }

      setStatus("success");
      setForm({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : TRANSLATIONS.form.errorFallback[locale]
      );
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-brand-dark min-h-screen">
      {/* Header */}
      <section className="bg-brand-dark text-white border-b-4 border-brand-red">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {TRANSLATIONS.contact.pageTitle[locale]}
          </h1>
          <p className="text-slate-300 mt-2 max-w-3xl text-sm sm:text-base">
            {TRANSLATIONS.contact.pageSubtitle[locale]}
          </p>
        </FadeUp>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details & Map */}
          <FadeUp className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">
                    {TRANSLATIONS.contact.headOffice[locale]}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {SITE_INFO.headOffice[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Warehouse className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">
                    {TRANSLATIONS.contact.warehouse[locale]}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {SITE_INFO.warehouse[locale]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">Phone</h2>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-sm text-slate-700 dark:text-slate-200 hover:text-brand-red font-semibold"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">Email</h2>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-sm text-slate-700 dark:text-slate-200 hover:text-brand-red font-semibold break-all"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-bold text-sm text-slate-900 dark:text-white">Hours</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {SITE_INFO.workingHours[locale]}
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Sales Desk</span>
              </a>
            </div>

            {/* Embedded Google Map (Uttara, Dhaka) */}
            <div className="bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden h-56 sm:h-64 lg:h-72">
              <iframe
                title="Triangle Techno Ventures Ltd. Location"
                src="https://www.google.com/maps?q=Uttara+Sector+4+Dhaka+Bangladesh&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUp>

          {/* Inquiry Form */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="bg-white dark:bg-brand-charcoal rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-2xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                {TRANSLATIONS.contact.sendMessage[locale]}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
                {locale === "bn"
                  ? "আপনার প্রয়োজনীয়তা আমাদের জানান। আমাদের ইঞ্জিনিয়ারিং সেলস টিম দ্রুত যোগাযোগ করবে।"
                  : "Send us your inquiry, BOQ, or technical question. Our engineering sales team responds within 4 business hours."}
              </p>

              {status === "success" ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-bold text-lg text-emerald-900">
                    {TRANSLATIONS.form.successTitle[locale]}
                  </h3>
                  <p className="text-sm text-emerald-800">
                    {TRANSLATIONS.form.successDesc[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="px-5 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder={TRANSLATIONS.form.fullName[locale]}
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-dark text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-brand-red"
                    />
                    <input
                      type="text"
                      required
                      placeholder={TRANSLATIONS.form.companyName[locale]}
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-dark text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      placeholder={TRANSLATIONS.form.email[locale]}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-dark text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-brand-red"
                    />
                    <input
                      type="tel"
                      required
                      placeholder={TRANSLATIONS.form.phone[locale]}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-dark text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <textarea
                    rows={5}
                    required
                    placeholder={TRANSLATIONS.form.message[locale]}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                  />

                  {status === "error" && (
                    <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-3 rounded-lg">
                      {errorMsg || TRANSLATIONS.form.errorFallback[locale]}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status === "submitting"
                        ? TRANSLATIONS.form.submitting[locale]
                        : TRANSLATIONS.contact.sendMessage[locale]}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
