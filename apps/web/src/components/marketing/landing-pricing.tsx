'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SALES_HREF, SIGNUP_HREF } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Reveal } from './motion/reveal';
import { SectionHeading } from './section-heading';

/**
 * Limits match apps/api/src/billing/plan-config.ts. List only what exists:
 * Pro has no feature of its own yet, so its card says so instead of selling
 * custom branding (not built) or features Basic hosts already have.
 */
const PLANS = [
  {
    name: 'Free',
    monthlyPrice: 0,
    blurb: 'For trying Pulse with a small group.',
    features: [
      'Up to 50 participants a month',
      '25 AI requests a month',
      'Live polls, Q&A, quizzes, word clouds and surveys',
      'Live results on the big screen',
    ],
    cta: 'Start free',
    href: SIGNUP_HREF,
    primary: true,
  },
  {
    name: 'Basic',
    monthlyPrice: 499,
    blurb: 'For people who host regularly.',
    features: [
      'No monthly participant limit',
      'No monthly AI limit',
      'Q&A moderation and analytics',
      'CSV and PDF exports',
    ],
    cta: 'Get started',
    href: SIGNUP_HREF,
  },
  {
    name: 'Pro',
    monthlyPrice: 999,
    blurb: 'Pro-only features are still in development.',
    features: ['Everything in Basic'],
    cta: 'Get started',
    href: SIGNUP_HREF,
  },
  {
    name: 'Enterprise',
    monthlyPrice: null,
    blurb: 'For organizations with their own requirements.',
    features: ['Everything in Pro', 'Priority support', 'SSO (SAML) set up on request'],
    cta: 'Contact sales',
    href: SALES_HREF,
  },
];

const ANNUAL_DISCOUNT = 0.8; // 20% off

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export function LandingPricing() {
  const [annual, setAnnual] = React.useState(false);

  return (
    <section id="pricing" className="landing-section scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-container-xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Start free, then pay per host"
            lead="Participants never pay, and never need an account."
            layout="centered"
          />
          <div
            role="group"
            aria-label="Billing period"
            className="mx-auto mt-8 flex w-fit rounded-full border border-border bg-surface-card p-1"
          >
            {[
              { label: 'Monthly', value: false },
              { label: 'Annual, save 20%', value: true },
            ].map((option) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={annual === option.value}
                onClick={() => setAnnual(option.value)}
                className={cn(
                  'min-h-10 rounded-full px-5 text-sm font-semibold transition-colors',
                  annual === option.value
                    ? 'bg-brand text-brand-foreground'
                    : 'text-ink-muted hover:text-ink-primary',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => {
            const price =
              plan.monthlyPrice === null
                ? null
                : annual
                  ? Math.round(plan.monthlyPrice * ANNUAL_DISCOUNT)
                  : plan.monthlyPrice;
            const saving = plan.monthlyPrice && price ? (plan.monthlyPrice - price) * 12 : 0;

            return (
              <div
                key={plan.name}
                className="flex flex-col rounded-xl border border-border bg-surface-card p-6"
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted sm:min-h-12">{plan.blurb}</p>

                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tracking-tight tabular-nums">
                    {price === null ? 'Custom' : rupees(price)}
                  </span>
                  {price ? <span className="text-sm text-ink-muted">per host / month</span> : null}
                </p>
                {/* Takes up a line even when empty, so the buttons in a row stay level. */}
                <p className="mt-1 min-h-5 text-sm text-ink-muted max-sm:empty:hidden">
                  {saving > 0
                    ? `Billed annually, saves ${rupees(saving)} a year`
                    : price
                      ? 'Billed monthly'
                      : null}
                </p>

                <Button
                  asChild
                  size="lg"
                  variant={plan.primary ? 'default' : 'outline'}
                  className="mt-5 w-full"
                >
                  <a href={plan.href}>{plan.cta}</a>
                </Button>

                <ul className="mt-6 space-y-3 text-sm leading-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
