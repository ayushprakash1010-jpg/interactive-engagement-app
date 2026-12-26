'use client';

import * as React from 'react';
import { Sparkles } from 'lucide-react';
import { usePlayOnce } from '@/components/marketing/motion/use-play-once';
import { SIGNUP_HREF } from '@/lib/site';
import { cn } from '@/lib/utils';
import { AGENDAS, TYPING_MS } from './agendas';

/**
 * A scripted example of "describe it, Pulse drafts it": each prompt types
 * itself and its own agenda arrives item by item. It never calls the model, so
 * it is labelled as a sample.
 */
export function AIStudio() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = React.useState(0);
  const agenda = AGENDAS[chosen]!;
  const { step, replay } = usePlayOnce(ref, agenda.marks);
  const arrived = Math.max(0, step - 1);
  const finished = arrived === agenda.items.length;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-border bg-surface-card shadow-lg"
    >
      <div className="border-b border-border p-5 sm:p-6">
        <div role="group" aria-label="Sample sessions" className="flex flex-wrap gap-2">
          {AGENDAS.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => {
                setChosen(index);
                replay();
              }}
              className={cn(
                'min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors',
                index === chosen
                  ? 'border-brand bg-brand-subtle text-brand-subtle-text'
                  : 'border-border text-ink-secondary hover:border-[var(--border-strong)] hover:text-ink-primary',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-4 flex min-h-20 items-start sm:min-h-0 gap-3 rounded-lg border border-border bg-surface-raised px-4 py-3.5">
          <Sparkles className="mt-1 h-4 w-4 shrink-0 text-ai" aria-hidden="true" />
          <Typed key={agenda.label} text={agenda.prompt} typing={step === 0} />
        </div>
      </div>

      <div className="flex flex-col p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold" aria-live="polite">
          {finished ? `Example draft: ${agenda.items.length} activities` : 'Drafting your session'}
        </p>
        {/* Room for the longest agenda, so switching never moves the page. */}
        <ol key={agenda.label} className="mt-3 min-h-[412px]">
          {agenda.items.map(({ type, title, detail }, index) => (
            <li
              key={title}
              data-shown={index < arrived}
              className="agenda-item flex min-h-[68px] items-center gap-4 border-b border-border py-3 [&:nth-last-child(2)]:border-b-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-subtle text-brand">
                <type.Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{title}</span>
                <span className="mt-0.5 block text-sm text-ink-muted">
                  {type.name}, {detail.charAt(0).toLowerCase() + detail.slice(1)}
                </span>
              </span>
            </li>
          ))}
          <li
            data-shown={finished}
            className="agenda-item mt-4 flex gap-3 rounded-md bg-surface-raised px-4 py-3 text-sm text-ink-secondary"
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-ai" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-ink-primary">Tip:</strong> {agenda.tip}
            </span>
          </li>
        </ol>
        <p className="mt-4 text-sm text-ink-muted">
          This is a sample.{' '}
          <a
            href={SIGNUP_HREF}
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
          >
            Start free
          </a>{' '}
          to draft from your own description.
        </p>
      </div>
    </div>
  );
}

/** Text that types itself. The untyped part is there but invisible, so lines never rewrap. */
function Typed({ text, typing }: { text: string; typing: boolean }) {
  const [count, setCount] = React.useState(text.length);

  React.useEffect(() => {
    if (!typing) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const timer = window.setInterval(() => {
      setCount((value) => {
        if (value >= text.length) window.clearInterval(timer);
        return Math.min(text.length, value + 1);
      });
    }, TYPING_MS);
    return () => window.clearInterval(timer);
  }, [text, typing]);

  return (
    <p className="font-medium leading-relaxed">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </p>
  );
}
