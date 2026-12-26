import Link from 'next/link';
import { Wordmark } from '@/components/pulse';

/** Same-page links are plain anchors so the use-case tabs can react to the hash. */
const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { href: '#features', label: 'Features' },
      { href: '#how-it-works', label: 'How it works' },
      { href: '#integrations', label: 'Integrations' },
      { href: '#pricing', label: 'Pricing' },
      { href: '#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Use cases',
    links: [
      { href: '#use-case-all-hands', label: 'All-hands' },
      { href: '#use-case-webinars', label: 'Webinars' },
      { href: '#use-case-training', label: 'Training' },
      { href: '#use-case-conferences', label: 'Conferences' },
      { href: '#use-case-classrooms', label: 'Classrooms' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
      { href: '/support', label: 'Support' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-raised">
      <div className="mx-auto max-w-container-xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Pulse home" className="inline-flex">
              <Wordmark width={116} />
            </Link>
            <p className="mt-4 text-sm leading-6 text-ink-muted">
              Live polls, Q&A, quizzes, word clouds and surveys for meetings, webinars, training and
              classrooms.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-sm font-semibold tracking-normal">{column.title}</h3>
                <ul className="mt-3 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block py-1 text-sm text-ink-muted transition-colors hover:text-ink-primary"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-sm text-ink-muted">
          &copy; {new Date().getFullYear()} Pulse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
