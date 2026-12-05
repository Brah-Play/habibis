import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { categorySlug, menuItems } from "../order-data";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Meet the chef", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Catering", href: "/catering" },
  { label: "Contact", href: "/contact" },
];
const categories = [...new Set(menuItems.map((item) => item.category))];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#fff0e5] text-slate-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:px-10 md:py-16 lg:grid-cols-[1.35fr_0.7fr_1fr] lg:gap-14">
        <section>
          <Link href="/" aria-label="Hawa's GH Kitchen home" className="inline-flex items-center gap-4 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-4">
            <Image src="/lgo.png" width={72} height={72} alt="" className="h-16 w-16 rounded-full object-cover ring-4 ring-white shadow-sm" />
            <span>
              <span className="block text-lg font-bold tracking-tight text-slate-900 sm:text-xl">Hawa&apos;s GH Kitchen</span>
              <span className="mt-1 block text-sm font-medium text-[#a83d37]">Ghanaian cooking in Kitchener</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-7 text-slate-600">
            Ghanaian comfort food made with care, patience, and a generous helping of heart.
          </p>
          <Link href="https://wa.me/15197254996" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c84e46] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
            <FaWhatsapp aria-hidden="true" className="text-lg" /> Order or ask a question <FaArrowRight aria-hidden="true" className="text-xs" />
          </Link>
        </section>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">Explore</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 md:grid-cols-1">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="text-sm font-medium text-slate-700 transition hover:text-[#a83d37] focus:outline-none focus-visible:underline">{label}</Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">Menu categories</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {categories.map((category) => <li key={category}><Link href={`/menu/category/${categorySlug(category)}`} className="text-sm font-medium text-slate-700 transition hover:text-[#a83d37] focus:outline-none focus-visible:underline">{category}</Link></li>)}
          </ul>
        </nav>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">Get in touch</h2>
          <address className="mt-5 not-italic">
            <ul className="space-y-4">
              <li>
                <Link href="https://www.google.com/maps/search/?api=1&query=50+Ottawa+Street+S%2C+Unit+109%2C+Kitchener%2C+ON+N2G+3S7" target="_blank" rel="noreferrer" className="flex items-start gap-3 text-sm leading-6 text-slate-700 transition hover:text-[#a83d37]">
                  <FaLocationDot aria-hidden="true" className="mt-1 shrink-0 text-[#c84e46]" />
                  <span>50 Ottawa Street S, Unit 109<br />Kitchener, ON N2G 3S7</span>
                </Link>
              </li>
              <li>
                <Link href="tel:+15197254996" className="flex items-center gap-3 text-sm text-slate-700 transition hover:text-[#a83d37]">
                  <FaPhone aria-hidden="true" className="shrink-0 text-[#c84e46]" /> +1 (519) 725-4996
                </Link>
              </li>
              <li>
                <Link href="mailto:hawasghkitchen@gmail.com" className="flex items-center gap-3 break-all text-sm text-slate-700 transition hover:text-[#a83d37]">
                  <FaEnvelope aria-hidden="true" className="shrink-0 text-[#c84e46]" /> hawasghkitchen@gmail.com
                </Link>
              </li>
            </ul>
          </address>
        </section>
      </div>

      <div className="border-t border-[#a83d37] bg-[#a83d37] px-5 py-4 text-sm text-white sm:px-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p>© {year} Hawa&apos;s GH Kitchen. All rights reserved.</p>
          <p className="text-white/90">
            Site by{" "}
            <Link href="https://wa.me/233548568857" target="_blank" rel="noreferrer" className="font-semibold underline decoration-white/50 underline-offset-4 transition hover:decoration-white">
              MikeySkep Development
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
