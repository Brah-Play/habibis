'use client'

import { useCallback, useEffect, useState } from "react";

const useScroll = () => {
  const [backToTop, setBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setBackToTop(window.scrollY > 240);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollUp = useCallback(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, []);

  return [backToTop, setBackToTop, scrollUp];
};

export default useScroll
