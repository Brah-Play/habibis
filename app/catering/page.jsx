"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaArrowRight, FaCartPlus } from "react-icons/fa6";
import { useCart } from "../cart-context";
import { cateringFoods, formatPrice, trayOptions } from "../order-data";

export default function CateringPage() {
  const { addItem, count } = useCart();
  const [selectedSizes, setSelectedSizes] = useState(() => Object.fromEntries(cateringFoods.map((food) => [food.id, trayOptions[0].id])));
  const [notice, setNotice] = useState("");

  const addTray = (food) => {
    const tray = trayOptions.find((option) => option.id === selectedSizes[food.id]);
    if (!tray) return;
    addItem({
      id: `${food.id}-${tray.id}`,
      name: `${food.name} — ${tray.name}`,
      image: food.image,
      price: tray.price,
      type: "catering",
      category: "Catering tray",
      notes: "",
    });
    setNotice(`${food.name} ${tray.name.toLowerCase()} added to your order`);
    window.setTimeout(() => setNotice(""), 2200);
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] text-slate-800">
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-28 sm:px-8 md:px-10 md:pb-16 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
          <span className="absolute right-[8%] top-24 rotate-12 text-5xl opacity-[0.08]">🍛</span>
          <span className="absolute bottom-8 left-[7%] -rotate-12 text-5xl opacity-[0.08]">🥘</span>
        </div>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Gather around · Kitchener, Ontario</p>
            <h1 className="mt-3 font-serif text-5xl font-medium leading-tight text-slate-900 sm:text-6xl">Catering, made easy.</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">Choose a dish and tray size, build your order, then send the details to us on WhatsApp to confirm.</p>
            <p className="mt-3 inline-flex rounded-full bg-[#fff0df] px-4 py-2 text-sm font-semibold text-[#873a32]">Tray sizes and prices shown are from our current catering menu.</p>
          </div>
          <Link href="/checkout" className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 lg:self-auto">
            <FaCartPlus aria-hidden="true" /> View order <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-sm">{count}</span> <FaArrowRight aria-hidden="true" className="text-xs" />
          </Link>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 md:px-10 md:pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 md:grid-cols-3">
          {cateringFoods.map((food) => {
            const selectedTray = trayOptions.find((tray) => tray.id === selectedSizes[food.id]) ?? trayOptions[0];
            return (
              <article key={food.id} className="group overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
                  <Image src={food.image} alt={food.name} width={900} height={600} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#a83d37] shadow-sm">Catering</span>
                </div>
                <div className="p-5 sm:p-6">
                  <h2 className="text-xl font-bold text-slate-900">{food.name}</h2>
                  {food.description && <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{food.description}</p>}
                  {food.servedWith?.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#a83d37]">Served with</p>
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {food.servedWith.map((side) => <li key={side} className="rounded-full bg-[#fff0df] px-2.5 py-1 text-xs text-[#78352f]">{side}</li>)}
                      </ul>
                    </div>
                  )}
                  <label className="mt-5 block text-sm font-semibold text-slate-700" htmlFor={`tray-${food.id}`}>Choose a tray size</label>
                  <select id={`tray-${food.id}`} value={selectedSizes[food.id]} onChange={(event) => setSelectedSizes((current) => ({ ...current, [food.id]: event.target.value }))} className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 bg-[#fffaf5] px-4 text-sm font-medium text-slate-800 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20">
                    {trayOptions.map((tray) => <option key={tray.id} value={tray.id}>{tray.name} — {formatPrice(tray.price)}</option>)}
                  </select>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-orange-100 pt-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Selected size</p>
                      <p className="mt-1 font-bold text-slate-900">{selectedTray.name}</p>
                    </div>
                    <p className="text-lg font-bold text-[#a83d37]">{formatPrice(selectedTray.price)}</p>
                  </div>
                  <button type="button" onClick={() => addTray(food)} className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                    <FaCartPlus aria-hidden="true" /> Add tray to order
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Planning portions?</p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-slate-900 sm:text-4xl">Choose the size for your gathering.</h2>
            <p className="mt-4 leading-7 text-slate-600">Tray dimensions listed on our site:</p>
            <dl className="mt-5 space-y-3 text-sm text-slate-700">
              <div className="flex justify-between gap-4 border-b border-orange-100 pb-3"><dt className="font-semibold">Small</dt><dd>12 3/4 × 6 7/8 in</dd></div>
              <div className="flex justify-between gap-4 border-b border-orange-100 pb-3"><dt className="font-semibold">Medium</dt><dd>12 3/4 × 10 3/8 in</dd></div>
              <div className="flex justify-between gap-4"><dt className="font-semibold">Large</dt><dd>20 3/4 × 12 3/4 in</dd></div>
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Image src="/t.jpg" alt="Catering tray" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
            <Image src="/tray.jpg" alt="Catering tray size example" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
            <Image src="/tra.jpg" alt="Large catering tray size example" width={600} height={600} className="col-span-2 aspect-[2/1] w-full rounded-2xl object-cover sm:col-span-1 sm:aspect-square" />
          </div>
        </div>
      </section>
      {notice && <p role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">{notice}</p>}
    </main>
  );
}
