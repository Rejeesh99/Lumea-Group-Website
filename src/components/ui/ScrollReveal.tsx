'use client';

import { useEffect } from 'react';

/**
 * Site-wide FadeUp: reveal page sections and their main content blocks as
 * they enter the viewport. No wrapper is rendered, preserving page layout.
 */
export function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          'main section',
          'main article',
          'main section > header',
          'main section > div',
          'main section [class*="grid"] > *',
          'main article > div',
          'main [data-fade-up]',
        ].join(', ')
      )
    );

    const uniqueTargets = [...new Set(targets)];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      uniqueTargets.forEach((element) => element.classList.add('fade-up-visible'));
      return;
    }

    uniqueTargets.forEach((element) => element.classList.add('fade-up'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('fade-up-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    uniqueTargets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
