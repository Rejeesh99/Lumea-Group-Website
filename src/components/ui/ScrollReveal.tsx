'use client';

import { useEffect } from 'react';

/**
 * Observe reveal targets across the whole application, including content
 * mounted later during client-side navigation. Fixed UI (chat, cookie notice,
 * navigation and footer) is deliberately excluded from the reveal system.
 */
export function ScrollReveal() {
  useEffect(() => {
    const selector = [
      'main section',
      'main article',
      'main [data-fade-up]',
      'main [data-fade-up-group] > *',
      'main [class*="grid"] > *',
    ].join(', ');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const observed = new WeakSet<Element>();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('fade-up-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -28px 0px' }
    );

    const observeWithin = (root: ParentNode) => {
      if (root instanceof Element && root.matches(selector) && !observed.has(root)) {
        observed.add(root);
        root.classList.add('fade-up');
        revealObserver.observe(root);
      }

      root.querySelectorAll?.<HTMLElement>(selector).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        element.classList.add('fade-up');
        revealObserver.observe(element);
      });
    };

    // Observe all routes on initial load and any route content inserted later.
    observeWithin(document.querySelector('main') ?? document.body);
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement && (node.closest('main') || node.matches('main'))) {
            observeWithin(node);
          }
        });
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return null;
}
