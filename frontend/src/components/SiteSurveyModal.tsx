"use client";

import React, { useEffect, useState } from "react";
import { X, CalendarCheck2, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_INFO } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";
import { TECHNICAL_SERVICES } from "@/data/services";

export function SiteSurveyModal() {
  const { locale, isSurveyOpen, setSurveyOpen, preselectedService } = useApp();
  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    location: "",
    preferredDate: "",
    serviceInterest: preselectedService || TECHNICAL_SERVICES[0].name.en,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, serviceInterest: preselectedService }));
    }
  }, [preselectedService]);

  if (!isSurveyOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(`${SITE_INFO.apiBaseUrl}/api/site-survey`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to book site survey");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : TRANSLATIONS.form.errorFallback[locale]
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setSurveyOpen(false)}
      />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-brand-charcoal rounded-2xl shadow-2xl">
        <div className="px-6 py-4 bg-brand-dark text-white flex items-center justify-between border-b-2 border-brand-red">
          <div className="flex items-center gap-2">
            <CalendarCheck2 className="w-5 h-5 text-brand-red" />
            <h2 className="font-bold text-base sm:text-lg">
              {TRANSLATIONS.services.surveyModalTitle[locale]}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSurveyOpen(false)}
            className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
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
                onClick={() => {
                  setStatus("idle");
                  setSurveyOpen(false);
                }}
                className="px-5 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {TRANSLATIONS.services.surveyModalDesc[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder={TRANSLATIONS.form.fullName[locale]}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  type="text"
                  required
                  placeholder={TRANSLATIONS.form.companyName[locale]}
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder={TRANSLATIONS.form.email[locale]}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  type="tel"
                  required
                  placeholder={TRANSLATIONS.form.phone[locale]}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder={TRANSLATIONS.form.location[locale]}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />
              </div>

              <select
                value={form.serviceInterest}
                onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-brand-red"
              >
                {TECHNICAL_SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.name.en}>
                    {svc.name[locale]}
                  </option>
                ))}
              </select>

              <textarea
                rows={3}
                placeholder={TRANSLATIONS.form.message[locale]}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
              />

              {status === "error" && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-2.5 rounded-lg">
                  {errorMsg || TRANSLATIONS.form.errorFallback[locale]}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3 rounded-lg bg-brand-red hover:bg-brand-red-dark text-white font-bold text-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {status === "submitting"
                  ? TRANSLATIONS.form.submitting[locale]
                  : TRANSLATIONS.services.bookSurvey[locale]}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
