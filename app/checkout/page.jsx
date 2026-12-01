"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaArrowLeft, FaMinus, FaPlus, FaTrash, FaWhatsapp } from "react-icons/fa6";
import { useCart } from "../cart-context";
import { formatPrice, whatsappNumber } from "../order-data";

const money = (amount) => `CA$${amount.toFixed(2)}`;

export default function CheckoutPage() {
  const { items, ready, count, subtotal, hasUnpricedItems, setQuantity, updateNotes, removeItem } = useCart();
  const [fulfilment, setFulfilment] = useState("Pickup");
  const [sent, setSent] = useState(false);

  const submitOrder = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const address = String(form.get("address") || "").trim();
    const instructions = String(form.get("instructions") || "").trim();
    const lines = items.map((item) => {
      const linePrice = item.price == null ? "Price to confirm" : money(item.price * item.quantity);
      const note = item.notes?.trim() ? `\n   Request: ${item.notes.trim()}` : "";
      return `• ${item.quantity} × ${item.name} — ${linePrice}${note}`;
    });
    const totalLine = hasUnpricedItems
      ? `Known item subtotal: ${money(subtotal)}\nSome menu prices are not listed; please confirm the final total.`
      : `Item subtotal: ${money(subtotal)}\nPlease confirm the final total and any applicable delivery charges.`;
    const message = [
      "Hello Hawa's GH Kitchen, I'd like to place an order:",
      "",
      ...lines,
      "",
      totalLine,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Fulfilment: ${fulfilment}`,
      ...(fulfilment === "Delivery" ? [`Delivery address: ${address}`] : []),
      ...(instructions ? [`Additional instructions: ${instructions}`] : []),
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-16 pt-28 text-slate-800 sm:px-8 md:px-10 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <Link href="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-[#a83d37] hover:underline"><FaArrowLeft aria-hidden="true" /> Back to menu</Link>
        <div className="mt-5 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Your order</p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-slate-900 sm:text-5xl">Review & send</h1>
          <p className="mt-3 leading-7 text-slate-600">Review your items, add any preferences, and send your order to us on WhatsApp for confirmation.</p>
        </div>

        {!ready ? (
          <p className="mt-10 rounded-2xl bg-white p-6 text-slate-600">Loading your saved order…</p>
        ) : items.length === 0 ? (
          <section className="mt-10 rounded-3xl border border-orange-100 bg-white px-6 py-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-slate-900">Your order is empty.</p>
            <p className="mt-2 text-slate-600">Browse the menu or choose catering trays to get started.</p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/menu" className="rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white hover:bg-[#a83d37]">Browse menu</Link>
              <Link href="/catering" className="rounded-full border border-orange-200 px-6 py-3 font-semibold text-slate-800 hover:border-[#c84e46]">Catering trays</Link>
            </div>
          </section>
        ) : (
          <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <section className="space-y-4" aria-label="Order items">
              {items.map((item) => (
                <article key={item.id} className="rounded-3xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex gap-4">
                    <Image src={item.image} alt="" width={120} height={120} className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#a83d37]">{item.type === "catering" ? "Catering" : "Menu"}</p>
                          <h2 className="mt-1 font-bold text-slate-900">{item.name}</h2>
                          <p className="mt-1 text-sm font-semibold text-slate-600">{formatPrice(item.price)}{item.price != null ? " each" : ""}</p>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaTrash aria-hidden="true" /></button>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 text-slate-700 hover:bg-orange-50"><FaMinus aria-hidden="true" className="text-xs" /></button>
                        <span aria-live="polite" className="min-w-7 text-center font-semibold">{item.quantity}</span>
                        <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name} quantity`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-orange-200 text-slate-700 hover:bg-orange-50"><FaPlus aria-hidden="true" className="text-xs" /></button>
                        <span className="ml-auto font-bold text-slate-900">{item.price == null ? "Price to confirm" : money(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                  <label className="mt-4 block text-sm font-medium text-slate-700">
                    Special request or preference <span className="font-normal text-slate-500">(optional)</span>
                    <textarea value={item.notes || ""} onChange={(event) => updateNotes(item.id, event.target.value)} rows={2} maxLength={240} placeholder="Add a note for this item" className="mt-2 w-full resize-y rounded-xl border border-orange-200 bg-[#fffaf5] px-4 py-3 text-sm outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                  </label>
                </article>
              ))}
            </section>

            <aside className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-slate-900">Order details</h2>
              <div className="mt-4 space-y-2 border-b border-orange-100 pb-4 text-sm">
                <p className="flex justify-between gap-3 text-slate-600"><span>Items</span><span>{count}</span></p>
                <p className="flex justify-between gap-3 font-semibold text-slate-900"><span>{hasUnpricedItems ? "Known subtotal" : "Subtotal"}</span><span>{money(subtotal)}</span></p>
                <p className="flex justify-between gap-3 border-t border-orange-100 pt-3 text-base font-bold text-slate-900"><span>Estimated total</span><span>{hasUnpricedItems ? "To confirm" : money(subtotal)}</span></p>
              </div>
              {hasUnpricedItems && <p className="mt-4 rounded-xl bg-[#fff0df] p-3 text-sm leading-6 text-[#78352f]">Some menu prices need confirmation. Hawa&apos;s GH Kitchen will confirm your final total on WhatsApp.</p>}
              <form onSubmit={submitOrder} className="mt-5 space-y-4">
                <label className="block text-sm font-semibold text-slate-700">Your name
                  <input required name="name" autoComplete="name" maxLength={100} className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 px-4 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                </label>
                <label className="block text-sm font-semibold text-slate-700">Phone number
                  <input required type="tel" name="phone" autoComplete="tel" maxLength={40} className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 px-4 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                </label>
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-700">Pickup or delivery</legend>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {["Pickup", "Delivery"].map((option) => (
                      <label key={option} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${fulfilment === option ? "border-[#c84e46] bg-orange-50 text-[#a83d37]" : "border-orange-200 text-slate-700"}`}>
                        <input type="radio" name="fulfilment" value={option} checked={fulfilment === option} onChange={() => setFulfilment(option)} className="accent-[#c84e46]" /> {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
                {fulfilment === "Delivery" && (
                  <label className="block text-sm font-semibold text-slate-700">Delivery address
                    <textarea required name="address" autoComplete="street-address" rows={2} maxLength={250} className="mt-2 w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                  </label>
                )}
                <label className="block text-sm font-semibold text-slate-700">Additional instructions <span className="font-normal text-slate-500">(optional)</span>
                  <textarea name="instructions" rows={3} maxLength={500} placeholder="Anything else we should know?" className="mt-2 w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                </label>
                <p className="text-xs leading-5 text-slate-500">Prices are item subtotals only. Confirm the final total, availability, and any applicable delivery charges with us.</p>
                <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-bold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                  <FaWhatsapp aria-hidden="true" className="text-lg" /> Send order on WhatsApp
                </button>
                {sent && <p role="status" className="text-sm leading-6 text-slate-600">WhatsApp should open with your order ready to send. Review it there and tap send to confirm with the kitchen.</p>}
              </form>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
