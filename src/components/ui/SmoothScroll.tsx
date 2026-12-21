'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Site-wide Lenis controller. Uses a gentle lerp for smooth, inertial wheel
 * scrolling while leaving native touch scrolling intact on mobile.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
