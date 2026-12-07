"use client";

import React, { useState } from "react";
import { X, Trash2, Plus, Minus, Send, CheckCircle2, ShoppingBag } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_INFO } from "@/data/site";
import { TRANSLATIONS } from "@/data/translations";

export function QuoteDrawer() {
  const {
    locale,
    quoteItems,
    isQuoteOpen,
    setQuoteOpen,
    updateQuantity,
    removeQuoteItem,
    clearQuote,
  } = useApp();

  const [form, setForm] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    location: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isQuoteOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteItems.length === 0) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch(`${SITE_INFO.apiBaseUrl}/api/rfq`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          locale,
          items: quoteItems.map((item) => ({
            sku: item.sku,
            type: item.type,
            name: item.nameEn,
            category: item.category,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to send RFQ");
      }

      setStatus("success");
      clearQuote();
      setForm({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        location: "",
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
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setQuoteOpen(false)}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-lg bg-white dark:bg-brand-charcoal h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-brand-dark text-white flex items-center justify-between border-b-2 border-brand-red">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-brand-red" />
            <h2 className="font-bold text-lg">
              {TRANSLATIONS.quote.drawerTitle[locale]} ({quoteItems.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setQuoteOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Quote Drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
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
                  setQuoteOpen(false);
                }}
                className="mt-2 px-5 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 cursor-pointer"
              >
                OK
              </button>
            </div>
          ) : quoteItems.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <ShoppingBag className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
              <h3 className="font-bold text-slate-800 dark:text-slate-100">
                {TRANSLATIONS.quote.emptyTitle[locale]}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                {TRANSLATIONS.quote.emptyDesc[locale]}
              </p>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Selected Items
                  </span>
                  <button
                    type="button"
                    onClick={clearQuote}
                    className="text-xs font-semibold text-brand-red hover:underline cursor-pointer"
                  >
                    {TRANSLATIONS.quote.clearAll[locale]}
                  </button>
                </div>

                {quoteItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-slate-500">
                        {item.sku} • {item.category}
                      </span>
                      <p className="text-sm font-semibold text-slate-900 leading-snug">
                        {locale === "bn" ? item.nameBn : item.nameEn}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded border border-slate-300 bg-white flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded border border-slate-300 bg-white flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeQuoteItem(item.id)}
                        className="ml-1 p-1.5 text-slate-400 hover:text-brand-red cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* RFQ Submission Form */}
              <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-slate-200">
                <h3 className="font-bold text-sm text-slate-900">
                  {TRANSLATIONS.quote.submitRfq[locale]}
                </h3>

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

                <input
                  type="text"
                  placeholder={TRANSLATIONS.form.location[locale]}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-red"
                />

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
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {status === "submitting"
                      ? TRANSLATIONS.form.submitting[locale]
                      : TRANSLATIONS.quote.submitRfq[locale]}
                  </span>
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
