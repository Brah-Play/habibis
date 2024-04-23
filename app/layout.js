import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Context } from "./context";
import Whatsapp from "./components/Whatsapp";
import BackToTop from "./components/BackToTop";

// const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Habibis|Home",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Context>
      <body className={''}>
      <Navbar/>
        {children}
        <Footer/>
        {/* <Whatsapp/> */}
        <BackToTop />

      </body>
        </Context>
    </html>
  );
}
