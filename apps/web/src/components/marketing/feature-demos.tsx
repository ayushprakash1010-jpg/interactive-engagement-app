import { ChevronUp, Star } from 'lucide-react';

/* ──────────────────────────────────────────────────────────────
 * Small still previews inside the feature cards. They are always
 * visible, so touch and keyboard users see them too, and they are
 * decorative: the card's own title and text carry the meaning.
 * ────────────────────────────────────────────────────────────── */

export function PollDemo() {
  const bars = [
    { label: 'Yes, fully', percent: 58, color: 'var(--brand)' },
    { label: 'Mostly', percent: 30, color: 'var(--data-2)' },
    { label: 'Not yet', percent: 12, color: 'var(--data-3)' },
  ];
  return (
    <div className="w-full space-y-2.5">
      {bars.map((bar) => (
        <div key={bar.label}>
          <div className="mb-1 flex justify-between text-xs text-ink-secondary">
            <span>{bar.label}</span>
            <span className="tabular-nums">{bar.percent}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-offset">
            <div
              className="h-full rounded-full"
              style={{ width: `${bar.percent}%`, background: bar.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function QADemo() {
  const questions = [
    { text: 'What changes for my team?', votes: 24 },
    { text: 'When does this start?', votes: 9 },
  ];
  return (
    <div className="w-full space-y-2">
      {questions.map((question) => (
        <div
          key={question.text}
          className="flex items-center gap-2.5 rounded-sm border border-border bg-surface-card px-3 py-2 text-xs"
        >
          <span className="inline-flex items-center font-bold tabular-nums text-brand">
            <ChevronUp className="h-3.5 w-3.5" />
            {question.votes}
          </span>
          {question.text}
        </div>
      ))}
    </div>
  );
}

export function QuizDemo() {
  const rows = [
    { name: 'Priya', points: 2800 },
    { name: 'Rahul', points: 2450 },
    { name: 'Anika', points: 2100 },
  ];
  return (
    <ol className="w-full space-y-1.5">
      {rows.map((row, index) => (
        <li
          key={row.name}
          className={`flex items-center gap-3 rounded-sm px-3 py-1.5 text-xs ${
            index === 0
              ? 'bg-brand-subtle font-semibold text-brand-subtle-text'
              : 'text-ink-secondary'
          }`}
        >
          <span className="w-3 tabular-nums">{index + 1}</span>
          <span className="flex-1">{row.name}</span>
          <span className="font-mono tabular-nums">{row.points}</span>
        </li>
      ))}
    </ol>
  );
}

export function WordCloudDemo() {
  return (
    <div className="flex w-full flex-wrap items-baseline justify-center gap-x-3 gap-y-1 font-display leading-tight">
      <span className="text-sm text-ink-muted">curious</span>
      <span className="text-2xl font-bold text-brand">focused</span>
      <span className="text-base text-ink-secondary">ready</span>
      <span className="text-xs text-ink-muted">calm</span>
      <span className="text-lg font-semibold text-ink-primary">hopeful</span>
      <span className="text-sm text-ink-secondary">busy</span>
    </div>
  );
}

export function FeedbackDemo() {
  return (
    <div className="w-full space-y-3 text-xs text-ink-secondary">
      <div className="flex items-center justify-between">
        <span>Overall</span>
        <span className="flex gap-0.5 text-brand">
          {[0, 1, 2, 3].map((star) => (
            <Star key={star} className="h-4 w-4 fill-current" />
          ))}
          <Star className="h-4 w-4" />
        </span>
      </div>
      <div className="rounded-sm border border-border bg-surface-card px-3 py-2 text-ink-muted">
        What should we do differently?
      </div>
    </div>
  );
}

export function SurveyDemo() {
  return (
    <div className="w-full text-xs">
      <div className="flex justify-between text-ink-muted">
        <span>Question 2 of 4</span>
        <span>50%</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-offset">
        <div className="h-full w-1/2 rounded-full bg-brand" />
      </div>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-brand-subtle px-3 py-1 font-semibold text-brand-subtle-text">
          In person
        </span>
        <span className="rounded-full border border-border px-3 py-1 text-ink-secondary">
          Remote
        </span>
      </div>
    </div>
  );
}

export function AnalyticsDemo() {
  return (
    <div className="w-full">
      <svg viewBox="0 0 240 64" className="h-16 w-full" preserveAspectRatio="none">
        <path
          d="M0 52 C28 50 34 30 60 32 S96 48 120 30 S160 8 184 14 S222 34 240 26 V64 H0 Z"
          fill="var(--brand-subtle)"
        />
        <path
          d="M0 52 C28 50 34 30 60 32 S96 48 120 30 S160 8 184 14 S222 34 240 26"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-1 text-xs text-ink-muted">Responses per minute</div>
    </div>
  );
}

export function AIAgendaDemo() {
  const items = ['Opening word cloud', 'Priorities poll', 'Live Q&A', 'Closing feedback'];
  return (
    <ul className="grid w-full grid-cols-2 gap-2 text-xs">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-sm border border-ai-border bg-ai-subtle px-2.5 py-2 text-ai-subtle-text"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function JoinDemo() {
  return (
    <div className="w-full text-center">
      <div className="text-xs text-ink-muted">Enter the code on the screen</div>
      <div className="mt-2 flex justify-center gap-1.5 font-mono text-base font-bold">
        {['Q', 'Z', '7', 'K', '2', 'P'].map((character) => (
          <span
            key={character}
            className="flex h-9 w-7 items-center justify-center rounded-sm border border-border bg-surface-card"
          >
            {character}
          </span>
        ))}
      </div>
    </div>
  );
}
