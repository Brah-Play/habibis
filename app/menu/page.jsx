"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FaArrowRight, FaCartPlus, FaMagnifyingGlass } from "react-icons/fa6";
import { useCart } from "../cart-context";
import { categorySlug, formatPrice, getMenuItemPrice, menuItems } from "../order-data";
import ShareButton from "../components/ShareButton";

const menuCategories = [
  "Rice & mains",
  "Soups & stews",
  "Vegetarian dishes",
  "Summer grill",
  "Breakfast & snacks",
  "Snacks & sides",
  "Drinks",
];
const categories = ["All dishes", ...menuCategories];
const allDishesPriority = [
  "jollof-chicken",
  "assorted-waakye",
  "tuo-zaafi",
  "kenkey",
  "banku-tilapia",
  "banku-okro",
  "grilled-skewers",
  "beef-suya",
  "fried-rice",
  "fufu-chicken",
  "fufu-meat",
];

export default function MenuPage() {
  const { addItem, count } = useCart();
  const [activeCategory, setActiveCategory] = useState("All dishes");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const visibleItems = useMemo(() => menuItems.filter((item) => {
    const categoryMatch = activeCategory === "All dishes" || item.category === activeCategory;
    const queryMatch = item.name.toLowerCase().includes(query.trim().toLowerCase());
    return categoryMatch && queryMatch;
  }), [activeCategory, query]);

  const addToCart = (item, variant) => {
    const cartItem = variant
      ? { ...item, id: `${item.id}-${variant.id}`, name: `${item.name} — ${variant.name}` }
      : item;
    addItem({ ...cartItem, price: variant?.price ?? getMenuItemPrice(item), type: "menu" });
    setNotice(`${cartItem.name} added to your order`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  const allDishes = useMemo(() => {
    if (activeCategory !== "All dishes") return visibleItems;
    const priority = new Map(allDishesPriority.map((id, index) => [id, index]));
    return [...visibleItems].sort((a, b) => {
      const aPriority = priority.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const bPriority = priority.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return aPriority - bPriority || menuItems.indexOf(a) - menuItems.indexOf(b);
    });
  }, [activeCategory, visibleItems]);

  const groups = [{ category: activeCategory, items: allDishes }];

  return (
    <main className="min-h-screen bg-[#fffaf5] text-slate-800">
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-28 sm:px-8 md:px-10 md:pb-16 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
          <span className="absolute right-[10%] top-24 rotate-12 text-5xl opacity-[0.08]">🍲</span>
          <span className="absolute bottom-10 left-[7%] -rotate-12 text-5xl opacity-[0.08]">🌶️</span>
        </div>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">From our kitchen · Kitchener, Ontario</p>
            <h1 className="mt-3 font-serif text-5xl font-medium leading-tight text-slate-900 sm:text-6xl">The menu</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Explore Ghanaian favorites and add them to your order. Main dishes start from CA$15, while snacks and drinks start from CA$7.</p>
          </div>
          <Link href="/checkout" className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 lg:self-auto">
            <FaCartPlus aria-hidden="true" /> View order <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-sm">{count}</span> <FaArrowRight aria-hidden="true" className="text-xs" />
          </Link>
        </div>
      </section>

      <section className="sticky top-[76px] z-30 border-y border-orange-100 bg-[#fffaf5]/95 px-5 py-4 backdrop-blur sm:px-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] ${activeCategory === category ? "bg-[#c84e46] text-white" : "border border-orange-200 bg-white text-slate-700 hover:border-[#c84e46] hover:text-[#a83d37]"}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-10 pt-4 sm:px-8 md:px-10 md:pb-14 md:pt-5">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex justify-center">
            <label className="relative block w-full sm:max-w-sm">
              <span className="sr-only">Search menu</span>
              <FaMagnifyingGlass aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a dish" className="min-h-11 w-full rounded-full border border-orange-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
            </label>
          </div>
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">{activeCategory}</h2>
            <p className="text-sm text-slate-500">{visibleItems.length} {visibleItems.length === 1 ? "item" : "items"}</p>
          </div>
          {visibleItems.length ? (
            <div className="space-y-10">
              {groups.map((group) => <section key={group.category} aria-label={group.category}>
                <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
              {group.items.map((item) => (
                <article key={item.id} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[4/3] overflow-hidden bg-orange-50">
                    <Image src={item.image} alt={`${item.name}, a Ghanaian dish presented ready to serve`} width={800} height={600} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#a83d37] shadow-sm">{item.category}</span>
                    <ShareButton title={item.name} path={`/menu/${item.id}`} className="absolute right-4 top-4 z-10" />
                  </div>
                  <div className="flex min-h-[220px] flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-slate-900">{item.name}</h3>
                    <Link href={`/menu/${item.id}`} className="mt-1 w-fit text-xs font-semibold text-[#a83d37] underline-offset-2 hover:underline">View details</Link>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                    {item.servedWith?.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#a83d37]">Served with</p>
                        <ul className="mt-1.5 flex flex-wrap gap-1.5">
                          {item.servedWith.map((side) => <li key={side} className="rounded-full bg-[#fff0df] px-2.5 py-1 text-xs text-[#78352f]">{side}</li>)}
                        </ul>
                      </div>
                    )}
                    {item.variants?.length ? (
                      <div className="mt-auto space-y-2 pt-5">
                        {item.variants.map((variant) => (
                          <div key={variant.id} className="flex items-center justify-between gap-3 border-t border-orange-100 pt-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-800">{variant.name}</p>
                              <p className="mt-0.5 text-sm font-bold text-[#a83d37]">{formatPrice(variant.price)}</p>
                            </div>
                            <button type="button" onClick={() => addToCart(item, variant)} aria-label={`Add ${variant.name} of ${item.name} to your order`} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-[#c84e46] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaCartPlus aria-hidden="true" /> Add</button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                        <p className="text-sm font-bold text-[#a83d37]">{item.servingSize && <span>{item.servingSize} · </span>}{formatPrice(getMenuItemPrice(item))}</p>
                        <button type="button" onClick={() => addToCart(item)} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#c84e46] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaCartPlus aria-hidden="true" /> Add</button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
                </div>
              </section>)}
            </div>
          ) : (
            <div className="rounded-3xl border border-orange-100 bg-white px-6 py-14 text-center text-slate-600">No dishes match that search. Try another name or category.</div>
          )}
          <p className="mt-8 rounded-2xl bg-[#fff0df] p-5 text-sm leading-6 text-[#78352f]">Item prices and availability are confirmed directly with Hawa&apos;s GH Kitchen before your order is finalized.</p>
          <nav aria-label="Menu categories" className="mt-8 flex flex-wrap gap-2">
            {menuCategories.map((category) => <Link key={category} href={`/menu/category/${categorySlug(category)}`} className="rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-[#873a32] hover:border-[#c84e46]">{category}</Link>)}
          </nav>
        </div>
      </section>
      {notice && <p role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">{notice}</p>}
    </main>
  );
}
