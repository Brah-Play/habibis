"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBars, FaCartShopping, FaWhatsapp, FaXmark } from "react-icons/fa6";
import { useCart } from "../cart-context";
import GlobalSearch from "./GlobalSearch";

const links = [
  { label: "Home", href: "/" },
  { label: "Meet the chef", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const isActivePath = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${isScrolled ? "bg-white/95 shadow-md backdrop-blur-md" : "bg-white"}`}>
      <div className="relative z-20 mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2" aria-label="Hawa's GH Kitchen home">
          <Image src="/lgo.png" width={48} height={48} alt="" priority className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-orange-100" />
          <span aria-label="Halal food" title="Halal food" className="flex shrink-0 flex-col items-center justify-center rounded-full text-[#78352f]">
            <span lang="ar" dir="rtl" className="text-[11px] font-black leading-none">حلال</span>
            <span className="mt-0.5 text-[7px] font-extrabold leading-none tracking-[0.1em]">HALAL</span>
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold leading-tight tracking-tight text-slate-900 sm:text-lg">Hawa&apos;s GH Kitchen</span>
            <span className="hidden text-xs font-medium tracking-wide text-slate-500 sm:block">Ghanaian cooking in Kitchener</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, href }) => {
            const active = isActivePath(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] ${active ? "bg-orange-50 text-[#a83d37]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/checkout" aria-label={`View order, ${count} ${count === 1 ? "item" : "items"}`} className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-200 text-slate-700 transition hover:border-[#c84e46] hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]">
            <FaCartShopping aria-hidden="true" className="text-lg" />
            {count > 0 && <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#c84e46] px-1 text-[10px] font-bold text-white">{count}</span>}
          </Link>
          <Link href="https://wa.me/15197254996" target="_blank" rel="noopener noreferrer" aria-label="Order or ask Hawa's GH Kitchen a question on WhatsApp (opens in a new tab)" className="inline-flex items-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
            <FaWhatsapp aria-hidden="true" className="text-base" /> Order on WhatsApp
          </Link>
        </div>

        <GlobalSearch />

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-800 transition hover:bg-orange-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <FaXmark aria-hidden="true" className="text-xl" /> : <FaBars aria-hidden="true" className="text-xl" />}
          </button>
        </div>
      </div>

      <button
        type="button"
        aria-label="Close navigation menu"
        aria-hidden="true"
        tabIndex={-1}
        className={`fixed inset-0 top-[76px] z-10 cursor-default bg-slate-950/35 transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setIsOpen(false)}
      />
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`fixed bottom-0 right-0 top-[76px] z-20 h-[calc(100dvh-76px)] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-none border-l-0 bg-white px-6 py-6 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none sm:w-[min(88vw,420px)] sm:rounded-l-[1.5rem] sm:border-l sm:border-slate-100 lg:hidden ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex min-h-full flex-col">
          {links.map(({ label, href }) => {
            const active = isActivePath(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                tabIndex={isOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 items-center rounded-xl px-4 text-lg font-semibold transition-colors ${active ? "bg-orange-50 text-[#a83d37]" : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"}`}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/checkout" tabIndex={isOpen ? 0 : -1} className="mt-2 flex min-h-14 items-center justify-between rounded-xl border border-orange-200 bg-[#fffaf5] px-4 text-lg font-semibold text-slate-800 hover:border-[#c84e46]">
            <span className="flex items-center gap-3"><FaCartShopping aria-hidden="true" className="text-[#a83d37]" />My order</span>
            <span className="rounded-full bg-[#c84e46] px-3 py-1 text-sm text-white">{count}</span>
          </Link>
          <Link href="https://wa.me/15197254996" target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
            <FaWhatsapp aria-hidden="true" /> Order or inquire on WhatsApp
          </Link>
          <div className="mt-6 border-t border-slate-200 pt-6">
            <div className="flex items-center gap-3">
              <Image src="/lgo.png" width={48} height={48} alt="Hawa's GH Kitchen logo" className="h-12 w-12 rounded-full object-cover ring-1 ring-orange-100" />
              <div>
                <p className="font-bold text-slate-900">Hawa&apos;s GH Kitchen</p>
                <p className="text-sm text-slate-500">Kitchener, Ontario</p>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2 pl-[60px] text-sm font-medium">
              <Link href="tel:+15197254996" tabIndex={isOpen ? 0 : -1} className="w-fit text-slate-700 hover:text-[#a83d37]">+1 (519) 725-4996</Link>
              <Link href="mailto:hawasghkitchen@gmail.com" tabIndex={isOpen ? 0 : -1} className="w-fit break-all text-slate-700 hover:text-[#a83d37]">hawasghkitchen@gmail.com</Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
    {count > 0 && isScrolled && !isOpen && pathname !== "/checkout" && (
      <Link
        key={count}
        href="/checkout"
        aria-label={`View your order, ${count} ${count === 1 ? "item" : "items"}`}
        title="View your order"
        className="mobile-cart-fab fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#c84e46] text-white shadow-lg shadow-[#78352f]/25 transition hover:-translate-y-0.5 hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 lg:hidden"
      >
        <FaCartShopping aria-hidden="true" className="text-lg" />
        <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#fffaf5] bg-[#78352f] px-1 text-[10px] font-bold leading-none text-white">{count}</span>
      </Link>
    )}
    </>
  );
}
