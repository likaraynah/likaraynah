import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useReveal() {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const reveal = (selector, options = {}) => {
        const nodes = gsap.utils.toArray(selector);
        if (!nodes.length) return;
        gsap.fromTo(
          nodes,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
            clearProps: "transform",
            scrollTrigger: {
              trigger: nodes[0],
              start: "top 88%",
              once: true,
            },
            ...options,
          },
        );
      };

      const revealEach = (selector, options = {}) => {
        const nodes = gsap.utils.toArray(selector);
        nodes.forEach((node, index) => {
          gsap.fromTo(
            node,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power2.out",
              delay: (index % 4) * 0.06,
              clearProps: "transform",
              scrollTrigger: {
                trigger: node,
                start: "top 88%",
                once: true,
              },
              ...options,
            },
          );
        });
      };

      reveal(".hero-copy > *", { stagger: 0.1 });
      reveal(".hero-visual", { y: 18 });
      reveal(".about-hero > div:first-child > *", { stagger: 0.08 });
      reveal(".about-portrait", { y: 18 });
      reveal(".section-heading", { y: 16 });
      revealEach(".tech-card");
      revealEach(".project-card");
      reveal(".calendar-card", { y: 18 });
      reveal(".guestbook-form", { y: 18 });
      revealEach(".guestbook-list li");
    });

    // refresh after layout settles (fonts/images)
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 120);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [location.pathname]);
}
