'use client';

import type { ReactNode } from 'react';

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
};

/* Keep page content visible on first paint; motion must never create blank sections. */
export function ScrollReveal({ children }: ScrollRevealProps) {
  return <div>{children}</div>;
}
