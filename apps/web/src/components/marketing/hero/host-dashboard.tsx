import { ChevronUp, Sparkles } from 'lucide-react';
import { LiveDot } from '@/components/pulse';
import { Count } from '@/components/marketing/motion/count';
import { SignalLine } from '@/components/marketing/motion/signal-line';
import { cn } from '@/lib/utils';
import { POLL, QUESTIONS, SUMMARY, percentages, type Frame } from './hero-script';

/** Total votes, with a "+1" that appears when the phone's vote arrives. */
export function VoteTotal({ frame }: { frame: Frame }) {
  return (
    <span className="relative whitespace-nowrap text-sm font-semibold">
      <Count value={frame.votes.reduce((sum, count) => sum + count, 0)} /> votes
      <span
        className={cn(
          'absolute -top-5 right-0 rounded-full bg-brand px-1.5 text-xs font-bold leading-5 text-brand-foreground transition duration-300',
          frame.landed ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0',
        )}
      >
        +1
      </span>
    </span>
  );
}

/**
 * The host's view of the same poll. Decorative: the figure caption describes it.
 * Its left edge sits behind the phone, so all text starts to the right of the phone.
 */
export function HostDashboard({ frame, signal }: { frame: Frame; signal: number | null }) {
  const percents = percentages(frame.votes);
  const ranked = frame.upvotes
    .map((votes, id) => ({ votes, id }))
    .sort((a, b) => b.votes - a.votes)
    .map((entry) => entry.id);

  return (
    <div
      aria-hidden="true"
      className="landing-dashboard overflow-hidden rounded-xl border border-border bg-surface-card shadow-xl"
      data-hidden={frame.hidden}
    >
      <div className="landing-dashboard-row flex items-center justify-between gap-4 border-b border-border py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
            <LiveDot live={false} sizeClass="h-2 w-2" />
            <span>
              Live · <Count value={frame.joined} /> joined
            </span>
          </div>
          <div className="mt-1 truncate font-display text-lg font-bold tracking-tight">
            Quarterly all-hands
          </div>
        </div>
        <div className="shrink-0 text-right lg:hidden xl:block">
          <div className="text-xs text-ink-muted">Join code</div>
          <div className="font-mono text-base font-bold tracking-[0.18em]">QZ7K2P</div>
        </div>
      </div>

      <div className="flex items-center gap-3 pr-5 pt-4">
        <SignalLine signal={signal} className="min-w-0 flex-1" />
        <VoteTotal frame={frame} />
      </div>

      <div className="landing-dashboard-row pb-5 pt-1">
        <div className="font-semibold leading-snug">{POLL.question}</div>
        <div className="landing-values mt-3.5 space-y-3">
          {POLL.options.map((option, index) => (
            <div key={option.label}>
              <div className="flex justify-between text-sm">
                <span>{option.label}</span>
                <span className="font-semibold">
                  <Count value={percents[index] ?? 0} suffix="%" />
                </span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-sunken">
                <div
                  className="landing-bar h-full rounded-full"
                  style={{
                    background: option.color,
                    transform: `translateX(${(percents[index] ?? 0) - 100}%)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="landing-dashboard-row border-t border-border bg-surface-raised pb-5 pt-3.5">
        <div className="flex justify-between text-xs text-ink-muted">
          <span className="font-semibold">Questions</span>
          <span>Most upvoted</span>
        </div>
        <div className="landing-questions landing-values relative mt-2.5 overflow-hidden">
          {QUESTIONS.map((text, id) => (
            <div
              key={text}
              className="landing-question absolute inset-x-0 top-0 flex items-center gap-3 rounded-md border border-border bg-surface-card px-2.5"
              style={{
                transform: `translateY(calc(${ranked.indexOf(id)} * var(--question-step)))`,
              }}
            >
              <span className="inline-flex w-10 shrink-0 items-center gap-0.5 text-sm font-bold text-brand">
                <ChevronUp className="h-3.5 w-3.5" />
                <Count value={frame.upvotes[id] ?? 0} />
              </span>
              <span className="line-clamp-2 text-sm leading-tight">{text}</span>
            </div>
          ))}
          <div
            className="landing-summary absolute inset-x-0 bottom-0 flex items-center gap-2.5 rounded-md border border-ai-border bg-ai-subtle px-3 text-sm font-medium leading-tight text-ai-subtle-text"
            data-shown={frame.summary}
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            {SUMMARY}
          </div>
        </div>
      </div>
    </div>
  );
}
