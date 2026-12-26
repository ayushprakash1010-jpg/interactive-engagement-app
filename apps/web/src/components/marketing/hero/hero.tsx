import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LandingDemoButton } from '@/components/marketing/landing-video-buttons';
import { SIGNUP_HREF } from '@/lib/site';
import { HostDashboard } from './host-dashboard';

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-container-xl items-center gap-12 px-6 pb-16 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="landing-rise">
          <p className="text-sm font-semibold text-brand">
            For all-hands, webinars, training and classrooms
          </p>
          <h1 className="landing-h1 mt-4">
            Hear from the whole {/* Kept together so the dot never wraps onto a line of its own. */}
            <span className="whitespace-nowrap">
              room<span className="sr-only">.</span>
              <span className="landing-dot" aria-hidden="true" />
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-muted">
            Ask a question and everyone answers from their phone, with no app and no account.
            Results reach the big screen as people vote.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="xl">
              <a href={SIGNUP_HREF}>
                Start free
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <LandingDemoButton />
          </div>
          <p className="mt-5 text-sm text-ink-muted">
            Free for up to 50 participants a month. No credit card needed.
          </p>
        </div>

        <HostDashboard />
      </div>
    </section>
  );
}
