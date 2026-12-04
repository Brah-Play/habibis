import Link from "next/link";
import { FaArrowRight, FaEnvelope, FaLocationDot, FaPhone, FaWhatsapp } from "react-icons/fa6";
import Map from "../components/Map";

const contactOptions = [
  {
    label: "Call us",
    detail: "+1 (519) 725-4996",
    href: "tel:+15197254996",
    action: "Call now",
    icon: FaPhone,
    accent: "bg-[#f8e5db] text-[#a83d37]",
  },
  {
    label: "Email us",
    detail: "hawasghkitchen@gmail.com",
    href: "mailto:hawasghkitchen@gmail.com",
    action: "Send an email",
    icon: FaEnvelope,
    accent: "bg-[#fbe9e4] text-[#a83d37]",
  },
  {
    label: "WhatsApp",
    detail: "+1 (519) 725-4996",
    href: "https://wa.me/15197254996",
    action: "Start a chat",
    icon: FaWhatsapp,
    accent: "bg-[#fff0df] text-[#a83d37]",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-[#fffaf5] text-slate-800">
      <section className="relative isolate overflow-hidden px-5 pb-14 pt-28 sm:px-8 md:px-10 md:pb-20 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
          <span className="absolute right-[8%] top-24 rotate-12 text-5xl opacity-[0.09] sm:right-[13%] sm:text-6xl">🍲</span>
          <span className="absolute bottom-16 right-[3%] -rotate-12 text-4xl opacity-[0.08] sm:right-[7%] sm:text-5xl">🌶️</span>
          <span className="absolute bottom-10 left-[5%] rotate-6 text-4xl opacity-[0.08] sm:left-[12%] sm:text-5xl">🍚</span>
        </div>
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">
                <span className="h-2 w-2 rounded-full bg-[#c84e46]" aria-hidden="true" /> We&apos;re here to help
              </p>
              <h1 className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.06] tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
                Let&apos;s make your<br className="hidden sm:block" /> next meal memorable.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Planning a family dinner, craving a favorite, or organizing a gathering? Reach out and let&apos;s talk food.
              </p>
            </div>
            <div className="hidden rounded-2xl border border-orange-200 bg-[#fff0df] px-6 py-5 text-[#78352f] md:block">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a83d37]">Serving</p>
              <p className="mt-1 text-xl font-bold">Kitchener, Ontario</p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {contactOptions.map(({ label, detail, href, action, icon: Icon, accent }) => (
              <article key={label} className="group flex min-h-[230px] flex-col rounded-3xl border border-orange-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${accent}`}>
                  <Icon aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-semibold text-slate-500">{label}</h2>
                <p className="mt-1 break-words text-xl font-bold text-slate-900">{detail}</p>
                <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="mt-auto inline-flex w-fit items-center gap-2 pt-5 font-semibold text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46]">
                  {action} <FaArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col justify-center rounded-[2rem] bg-[#c84e46] p-7 text-white sm:p-9">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl text-white">
              <FaLocationDot aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-orange-100">Find us</p>
            <h2 className="mt-2 font-serif text-3xl font-medium">Come say hello.</h2>
            <p className="mt-4 max-w-sm leading-7 text-white/75">
              50 Ottawa Street S, Unit 109<br />Kitchener, ON N2G 3S7
            </p>
            <Link
              href="https://www.google.com/maps/search/?api=1&query=50+Ottawa+Street+S%2C+Unit+109%2C+Kitchener%2C+ON+N2G+3S7"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get directions <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="min-h-[320px] overflow-hidden rounded-[2rem] border border-orange-100 bg-white p-2 shadow-sm sm:min-h-[420px] sm:p-3">
            <Map />
          </div>
        </div>
      </section>
    </main>
  );
}
