'use client';

import * as React from 'react';
import { Check, Pause, Play } from 'lucide-react';
import { LiveDot } from '@/components/pulse';
import { Count } from '@/components/marketing/motion/count';
import { SignalLine } from '@/components/marketing/motion/signal-line';
import { useCanPlay, useSceneClock } from '@/components/marketing/motion/use-scene-clock';
import { cn } from '@/lib/utils';
import { HostDashboard, VoteTotal } from './host-dashboard';
import {
  LOOP,
  POLL,
  STILL,
  percentages,
  visitorScript,
  type Frame,
  type Script,
} from './hero-script';
import { Phone } from './phone';

/**
 * A phone and the host's screen, joined by one line. It loops quietly until
 * someone votes; then it follows that vote through once and stops.
 */
export function HeroStage() {
  const ref = React.useRef<HTMLElement>(null);
  const { canPlay, reduced } = useCanPlay(ref);
  const [paused, setPaused] = React.useState(false);
  const [visitor, setVisitor] = React.useState<{ script: Script; choice: number } | null>(null);
  const [signals, setSignals] = React.useState(0);

  const script = visitor?.script ?? (reduced ? STILL : LOOP);
  const { step } = useSceneClock({
    marks: script.marks,
    duration: script.duration,
    loop: script.loop,
    // A tap always plays out, even if the visitor paused the loop earlier.
    running: canPlay && (visitor !== null || !paused),
  });
  const frame = script.frames[step] ?? script.frames[0]!;
  const settled = visitor !== null && step === script.frames.length - 1;

  React.useEffect(() => {
    if (frame.sending) setSignals((count) => count + 1);
  }, [frame.sending, visitor]);

  const vote = (choice: number) =>
    setVisitor({ script: visitorScript(frame, choice, reduced), choice });

  const togglePlay = () => {
    if (visitor) {
      setVisitor(null);
      setPaused(false);
    } else {
      setPaused((value) => !value);
    }
  };

  const signal = frame.sending || frame.landed ? signals : null;
  const percents = percentages(frame.votes);
  const total = frame.votes.reduce((sum, count) => sum + count, 0);

  return (
    <figure ref={ref} className="w-full">
      {/* Phones: visitors are already holding one, so they get the poll itself. */}
      <PollCard frame={frame} signal={signal} onVote={vote} />

      <div className="relative hidden sm:block">
        <div className="absolute -bottom-5 left-0 top-[92px] z-10 w-[188px]">
          <Phone frame={frame} onVote={vote} />
        </div>
        <HostDashboard frame={frame} signal={signal} />
      </div>

      <figcaption className="mt-4 flex min-h-11 items-center justify-between gap-4 text-sm text-ink-muted sm:pl-[212px]">
        <span>
          <span className="sr-only">
            Example of a live poll during a quarterly all-hands, seen from a participant’s phone and
            from the host’s screen.{' '}
          </span>
          Example session. Tap an answer to try it.
        </span>
        {reduced || (visitor && !settled) ? null : (
          <button
            type="button"
            onClick={togglePlay}
            className="-mr-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm px-2 font-semibold text-ink-secondary transition-colors hover:text-ink-primary"
          >
            {visitor || paused ? (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
            {visitor ? 'Replay' : paused ? 'Play' : 'Pause'}
            <span className="sr-only"> example</span>
          </button>
        )}
      </figcaption>

      <p className="sr-only" aria-live="polite">
        {visitor && frame.counted === visitor.choice && (frame.landed || reduced)
          ? `Your vote is in. ${POLL.options[visitor.choice]?.label} has ${percents[visitor.choice]}% of ${total} votes.`
          : ''}
      </p>
    </figure>
  );
}

function PollCard({
  frame,
  signal,
  onVote,
}: {
  frame: Frame;
  signal: number | null;
  onVote: (choice: number) => void;
}) {
  const percents = percentages(frame.votes);
  return (
    <div
      className="landing-dashboard overflow-hidden rounded-xl border border-border bg-surface-card p-5 shadow-xl sm:hidden"
      data-hidden={frame.hidden}
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-ink-muted">
        <LiveDot live={false} sizeClass="h-2 w-2" />
        <span>
          Live · <Count value={frame.joined} /> joined
        </span>
      </div>
      <p className="mt-3 text-lg font-semibold leading-snug">{POLL.question}</p>
      <div
        role="group"
        aria-label="Try it: vote in the example poll"
        className="landing-values mt-4 space-y-2.5"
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
                'relative block w-full overflow-hidden rounded-md border px-3.5 pb-3.5 pt-3 text-left transition-colors',
                picked ? 'border-brand' : 'border-border',
              )}
            >
              <span className="flex items-center justify-between gap-3 font-semibold">
                <span className="inline-flex items-center gap-2">
                  {option.label}
                  {picked ? <Check className="h-4 w-4 text-brand" aria-hidden="true" /> : null}
                </span>
                <Count value={percents[index] ?? 0} suffix="%" />
              </span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-surface-sunken">
                <span
                  className="landing-bar block h-full rounded-full"
                  style={{
                    background: option.color,
                    transform: `translateX(${(percents[index] ?? 0) - 100}%)`,
                  }}
                />
              </span>
            </button>
          );
        })}
      </div>
      <div className="-ml-5 mt-3 flex items-center gap-3" aria-hidden="true">
        <SignalLine signal={signal} className="min-w-0 flex-1" />
        <VoteTotal frame={frame} />
      </div>
    </div>
  );
}
