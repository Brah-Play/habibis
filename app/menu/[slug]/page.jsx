import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { categorySlug, formatPrice, getMenuItemPrice, menuItems, siteOrigin, whatsappNumber } from "../../order-data";
import ShareButton from "../../components/ShareButton";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return menuItems.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const item = menuItems.find(({ id }) => id === params.slug);
  if (!item) return { title: "Dish not found | Hawa's GH Kitchen", robots: { index: false, follow: false } };
  const url = new URL(`/menu/${item.id}`, siteOrigin());
  const image = new URL(item.image, siteOrigin());
  const description = `${item.description} From Hawa's GH Kitchen in Kitchener, Ontario.`;
  return {
    title: `${item.name} in Kitchener, ON | Hawa's GH Kitchen`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${item.name} | Hawa's GH Kitchen`, description, url, siteName: "Hawa's GH Kitchen", locale: "en_CA", type: "website", images: [{ url: image, alt: `${item.name}, Ghanaian food from Hawa's GH Kitchen` }] },
    twitter: { card: "summary_large_image", title: `${item.name} | Hawa's GH Kitchen`, description, images: [image] },
  };
}

export default function MenuProductPage({ params }) {
  const item = menuItems.find(({ id }) => id === params.slug);
  if (!item) notFound();

  const price = getMenuItemPrice(item);
  const canonicalUrl = new URL(`/menu/${item.id}`, siteOrigin()).toString();
  const orderDescription = item.variants?.length
    ? `I would like to order ${item.name}. Please confirm the size I want: ${item.variants.map(({ name, price: variantPrice }) => `${name} (${formatPrice(variantPrice)})`).join(" or ")}.`
    : `I would like to order ${item.name}`;
  const message = `Hello Hawa's GH Kitchen, ${orderDescription} ${formatPrice(price)}. Product details: ${canonicalUrl}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const categoryUrl = `/menu/category/${categorySlug(item.category)}`;
  const related = menuItems.filter((food) => food.id !== item.id && food.category === item.category).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.description,
    image: new URL(item.image, siteOrigin()).toString(),
    brand: { "@type": "Brand", name: "Hawa's GH Kitchen" },
    offers: { "@type": "Offer", price, priceCurrency: "CAD", url: canonicalUrl, seller: { "@type": "Organization", name: "Hawa's GH Kitchen" } },
  };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-28 pt-28 text-slate-800 sm:px-8 md:px-10 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-600">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-[#a83d37] hover:underline">Home</Link></li><li aria-hidden="true">/</li>
            <li><Link href="/menu" className="hover:text-[#a83d37] hover:underline">Menu</Link></li><li aria-hidden="true">/</li>
            <li><Link href={categoryUrl} className="hover:text-[#a83d37] hover:underline">{item.category}</Link></li><li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-slate-900">{item.name}</li>
          </ol>
        </nav>
        <article className="grid overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm md:grid-cols-2">
          <div className="relative min-h-72 bg-orange-50 sm:min-h-[420px]">
            <Image src={item.image} alt={`${item.name}, a Ghanaian dish served with traditional accompaniments`} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="flex flex-col p-6 sm:p-10">
            <Link href={categoryUrl} className="w-fit rounded-full bg-[#fff0df] px-3 py-1 text-xs font-bold text-[#873a32] hover:underline">{item.category}</Link>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-slate-900 sm:text-5xl">{item.name}</h1>
            <p className="mt-4 text-2xl font-bold text-[#a83d37]">{item.variants?.length ? `From ${formatPrice(price)}` : <>{item.servingSize && <span>{item.servingSize} · </span>}{formatPrice(price)}</>}</p>
            <p className="mt-5 leading-7 text-slate-600">{item.description}</p>
            {item.variants?.length > 0 && <div className="mt-5 rounded-2xl bg-[#fff0df] p-4"><h2 className="text-sm font-bold text-slate-900">Available sizes</h2><ul className="mt-2 space-y-1 text-sm text-slate-700">{item.variants.map((variant) => <li key={variant.id} className="flex justify-between gap-4"><span className="font-semibold">{variant.name}</span><span>{formatPrice(variant.price)}</span></li>)}</ul></div>}
            {item.servedWith?.length > 0 && <div className="mt-5"><h2 className="text-sm font-bold text-slate-900">Served with</h2><ul className="mt-2 flex flex-wrap gap-2">{item.servedWith.map((side) => <li key={side} className="rounded-full bg-[#fff0df] px-3 py-1.5 text-xs text-[#78352f]">{side}</li>)}</ul></div>}
            <dl className="mt-6 space-y-3 border-t border-orange-100 pt-5 text-sm">
              <div><dt className="font-semibold text-slate-900">Availability</dt><dd className="mt-1 text-slate-600">Please confirm availability when ordering.</dd></div>
              <div><dt className="font-semibold text-slate-900">Service area</dt><dd className="mt-1 text-slate-600">Kitchener-Waterloo, Ontario. Ask us to confirm delivery coverage and timing.</dd></div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={whatsappUrl} target="_blank" rel="noopener" aria-label={`Order ${item.name} for ${formatPrice(price)} via WhatsApp`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-6 py-3 font-bold text-white shadow-sm transition hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2"><FaWhatsapp aria-hidden="true" /> Order on WhatsApp <FaArrowRight aria-hidden="true" className="text-xs" /></Link>
              <ShareButton title={item.name} path={`/menu/${item.id}`} />
            </div>
          </div>
        </article>
        {related.length > 0 && <section className="mt-14"><h2 className="font-serif text-3xl font-semibold text-slate-900">More from {item.category}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-3">{related.map((food) => <article key={food.id} className="group relative overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"><ShareButton title={food.name} path={`/menu/${food.id}`} className="absolute right-3 top-3 z-10" /><Link href={`/menu/${food.id}`} className="block"><Image src={food.image} alt={`${food.name}, Ghanaian food from Hawa's GH Kitchen`} width={600} height={420} sizes="(max-width: 768px) 100vw, 33vw" className="aspect-[4/3] w-full object-cover" /><span className="block p-4 font-bold text-slate-900 group-hover:text-[#a83d37]">{food.name}</span></Link></article>)}</div></section>}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </div>
      <Link href={whatsappUrl} target="_blank" rel="noopener" aria-label={`Order ${item.name} via WhatsApp`} className="fixed inset-x-4 bottom-4 z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c84e46] px-6 py-3 font-bold text-white shadow-lg lg:hidden"><FaWhatsapp aria-hidden="true" /> Order {item.name} · {formatPrice(price)}</Link>
    </main>
  );
}
