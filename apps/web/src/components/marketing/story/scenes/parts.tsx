import * as React from 'react';

/**
 * Shapes shared by the three scenes. Everything is drawn in flat tones from the
 * `--sc-*` palette in marketing-story.css, which also holds the poses.
 */

export type Pose = 0 | 1 | 2;
type Hair = 'short' | 'bun' | 'long' | 'curls' | 'scarf';

/** Someone's head and shoulders in one flat tone. Origin: base of the neck. */
export function Figure({
  x,
  y,
  scale,
  hair,
  tilt,
  early,
}: {
  x: number;
  y: number;
  scale: number;
  hair: Hair;
  /** How far their head leans, in degrees, while they aren't paying attention. */
  tilt?: number;
  /** One of the first to look up. */
  early?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g {...listener(tilt, early)}>
        <path d="M-17-20h34v34c0 9-8 15-17 15s-17-6-17-15Z" />
        <path d="M-36-62c0-26 15-42 36-42s36 16 36 42c0 30-16 52-36 52s-36-22-36-52Z" />
        {hair === 'short' ? (
          <path d="M-40-60c-4-34 12-54 40-54s45 18 40 54c-8-16-20-24-40-24s-32 8-40 24Z" />
        ) : null}
        {hair === 'bun' ? (
          <>
            <circle cx="0" cy="-116" r="19" />
            <path d="M-40-58c-4-32 12-50 40-50s44 18 40 50c-8-14-20-22-40-22s-32 8-40 22Z" />
          </>
        ) : null}
        {hair === 'long' ? (
          <path d="M-44 6c-6-30-4-52-2-72 3-30 20-46 46-46s43 16 46 46c2 20 4 42-2 72-10 6-20 4-26-2h-36c-6 6-16 8-26 2Z" />
        ) : null}
        {hair === 'curls' ? (
          <path d="M-34-40c-18-4-22-24-12-36-6-18 8-32 22-30 8-14 40-14 48 0 14-2 28 12 22 30 10 12 6 32-12 36Z" />
        ) : null}
        {hair === 'scarf' ? (
          <path d="M-50 20c4-20 4-50 6-74 3-34 20-54 44-54s41 20 44 54c2 24 2 54 6 74-14 12-86 12-100 0Z" />
        ) : null}
      </g>
      <path d={SHOULDERS} />
    </g>
  );
}

const SHOULDERS = 'M-84 320V122C-84 54-60 26-22 14L0 8l22 6c38 12 62 40 62 108v198Z';

/** Riya from behind, so she can be found in the other two rooms. */
export function RiyaFromBehind({
  x,
  y,
  scale,
  tilt,
  early,
}: {
  x: number;
  y: number;
  scale: number;
  tilt?: number;
  early?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={SHOULDERS} fill="var(--sc-top)" />
      <path d="M-40 21C-16 36 16 36 40 21L22 14 0 8l-22 6Z" fill="var(--sc-shirt)" />
      <g {...listener(tilt, early)}>
        <path
          d="M0-116c-38 0-58 26-58 62 0 26-8 40-6 62 2 18 16 26 32 20 10 6 54 6 64 0 16 6 30-2 32-20 2-22-6-36-6-62 0-36-20-62-58-62Z"
          fill="var(--sc-hair)"
        />
        <path
          d="M-34-76c8-14 20-20 34-22"
          fill="none"
          stroke="var(--sc-hair-shine)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function listener(tilt?: number, early?: boolean) {
  if (tilt === undefined) return {};
  return {
    className: 'scene-listener',
    'data-early': early,
    style: { '--tilt': `${tilt}deg` } as React.CSSProperties,
  };
}

/** A phone lighting up in someone's hands. With `upvote`, their vote rises from it. */
export function GlowPhone({
  x,
  y,
  order,
  far = false,
  idle = false,
  upvote = false,
}: {
  x: number;
  y: number;
  /** Phones light up one after the other. */
  order: number;
  /** Further back: smaller and dimmer. */
  far?: boolean;
  /** Already in their hands, but showing something else, before it lights up. */
  idle?: boolean;
  upvote?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${far ? 0.72 : 1.08})`} opacity={far ? 0.62 : 1}>
      {idle ? <rect x="-11" y="-18" width="22" height="36" rx="5" fill="var(--sc-chair)" /> : null}
      <g className="scene-glow" style={{ transitionDelay: `${order * 90}ms` }}>
        <rect x="-11" y="-18" width="22" height="36" rx="5" fill="var(--sc-light)" />
        {upvote ? (
          <path
            className="scene-chevron"
            d="M-9-32l9-9 9 9"
            fill="none"
            stroke="var(--sc-light)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
      </g>
    </g>
  );
}

/** Both eyes, drawn on a head whose face is centred on x = 322. */
export function Eyes({ skin }: { skin: string }) {
  return (
    <>
      <ellipse cx="300" cy="188" rx="10" ry="7.5" fill="#fffaf2" />
      <ellipse cx="344" cy="188" rx="10" ry="7.5" fill="#fffaf2" />
      <g className="scene-pupils" fill="var(--sc-hair)">
        <circle cx="300" cy="188" r="5.4" />
        <circle cx="344" cy="188" r="5.4" />
      </g>
      <g className="scene-lids" fill={skin}>
        <path d="M288 178h24v10c-6-4-18-4-24 0Z" />
        <path d="M332 178h24v10c-6-4-18-4-24 0Z" />
      </g>
      <g
        className="scene-lashes"
        fill="none"
        stroke="var(--sc-hair)"
        strokeWidth="3.4"
        strokeLinecap="round"
      >
        <path d="M288.500 187c4-8 19-8 23 0" />
        <path d="M332.500 187c4-8 19-8 23 0" />
      </g>
    </>
  );
}

/** The pulse from the logo, crossing the room. The same line as in the hero. */
export function SceneLine({ d }: { d: string }) {
  return (
    <path
      className="scene-line"
      d={d}
      pathLength={1}
      fill="none"
      stroke="var(--sc-light)"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
