"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";

const Whatsapp = () => {
  return (
    <Link
      href="https://wa.me/15197254996"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Hawa's GH Kitchen"
      title="WhatsApp us"
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+9rem)] right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/25 bg-white text-[#25D366] shadow-lg shadow-[#78352f]/20 transition hover:-translate-y-0.5 hover:bg-[#f2fff6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 motion-reduce:transition-none lg:bottom-24 lg:right-6"
    >
      <FaWhatsapp aria-hidden="true" className="text-2xl" />
    </Link>
  );
};

export default Whatsapp;
