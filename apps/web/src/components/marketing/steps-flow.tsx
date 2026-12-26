'use client';

import * as React from 'react';
import { BarChart3, MessagesSquare, QrCode, Trophy } from 'lucide-react';
import { LiveDot } from '@/components/pulse';
import { cn } from '@/lib/utils';
import { StepDemoLink } from './landing-video-buttons';

const STEPS = [
  {
    title: 'Create an event',
    body: 'Add polls, quizzes and questions yourself, or start from an AI draft and edit it.',
    video: <StepDemoLink videoId="create-event" />,
    Scene: CreateScene,
    /** How much of the line is drawn when it reaches this step. */
    at: 0.03,
  },
  {
    title: 'Share the code or QR',
    body: 'Put it on your first slide or paste the link in chat. People join in their browser.',
    video: <StepDemoLink videoId="getting-started" label="Watch the overview" />,
    Scene: ShareScene,
    at: 0.36,
  },
  {
    title: 'Go live',
    body: 'Launch one activity at a time. Answers appear on your screen and on the projector.',
    video: <StepDemoLink videoId="live-poll" />,
    Scene: LiveScene,
    at: 0.7,
  },
];

/**
 * Three steps on one line, which is drawn as you scroll: left to right on wide
 * screens, top to bottom on phones. It only ever draws forwards. Without
 * scripts, or with reduced motion, it is simply there.
 */
export function StepsFlow() {
  const ref = React.useRef<HTMLDivElement>(null);
  const drawn = useDrawnByScroll(ref);

  return (
    <div
      ref={ref}
      className="steps relative mt-12"
      style={{ '--drawn': drawn } as React.CSSProperties}
    >
      <StepsLine className="steps-track" />
      <StepsLine className="steps-ink" />

      <ol className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {STEPS.map(({ title, body, video, Scene, at }, index) => {
          const reached = drawn >= at;
          return (
            <li
              key={title}
              className="relative flex flex-col pl-14 md:pl-0 md:pt-16"
              data-reached={reached}
            >
              <span
                className={cn(
                  'absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 font-display text-lg font-bold transition-colors duration-300',
                  reached
                    ? 'border-brand bg-brand text-brand-foreground'
                    : 'border-[var(--border-strong)] bg-surface-canvas text-ink-muted',
                )}
              >
                {index + 1}
              </span>
              <h3 className="order-2 mt-5 text-xl font-semibold">{title}</h3>
              <p className="order-3 mt-2 max-w-sm text-ink-muted">{body}</p>
              <div className="order-4">{video}</div>
              <div
                aria-hidden="true"
                className="steps-scene order-1 h-44 overflow-hidden rounded-xl border border-border bg-surface-card p-5"
              >
                <Scene />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Returns 0 to 1, or 1 straight away when there is nothing to animate. */
function useDrawnByScroll(ref: React.RefObject<HTMLElement>) {
  const [drawn, setDrawn] = React.useState(1);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wide = window.matchMedia('(min-width: 768px)');

    let frame = 0;
    let furthest = 0;
    const measure = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const screen = window.innerHeight;
      const progress = wide.matches
        ? // The whole line is on screen at once, so tie it to a stretch of scrolling.
          (screen * 0.8 - top) / (screen * 0.4)
        : // The tip of the line stays about two thirds down the screen.
          (screen * 0.66 - top) / height;
      furthest = Math.max(furthest, Math.min(1, progress));
      setDrawn(Math.round(furthest * 200) / 200);
      if (furthest >= 1) stop();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    const stop = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };

    measure();
    if (furthest < 1) {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
    }
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [ref]);

  return drawn;
}

/** The pulse from the logo between each pair of steps. Drawn twice: a grey track, then the ink. */
function StepsLine({ className }: { className: string }) {
  return (
    <>
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className={cn('absolute inset-x-0 top-0 hidden h-10 w-full md:block', className)}
      >
        <path
          d="M0 20H206l9-14 14 28 9-19 6 5H616l9-14 14 28 9-19 6 5H1026l9-14 14 28 9-19 6 5H1200"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        viewBox="0 0 40 1200"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className={cn('absolute left-0 top-0 h-full w-10 md:hidden', className)}
      >
        <path
          d="M20 0V206l-12 9 24 14-17 9 5 6V616l-12 9 24 14-17 9 5 6V1026l-12 9 24 14-17 9 5 6V1200"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}

const ACTIVITIES = [
  { Icon: BarChart3, label: 'Opening poll' },
  { Icon: MessagesSquare, label: 'Open Q&A' },
  { Icon: Trophy, label: 'Closing quiz' },
];

function CreateScene() {
  return (
    <ul className="flex h-full flex-col justify-center gap-2">
      {ACTIVITIES.map(({ Icon, label }) => (
        <li
          key={label}
          className="steps-item flex h-10 items-center gap-3 rounded-md border border-border bg-surface-raised px-3 text-sm font-medium"
        >
          <Icon className="h-4 w-4 text-brand" />
          {label}
        </li>
      ))}
    </ul>
  );
}

/** On phones the code and QR shrink with the screen, so enlarged text still fits beside them. */
function ShareScene() {
  return (
    <div className="flex h-full items-center justify-center gap-[min(1.5rem,4vw)] md:gap-4 lg:gap-6">
      <span className="steps-item flex h-[min(6rem,57vw_-_126px)] w-[min(6rem,57vw_-_126px)] shrink-0 items-center justify-center rounded-lg bg-brand-subtle text-brand md:h-16 md:w-16 lg:h-24 lg:w-24">
        <QrCode className="h-2/3 w-2/3" strokeWidth={1.5} />
      </span>
      <span className="steps-item">
        <span className="block text-xs text-ink-muted">or enter the code</span>
        <span className="mt-1 block font-mono text-[length:min(1.5rem,11.4vw_-_20.5px)] font-bold tracking-[0.14em] md:text-lg lg:text-2xl">
          QZ7K2P
        </span>
      </span>
    </div>
  );
}

const BARS = [
  { width: 72, color: 'var(--brand)' },
  { width: 48, color: 'var(--data-2)' },
  { width: 27, color: 'var(--data-3)' },
];

function LiveScene() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <LiveDot live={false} sizeClass="h-2 w-2" />
        Live on the big screen
      </p>
      <div className="mt-4 space-y-3">
        {BARS.map((bar) => (
          <div key={bar.width} className="h-3.5 overflow-hidden rounded-full bg-surface-sunken">
            <div
              className="steps-bar h-full rounded-full"
              style={
                { background: bar.color, '--rest': `${bar.width - 100}%` } as React.CSSProperties
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
