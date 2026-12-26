import { cn } from '@/lib/utils';

/** The pulse from the logo, stretched into a line. Flat at both ends so it can be cropped. */
const PATH = 'M0 20H176L186 20L195 7L207 34L216 14L222 20H400';

/**
 * A quiet line that carries a signal from left to right. Change `signal` to a
 * new value to send one; null leaves the line still.
 */
export function SignalLine({
  signal,
  className,
}: {
  signal: string | number | null;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      className={cn('h-10 w-full', className)}
    >
      <path d={PATH} stroke="var(--border-strong)" strokeWidth="2" strokeLinejoin="round" />
      {signal === null ? null : (
        <path
          key={signal}
          d={PATH}
          pathLength={1}
          className="landing-signal"
          stroke="var(--brand)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
