'use client';

import { useEffect } from 'react';

/**
 * Adds a gentle, one-time reveal to content as it enters the viewport.
 * This component intentionally renders no wrapper, so it can sit in the
 * root layout without changing the page structure.
 */
export function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main section, main article, main .lumea-depth-card'
      )
    );

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      targets.forEach((element) => element.classList.add('scroll-reveal-visible'));
      return;
    }

    targets.forEach((element) => element.classList.add('scroll-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
