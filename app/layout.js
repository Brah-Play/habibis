import { Inter, Inter_Tight, Merriweather,  Roboto,  Roboto_Condensed,  Roboto_Flex,  Roboto_Mono, Roboto_Serif, Teko, } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Context } from "./context";
import Whatsapp from "./components/Whatsapp";
import BackToTop from "./components/BackToTop";
import Provider from "./components/Provider";

const roboto = Roboto({ subsets: ["latin"], display:'swap', weight:'400' });

export const metadata = {
  title: "Habibis|Home",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.className}>
      <Context>
      <body className={''}>
        <Provider>
      <Navbar/>
        {children}
        <Footer/>
        {/* <Whatsapp/> */}
        <BackToTop />
        </Provider>
      </body>
        </Context>
    </html>
  );
}
