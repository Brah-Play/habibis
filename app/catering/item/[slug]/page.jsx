import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight, FaCartShopping } from "react-icons/fa6";
import { cateringFoods, formatPrice, siteOrigin, trayOptions } from "../../../order-data";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return cateringFoods.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const food = cateringFoods.find(({ id }) => id === params.slug);
  if (!food) return { title: "Catering dish not found | Hawa's GH Kitchen", robots: { index: false, follow: false } };

  const url = new URL(`/catering/item/${food.id}`, siteOrigin());
  const image = new URL(food.image, siteOrigin());
  const description = `${food.description} Catering from Hawa's GH Kitchen in Ontario, Canada.`;
  return {
    title: `${food.name} Catering | Hawa's GH Kitchen`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${food.name} Catering | Hawa's GH Kitchen`,
      description,
      url,
      siteName: "Hawa's GH Kitchen",
      locale: "en_CA",
      type: "website",
      images: [{ url: image, alt: `${food.name} catering dish from Hawa's GH Kitchen` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${food.name} Catering | Hawa's GH Kitchen`,
      description,
      images: [image],
    },
  };
}

export default function CateringItemPage({ params }) {
  const food = cateringFoods.find(({ id }) => id === params.slug);
  if (!food) notFound();

  const options = food.trayOptions ?? trayOptions;
  const menuAnchor = `/catering#catering-${food.id}`;
  const imageUrl = new URL(food.image, siteOrigin()).toString();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: food.name,
    description: food.description,
    image: imageUrl,
    brand: { "@type": "Brand", name: "Hawa's GH Kitchen" },
    offers: options.map((option) => ({
      "@type": "Offer",
      price: option.price,
      priceCurrency: "CAD",
      url: new URL(`/catering/item/${food.id}`, siteOrigin()).toString(),
      seller: { "@type": "Organization", name: "Hawa's GH Kitchen" },
    })),
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-20 pt-28 text-slate-800 sm:px-8 md:px-10 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-600">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-[#a83d37] hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/catering" className="hover:text-[#a83d37] hover:underline">Catering</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-slate-900">{food.name}</li>
          </ol>
        </nav>

        <article className="grid overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-72 bg-orange-50 sm:min-h-[440px]">
            <Image src={food.image} alt={`${food.name}, a Ghanaian catering dish ready to serve`} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-10">
            <span className="w-fit rounded-full bg-[#fff0df] px-3 py-1 text-xs font-bold text-[#873a32]">{food.category ?? "Catering"}</span>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-slate-900 sm:text-5xl">{food.name}</h1>
            <p className="mt-4 leading-7 text-slate-600">{food.description}</p>
            {food.servedWith?.length > 0 && (
              <div className="mt-5">
                <h2 className="text-sm font-bold text-slate-900">Served with</h2>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {food.servedWith.map((side) => <li key={side} className="rounded-full bg-[#fff0df] px-3 py-1.5 text-xs text-[#78352f]">{side}</li>)}
                </ul>
              </div>
            )}
            {!food.pricingPending && (
              <div className="mt-6 rounded-2xl bg-[#fffaf5] p-4">
                <h2 className="text-sm font-bold text-slate-900">Tray options</h2>
                <ul className="mt-2 space-y-2 text-sm">
                  {options.map((option) => <li key={option.id} className="flex justify-between gap-4"><span>{option.name}</span><span className="font-bold text-[#a83d37]">{formatPrice(option.price)}</span></li>)}
                </ul>
              </div>
            )}
            <p className="mt-5 text-sm text-slate-500">Please confirm availability and delivery details when ordering.</p>
            <Link href={menuAnchor} className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full bg-[#c84e46] px-6 py-3 font-bold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2">
              <FaCartShopping aria-hidden="true" /> View on catering menu <FaArrowRight aria-hidden="true" className="text-xs" />
            </Link>
          </div>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
