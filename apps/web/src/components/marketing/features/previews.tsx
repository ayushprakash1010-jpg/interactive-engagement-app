import * as React from 'react';
import { Check, ChevronUp, Star } from 'lucide-react';
import { Count } from '@/components/marketing/motion/count';
import { cn } from '@/lib/utils';

/**
 * Small working pictures of each activity. Every step is a complete frame: the
 * first already has something in it, for anyone who gets there before it plays,
 * and the last is the resting state. Decorative: the text beside them says it all.
 */

export interface Preview {
  /** Start of each step in ms. */
  marks: readonly number[];
  View: (props: { step: number }) => React.ReactNode;
}

const at = <T,>(frames: readonly T[], step: number): T =>
  frames[Math.min(step, frames.length - 1)]!;

/* ---- Live polls: a rating, to show a poll isn't always a list of options ---- */

const RATINGS = [
  [0, 1, 2, 4, 2],
  [0, 2, 4, 11, 7],
  [1, 2, 6, 19, 14],
] as const;
const RATING_MAX = 19;

export const pollPreview: Preview = {
  marks: [0, 400, 1400],
  View: ({ step }) => {
    const votes = at(RATINGS, step);
    const total = votes.reduce<number>((sum, count) => sum + count, 0);
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-semibold">How clear was that section?</p>
          <p className="shrink-0 text-sm text-ink-muted">
            <Count value={total} /> answers
          </p>
        </div>
        <div className="mt-5 grid flex-1 grid-cols-5 gap-3 sm:gap-4">
          {votes.map((count, index) => (
            <div key={index} className="flex flex-col">
              <div className="min-h-28 flex-1 overflow-hidden rounded-md bg-surface-sunken">
                <div
                  className={cn(
                    'preview-move h-full rounded-md',
                    index === 3 ? 'bg-brand' : 'preview-bar-quiet',
                  )}
                  style={{ transform: `translateY(${100 - (count / RATING_MAX) * 92}%)` }}
                />
              </div>
              <span
                className={cn(
                  'mt-2 text-center text-sm tabular-nums',
                  index === 3 ? 'font-bold text-brand' : 'text-ink-muted',
                )}
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },
};

/* ---- Q&A: upvotes reorder the queue, then the host answers the top one ---- */

const QUESTIONS = ['Is the deadline fixed?', 'Who signs off the budget?', 'Will this be recorded?'];
const UPVOTES = [
  [12, 9, 4],
  [12, 17, 4],
  [13, 21, 6],
] as const;

export const qaPreview: Preview = {
  marks: [0, 900, 2300],
  View: ({ step }) => {
    const votes = at(UPVOTES, step);
    const ranked = [0, 1, 2].sort((a, b) => votes[b]! - votes[a]!);
    return (
      <div className="relative h-[172px]">
        {QUESTIONS.map((text, id) => {
          const answered = step >= 2 && id === 1;
          return (
            <div
              key={text}
              className="preview-move absolute inset-x-0 top-0 flex h-[52px] items-center gap-3 rounded-md border border-border bg-surface-card px-3"
              style={{ transform: `translateY(${ranked.indexOf(id) * 60}px)` }}
            >
              <span className="inline-flex w-10 shrink-0 items-center gap-0.5 text-sm font-bold text-brand">
                <ChevronUp className="h-3.5 w-3.5" />
                <Count value={votes[id]!} />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{text}</span>
              <span
                className={cn(
                  'inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-subtle px-2 py-0.5 text-xs font-semibold text-brand-subtle-text transition-opacity duration-300',
                  id === 1 ? '' : 'hidden',
                  answered ? 'opacity-100' : 'opacity-0',
                )}
              >
                <Check className="h-3 w-3" />
                <span className="hidden sm:inline">Answered</span>
              </span>
            </div>
          );
        })}
      </div>
    );
  },
};

/* ---- Quizzes: the clock runs out and the leaderboard changes ---- */

const PLAYERS = ['Priya', 'Rahul', 'Anika'];
const POINTS = [
  [2000, 1850, 1700],
  [2000, 1850, 1700],
  [2000, 2650, 2480],
] as const;

export const quizPreview: Preview = {
  marks: [0, 400, 2000],
  View: ({ step }) => {
    const points = at(POINTS, step);
    const ranked = [0, 1, 2].sort((a, b) => points[b]! - points[a]!);
    return (
      <div>
        <div className="flex justify-between text-xs text-ink-muted">
          <span>Question 3 of 5</span>
          <span>{step < 2 ? '20 seconds' : 'Time’s up'}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
          <div className="preview-timer h-full rounded-full bg-brand" data-running={step >= 1} />
        </div>
        <div className="relative mt-3 h-[116px]">
          {PLAYERS.map((name, id) => {
            const rank = ranked.indexOf(id);
            return (
              <div
                key={name}
                className="preview-move absolute inset-x-0 top-0 flex h-9 items-center gap-3 px-3 text-sm"
                style={{ transform: `translateY(${rank * 40}px)` }}
              >
                <span
                  className={cn(
                    'absolute inset-0 rounded-sm bg-brand-subtle transition-opacity duration-300',
                    rank === 0 ? 'opacity-100' : 'opacity-0',
                  )}
                />
                <span className="relative w-3 tabular-nums text-ink-secondary">{rank + 1}</span>
                <span className="relative flex-1 font-semibold">{name}</span>
                <span className="relative font-mono text-ink-secondary">
                  <Count value={points[id]!} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
};

/* ---- Word clouds: common answers grow ---- */

const WORDS = [
  { text: 'curious', from: 0, className: 'text-lg text-ink-secondary' },
  { text: 'focused', from: 0, className: 'text-[2.5rem] font-bold text-brand' },
  { text: 'ready', from: 1, className: 'text-2xl font-semibold text-ink-primary' },
  { text: 'calm', from: 2, className: 'text-base text-ink-muted' },
  { text: 'hopeful', from: 1, className: 'text-xl font-semibold text-ink-primary' },
  { text: 'busy', from: 2, className: 'text-lg text-ink-secondary' },
];

export const wordCloudPreview: Preview = {
  marks: [0, 500, 1300],
  View: ({ step }) => (
    <div className="flex h-full min-h-36 flex-wrap content-center items-baseline justify-center gap-x-4 gap-y-1 font-display leading-tight">
      {WORDS.map(({ text, from, className }) => {
        // The leading word keeps growing as more people send it.
        const scale = step < from ? 0.6 : text === 'focused' ? [0.62, 0.8, 1][step] : 1;
        return (
          <span
            key={text}
            className={cn('preview-word inline-block', className)}
            style={{ transform: `scale(${scale})`, opacity: step < from ? 0 : 1 }}
          >
            {text}
          </span>
        );
      })}
    </div>
  ),
};

/* ---- Surveys: one question after the other ---- */

export const surveyPreview: Preview = {
  marks: [0, 900, 1900, 2900],
  View: ({ step }) => {
    const second = step >= 2;
    return (
      <div className="flex h-full min-h-36 flex-col">
        <div className="flex justify-between text-xs text-ink-muted">
          <span>Question {second ? 2 : 1} of 2</span>
          <span>{second ? '100' : '50'}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
          <div
            className="preview-move h-full rounded-full bg-brand"
            style={{ transform: `translateX(${second ? 0 : -50}%)` }}
          />
        </div>
        <div className="grid flex-1 items-center">
          <div className="preview-panel" data-shown={!second}>
            <p className="font-semibold">How will you join next time?</p>
            <div className="mt-3 flex gap-2 text-sm font-semibold">
              <span
                className={cn(
                  'rounded-full border px-3.5 py-1.5 transition-colors duration-300',
                  step === 1
                    ? 'border-brand bg-brand-subtle text-brand-subtle-text'
                    : 'border-border text-ink-secondary',
                )}
              >
                In person
              </span>
              <span className="rounded-full border border-border px-3.5 py-1.5 text-ink-secondary">
                Remote
              </span>
            </div>
          </div>
          <div className="preview-panel" data-shown={second}>
            <p className="font-semibold">How useful was today?</p>
            <div className="mt-3 flex gap-1.5 text-brand">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    'h-7 w-7 transition-[fill] duration-300',
                    step >= 3 && star < 4 ? 'fill-current' : 'fill-transparent',
                  )}
                  style={{ transitionDelay: step >= 3 ? `${star * 70}ms` : undefined }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  },
};

/* ---- Analytics: a session filling in. The labels are the ones on the real report ---- */

const STATS = [
  { label: 'Participants', early: 96, value: 128 },
  { label: 'Participation rate', early: 82, value: 94, suffix: '%' },
  { label: 'Total responses', early: 268, value: 412 },
  { label: 'Questions asked', early: 15, value: 23 },
];
const TIMELINE =
  'M0 92C40 90 52 32 96 32S150 76 190 76 250 20 296 20 350 62 388 62 440 14 490 14 560 46 600 40';

export const analyticsPreview: Preview = {
  marks: [0, 250],
  View: ({ step }) => (
    <div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-2xl font-bold tracking-tight">
              <Count value={step === 0 ? stat.early : stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-border pt-4">
        <p className="text-xs text-ink-muted">Engagement timeline</p>
        <svg
          viewBox="0 0 600 104"
          preserveAspectRatio="none"
          className="preview-chart mt-2 h-24 w-full"
          data-done={step > 0}
        >
          <path d={`${TIMELINE}V104H0Z`} fill="var(--brand-subtle)" />
          <path
            d={TIMELINE}
            fill="none"
            stroke="var(--brand)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  ),
};
