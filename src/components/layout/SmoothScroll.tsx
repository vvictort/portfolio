import React, { useEffect } from "react";
import Lenis from "lenis";
import { MotionGlobalConfig } from "framer-motion";

const MOBILE_MENU_TOGGLE_EVENT = "portfolio:mobile-menu-toggle";

const prefersReducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Every framer-motion island shares this config; skip all animations when the visitor asks for less motion.
if (prefersReducedMotion) MotionGlobalConfig.skipAnimations = true;

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion) return;
    const lenis = new Lenis({
      duration: 0.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    function handleMobileMenuToggle(event: Event) {
      const { isOpen } = (event as CustomEvent<{ isOpen?: boolean }>).detail ?? {};

      if (isOpen) {
        lenis.stop();
        return;
      }

      lenis.start();
    }

    window.addEventListener(MOBILE_MENU_TOGGLE_EVENT, handleMobileMenuToggle);
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener(MOBILE_MENU_TOGGLE_EVENT, handleMobileMenuToggle);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}
