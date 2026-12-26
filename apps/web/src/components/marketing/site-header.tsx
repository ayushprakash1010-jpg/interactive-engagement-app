'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Wordmark } from '@/components/pulse';
import { SIGNUP_HREF } from '@/lib/site';
import { useAuth } from '@/lib/use-auth';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#use-cases', label: 'Use cases' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
];

export function SiteHeader() {
  const { isAuthenticated, isLoading } = useAuth();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const signedIn = !isLoading && isAuthenticated;

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount in case the page is already scrolled.
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [mobileOpen]);

  const primaryAction = signedIn ? (
    <Button asChild>
      <Link href="/dashboard">Go to dashboard</Link>
    </Button>
  ) : (
    <Button asChild>
      <a href={SIGNUP_HREF}>Start free</a>
    </Button>
  );

  return (
    <header className="landing-header sticky top-0 z-40 w-full" data-solid={scrolled || mobileOpen}>
      <div className="mx-auto flex h-16 max-w-container-xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Pulse home" className="flex min-h-11 shrink-0 items-center">
          <Wordmark width={116} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <ThemeToggle iconOnly />
          <Button asChild variant="ghost">
            <Link href="/join">Join with a code</Link>
          </Button>
          {signedIn ? null : (
            <Button asChild variant="ghost">
              <Link href="/login">Log in</Link>
            </Button>
          )}
          <div className="ml-2">{primaryAction}</div>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {primaryAction}
          <button
            type="button"
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink-secondary transition-colors hover:text-ink-primary"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="landing-mobile-menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="landing-mobile-menu"
        hidden={!mobileOpen}
        className="border-t border-border bg-surface-canvas shadow-lg lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto max-w-container-xl px-6 py-3">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center text-base font-medium"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="mt-2 flex items-center gap-2 border-t border-border pt-4">
            <Button asChild variant="outline" className="flex-1">
              <Link href="/join">Join with a code</Link>
            </Button>
            {signedIn ? null : (
              <Button asChild variant="outline" className="flex-1">
                <Link href="/login">Log in</Link>
              </Button>
            )}
            <ThemeToggle iconOnly />
          </div>
        </nav>
      </div>
    </header>
  );
}
