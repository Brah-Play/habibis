"use client";

import { FaArrowUp } from "react-icons/fa6";
import useScroll from "./Scroll";

const BackToTop = () => {
    const [top,setTop,Scrollup]= useScroll()
  return top ? (
    <button
      type="button"
      onClick={Scrollup}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-[#78352f] text-white shadow-lg shadow-[#78352f]/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#a83d37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c84e46] focus-visible:ring-offset-2 active:translate-y-0 motion-reduce:transition-none"
    >
      <FaArrowUp aria-hidden="true" className="text-lg" />
    </button>
  ) : null;
}

export default BackToTop
