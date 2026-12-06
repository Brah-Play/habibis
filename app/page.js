import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaClock, FaWhatsapp } from "react-icons/fa6";
import OpeningStatus from "./components/OpeningStatus";
import { menuItems } from "./order-data";

const featuredIds = ["jollof-chicken", "vegetarian-bowl", "sobolo", "tamarind-juice"];
const featuredDishes = featuredIds
  .map((id) => menuItems.find((item) => item.id === id))
  .filter(Boolean);

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#fffaf5] text-slate-800">
      <section className="relative isolate px-5 pb-20 pt-28 sm:px-8 md:px-10 md:pb-28 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -left-12 top-36 h-48 w-48 rounded-full bg-[#f7e7d7]/70 blur-3xl" />
          <span className="absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-[#f1d5bd]/50 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a83d37] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#c84e46]" aria-hidden="true" /> Ghanaian cooking in Kitchener-Waterloo
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-5xl font-medium leading-[1.04] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              A taste of Ghana, made with care.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Discover traditional halal Ghanaian favourites, fresh drinks, and catering from Dr. Hawa&apos;s kitchen in Kitchener, Ontario.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/menu" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-7 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                Browse the menu <FaArrowRight aria-hidden="true" />
              </Link>
              <Link href="/catering" className="inline-flex min-h-12 items-center justify-center rounded-full border border-orange-200 bg-white px-7 py-3 font-semibold text-slate-800 transition hover:border-[#c84e46] hover:text-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
                Explore catering
              </Link>
            </div>
            <div className="mt-8 flex flex-col gap-3 border-t border-orange-200 pt-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="flex items-center gap-2"><FaClock className="shrink-0 text-[#c84e46]" aria-hidden="true" />Working hours: 8:00 AM–11:00 PM</p>
                <OpeningStatus />
              </div>
              <a href="https://wa.me/15197254996" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Hawa's GH Kitchen (opens in a new tab)" className="inline-flex min-h-11 w-fit shrink-0 flex-nowrap items-center justify-center gap-2 whitespace-nowrap rounded-full border border-orange-200 bg-white px-4 py-2 font-semibold text-[#a83d37] shadow-sm transition hover:-translate-y-0.5 hover:border-[#c84e46] hover:bg-[#fff0df] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 md:min-w-[190px] md:px-5">
                <FaWhatsapp aria-hidden="true" className="shrink-0 text-lg" /> <span className="whitespace-nowrap">WhatsApp us</span> <FaArrowRight aria-hidden="true" className="shrink-0 text-xs" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl pb-5">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#f1d5bd]" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] bg-orange-100 shadow-2xl">
              <Image
                src="/jjj.jpeg"
                width={1000}
                height={800}
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                alt="Ghanaian jollof rice with chicken, salad, and sauce served with a drink"
                className="aspect-square w-full object-cover object-[center_78%]"
              />
            </div>
            <Link href="/about" className="absolute -bottom-1 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-orange-100 bg-white/95 px-5 py-4 shadow-lg backdrop-blur transition hover:-translate-y-1 sm:left-8 sm:right-8">
              <span><span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#a83d37]">From our chef</span><span className="mt-1 block font-serif text-xl font-semibold text-slate-900">Meet Dr. Hawa</span></span>
              <FaArrowRight aria-hidden="true" className="shrink-0 text-[#c84e46]" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a83d37]">From the menu</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 md:text-4xl">A few favourites to start</h2>
            </div>
            <Link href="/menu" className="inline-flex items-center gap-2 font-semibold text-[#a83d37] hover:underline">See the full menu <FaArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDishes.map((dish) => (
              <Link key={dish.id} href={`/menu/${dish.id}`} className="group overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf5] shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative overflow-hidden bg-orange-50">
                  <Image
                    src={dish.image}
                    width={700}
                    height={500}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    alt={`${dish.name}, ${dish.category === "Drinks" ? "a Ghanaian drink" : "a Ghanaian dish ready to serve"}`}
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#a83d37]">{dish.category}</p>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{dish.name}</h3>
                  <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-600">{dish.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fff0df] text-[#a83d37] transition group-hover:bg-[#c84e46] group-hover:text-white"><FaArrowRight aria-hidden="true" /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-sm md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[340px] bg-orange-50 sm:min-h-[420px]">
            <Image src="/chef-hawa.jpeg" width={900} height={1200} sizes="(max-width: 768px) 100vw, 40vw" alt="Dr. Hawa sharing her knowledge of African food" className="absolute inset-0 h-full w-full object-cover object-top" />
          </div>
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a83d37]">Meet the chef</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">Food with a story to tell.</h2>
            <p className="mt-5 leading-7 text-slate-600">Dr. Hawa holds a PhD in biochemistry from the University of Waterloo and shares traditional halal Ghanaian flavours with the Kitchener-Waterloo community. Her cooking brings culture, care, and a taste of home to every table.</p>
            <Link href="/about" className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-orange-200 bg-white px-5 py-2.5 font-semibold text-[#a83d37] transition hover:border-[#c84e46] hover:bg-[#fffaf5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">Read Dr. Hawa&apos;s story <FaArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 md:px-10 md:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 rounded-[2rem] bg-[#f7e7d7] p-7 sm:p-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a83d37]">Gather around</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-slate-900 md:text-4xl">Planning a gathering?</h2>
            <p className="mt-3 leading-7 text-slate-600">Choose from Ghanaian mains and vegetarian catering dishes, then select the tray size that suits your event.</p>
          </div>
          <Link href="/catering" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-6 py-3 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">View catering options <FaArrowRight aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}
