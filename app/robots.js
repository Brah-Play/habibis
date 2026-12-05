import { siteOrigin } from "./order-data";

export default function robots() {
  const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
  return {
    rules: isPreview ? [{ userAgent: "*", disallow: "/" }] : [{ userAgent: "*", allow: "/" }],
    sitemap: new URL("/sitemap.xml", siteOrigin()).toString(),
  };
}
