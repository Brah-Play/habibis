import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaClock, FaLocationDot, FaWhatsapp } from "react-icons/fa6";

const featuredDishes = [
  { id: "jollof-chicken", name: "Jollof rice & chicken", image: "/jonch.jpg", alt: "Ghanaian jollof rice served with chicken" },
  { id: "assorted-waakye", name: "Waakye", image: "/waakye.jpg", alt: "A serving of Ghanaian waakye" },
  { id: "kelewele", name: "Kelewele", image: "/kel.jpg", alt: "Spiced Ghanaian kelewele" },
];

export default function Home() {
  return (
    <main className="bg-[#fffaf5] text-slate-800">
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2 md:px-10 md:pb-24 md:pt-36">
        <div className="order-2 md:order-1">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#c84e46]">
            Hawa&apos;s GH Kitchen Â· Kitchener, Ontario
          </p>
          <h1 className="max-w-xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Ghanaian comfort food, made with care.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
            Discover the bold, comforting flavors of Ghanaian Zongo-style cooking, made with African spices and ingredients.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c84e46] px-6 py-3 font-semibold text-white shadow-md transition hover:bg-[#a83d37] focus:outline-none focus:ring-2 focus:ring-[#c84e46] focus:ring-offset-2"
            >
              Explore the menu <FaArrowRight aria-hidden="true" />
            </Link>
            <Link
              href="https://wa.me/15197254996"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-[#c84e46] hover:text-[#a83d37] focus:outline-none focus:ring-2 focus:ring-[#c84e46] focus:ring-offset-2"
            >
              <FaWhatsapp aria-hidden="true" className="text-lg" /> Order or ask a question
            </Link>
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-orange-100 pt-5 text-sm text-slate-600 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-2"><FaClock className="text-[#c84e46]" aria-hidden="true" /> Hours: 8:00 AM&ndash;11:00 PM</p>
            <p className="flex items-center gap-2"><FaLocationDot className="text-[#c84e46]" aria-hidden="true" /> Kitchener, Ontario</p>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-xl md:order-2">
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#f4c8a1]" aria-hidden="true" />
          <Image
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
            src="/jonch.jpg"
            width={900}
            height={675}
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            alt="A hearty serving of Ghanaian jollof rice and chicken"
          />
          <div className="absolute -bottom-5 left-5 rounded-xl bg-white px-5 py-3 shadow-lg sm:left-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">A taste of home</p>
            <p className="font-bold text-slate-900">Ghanaian favorites &amp; catering</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c84e46]">From our kitchen</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">A few favorites to start</h2>
            </div>
            <Link href="/menu" className="inline-flex items-center gap-2 font-semibold text-[#a83d37] hover:underline">
              See the full menu <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {featuredDishes.map((dish) => (
              <Link key={dish.name} href={`/menu/${dish.id}`} className="group overflow-hidden rounded-2xl bg-[#fffaf5] shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <Image
                  src={dish.image}
                  width={700}
                  height={500}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  alt={dish.alt}
                  className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex items-center justify-between px-5 py-4">
                  <h3 className="text-lg font-bold text-slate-900">{dish.name}</h3>
                  <FaArrowRight className="text-[#c84e46]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#f7e7d7] p-7 md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#a83d37]">Gather around</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Planning a gathering?</h2>
            <p className="mt-3 leading-7 text-slate-600">Explore our catering options and tray sizes, then get in touch to discuss your order.</p>
          </div>
          <Link href="/catering" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c84e46] px-6 py-3 font-semibold text-white transition hover:bg-[#a83d37] focus:outline-none focus:ring-2 focus:ring-[#c84e46] focus:ring-offset-2">
            Catering services <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
