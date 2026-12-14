import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categorySlug, formatPrice, getMenuItemPrice, menuItems, siteOrigin } from "../../../order-data";
import ShareButton from "../../../components/ShareButton";

export const revalidate = 3600;
export const dynamicParams = false;
const categories = [...new Set(menuItems.map((item) => item.category))];

export function generateStaticParams() {
  return categories.map((category) => ({ slug: categorySlug(category) }));
}

export async function generateMetadata({ params }) {
  const category = categories.find((name) => categorySlug(name) === params.slug);
  if (!category) return { title: "Category not found | Hawa's GH Kitchen", robots: { index: false, follow: false } };
  const url = new URL(`/menu/category/${params.slug}`, siteOrigin());
  const description = `Explore ${category} from Hawa's GH Kitchen in Kitchener, Ontario, Canada.`;
  const image = menuItems.find((item) => item.category === category)?.image;
  return {
    title: `${category} in Kitchener, ON | Hawa's GH Kitchen`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${category} | Hawa's GH Kitchen`, description, url, siteName: "Hawa's GH Kitchen", locale: "en_CA", type: "website", images: image ? [{ url: image, alt: `${category} from Hawa's GH Kitchen` }] : [] },
    twitter: { card: "summary_large_image", title: `${category} | Hawa's GH Kitchen`, description, images: image ? [image] : [] },
  };
}

export default function MenuCategoryPage({ params }) {
  const category = categories.find((name) => categorySlug(name) === params.slug);
  if (!category) notFound();
  const products = menuItems.filter((item) => item.category === category);
  const schema = { "@context": "https://schema.org", "@type": "CollectionPage", name: category, description: `Ghanaian ${category} at Hawa's GH Kitchen in Kitchener, Ontario.`, url: new URL(`/menu/category/${params.slug}`, siteOrigin()).toString(), mainEntity: { "@type": "ItemList", itemListElement: products.map((item, index) => ({ "@type": "ListItem", position: index + 1, url: new URL(`/menu/${item.id}`, siteOrigin()).toString(), name: item.name })) } };

  return (
    <main className="min-h-screen bg-[#fffaf5] px-5 pb-16 pt-28 text-slate-800 sm:px-8 md:px-10 md:pt-36">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm"><ol className="flex gap-2"><li><Link href="/">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/menu">Menu</Link></li><li aria-hidden="true">/</li><li aria-current="page" className="font-semibold">{category}</li></ol></nav>
        <h1 className="font-serif text-4xl font-semibold text-slate-900 sm:text-5xl">{category}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-slate-600">Explore Ghanaian dishes in {category}, with descriptions and links to serving details and ordering.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {products.map((item) => <article key={item.id} className="group relative overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><ShareButton title={item.name} path={`/menu/${item.id}`} className="absolute right-3 top-3 z-10" /><Link href={`/menu/${item.id}`} className="block"><Image src={item.image} alt={`${item.name}, Ghanaian food from Hawa's GH Kitchen`} width={800} height={600} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/3] w-full object-cover" /><div className="p-5"><h2 className="text-xl font-bold text-slate-900 group-hover:text-[#a83d37]">{item.name}</h2><p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.description}</p><p className="mt-4 font-bold text-[#a83d37]">{item.variants?.length ? `From ${formatPrice(getMenuItemPrice(item))}` : <>{item.servingSize && <span>{item.servingSize} · </span>}{formatPrice(getMenuItemPrice(item))}</>}</p></div></Link></article>)}
        </div>
        <Link href="/menu" className="mt-8 inline-flex text-sm font-semibold text-[#a83d37] hover:underline">View the full menu</Link>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </div>
    </main>
  );
}
