import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  Cloud,
  LineChart,
  MessagesSquare,
  QrCode,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { AIBadge } from '@/components/pulse';
import { Button } from '@/components/ui/button';
import { AIShowcase } from '@/components/marketing/ai-showcase';
import {
  AIAgendaDemo,
  AnalyticsDemo,
  FeedbackDemo,
  JoinDemo,
  PollDemo,
  QADemo,
  QuizDemo,
  SurveyDemo,
  WordCloudDemo,
} from '@/components/marketing/feature-demos';
import { Hero } from '@/components/marketing/hero/hero';
import { LandingFaq } from '@/components/marketing/landing-faq';
import {
  IntegrationsStrip,
  LandingIntegrations,
} from '@/components/marketing/landing-integrations';
import { LandingPricing } from '@/components/marketing/landing-pricing';
import { LandingUseCases } from '@/components/marketing/landing-use-cases';
import { StepDemoLink } from '@/components/marketing/landing-video-buttons';
import { Reveal } from '@/components/marketing/motion/reveal';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SiteFooter } from '@/components/marketing/site-footer';
import { SiteHeader } from '@/components/marketing/site-header';
import { StoryCarousel } from '@/components/marketing/story/story-carousel';
import { SIGNUP_HREF } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: { absolute: 'Pulse: live polls, Q&A and quizzes for meetings and events' },
  description:
    'Ask a question and everyone answers from their phone. Live polls, Q&A, quizzes, word clouds and surveys for all-hands, webinars, training and classrooms.',
  alternates: { canonical: '/' },
};

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Live polls',
    body: 'Single choice, multiple choice, ratings and open text. Results move as votes arrive.',
    Demo: PollDemo,
  },
  {
    icon: MessagesSquare,
    title: 'Anonymous Q&A',
    body: 'People ask and upvote. You approve, answer or dismiss from one queue.',
    Demo: QADemo,
  },
  {
    icon: Trophy,
    title: 'Quizzes',
    body: 'Timed questions, points and a live leaderboard.',
    Demo: QuizDemo,
  },
  {
    icon: Cloud,
    title: 'Word clouds',
    body: 'Ask for a word and watch the common answers grow on the big screen.',
    Demo: WordCloudDemo,
  },
  {
    icon: Star,
    title: 'Feedback forms',
    body: 'Collect ratings and comments before people leave the room.',
    Demo: FeedbackDemo,
  },
  {
    icon: ClipboardList,
    title: 'Surveys',
    body: 'Several questions in one go, for sign-ups, follow-ups and audience profiles.',
    Demo: SurveyDemo,
  },
  {
    icon: LineChart,
    title: 'Analytics and reports',
    body: 'Participation, a response timeline and a breakdown of every activity. CSV and PDF exports on paid plans.',
    Demo: AnalyticsDemo,
  },
  {
    icon: QrCode,
    title: 'Join by code or QR',
    body: 'A 6-character code in any browser. No app and no account.',
    Demo: JoinDemo,
  },
  {
    icon: Sparkles,
    title: 'AI session drafts',
    body: 'Describe the session and get a first agenda to edit.',
    Demo: AIAgendaDemo,
    ai: true,
  },
];

const STEPS = [
  {
    title: 'Create an event',
    body: 'Add polls, quizzes and questions yourself, or start from an AI draft and edit it.',
    video: <StepDemoLink videoId="create-event" />,
  },
  {
    title: 'Share the code or QR',
    body: 'Put it on your first slide or paste the link in chat. People join in their browser.',
    video: <StepDemoLink videoId="getting-started" label="Watch the overview" />,
  },
  {
    title: 'Go live',
    body: 'Launch one activity at a time. Answers appear on your screen and on the projector.',
    video: <StepDemoLink videoId="live-poll" />,
  },
];

export default function LandingPage() {
  return (
    <div className="pulse-landing flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <Hero />
        <IntegrationsStrip />
        <StoryCarousel />

        <section id="features" className="landing-section scroll-mt-16">
          <div className="mx-auto max-w-container-xl px-6">
            <Reveal>
              <SectionHeading
                eyebrow="Features"
                title="Everything you can run in a live session"
                lead="Build it once, then launch each activity when the room is ready for it."
                layout="split"
              />
            </Reveal>

            <Reveal stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ icon: Icon, title, body, Demo, ai }) => (
                <div
                  key={title}
                  className="flex flex-col rounded-xl border border-border bg-surface-card p-6"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={cn('h-5 w-5 shrink-0', ai ? 'text-ai' : 'text-brand')}
                      aria-hidden="true"
                    />
                    <h3 className="text-lg font-semibold">{title}</h3>
                  </div>
                  <p className="mt-2 flex-1 text-ink-muted">{body}</p>
                  <div
                    aria-hidden="true"
                    className="mt-5 flex min-h-32 items-center rounded-lg bg-surface-raised p-4"
                  >
                    <Demo />
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <LandingUseCases />

        <section
          id="ai"
          className="landing-section scroll-mt-16 border-y border-border bg-surface-raised"
        >
          <div className="mx-auto grid max-w-container-xl gap-10 px-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-14">
            <Reveal>
              <AIBadge label="AI Studio" />
              <h2 className="landing-h2 mt-4">
                Describe your session. Pulse drafts the first version.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                During the session, Pulse can also summarize open answers and questions into themes.
                AI is a fast first draft you own, never autonomous.
              </p>
            </Reveal>
            <Reveal>
              <AIShowcase />
            </Reveal>
          </div>
        </section>

        <section id="how-it-works" className="landing-section scroll-mt-16">
          <div className="mx-auto max-w-container-xl px-6">
            <Reveal>
              <SectionHeading eyebrow="How it works" title="Live in three steps" />
            </Reveal>

            <Reveal>
              <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
                {STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex flex-col border-t-2 border-[var(--border-strong)] pt-6"
                  >
                    <span className="font-display text-4xl font-bold leading-none text-brand">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 max-w-sm text-ink-muted">{step.body}</p>
                    {step.video}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <LandingIntegrations />
        <LandingPricing />
        <LandingFaq />

        <section className="pulse-stage border-t border-border">
          <div className="landing-section mx-auto max-w-container-xl px-6 text-center">
            <h2 className="landing-h2 mx-auto max-w-2xl">Ask your next room a question</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">
              Create an event, share the code, and see who answers.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <a href={SIGNUP_HREF}>
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="xl" variant="outline" className="w-full sm:w-auto">
                <Link href="/join">Join with a code</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
