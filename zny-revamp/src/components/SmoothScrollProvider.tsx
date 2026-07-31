"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Smooth scroll provider using Lenis + GSAP ScrollTrigger.
 * Wraps children and initializes smooth scrolling on mount.
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const rafCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    // Force Lenis to recalculate scroll height after a short delay
    // This ensures it picks up all dynamically rendered content
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    resizeObserver.observe(document.body);

    // Also recalculate on window load
    const onLoad = () => lenis.resize();
    window.addEventListener("load", onLoad);

    return () => {
      gsap.ticker.remove(rafCb);
      lenis.destroy();
      resizeObserver.disconnect();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return <>{children}</>;
}
