'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { SALES_HREF } from '@/lib/site';
import { Reveal } from './motion/reveal';
import { SectionHeading } from './section-heading';

const link = 'font-semibold text-brand underline underline-offset-4 hover:text-brand-hover';

const FAQ_ITEMS: { question: string; answer: React.ReactNode }[] = [
  {
    question: 'Do participants need an account?',
    answer:
      'No. They join in a browser with a 6-character code or a QR scan. Only the host needs a Pulse account.',
  },
  {
    question: 'Can people stay anonymous?',
    answer:
      'Yes. Participants can join without giving a name, and hosts can allow anonymous questions.',
  },
  {
    question: 'What does the Free plan include?',
    answer:
      'Up to 50 participants and 25 AI requests a month, with every activity type. No credit card needed.',
  },
  {
    question: 'How many people can join?',
    answer: (
      <>
        The Free plan covers 50 participants a month. Paid plans have no monthly limit. If you are
        planning a very large live event,{' '}
        <a href={SALES_HREF} className={link}>
          talk to us first
        </a>{' '}
        so we can prepare for it.
      </>
    ),
  },
  {
    question: 'What does the AI do?',
    answer:
      'It drafts polls, quizzes, surveys or a whole session from a description, and summarizes open answers and questions into themes. You edit the draft and decide what goes live.',
  },
  {
    question: 'Can I export results?',
    answer: 'Yes, as CSV or PDF on the Basic plan and above.',
  },
  {
    question: 'Does it work with Zoom, Teams and Google Meet?',
    answer:
      'Yes. You can host from inside all three. Pulse also runs in a sidebar in PowerPoint and Google Slides, which both need a manual install.',
  },
  {
    question: 'Do you support single sign-on?',
    answer: (
      <>
        Not as a self-serve setting yet. If your organization needs SAML,{' '}
        <a href={SALES_HREF} className={link}>
          contact us
        </a>{' '}
        and we can discuss setting it up.
      </>
    ),
  },
];

function FaqItem({ question, answer }: { question: string; answer: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <div>
      <h3 className="font-sans text-base font-semibold tracking-normal">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-brand"
        >
          {question}
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-base ease-standard ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        data-open={open}
        className="landing-faq-panel"
      >
        <div>
          <p className="max-w-2xl pb-5 leading-relaxed text-ink-muted">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function LandingFaq() {
  return (
    <section
      id="faq"
      className="landing-section scroll-mt-16 border-t border-border bg-surface-raised"
    >
      <div className="mx-auto grid max-w-container-xl gap-10 px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Before your first session"
            lead={
              <>
                Something else on your mind?{' '}
                <a href="/support" className={link}>
                  Ask our team
                </a>
                .
              </>
            }
          />
        </Reveal>
        <Reveal>
          <div className="divide-y divide-border border-y border-border">
            {FAQ_ITEMS.map((item) => (
              <FaqItem key={item.question} {...item} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
