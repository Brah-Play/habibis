"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaChevronDown, FaMinus, FaPlus, FaTrash, FaWhatsapp } from "react-icons/fa6";
import { useCart } from "../cart-context";
import { formatPrice, whatsappNumber } from "../order-data";

const money = (amount) => `CA$${amount.toFixed(2)}`;
const CUSTOMER_DETAILS_STORAGE_KEY = "hawas-gh-kitchen-customer-details-v1";
const emptyCustomerDetails = { name: "", phone: "", fulfilment: "Pickup", location: "", address: "", instructions: "" };

export default function CheckoutPage() {
  const {
    items,
    previousOrders,
    ready,
    count,
    subtotal,
    hasUnpricedItems,
    setQuantity,
    updateNotes,
    removeItem,
    removePreviousOrder,
    clearPreviousOrders,
    recordSentOrder,
  } = useCart();
  const [customerDetails, setCustomerDetails] = useState(emptyCustomerDetails);
  const [customerDetailsLoaded, setCustomerDetailsLoaded] = useState(false);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [whatsappFallbackUrl, setWhatsappFallbackUrl] = useState("");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const confirmationRef = useRef(null);
  const confirmationButtonRef = useRef(null);
  const sentOrders = previousOrders.filter((order) => order.status === "sent");

  const updateCustomerDetails = (field, value) => {
    setCustomerDetails((current) => ({ ...current, [field]: value }));
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOMER_DETAILS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setCustomerDetails({
            name: typeof parsed.name === "string" ? parsed.name : "",
            phone: typeof parsed.phone === "string" ? parsed.phone : "",
            fulfilment: parsed.fulfilment === "Delivery" ? "Delivery" : "Pickup",
            location: typeof parsed.location === "string" ? parsed.location : "",
            address: typeof parsed.address === "string" ? parsed.address : "",
            instructions: typeof parsed.instructions === "string" ? parsed.instructions : "",
          });
        }
      }
    } catch {
      // Ignore invalid or unavailable saved details and keep the form usable.
    } finally {
      setCustomerDetailsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!customerDetailsLoaded) return;
    try {
      window.localStorage.setItem(CUSTOMER_DETAILS_STORAGE_KEY, JSON.stringify(customerDetails));
    } catch {
      // Keep checkout usable when local storage is unavailable.
    }
  }, [customerDetails, customerDetailsLoaded]);

  useEffect(() => {
    if (!pendingOrder) return undefined;
    const bringConfirmationIntoView = () => {
      window.requestAnimationFrame(() => {
        confirmationRef.current?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "center",
        });
        confirmationButtonRef.current?.focus({ preventScroll: true });
      });
    };

    bringConfirmationIntoView();
    document.addEventListener("visibilitychange", bringConfirmationIntoView);
    window.addEventListener("pageshow", bringConfirmationIntoView);
    return () => {
      document.removeEventListener("visibilitychange", bringConfirmationIntoView);
      window.removeEventListener("pageshow", bringConfirmationIntoView);
    };
  }, [pendingOrder]);

  const submitOrder = (event) => {
    event.preventDefault();
    if (items.length === 0) return;

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const location = String(form.get("location") || "").trim();
    const address = String(form.get("address") || "").trim();
    const instructions = String(form.get("instructions") || "").trim();
    const lines = items.map((item) => {
      const linePrice = item.price == null ? "Price to confirm" : money(item.price * item.quantity);
      const note = item.notes?.trim() ? `\n   Request: ${item.notes.trim()}` : "";
      return `- ${item.quantity} x ${item.name} - ${linePrice}${note}`;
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
      ...(location ? [`Location: ${location}`] : []),
      `Fulfilment: ${customerDetails.fulfilment}`,
      ...(customerDetails.fulfilment === "Delivery" ? [`Delivery address: ${address}`] : []),
      ...(instructions ? [`Additional instructions: ${instructions}`] : []),
    ].join("\n");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setPendingOrder({
      customerName: name,
      fulfilment: customerDetails.fulfilment,
      items: items.map((item) => ({ ...item })),
    });
    setWhatsappFallbackUrl(whatsappUrl);
  };

  const confirmOrderSent = () => {
    recordSentOrder(pendingOrder || {});
    setPendingOrder(null);
    setWhatsappFallbackUrl("");
  };

  const deletePreviousOrder = (orderId) => {
    if (window.confirm("Delete this order from your saved history?")) {
      removePreviousOrder(orderId);
    }
  };

  const deleteAllPreviousOrders = () => {
    if (window.confirm("Delete all previous orders from your saved history?")) {
      clearPreviousOrders();
      setIsHistoryOpen(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-16 pt-28 text-slate-800 sm:px-8 md:px-10 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <Link href="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-[#a83d37] hover:underline"><FaArrowLeft aria-hidden="true" /> Back to menu</Link>
        <div className="mt-5 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Your order</p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-slate-900 sm:text-5xl">Review &amp; send</h1>
          <p className="mt-3 leading-7 text-slate-600">Review your items, add any preferences, and send your order to us on WhatsApp for confirmation.</p>
        </div>

        {!ready ? (
          <p className="mt-10 rounded-2xl bg-white p-6 text-slate-600">Loading your saved order...</p>
        ) : (
          <>
            {items.length === 0 ? (
              <section className="mt-8 rounded-3xl border border-orange-100 bg-white px-6 py-10 text-center shadow-sm">
                <p className="text-lg font-semibold text-slate-900">{previousOrders.length > 0 ? "Ready for another order?" : "Your current order is empty."}</p>
                <p className="mt-2 text-slate-600">Choose more food at any time. New items will appear in your current order, separate from previous requests.</p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/menu" className="rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white hover:bg-[#a83d37]">Browse menu</Link>
                  <Link href="/catering" className="rounded-full border border-orange-200 px-6 py-3 font-semibold text-slate-800 hover:border-[#c84e46]">Catering trays</Link>
                </div>
              </section>
            ) : (
              <>
                <div className="mt-10 mb-5">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a83d37]">Not sent yet</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">Current order</h2>
                </div>
                {pendingOrder && (
                  <div ref={confirmationRef} aria-live="polite" className="mb-6 rounded-3xl border border-[#f1b5a9] bg-[#fff0e5] p-6 shadow-lg ring-2 ring-[#c84e46]/10 sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">Step 2 · Confirm your order</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">Did you tap Send in WhatsApp?</p>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">Once you&apos;ve sent the message, confirm below. We&apos;ll save these items under Previous orders and leave any new items in your current cart.</p>
                    {whatsappFallbackUrl && <a href={whatsappFallbackUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-[#a83d37] underline underline-offset-2">WhatsApp didn&apos;t open? Reopen your order</a>}
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button ref={confirmationButtonRef} type="button" onClick={confirmOrderSent} className="inline-flex min-h-14 animate-pulse items-center justify-center rounded-full bg-[#c84e46] px-7 py-3 font-bold text-white shadow-lg shadow-[#c84e46]/25 transition hover:-translate-y-0.5 hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 motion-reduce:animate-none">
                        Yes, I sent it
                      </button>
                      <button type="button" onClick={() => { setPendingOrder(null); setWhatsappFallbackUrl(""); }} className="min-h-11 rounded-full border border-orange-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#c84e46]">Not sent yet</button>
                    </div>
                  </div>
                )}
                <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <section className="space-y-4" aria-label="Current order items">
                    {items.map((item) => (
                      <article key={item.id} className="rounded-3xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
                        <div className="flex gap-4">
                          <Image src={item.image} alt="" width={120} height={120} className="h-24 w-24 shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#a83d37]">{item.type === "catering" ? "Catering" : "Menu"}</p>
                                <h3 className="mt-1 font-bold text-slate-900">{item.name}</h3>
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
                      <p className="text-xs leading-5 text-slate-500">Your contact and delivery details are saved on this device for your next order.</p>
                      <label className="block text-sm font-semibold text-slate-700">Your name
                        <input required name="name" autoComplete="name" maxLength={100} value={customerDetails.name} onChange={(event) => updateCustomerDetails("name", event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 px-4 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                      </label>
                      <label className="block text-sm font-semibold text-slate-700">Phone number
                        <input required type="tel" name="phone" autoComplete="tel" maxLength={40} value={customerDetails.phone} onChange={(event) => updateCustomerDetails("phone", event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 px-4 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                      </label>
                      <label className="block text-sm font-semibold text-slate-700">Your location <span className="font-normal text-slate-500">(city or neighbourhood)</span>
                        <input name="location" autoComplete="address-level2" maxLength={120} value={customerDetails.location} onChange={(event) => updateCustomerDetails("location", event.target.value)} placeholder="e.g. Kitchener" className="mt-2 min-h-12 w-full rounded-xl border border-orange-200 px-4 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                      </label>
                      <fieldset>
                        <legend className="text-sm font-semibold text-slate-700">Pickup or delivery</legend>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {["Pickup", "Delivery"].map((option) => (
                            <label key={option} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${customerDetails.fulfilment === option ? "border-[#c84e46] bg-orange-50 text-[#a83d37]" : "border-orange-200 text-slate-700"}`}>
                              <input type="radio" name="fulfilment" value={option} checked={customerDetails.fulfilment === option} onChange={() => updateCustomerDetails("fulfilment", option)} className="accent-[#c84e46]" /> {option}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      {customerDetails.fulfilment === "Delivery" && (
                        <label className="block text-sm font-semibold text-slate-700">Delivery address
                          <textarea required name="address" autoComplete="street-address" rows={2} maxLength={250} value={customerDetails.address} onChange={(event) => updateCustomerDetails("address", event.target.value)} className="mt-2 w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                        </label>
                      )}
                      <label className="block text-sm font-semibold text-slate-700">Additional instructions <span className="font-normal text-slate-500">(optional)</span>
                        <textarea name="instructions" rows={3} maxLength={500} placeholder="Anything else we should know?" value={customerDetails.instructions} onChange={(event) => updateCustomerDetails("instructions", event.target.value)} className="mt-2 w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-[#c84e46] focus:ring-2 focus:ring-[#c84e46]/20" />
                      </label>
                      <p className="text-xs leading-5 text-slate-500">Prices are item subtotals only. Confirm the final total, availability, and any applicable delivery charges with us.</p>
                      <button type="submit" disabled={Boolean(pendingOrder)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-bold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
                        <FaWhatsapp aria-hidden="true" className="text-lg" /> {pendingOrder ? "WhatsApp handoff pending" : "Send order on WhatsApp"}
                      </button>
                    </form>
                  </aside>
                </div>
              </>
            )}

            {sentOrders.length > 0 && (
              <section className="mt-10" aria-labelledby="order-history-title">
                <button
                  type="button"
                  id="order-history-title"
                  aria-expanded={isHistoryOpen}
                  aria-controls="previous-orders-panel"
                  onClick={() => setIsHistoryOpen((open) => !open)}
                  className="flex min-h-16 w-full items-center justify-between rounded-2xl border border-orange-200 bg-white px-5 py-4 text-left shadow-sm transition hover:border-[#c84e46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"
                >
                  <span>
                    <span className="block text-lg font-bold text-slate-900">Previous orders</span>
                    <span className="mt-1 block text-sm text-slate-500">{sentOrders.length} {sentOrders.length === 1 ? "order sent" : "orders sent"}</span>
                  </span>
                  <FaChevronDown aria-hidden="true" className={`text-[#a83d37] transition-transform duration-200 ${isHistoryOpen ? "rotate-180" : ""}`} />
                </button>
                {isHistoryOpen && (
                  <div id="previous-orders-panel" className="mt-4">
                    <div className="mb-4 flex justify-end">
                      <button type="button" onClick={deleteAllPreviousOrders} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-[#a83d37] transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]">
                        <FaTrash aria-hidden="true" /> Delete all previous orders
                      </button>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-2">
                    {sentOrders.map((order) => (
                      <article key={order.id} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#a83d37]">Order sent</p>
                            <h3 className="mt-1 font-bold text-slate-900">{order.customerName ? `For ${order.customerName}` : "Your order"}</h3>
                            <p className="mt-1 text-sm text-slate-500">{new Date(order.createdAt).toLocaleString("en-CA", { dateStyle: "medium", timeStyle: "short" })}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#fff0df] px-3 py-1 text-xs font-semibold text-[#873a32]">Sent to WhatsApp</span>
                            <button type="button" onClick={() => deletePreviousOrder(order.id)} aria-label="Delete this previous order" title="Delete this order" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-400 transition hover:bg-red-50 hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"><FaTrash aria-hidden="true" /></button>
                          </div>
                        </div>
                        <ul className="mt-5 space-y-3 border-t border-orange-100 pt-4">
                          {order.items.map((item) => (
                            <li key={item.id} className="flex items-center gap-3">
                              <Image src={item.image} alt="" width={52} height={52} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
                              <span className="min-w-0 flex-1 text-sm font-medium text-slate-700">{item.quantity} x {item.name}</span>
                              <span className="shrink-0 text-sm font-semibold text-slate-600">{item.price == null ? "Price to confirm" : money(item.price * item.quantity)}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-orange-100 pt-4 text-sm">
                          <span className="text-slate-500">{order.fulfilment} · {order.count} {order.count === 1 ? "item" : "items"}</span>
                          <span className="font-bold text-slate-900">{order.hasUnpricedItems ? "Total to confirm" : `Items: ${money(order.subtotal)}`}</span>
                        </div>
                      </article>
                    ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
