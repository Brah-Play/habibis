import { categorySlug, menuItems, siteOrigin } from "./order-data";

export default function sitemap() {
  const origin = siteOrigin();
  const mainRoutes = ["/", "/menu", "/catering", "/about", "/contact", "/gallery"];
  const categoryRoutes = [...new Set(menuItems.map((item) => item.category))]
    .map((category) => `/menu/category/${categorySlug(category)}`);
  const productRoutes = menuItems.map((item) => `/menu/${item.id}`);

  return [...mainRoutes, ...categoryRoutes, ...productRoutes].map((route) => ({
    url: new URL(route, origin).toString(),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : route.startsWith("/menu/") ? 0.7 : 0.8,
  }));
}
