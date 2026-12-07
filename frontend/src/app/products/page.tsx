"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  FileDown,
  PlusCircle,
  Check,
  RotateCcw,
  Filter,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/data/products";
import { downloadProductDatasheet } from "@/utils/datasheet";
import { CategoryIcon } from "@/components/CategoryIcon";
import { FadeUp, InteractiveCard, StaggerGrid } from "@/components/MotionPrimitives";

function ProductsCatalogInner() {
  const { locale, addQuoteItem, isInQuote } = useApp();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === "all" || product.categoryId === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;

      const haystack = [
        product.sku,
        product.name.en,
        product.name.bn,
        product.description.en,
        product.description.bn,
        ...product.standards,
        ...product.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  return (
    <div className="bg-slate-50 dark:bg-brand-dark min-h-screen">
      {/* Page Header */}
      <section className="bg-brand-dark text-white border-b-4 border-brand-red">
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            {TRANSLATIONS.products.pageTitle[locale]}
          </h1>
          <p className="text-slate-300 mt-2 max-w-3xl text-sm sm:text-base">
            {TRANSLATIONS.products.pageSubtitle[locale]}
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-2xl relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={TRANSLATIONS.products.searchPlaceholder[locale]}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
          </div>
        </FadeUp>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Category Filter Sidebar (horizontal scroll on mobile/tablet, vertical sticky on laptop/desktop) */}
          <aside className="lg:w-72 shrink-0">
            <div className="bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:p-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 pb-2.5 lg:pb-3 border-b border-slate-100 dark:border-slate-800">
                <Filter className="w-4 h-4 text-brand-red" />
                <span>10 Product Categories</span>
              </div>
              <div className="mt-3 flex lg:flex-col gap-1.5 lg:gap-1 overflow-x-auto lg:overflow-visible pb-1.5 lg:pb-0">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`shrink-0 lg:shrink lg:w-full text-left px-3 py-2 lg:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    selectedCategory === "all"
                      ? "bg-brand-red text-white"
                      : "text-slate-700 dark:text-slate-200 bg-slate-50 lg:bg-transparent dark:bg-brand-dark lg:dark:bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="whitespace-nowrap lg:whitespace-normal">{TRANSLATIONS.products.allCategories[locale]}</span>
                  <span className="text-xs opacity-80">{PRODUCTS.length}</span>
                </button>

                {PRODUCT_CATEGORIES.map((cat) => {
                  const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`shrink-0 lg:shrink lg:w-full text-left px-3 py-2 lg:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? "bg-brand-red text-white"
                          : "text-slate-700 dark:text-slate-200 bg-slate-50 lg:bg-transparent dark:bg-brand-dark lg:dark:bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="flex items-center gap-2 whitespace-nowrap lg:whitespace-normal lg:truncate">
                        <CategoryIcon
                          name={cat.iconName}
                          className={`w-4 h-4 shrink-0 ${
                            active ? "text-white" : "text-brand-red"
                          }`}
                        />
                        <span className="lg:truncate">{cat.name[locale]}</span>
                      </span>
                      <span className="text-xs opacity-80 shrink-0">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activeCategoryObj
                    ? activeCategoryObj.name[locale]
                    : TRANSLATIONS.products.allCategories[locale]}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {TRANSLATIONS.products.showingCount[locale]}{" "}
                  <span className="font-bold text-slate-800 dark:text-slate-200">{filteredProducts.length}</span>{" "}
                  {TRANSLATIONS.products.itemsLabel[locale]}
                </p>
              </div>

              {(selectedCategory !== "all" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-charcoal text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{TRANSLATIONS.products.resetFilters[locale]}</span>
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                <p className="text-slate-700 dark:text-slate-200 font-semibold">
                  {TRANSLATIONS.products.noResults[locale]}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-lg bg-brand-red text-white text-sm font-semibold cursor-pointer"
                >
                  {TRANSLATIONS.products.resetFilters[locale]}
                </button>
              </div>
            ) : (
              <StaggerGrid
                key={selectedCategory}
                immediate
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {filteredProducts.map((product) => {
                  const category = PRODUCT_CATEGORIES.find(
                    (c) => c.id === product.categoryId
                  );
                  const added = isInQuote(product.id);

                  return (
                    <InteractiveCard
                      key={product.id}
                      className="group bg-white dark:bg-brand-charcoal rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                          <img
                            src={product.image || `/images/products/${product.id}.jpg`}
                            alt={product.name[locale]}
                            className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                          />
                        </div>
                        <div className="p-6 pb-0">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-brand-dark px-2.5 py-1 rounded">
                              {product.sku}
                            </span>
                            <span className="text-xs font-semibold text-brand-red bg-brand-red-light dark:bg-brand-red/15 px-2.5 py-1 rounded">
                              {category?.name[locale]}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                            {product.name[locale]}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                            {product.description[locale]}
                          </p>

                          {/* Standards */}
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {product.standards.map((std) => (
                              <span
                                key={std}
                                className="text-[11px] font-semibold px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-brand-dark"
                              >
                                {std}
                              </span>
                            ))}
                          </div>

                          {/* Specs */}
                          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                              {TRANSLATIONS.products.specs[locale]}
                            </p>
                            <dl className="space-y-1.5">
                              {product.specs.map((spec) => (
                                <div
                                  key={spec.label}
                                  className="flex items-center justify-between text-xs gap-2"
                                >
                                  <dt className="text-slate-500 dark:text-slate-400">{spec.label}</dt>
                                  <dd className="font-semibold text-slate-800 dark:text-slate-200 text-right">
                                    {spec.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="m-5 sm:m-6 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => downloadProductDatasheet(product)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-brand-dark hover:border-brand-red hover:bg-brand-red-light dark:hover:bg-brand-red/15 hover:text-brand-red text-slate-800 dark:text-slate-200 text-xs font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                        >
                          <FileDown className="w-4 h-4 text-brand-red" />
                          <span>{TRANSLATIONS.products.downloadDatasheet[locale]}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            addQuoteItem({
                              id: product.id,
                              sku: product.sku,
                              type: "product",
                              nameEn: product.name.en,
                              nameBn: product.name.bn,
                              category: category?.name.en || "Product",
                            })
                          }
                          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                            added
                              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                              : "bg-brand-red hover:bg-brand-red-dark text-white"
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>{TRANSLATIONS.products.addedToQuote[locale]}</span>
                            </>
                          ) : (
                            <>
                              <PlusCircle className="w-4 h-4" />
                              <span>{TRANSLATIONS.products.addToQuote[locale]}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </InteractiveCard>
                  );
                })}
              </StaggerGrid>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-slate-500 text-sm">
          Loading catalog...
        </div>
      }
    >
      <ProductsCatalogInner />
    </Suspense>
  );
}
