import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const RADIUS = 22;
const CIRC = 2 * Math.PI * RADIUS;
const SHOW_AFTER = 400; // itna scroll karne ke baad button dikhega (px)

function ScrollToTop() {
  const btnRef = useRef(null);
  const ringRef = useRef(null);
  const arrowRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(btnRef.current, { autoAlpha: 0, y: 20, scale: 0.8 });

      let shown = false;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          // Ring scroll progress dikhati hai
          ringRef.current.style.strokeDashoffset = CIRC * (1 - self.progress);

          const should = self.scroll() > SHOW_AFTER;
          if (should !== shown) {
            shown = should;
            gsap.to(btnRef.current, {
              autoAlpha: should ? 1 : 0,
              y: should ? 0 : 20,
              scale: should ? 1 : 0.8,
              duration: 0.4,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        },
      });
    }, btnRef);

    return () => ctx.revert();
  }, []);

  const goTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      window.scrollTo({ top: 0 });
      return;
    }

    // Tez scroll (0.8s). Bilkul instant chahiye to: window.scrollTo({ top: 0 })
    gsap.to(window, {
      scrollTo: { y: 0, autoKill: true },
      duration: 0.8,
      ease: "power3.inOut",
    });

    // Arrow upar udke neeche se wapas aata hai
    gsap
      .timeline()
      .to(arrowRef.current, { y: -22, autoAlpha: 0, duration: 0.25, ease: "power2.in" })
      .set(arrowRef.current, { y: 22 })
      .to(arrowRef.current, { y: 0, autoAlpha: 1, duration: 0.35, ease: "power3.out" });
  };

  const hoverIn = () => {
    gsap.to(arrowRef.current, {
      y: -3,
      duration: 0.4,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      overwrite: "auto",
    });
  };
  const hoverOut = () => {
    gsap.to(arrowRef.current, { y: 0, duration: 0.3, overwrite: "auto" });
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={goTop}
      onMouseEnter={hoverIn}
      onMouseLeave={hoverOut}
      onFocus={hoverIn}
      onBlur={hoverOut}
      aria-label="Back to top"
      className="group fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-[#D4AF37] backdrop-blur-xl transition-[background-color,color,box-shadow] duration-300 hover:bg-[#D4AF37] hover:text-[#15130D] hover:shadow-[0_8px_30px_rgba(212,175,55,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 sm:bottom-8 sm:right-8"
    >
      {/* Scroll progress ring */}
      <svg
        className="pointer-events-none absolute inset-0 -rotate-90"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r={RADIUS} stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
        <circle
          ref={ringRef}
          cx="24"
          cy="24"
          r={RADIUS}
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
          className="transition-[stroke] duration-300 group-hover:stroke-[#15130D]"
        />
      </svg>

      <ArrowUp ref={arrowRef} size={18} strokeWidth={2.2} />
    </button>
  );
}

export default ScrollToTop;
