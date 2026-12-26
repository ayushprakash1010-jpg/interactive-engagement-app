import * as React from 'react';
import { Eyebrow } from '@/components/pulse';
import { cn } from '@/lib/utils';

/** Eyebrow, title and optional lead. `split` puts the lead beside the title on wide screens. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  layout = 'stacked',
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  layout?: 'stacked' | 'split' | 'centered';
  className?: string;
}) {
  return (
    <div
      className={cn(
        layout === 'split' && 'grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16',
        layout === 'stacked' && 'max-w-2xl',
        layout === 'centered' && 'mx-auto max-w-2xl text-center',
        className,
      )}
    >
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="landing-h2 mt-3">{title}</h2>
      </div>
      {lead ? (
        <p className={cn('text-lg leading-relaxed text-ink-muted', layout !== 'split' && 'mt-4')}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
