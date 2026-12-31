import { useEffect } from "react";
import Lenis from "lenis";

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

export default function useLenis() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisInstance = lenis;
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onChange = (event) => {
      if (event.matches) {
        lenis.destroy();
        if (lenisInstance === lenis) lenisInstance = null;
      }
    };
    reduceMotion.addEventListener("change", onChange);

    return () => {
      reduceMotion.removeEventListener("change", onChange);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);
}
