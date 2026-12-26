import { ChevronUp } from 'lucide-react';
import { LiveDot } from '@/components/pulse';

const POLL = {
  question: 'What should we focus on next quarter?',
  options: [
    { label: 'Customer onboarding', percent: 45, color: 'var(--brand)' },
    { label: 'Faster releases', percent: 35, color: 'var(--data-2)' },
    { label: 'Hiring', percent: 20, color: 'var(--data-3)' },
  ],
};

const QUESTIONS = [
  { text: 'Will the new tooling reach every team?', votes: 47 },
  { text: 'How are we measuring success this year?', votes: 31 },
  { text: 'Can we get the slides afterwards?', votes: 12 },
];

/**
 * An illustration of the host's live view, drawn at its real size so every
 * label is readable. Phones get the poll and the top question only.
 */
export function HostDashboard() {
  return (
    <figure className="w-full">
      <figcaption className="sr-only">
        Example of the host view during a quarterly all-hands: a live poll with 120 votes, and
        audience questions ranked by upvotes.
      </figcaption>

      <div
        aria-hidden="true"
        className="overflow-hidden rounded-xl border border-border bg-surface-card shadow-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
              <LiveDot live={false} sizeClass="h-2 w-2" />
              Live · 128 joined
            </div>
            <div className="mt-1 truncate font-display text-lg font-bold tracking-tight sm:text-xl">
              Quarterly all-hands
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-xs text-ink-muted">Join code</div>
            <div className="font-mono text-base font-bold tracking-[0.18em] sm:text-lg">QZ7K2P</div>
          </div>
        </div>

        <div className="grid gap-px bg-border sm:grid-cols-[1.1fr_1fr] lg:grid-cols-1 xl:grid-cols-[1.1fr_1fr]">
          <div className="bg-surface-card p-5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="font-semibold">Live poll</span>
              <span className="tabular-nums">120 votes</span>
            </div>
            <div className="mt-2 font-semibold leading-snug">{POLL.question}</div>
            <div className="mt-5 space-y-4">
              {POLL.options.map((option) => (
                <div key={option.label}>
                  <div className="flex justify-between text-sm">
                    <span>{option.label}</span>
                    <span className="font-semibold tabular-nums">{option.percent}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-sunken">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${option.percent}%`, background: option.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-raised p-5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="font-semibold">Questions</span>
              <span>Most upvoted</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {QUESTIONS.map((question, index) => (
                <li
                  key={question.text}
                  className={`items-center gap-3 rounded-md border border-border bg-surface-card p-3 ${
                    index === 0 ? 'flex' : 'hidden sm:flex'
                  }`}
                >
                  <span className="flex w-9 shrink-0 flex-col items-center rounded-sm bg-brand-subtle py-1 text-brand-subtle-text">
                    <ChevronUp className="h-3.5 w-3.5" />
                    <span className="text-sm font-bold leading-none tabular-nums">
                      {question.votes}
                    </span>
                  </span>
                  <span className="text-sm leading-snug">{question.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </figure>
  );
}
