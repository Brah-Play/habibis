import { Inter, Inter_Tight, Merriweather,  Roboto,  Roboto_Condensed,  Roboto_Flex,  Roboto_Mono, Roboto_Serif, Teko, } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Context } from "./context";
import Whatsapp from "./components/Whatsapp";
import BackToTop from "./components/BackToTop";
import Provider from "./components/Provider";
import { CartProvider } from "./cart-context";

const roboto = Roboto({ subsets: ["latin"], display:'swap', weight:'400' });

export const metadata = {
  title: "Hawa's GH Kitchen | Ghanaian Food in Kitchener",
  description:
    "Enjoy Ghanaian Zongo-style cooking, Ghanaian favorites, and catering from Hawa's GH Kitchen in Kitchener, Ontario.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.className}>
      <Context>
      <body className={''}>
        <Provider>
        <CartProvider>
      <Navbar/>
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
