"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaArrowRight, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { cateringFoods, categorySlug, menuItems } from "../order-data";

const pages = [
  { title: "Home", href: "/", type: "Page", text: "Welcome Ghanaian food favourites Kitchener Waterloo Canada hours location featured chef" },
  { title: "Meet the chef", href: "/about", type: "Page", text: "About Dr Hawa story Ghana cooking halal ingredients kitchen" },
  { title: "Menu", href: "/menu", type: "Page", text: "Browse food dishes Ghanaian favourites order meals prices" },
  { title: "Catering", href: "/catering", type: "Page", text: "Catering trays parties weddings gatherings events group orders" },
  { title: "Gallery", href: "/gallery", type: "Page", text: "Photos videos food menus flyers documents social media" },
  { title: "Contact", href: "/contact", type: "Page", text: "Contact address location phone call email WhatsApp hours" },
  { title: "My order", href: "/checkout", type: "Page", text: "Cart checkout order items delivery pickup WhatsApp" },
];

const searchIndex = [
  ...pages,
  ...menuItems.map((item) => ({
    title: item.name,
    href: `/menu/${item.id}`,
    type: "Menu",
    text: `${item.name} ${item.category} ${item.description} ${(item.servedWith ?? []).join(" ")} ${(item.variants ?? []).map((variant) => variant.name).join(" ")}`,
  })),
  ...[...new Map(cateringFoods.map((food) => [food.id, food])).values()].map((food) => ({
    title: food.name,
    href: `/catering#catering-${food.id}`,
    type: "Catering",
    text: `${food.name} ${food.category ?? "catering tray"} ${food.description} ${(food.servedWith ?? []).join(" ")} ${(food.trayOptions ?? []).map((option) => option.name).join(" ")}`,
  })),
  ...[...new Set(menuItems.map((item) => item.category))].map((category) => ({
    title: category,
    href: `/menu/category/${categorySlug(category)}`,
    type: "Category",
    text: `${category} menu dishes` ,
  })),
];

const normalise = (value) => value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onShortcut);
    return () => document.removeEventListener("keydown", onShortcut);
  }, []);

  const results = useMemo(() => {
    const terms = normalise(query.trim()).split(/\s+/).filter(Boolean);
    if (!terms.length) return pages;
    return searchIndex
      .map((entry, index) => {
        const title = normalise(entry.title);
        const text = normalise(`${entry.title} ${entry.text}`);
        if (!terms.every((term) => text.includes(term))) return null;
        const score = terms.reduce((total, term) => total + (title.startsWith(term) ? 4 : title.includes(term) ? 2 : 0), 0);
        return { ...entry, score, index };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, 9);
  }, [query]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the website"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full border border-orange-200 bg-white text-slate-700 transition hover:border-[#c84e46] hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] lg:w-auto lg:px-4"
      >
        <FaMagnifyingGlass aria-hidden="true" />
        <span className="hidden text-sm font-semibold lg:inline">Search</span>
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-start justify-center overflow-y-auto bg-slate-950/55 px-4 pb-8 pt-[max(5rem,12vh)] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="global-search-title" className="w-full max-w-2xl overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf5] shadow-2xl">
            <h2 id="global-search-title" className="sr-only">Search Hawa&apos;s GH Kitchen</h2>
            <div className="flex items-center gap-3 border-b border-orange-100 bg-white px-5">
              <FaMagnifyingGlass aria-hidden="true" className="shrink-0 text-[#a83d37]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search dishes, catering, or pages…"
                aria-label="Search pages, menu dishes, and catering"
                aria-controls="global-search-results"
                className="min-h-16 min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400 sm:text-lg"
              />
              <button type="button" onClick={close} aria-label="Close search" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-orange-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaXmark aria-hidden="true" /></button>
            </div>
            <div className="flex items-center justify-between px-5 pb-2 pt-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
              <span>{query.trim() ? "Search results" : "Quick links"}</span>
              {query.trim() && <span>{results.length} found</span>}
            </div>
            <ul id="global-search-results" className="max-h-[min(60vh,480px)] overflow-y-auto px-3 pb-3" aria-live="polite">
              {results.map((result, index) => (
                <li key={`${result.type}-${result.href}-${result.title}-${index}`}>
                  <Link href={result.href} onClick={close} className="group flex min-h-14 items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-white focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c84e46]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0df] text-[#a83d37]"><FaMagnifyingGlass aria-hidden="true" className="text-sm" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-slate-900">{result.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{result.type}</span>
                    </span>
                    <FaArrowRight aria-hidden="true" className="mr-1 shrink-0 text-sm text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#a83d37]" />
                  </Link>
                </li>
              ))}
              {results.length === 0 && <li className="px-4 py-10 text-center"><p className="font-semibold text-slate-800">No matching pages or dishes</p><p className="mt-1 text-sm text-slate-500">Try another dish name or a shorter search.</p></li>}
            </ul>
            <div className="flex items-center justify-between border-t border-orange-100 px-5 py-3 text-xs text-slate-500">
              <span>Search this website</span>
              <span>Press <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-semibold text-slate-600">Esc</kbd> to close</span>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
