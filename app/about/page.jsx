import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaFacebookF, FaHeart, FaLeaf, FaLinkedinIn, FaUtensils, FaWhatsapp } from "react-icons/fa6";

const values = [
  {
    icon: FaLeaf,
    title: "Simple, natural ingredients",
    description: "African spices and familiar ingredients bring every dish to life.",
  },
  {
    icon: FaHeart,
    title: "Made with patience",
    description: "We honor the time, care, and love at the heart of Ghanaian cooking.",
  },
  {
    icon: FaUtensils,
    title: "Food worth sharing",
    description: "Comforting Ghanaian favorites for everyday meals and special gatherings.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#fffaf5] text-slate-800">
      <section className="relative isolate overflow-hidden px-5 pb-20 pt-28 sm:px-8 md:px-10 md:pb-28 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none overflow-hidden">
          <span className="absolute left-[4%] top-36 -rotate-12 text-5xl opacity-[0.08] sm:left-[7%] sm:text-6xl">🍲</span>
          <span className="absolute bottom-12 left-[38%] rotate-12 text-4xl opacity-[0.08] sm:text-5xl">🌶️</span>
          <span className="absolute right-[2%] top-28 rotate-6 text-4xl opacity-[0.07] sm:right-[4%] sm:text-5xl">🍚</span>
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a83d37]">
              <span className="h-2 w-2 rounded-full bg-[#c84e46]" aria-hidden="true" /> Meet the chef · Kitchener, Ontario
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Meet Dr. Hawa
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Dr. Hawa holds a PhD in biochemistry from the University of Waterloo and is a connoisseur of African cuisine who believes in telling cultural stories through food.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              By day, she navigates the corporate world; by night, she brings traditional and halal Ghanaian flavors to the Kitchener-Waterloo community. She is currently deepening her expertise through her Precision Nutrition certification. Off the clock, you&apos;ll find her chatting with friends and exploring all things food and wellness.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/menu" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                Explore the menu <FaArrowRight aria-hidden="true" />
              </Link>
              <Link href="/catering" className="inline-flex min-h-12 items-center justify-center rounded-full border border-orange-200 bg-white px-7 py-3 font-semibold text-slate-800 transition hover:border-[#c84e46] hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                Ask about catering
              </Link>
            </div>
            <nav aria-label="Dr. Hawa's profiles and catalogue" className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/hawa-gyamfi-phd-msc" target="_blank" rel="noopener noreferrer" aria-label="View Dr. Hawa's LinkedIn profile (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#0a66c2] hover:text-[#0a66c2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a66c2] focus-visible:ring-offset-2">
                <FaLinkedinIn aria-hidden="true" /> Dr. Hawa on LinkedIn
              </a>
              <a href="https://www.facebook.com/share/1JMmS39dDq/" target="_blank" rel="noopener noreferrer" aria-label="Visit Hawa's GH Kitchen on Facebook (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#1877f2] hover:text-[#1877f2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877f2] focus-visible:ring-offset-2">
                <FaFacebookF aria-hidden="true" /> Facebook
              </a>
              <a href="https://wa.me/c/15197254996" target="_blank" rel="noopener noreferrer" aria-label="Browse the Hawa's GH Kitchen WhatsApp catalogue (opens in a new tab)" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#128c7e] hover:text-[#128c7e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#128c7e] focus-visible:ring-offset-2">
                <FaWhatsapp aria-hidden="true" /> WhatsApp catalogue
              </a>
            </nav>
            <div className="mt-10 flex items-center gap-4 border-t border-orange-200 pt-6">
              <div className="flex -space-x-3" aria-hidden="true">
                <Image src="/jonch.jpg" width={48} height={48} alt="" className="h-11 w-11 rounded-full border-2 border-[#fffaf5] object-cover" />
                <Image src="/waakye.jpg" width={48} height={48} alt="" className="h-11 w-11 rounded-full border-2 border-[#fffaf5] object-cover" />
                <Image src="/w.jpg" width={48} height={48} alt="" className="h-11 w-11 rounded-full border-2 border-[#fffaf5] object-cover" />
              </div>
              <p className="text-sm leading-5 text-slate-600"><span className="font-bold text-slate-900">Cooked with care</span><br />Rooted in Ghanaian flavor</p>
            </div>
          </div>

          <div className="relative mx-auto min-h-[430px] w-full max-w-2xl sm:min-h-[540px]">
            <div className="absolute right-[7%] top-[4%] h-[88%] w-[72%] rotate-3 rounded-[2rem] bg-[#f1d5bd]" aria-hidden="true" />
            <div className="absolute right-[11%] top-0 h-[88%] w-[72%] overflow-hidden rounded-[2rem] shadow-2xl">
                <Image src="/chef-hawa.jpeg" width={900} height={1200} sizes="(max-width: 768px) 80vw, 50vw" priority quality={90} alt="Dr. Hawa speaking about African food at a presentation" className="h-full w-full object-cover object-top transition duration-700 hover:scale-105" />
            </div>
            <div className="absolute bottom-[1%] left-[2%] h-[48%] w-[47%] overflow-hidden rounded-[1.5rem] border-[6px] border-[#fffaf5] shadow-xl sm:bottom-0 sm:left-[4%]">
                <Image src="/jlo.jpeg" width={700} height={900} sizes="(max-width: 768px) 45vw, 25vw" alt="A plate of Ghanaian jollof rice, chicken, salad, and sauce with a drink" className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-[7%] right-0 max-w-[185px] rounded-2xl bg-[#c84e46] p-4 text-white shadow-xl sm:bottom-[6%] sm:right-[2%] sm:max-w-[210px] sm:p-5">
              <p className="font-serif text-2xl italic leading-tight">A taste of home.</p>
              <p className="mt-2 text-xs leading-5 text-white/75">Ghanaian comfort food, here in Kitchener.</p>
            </div>
            <span className="absolute left-[7%] top-[7%] -rotate-12 font-serif text-4xl text-[#c84e46]" aria-hidden="true">✳</span>
          </div>
        </div>
      </section>

      <section className="bg-[#c84e46] px-5 py-16 text-white sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-100">What matters to us</p>
              <h2 className="mt-3 max-w-xl font-serif text-4xl font-medium leading-tight md:text-5xl">A good meal is never just a meal.</h2>
            </div>
            <p className="max-w-md leading-7 text-white/70">It carries tradition, care, and the joy of gathering around a table.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-white/15 bg-white/[0.06] p-7 transition-colors hover:bg-white/[0.1]">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl text-[#a83d37]">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 leading-7 text-white/70">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] bg-[#f7e7d7] p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Come hungry</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">There&apos;s a place for you at our table.</h2>
            <p className="mt-3 leading-7 text-slate-600">Find a new favorite or let us bring Ghanaian comfort food to your next gathering.</p>
          </div>
          <Link href="/catering" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c84e46] px-6 py-3 font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
            Plan your order <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
