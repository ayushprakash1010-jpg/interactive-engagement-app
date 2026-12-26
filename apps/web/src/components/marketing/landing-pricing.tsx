'use client';

import * as React from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SALES_HREF, SIGNUP_HREF } from '@/lib/site';
import { cn } from '@/lib/utils';
import { Count } from './motion/count';
import { Reveal } from './motion/reveal';
import { SectionHeading } from './section-heading';

/**
 * Limits match apps/api/src/billing/plan-config.ts. List only what exists.
 * Pro is left out until it has a feature of its own: today it adds nothing to
 * Basic. The plan itself is unchanged in the API and on the billing page.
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
    name: 'Enterprise',
    monthlyPrice: null,
    blurb: 'For organizations with their own requirements.',
    features: ['Everything in Basic', 'SSO (SAML) set up on request'],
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
            className="relative mx-auto mt-8 grid w-fit grid-cols-2 rounded-full border border-border bg-surface-card p-1"
          >
            <span
              aria-hidden="true"
              data-side={annual ? 'right' : 'left'}
              className="landing-toggle absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-brand"
            />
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
                  'relative min-h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-200',
                  annual === option.value
                    ? 'text-brand-foreground'
                    : 'text-ink-muted hover:text-ink-primary',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal stagger className="mt-12 grid gap-4 md:grid-cols-3">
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
                className="flex flex-col rounded-xl border border-border bg-surface-card p-6 md:p-5 lg:p-6"
              >
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted md:min-h-12 xl:min-h-0">
                  {plan.blurb}
                </p>

                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold tracking-tight tabular-nums">
                    {price === null ? 'Custom' : <Count value={price} prefix="₹" />}
                  </span>
                  {price ? (
                    <span className="whitespace-nowrap text-sm text-ink-muted md:text-xs lg:text-sm">
                      per host / month
                    </span>
                  ) : null}
                </p>
                {/* Takes up a line even when empty, so the buttons in a row stay level. */}
                <p className="mt-1 min-h-5 text-sm text-ink-muted md:min-h-10 lg:min-h-5 max-md:empty:hidden">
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
