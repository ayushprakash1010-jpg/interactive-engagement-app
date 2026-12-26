'use client';

import * as React from 'react';
import { Building2, Check, GraduationCap, Mic2, Monitor, Presentation } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from './motion/reveal';
import { SectionHeading } from './section-heading';

/**
 * Workplace sessions come first, classrooms last. Every activity named here
 * exists in the product; the agendas are examples written for this page.
 */
const USE_CASES = [
  {
    id: 'all-hands',
    label: 'All-hands',
    Icon: Building2,
    title: 'Answer the questions people actually have',
    body: 'Leadership updates work better when the room can talk back. Let people ask without giving their name, and let everyone else vote on what matters.',
    points: [
      'Anonymous questions, ranked by upvotes',
      'A review queue, so you approve questions before they appear',
      'Quick polls to check how an update landed',
    ],
    agenda: [
      { type: 'Word cloud', text: 'How are you arriving today, in one word?' },
      { type: 'Poll', text: 'What should we focus on next quarter?' },
      { type: 'Q&A', text: 'Ask leadership anything' },
      { type: 'Feedback', text: 'Was this hour useful?' },
    ],
  },
  {
    id: 'webinars',
    label: 'Webinars',
    Icon: Monitor,
    title: 'Give remote viewers something to do',
    body: 'People join from a link, code or QR in their browser, so they can take part without leaving the call for long.',
    points: [
      'Polls that show who is in the audience',
      'Questions collected in one queue, not lost in chat',
      'A feedback form before people drop off',
    ],
    agenda: [
      { type: 'Poll', text: 'Which best describes your role?' },
      { type: 'Q&A', text: 'Questions during the demo' },
      { type: 'Poll', text: 'What would you like to see next?' },
      { type: 'Feedback', text: 'Rate the session' },
    ],
  },
  {
    id: 'training',
    label: 'Training',
    Icon: Presentation,
    title: 'Find out what stuck before people leave',
    body: 'Check understanding while there is still time to explain it again, with timed quizzes and open questions.',
    points: [
      'Timed quizzes with points and a live leaderboard',
      'Correct-answer rates for every question',
      'Surveys for what to cover next time',
    ],
    agenda: [
      { type: 'Poll', text: 'How confident are you with this topic?' },
      { type: 'Quiz', text: 'Five questions on part one' },
      { type: 'Q&A', text: 'What is still unclear?' },
      { type: 'Survey', text: 'Training follow-up' },
    ],
  },
  {
    id: 'conferences',
    label: 'Conferences',
    Icon: Mic2,
    title: 'Bring the audience into the talk',
    body: 'Put a QR code on the first slide. Attendees scan it, and their answers appear on the big screen.',
    points: [
      'One code or QR to join from the audience',
      'Word clouds and polls made for a projector',
      'Speaker feedback at the end of each session',
    ],
    agenda: [
      { type: 'Word cloud', text: 'What brought you here?' },
      { type: 'Poll', text: 'Where is your team on this today?' },
      { type: 'Q&A', text: 'Questions for the speaker' },
      { type: 'Feedback', text: 'Rate this talk' },
    ],
  },
  {
    id: 'classrooms',
    label: 'Classrooms',
    Icon: GraduationCap,
    title: 'Hear from the quiet students too',
    body: 'Students can answer and ask without putting a hand up, so you hear from more than the front row.',
    points: [
      'Timed quizzes with a live leaderboard',
      'Anonymous questions for students who won’t speak up',
      'Word clouds for recaps and brainstorming',
    ],
    agenda: [
      { type: 'Word cloud', text: 'One thing you remember from last week' },
      { type: 'Quiz', text: 'Concept check' },
      { type: 'Q&A', text: 'Questions about the assignment' },
      { type: 'Poll', text: 'How was the pace today?' },
    ],
  },
] as const;

type UseCaseId = (typeof USE_CASES)[number]['id'];

/** Tab ids double as link targets: the footer links to #use-case-webinars and so on. */
const HASH_PREFIX = '#use-case-';

export function LandingUseCases() {
  const [activeId, setActiveId] = React.useState<UseCaseId>('all-hands');
  const tabs = React.useRef<Partial<Record<UseCaseId, HTMLButtonElement | null>>>({});
  const active = USE_CASES.find((useCase) => useCase.id === activeId) ?? USE_CASES[0];

  React.useEffect(() => {
    const selectFromHash = () => {
      const id = window.location.hash.slice(HASH_PREFIX.length);
      const match = window.location.hash.startsWith(HASH_PREFIX)
        ? USE_CASES.find((useCase) => useCase.id === id)
        : undefined;
      if (match) setActiveId(match.id);
    };
    selectFromHash();
    window.addEventListener('hashchange', selectFromHash);
    return () => window.removeEventListener('hashchange', selectFromHash);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const index = USE_CASES.findIndex((useCase) => useCase.id === activeId);
    const last = USE_CASES.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    const target = next === undefined ? undefined : USE_CASES[next];
    if (!target) return;
    event.preventDefault();
    setActiveId(target.id);
    tabs.current[target.id]?.focus();
  };

  return (
    <section id="use-cases" className="landing-section scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-container-xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Use cases"
            title="One tool for every kind of session"
            lead="Start with the format you run most often. The activities are the same everywhere."
            layout="split"
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Use cases"
          onKeyDown={onKeyDown}
          className="mt-10 flex flex-wrap gap-2"
        >
          {USE_CASES.map(({ id, label, Icon }) => {
            const selected = id === activeId;
            return (
              <button
                key={id}
                ref={(node) => {
                  tabs.current[id] = node;
                }}
                type="button"
                role="tab"
                id={`use-case-${id}`}
                aria-selected={selected}
                aria-controls="use-case-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(id)}
                className={cn(
                  'inline-flex min-h-11 scroll-mt-28 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                  selected
                    ? 'border-brand bg-brand-subtle text-brand-subtle-text'
                    : 'border-border bg-surface-card text-ink-secondary hover:border-[var(--border-strong)] hover:text-ink-primary',
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div
          key={active.id}
          id="use-case-panel"
          role="tabpanel"
          aria-labelledby={`use-case-${active.id}`}
          tabIndex={0}
          className="landing-panel-in mt-8 grid gap-10 rounded-sm lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h3 className="text-2xl font-bold">{active.title}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-ink-muted">{active.body}</p>
            <ul className="mt-6 space-y-3">
              {active.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface-card p-6 shadow-sm">
            <p className="text-sm font-semibold text-ink-muted">Sample agenda</p>
            <ol className="mt-4 divide-y divide-border">
              {active.agenda.map((item, index) => (
                <li key={item.text} className="flex gap-4 py-3.5 last:pb-0">
                  <span className="w-4 shrink-0 font-mono text-sm leading-6 text-ink-muted">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-brand">{item.type}</span>
                    <span className="block">{item.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
