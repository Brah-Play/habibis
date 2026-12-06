import { Inter, Inter_Tight, Merriweather,  Roboto,  Roboto_Condensed,  Roboto_Flex,  Roboto_Mono, Roboto_Serif, Teko, } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Context } from "./context";
import Whatsapp from "./components/Whatsapp";
import BackToTop from "./components/BackToTop";
import Provider from "./components/Provider";
import { CartProvider } from "./cart-context";
import { siteOrigin } from "./order-data";

const roboto = Roboto({ subsets: ["latin"], display:'swap', weight:'400' });

export const metadata = {
  metadataBase: new URL(siteOrigin()),
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "1024x1024" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  title: "Hawa's GH Kitchen | Ghanaian & African Food in Canada",
  description:
    "Enjoy Ghanaian food in Canada at Hawa's GH Kitchen in Kitchener, Ontario. Discover Ghana jollof, local Ghanaian foods, African cuisine, and catering for gatherings across Kitchener-Waterloo.",
  keywords: [
    "Ghanaian food in Canada",
    "Hawa's Kitchen",
    "Hawa's Catering",
    "Food Catering In Canada",
    "Ghana Jollof in Canada",
    "African Foods in Canada",
    "African Cuisine in Canada",
    "Hawa Kitchen",
    "Best African foods in Canada",
    "Local Ghanaian Foods in Canada",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hawa's GH Kitchen | Ghanaian & African Food in Canada",
    description: "Traditional Ghanaian food, Ghana jollof, African cuisine, and catering in Kitchener-Waterloo, Ontario, Canada.",
    url: "/",
    siteName: "Hawa's GH Kitchen",
    locale: "en_CA",
    type: "website",
    images: [{ url: "/lgo.png", width: 512, height: 512, alt: "Hawa's GH Kitchen logo" }],
  },
  twitter: { card: "summary_large_image", title: "Hawa's GH Kitchen", description: "Traditional Ghanaian food, Ghana jollof, African cuisine, and catering in Kitchener-Waterloo, Ontario, Canada.", images: ["/lgo.png"] },
  robots: process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-CA" className={roboto.className}>
      <Context>
      <body className={''}>
        <Provider>
        <CartProvider>
      <Navbar/>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FoodEstablishment",
            name: "Hawa's GH Kitchen",
            url: siteOrigin(),
            image: new URL("/lgo.png", siteOrigin()).toString(),
            telephone: "+15197254996",
            email: "hawasghkitchen@gmail.com",
            servesCuisine: "Ghanaian",
            address: { "@type": "PostalAddress", streetAddress: "50 Ottawa Street S, Unit 109", addressLocality: "Kitchener", addressRegion: "ON", postalCode: "N2G 3S7", addressCountry: "CA" },
            areaServed: ["Kitchener", "Waterloo"],
            hasMenu: new URL("/menu", siteOrigin()).toString(),
          }).replace(/</g, "\\u003c") }}
        />
        {children}
        <Footer/>
        {/* <Whatsapp/> */}
        <BackToTop />
        </CartProvider>
        </Provider>
      </body>
        </Context>
    </html>
  );
}
