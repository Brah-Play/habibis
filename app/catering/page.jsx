"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaCartPlus, FaEye, FaXmark } from "react-icons/fa6";
import { useCart } from "../cart-context";
import { cateringFoods, formatPrice, trayOptions, whatsappNumber } from "../order-data";
import ShareButton from "../components/ShareButton";

const getFoodTrayOptions = (food) => food.trayOptions ?? trayOptions;
const allDishesPriority = [
  "catering-jollof",
  "catering-waakye",
  "catering-tuo-zaafi",
  "catering-kenkey",
  "catering-banku",
  "catering-charcoal-grilled-kebabs",
  "catering-fried-rice",
  "catering-stir-fried-noodles",
  "catering-baked-chicken",
  "catering-stewed-chicken",
  "catering-stewed-turkey",
  "catering-lamb-chops",
  "catering-charcoal-grilled-chicken",
  "catering-barbecue-chicken-wings",
  "catering-peppered-eggs",
  "catering-fufu",
];

export default function CateringPage() {
  const { addItem, count } = useCart();
  const [activeCategory, setActiveCategory] = useState("All dishes");
  const [selectedSizes, setSelectedSizes] = useState(() => Object.fromEntries(cateringFoods.map((food) => [food.id, getFoodTrayOptions(food)[0].id])));
  const [openTrayId, setOpenTrayId] = useState(null);
  const [isTrayModalOpen, setIsTrayModalOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const trayDialogRef = useRef(null);
  const trayTriggerRefs = useRef({});
  const trayOptionRefs = useRef({});
  const trayContainerRefs = useRef({});
  const visibleFoods = activeCategory === "All dishes"
    ? [...cateringFoods].sort((a, b) => {
      const priority = new Map(allDishesPriority.map((id, index) => [id, index]));
      const aPriority = priority.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const bPriority = priority.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return aPriority - bPriority || cateringFoods.indexOf(a) - cateringFoods.indexOf(b);
    })
    : cateringFoods.filter((food) => food.category === activeCategory);

  useEffect(() => {
    if (!openTrayId) return;
    trayOptionRefs.current[openTrayId]?.[selectedSizes[openTrayId]]?.focus();
  }, [openTrayId, selectedSizes]);

  useEffect(() => {
    if (!openTrayId) return;
    const closeOnOutsideClick = (event) => {
      if (!trayContainerRefs.current[openTrayId]?.contains(event.target)) setOpenTrayId(null);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [openTrayId]);

  useEffect(() => {
    const dialog = trayDialogRef.current;
    if (!dialog) return;
    if (isTrayModalOpen && !dialog.open) dialog.showModal();
    else if (!isTrayModalOpen && dialog.open) dialog.close();
  }, [isTrayModalOpen]);

  const closeTrayMenu = (foodId, restoreFocus = false) => {
    setOpenTrayId(null);
    if (restoreFocus) window.requestAnimationFrame(() => trayTriggerRefs.current[foodId]?.focus());
  };

  const moveTrayFocus = (event, foodId, currentIndex) => {
    const food = cateringFoods.find((item) => item.id === foodId);
    const foodTrayOptions = food ? getFoodTrayOptions(food) : trayOptions;
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % foodTrayOptions.length;
    else if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + foodTrayOptions.length) % foodTrayOptions.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = foodTrayOptions.length - 1;
    else if (event.key === "Escape") {
      event.preventDefault();
      closeTrayMenu(foodId, true);
      return;
    } else return;

    event.preventDefault();
    trayOptionRefs.current[foodId]?.[foodTrayOptions[nextIndex].id]?.focus();
  };

  const addTray = (food) => {
    const tray = getFoodTrayOptions(food).find((option) => option.id === selectedSizes[food.id]);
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
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">We offer catering for weddings, parties, BBQs, corporate lunches and breakfasts, funerals, and other gatherings. Choose your dishes and tray sizes, then send your order to us on WhatsApp.</p>
            <p className="mt-3 inline-flex rounded-full bg-[#fff0df] px-4 py-2 text-sm font-semibold text-[#873a32]">Tray sizes and prices shown are from our current catering menu.</p>
          </div>
          <Link href="/checkout" className="inline-flex min-h-12 items-center justify-center gap-3 self-start rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 lg:self-auto">
            <FaCartPlus aria-hidden="true" /> View order <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-sm">{count}</span> <FaArrowRight aria-hidden="true" className="text-xs" />
          </Link>
        </div>
      </section>

      <section className="sticky top-[76px] z-30 border-y border-orange-100 bg-[#fffaf5]/95 px-5 py-4 backdrop-blur sm:px-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible" aria-label="Filter catering by category">
            {["All dishes", "Meats / Proteins"].map((category) => (
              <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] ${activeCategory === category ? "bg-[#c84e46] text-white" : "border border-orange-200 bg-white text-slate-700 hover:border-[#c84e46] hover:text-[#a83d37]"}`}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 pt-8 sm:px-8 md:px-10 md:pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 md:grid-cols-3">
          {visibleFoods.map((food) => {
            const foodTrayOptions = getFoodTrayOptions(food);
            const selectedTray = foodTrayOptions.find((tray) => tray.id === selectedSizes[food.id]) ?? foodTrayOptions[0];
            return (
              <article id={`catering-${food.id}`} key={food.id} className="group relative flex h-full scroll-mt-40 flex-col rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl bg-orange-50">
                  <Image src={food.image} alt={`${food.name}, a Ghanaian catering dish presented ready to serve`} width={900} height={600} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#a83d37] shadow-sm">{food.category ?? "Catering"}</span>
                  <ShareButton title={food.name} path={`/catering#catering-${food.id}`} className="absolute right-4 top-4 z-10" />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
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
                  <button
                    type="button"
                    onClick={() => setIsTrayModalOpen(true)}
                    className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-[#873a32] transition hover:border-[#c84e46] hover:bg-[#fffaf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"
                  >
                    <FaEye aria-hidden="true" /> View tray sizes
                  </button>
                  {!food.pricingPending && <div
                    ref={(element) => { trayContainerRefs.current[food.id] = element; }}
                    className="relative z-20 mt-5"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) closeTrayMenu(food.id);
                    }}
                  >
                    <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor={`tray-trigger-${food.id}`}>Choose a tray size</label>
                    <button
                      ref={(element) => { trayTriggerRefs.current[food.id] = element; }}
                      id={`tray-trigger-${food.id}`}
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={openTrayId === food.id}
                      aria-controls={`tray-options-${food.id}`}
                      onClick={() => setOpenTrayId((current) => current === food.id ? null : food.id)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                          event.preventDefault();
                          setOpenTrayId(food.id);
                        }
                      }}
                      className="flex min-h-12 w-full items-center justify-between rounded-xl border border-orange-200 bg-[#fffaf5] px-4 text-left text-sm font-medium text-slate-800 shadow-sm outline-none transition hover:border-[#c84e46] focus-visible:ring-2 focus-visible:ring-[#c84e46]/30"
                    >
                      <span>{selectedTray.name} <span className="font-bold text-[#a83d37]">· {formatPrice(selectedTray.price)}</span></span>
                      <span aria-hidden="true" className={`ml-3 text-xs text-[#a83d37] transition-transform ${openTrayId === food.id ? "rotate-180" : ""}`}>▼</span>
                    </button>
                    {openTrayId === food.id && (
                      <div
                        id={`tray-options-${food.id}`}
                        role="listbox"
                        aria-label={`Tray sizes for ${food.name}`}
                        className="absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-orange-100 bg-white p-2 shadow-xl shadow-[#78352f]/15"
                      >
                        {foodTrayOptions.map((tray, index) => {
                          const selected = selectedSizes[food.id] === tray.id;
                          return (
                            <button
                              key={tray.id}
                              ref={(element) => {
                                if (!trayOptionRefs.current[food.id]) trayOptionRefs.current[food.id] = {};
                                trayOptionRefs.current[food.id][tray.id] = element;
                              }}
                              type="button"
                              role="option"
                              aria-selected={selected}
                              tabIndex={selected ? 0 : -1}
                              onKeyDown={(event) => moveTrayFocus(event, food.id, index)}
                              onClick={() => {
                                setSelectedSizes((current) => ({ ...current, [food.id]: tray.id }));
                                closeTrayMenu(food.id, true);
                              }}
                              className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] ${selected ? "bg-[#fff0df] font-bold text-[#78352f]" : "text-slate-700 hover:bg-[#fffaf5]"}`}
                            >
                              <span>{tray.name}</span>
                              <span className="font-bold text-[#a83d37]">{formatPrice(tray.price)}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>}
                  {food.pricingPending ? (
                    <div className="mt-5 rounded-2xl border border-orange-100 bg-[#fffaf5] p-4">
                      <p className="text-sm font-semibold text-slate-800">Price and tray options coming soon</p>
                      <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I would like to ask about catering prices for ${food.name}.`)}`} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${food.name} catering prices on WhatsApp`} className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#c84e46] px-5 py-3 font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">Ask for a quote on WhatsApp</a>
                    </div>
                  ) : <>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-orange-100 pt-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Selected size</p>
                      <p className="mt-1 font-bold text-slate-900">{selectedTray.name}</p>
                    </div>
                    <p className="text-lg font-bold text-[#a83d37]">{formatPrice(selectedTray.price)}</p>
                  </div>
                  <button type="button" onClick={() => addTray(food)} className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                    <FaCartPlus aria-hidden="true" /> Add tray to order
                  </button>
                  </>}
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
      <dialog
        ref={trayDialogRef}
        aria-labelledby="tray-modal-title"
        onClose={() => setIsTrayModalOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="hide-scrollbar m-auto max-h-[90dvh] w-[min(94vw,960px)] max-w-none overflow-y-auto rounded-3xl border border-orange-100 bg-[#fffaf5] p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm"
      >
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">Catering guide</p>
              <h2 id="tray-modal-title" className="mt-2 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">Tray sizes &amp; examples</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">View the tray photos and compare the listed dimensions before choosing a size.</p>
            </div>
            <button type="button" autoFocus onClick={() => trayDialogRef.current?.close()} aria-label="Close tray size details" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-white text-slate-700 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]">
              <FaXmark aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <Image src="/t.jpg" alt="Catering tray example" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
            <Image src="/tray.jpg" alt="Catering tray size example" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
            <Image src="/tra.jpg" alt="Large catering tray size example" width={600} height={600} className="aspect-square w-full rounded-2xl object-cover" />
          </div>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-orange-100 bg-white p-4"><dt className="text-sm font-bold text-slate-900">Small tray</dt><dd className="mt-1 text-sm text-slate-600">12 3/4 × 6 7/8 in</dd></div>
            <div className="rounded-2xl border border-orange-100 bg-white p-4"><dt className="text-sm font-bold text-slate-900">Medium tray</dt><dd className="mt-1 text-sm text-slate-600">12 3/4 × 10 3/8 in</dd></div>
            <div className="rounded-2xl border border-orange-100 bg-white p-4"><dt className="text-sm font-bold text-slate-900">Large tray</dt><dd className="mt-1 text-sm text-slate-600">20 3/4 × 12 3/4 in</dd></div>
          </dl>
        </div>
      </dialog>
      {notice && <p role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl">{notice}</p>}
    </main>
  );
}
