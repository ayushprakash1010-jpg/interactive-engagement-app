import { Check } from 'lucide-react';
import { LiveDot } from '@/components/pulse';
import { cn } from '@/lib/utils';
import { POLL, type Frame } from './hero-script';

/** The participant's side of the poll. The answers are real buttons. */
export function Phone({ frame, onVote }: { frame: Frame; onVote: (choice: number) => void }) {
  return (
    <div className="landing-phone rounded-[30px] p-[7px] shadow-xl">
      <div className="flex h-full flex-col rounded-[24px] bg-surface-canvas px-3.5 pb-4 pt-3">
        <span className="mx-auto h-1 w-12 rounded-full bg-[var(--border-strong)]" />
        <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <LiveDot live={false} sizeClass="h-1.5 w-1.5" />
            Live
          </span>
          <span className="font-mono font-semibold tracking-wider">QZ7K2P</span>
        </div>
        <p className="mt-4 text-[15px] font-semibold leading-snug">{POLL.question}</p>

        <div
          role="group"
          aria-label="Try it: vote in the example poll"
          className="mt-4 space-y-2 transition-opacity duration-300"
          style={{ opacity: frame.hidden ? 0 : 1 }}
        >
          {POLL.options.map((option, index) => {
            const picked = frame.picked === index;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={picked}
                onClick={() => onVote(index)}
                className={cn(
                  'flex min-h-11 w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-left text-[13px] font-semibold leading-tight transition-colors active:scale-[0.98]',
                  picked
                    ? 'border-brand bg-brand-subtle text-brand-subtle-text'
                    : 'border-border bg-surface-card hover:border-brand',
                )}
              >
                {option.label}
                <Check
                  className={cn('h-4 w-4 shrink-0 transition-opacity', !picked && 'opacity-0')}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <p className="mt-auto pt-4 text-center text-xs text-ink-muted" aria-hidden="true">
          {frame.picked === null || frame.hidden
            ? 'Tap to vote'
            : frame.sending
              ? 'Sending…'
              : 'Vote sent'}
        </p>
      </div>
    </div>
  );
}
