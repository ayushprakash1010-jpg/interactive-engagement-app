'use client';

import * as React from 'react';
import {
  BarChart3,
  ClipboardList,
  Cloud,
  LineChart,
  MessagesSquare,
  RotateCcw,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/marketing/motion/reveal';
import { usePlayOnce } from '@/components/marketing/motion/use-play-once';
import { cn } from '@/lib/utils';
import {
  analyticsPreview,
  pollPreview,
  qaPreview,
  quizPreview,
  surveyPreview,
  wordCloudPreview,
  type Preview,
} from './previews';

interface Feature {
  icon: LucideIcon;
  title: string;
  body: string;
  preview: Preview;
  /** Columns out of 12 on wide screens, out of 2 on tablets. */
  className: string;
  /** Text beside the preview instead of above it. */
  wide?: boolean;
}

const FEATURES: Feature[] = [
  {
    icon: BarChart3,
    title: 'Live polls',
    body: 'Single choice, multiple choice, ratings and open text. Results move as votes arrive.',
    preview: pollPreview,
    className: 'sm:col-span-2 lg:col-span-7',
  },
  {
    icon: MessagesSquare,
    title: 'Anonymous Q&A',
    body: 'People ask and upvote. You approve, answer or dismiss from one queue.',
    preview: qaPreview,
    className: 'sm:col-span-2 lg:col-span-5',
  },
  {
    icon: Trophy,
    title: 'Quizzes',
    body: 'Timed questions, points and a live leaderboard.',
    preview: quizPreview,
    className: 'lg:col-span-4',
  },
  {
    icon: Cloud,
    title: 'Word clouds',
    body: 'Ask for a word and watch the common answers grow.',
    preview: wordCloudPreview,
    className: 'lg:col-span-4',
  },
  {
    icon: ClipboardList,
    title: 'Surveys and feedback',
    body: 'Several questions in one go, or a quick rating before people leave.',
    preview: surveyPreview,
    className: 'sm:col-span-2 lg:col-span-4',
  },
  {
    icon: LineChart,
    title: 'Analytics and reports',
    body: 'Who took part, when attention peaked and how every activity went. CSV and PDF exports on paid plans.',
    preview: analyticsPreview,
    className: 'sm:col-span-2 lg:col-span-12',
    wide: true,
  },
];

export function FeatureBento() {
  return (
    <Reveal stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
      {FEATURES.map((feature) => (
        <Tile key={feature.title} {...feature} />
      ))}
    </Reveal>
  );
}

function Tile({ icon: Icon, title, body, preview, className, wide }: Feature) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { step, done, canReplay, replay } = usePlayOnce(ref, preview.marks, { early: true });
  const replayIfDone = () => {
    if (canReplay && done) replay();
  };

  return (
    <div
      className={cn(
        'flex flex-col gap-5 rounded-xl border border-border bg-surface-card p-5 transition-colors duration-200 hover:border-[var(--border-strong)] sm:p-6',
        wide && 'lg:grid lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-10',
        className,
      )}
      onPointerEnter={(event) => event.pointerType === 'mouse' && replayIfDone()}
    >
      <div>
        <div className="flex items-center gap-3">
          <Icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <h3 className="flex-1 text-lg font-semibold">{title}</h3>
          {canReplay ? (
            <button
              type="button"
              aria-label={`Replay the ${title} example`}
              onClick={replay}
              onFocus={(event) => event.target.matches(':focus-visible') && replayIfDone()}
              className="-my-3 -mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-brand"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <p className="mt-2 text-ink-muted">{body}</p>
      </div>
      <div
        ref={ref}
        aria-hidden="true"
        // Tapping the picture is a shortcut for the button above it.
        onClick={canReplay ? replay : undefined}
        className="mt-auto flex-1 rounded-lg bg-surface-raised p-4 sm:p-5"
      >
        <preview.View step={step} />
      </div>
    </div>
  );
}
