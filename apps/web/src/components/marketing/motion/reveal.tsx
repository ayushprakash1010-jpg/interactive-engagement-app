'use client';

import * as React from 'react';

/**
 * Fades content up the first time it scrolls into view.
 *
 * Content is visible in the server HTML and is only hidden here, once scripts
 * are running and only if it is still below the fold. Nothing can therefore get
 * stuck invisible, and nothing already on screen flickers.
 *
 * With `stagger`, each direct child arrives slightly after the one before it.
 * The styles are in styles/pulse/tokens/marketing.css.
 */
export function Reveal({
  children,
  stagger = false,
  className,
}: {
  children: React.ReactNode;
  stagger?: boolean;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.reveal = 'pending';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.dataset.reveal = 'in';
        observer.disconnect();
      },
      // The huge top margin counts anything already scrolled past as seen, so
      // jumping to #pricing doesn't leave hidden sections above it.
      { rootMargin: '100000px 0px -12% 0px' },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={className} data-stagger={stagger ? '' : undefined}>
      {children}
    </div>
  );
}
