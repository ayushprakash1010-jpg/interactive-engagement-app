import { Check, ChevronUp } from 'lucide-react';
import { POLL, QUESTIONS } from '@/components/marketing/hero/hero-script';
import { cn } from '@/lib/utils';

const QUESTION = QUESTIONS[0];

function Card({
  show,
  order = 0,
  className,
  children,
}: {
  show: boolean;
  /** Cards in the same beat arrive one after the other. */
  order?: 0 | 1;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('scene-card', className)} data-shown={show} data-order={order}>
      {children}
    </div>
  );
}

/** The bits of interface around Riya. HTML rather than SVG, so the text stays sharp. */
export function RiyaCards({ beat }: { beat: 0 | 1 | 2 }) {
  return (
    <div aria-hidden="true" className="text-ink-primary">
      <Card show={beat === 0} className="left-3 top-3 rounded-bl-sm sm:left-[4%] sm:top-[7%]">
        <p className="text-xs text-ink-muted">On stage</p>
        <p className="font-semibold">Any questions?</p>
      </Card>
      <Card
        show={beat === 0}
        order={1}
        className="scene-card-thought right-3 top-[68px] max-w-[190px] sm:right-[4%] sm:top-[10%]"
      >
        <p className="text-xs text-ink-muted">Still in her head</p>
        <p className="mt-0.5 font-semibold leading-snug">{QUESTION}</p>
      </Card>

      <Card show={beat === 1} className="left-3 top-3 sm:left-[4%] sm:top-[9%]">
        <p className="font-mono font-bold tracking-[0.16em]">QZ7K2P</p>
        <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-brand">
          <Check className="h-3.5 w-3.5" />
          Joined, no account
        </p>
      </Card>
      <Card
        show={beat === 1}
        order={1}
        className="right-3 top-[72px] max-w-[190px] sm:right-[4%] sm:top-[12%]"
      >
        <p className="font-semibold leading-snug">{QUESTION}</p>
        <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-brand">
          <Check className="h-3.5 w-3.5" />
          Sent as Anonymous
        </p>
      </Card>

      <Card
        show={beat === 2}
        order={1}
        className="right-3 top-6 max-w-[212px] sm:right-[3%] sm:top-[6%]"
      >
        <div className="flex items-center gap-3">
          <span className="flex w-11 shrink-0 flex-col items-center rounded-sm bg-brand-subtle py-1.5 text-brand-subtle-text">
            <ChevronUp className="h-4 w-4" />
            <span className="text-lg font-bold leading-none tabular-nums">47</span>
          </span>
          <span>
            <span className="block text-xs text-ink-muted">Top question</span>
            <span className="mt-0.5 block font-semibold leading-snug">{QUESTION}</span>
          </span>
        </div>
      </Card>
    </div>
  );
}

/** Daniel's host view, a glance at a time. */
export function DanielCards({ beat }: { beat: 0 | 1 | 2 }) {
  return (
    <div aria-hidden="true" className="text-ink-primary">
      <Card show={beat === 0} className="left-3 top-3 sm:left-[4%] sm:top-[9%]">
        <p className="text-xs text-ink-muted">In the room</p>
        <p className="font-semibold">128 people</p>
      </Card>
      <Card
        show={beat === 0}
        order={1}
        className="scene-card-thought right-3 top-3 sm:right-[4%] sm:top-[14%]"
      >
        <p className="text-xs text-ink-muted">Questions</p>
        <p className="font-semibold">None yet</p>
      </Card>

      <Card show={beat === 1} className="left-3 top-3 max-w-[168px] sm:left-[4%] sm:top-[9%]">
        <p className="text-xs font-semibold text-brand">Poll is live</p>
        <p className="mt-0.5 font-semibold leading-snug">{POLL.question}</p>
      </Card>
      <Card show={beat === 1} order={1} className="right-3 top-3 sm:right-[4%] sm:top-[14%]">
        <p className="font-semibold tabular-nums">96 of 128</p>
        <p className="text-xs text-ink-muted">have answered</p>
      </Card>

      <Card
        show={beat === 2}
        order={1}
        className="inset-x-3 top-3 sm:left-auto sm:right-[3%] sm:top-[5%] sm:w-[264px]"
      >
        <p className="mb-2 hidden text-xs text-ink-muted sm:block">Questions, most upvoted first</p>
        <ol className="space-y-2">
          {QUEUE.map(({ votes, text }, index) => (
            <li
              key={text}
              className={cn(
                'flex items-start gap-2.5 leading-snug',
                index === 0 ? 'font-semibold' : 'text-ink-muted',
              )}
            >
              <span className="inline-flex w-9 shrink-0 items-center font-bold tabular-nums text-brand">
                <ChevronUp className="h-3.5 w-3.5" />
                {votes}
              </span>
              {text}
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

const QUEUE = [
  { votes: 47, text: QUESTIONS[0] },
  { votes: 33, text: QUESTIONS[1] },
];
