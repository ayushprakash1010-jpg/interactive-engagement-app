import * as React from 'react';
import { POLL } from '@/components/marketing/hero/hero-script';
import { DanielFigure } from './daniel-figure';
import { Figure, GlowPhone, RiyaFromBehind, type Pose } from './parts';

/** The hero's poll, part-way through and at the end. */
const ROWS = [
  { early: 38, final: 45, color: '#01696f' },
  { early: 41, final: 35, color: '#4f98a3' },
  { early: 21, final: 20, color: '#6daa45' },
];
const TRACK = 312;

/** The room from the back row, with Daniel and Riya both in it. */
export function ScreenScene({ beat }: { beat: Pose }) {
  return (
    <svg
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMax"
      className="scene scene-screen"
      data-beat={beat}
      aria-hidden="true"
    >
      <rect width="640" height="560" fill="var(--sc-wall)" />
      {/* The room is flat until the poll lights it up */}
      <circle className="scene-beam" cx="290" cy="190" r="250" fill="var(--sc-glow)" />

      {/* The projector screen */}
      <path d="M170-60v100M414-60v100" stroke="var(--sc-chair)" strokeWidth="4" />
      <rect x="104" y="36" width="376" height="236" rx="12" fill="var(--sc-seat)" />
      <rect x="112" y="44" width="360" height="220" rx="6" fill="var(--sc-slide)" />

      <g className="scene-slide" fill="var(--sc-slide-ink)">
        <text x="136" y="84" fontSize="22" fontWeight="700">
          Q3 planning update
        </text>
        <rect x="136" y="106" width="236" height="9" rx="4.500" />
        <rect x="136" y="128" width="272" height="9" rx="4.500" />
        <rect x="136" y="150" width="208" height="9" rx="4.500" />
        <rect x="136" y="172" width="258" height="9" rx="4.500" />
        <rect x="136" y="194" width="188" height="9" rx="4.500" />
        <rect x="136" y="216" width="232" height="9" rx="4.500" />
        <text x="448" y="248" fontSize="22" fontWeight="700" textAnchor="end">
          14
        </text>
      </g>

      <g className="scene-poll">
        <rect x="112" y="44" width="360" height="220" rx="6" fill="var(--sc-screen)" />
        <text x="136" y="82" fontSize="17" fontWeight="700" fill="var(--sc-screen-ink)">
          {POLL.question}
        </text>
        {ROWS.map((row, index) => {
          const y = 110 + index * 49;
          return (
            <g key={row.color}>
              <text x="136" y={y + 4} fontSize="15" fill="var(--sc-screen-ink)">
                {POLL.options[index]?.label}
              </text>
              <text
                x={136 + TRACK}
                y={y + 4}
                fontSize="15"
                fontWeight="700"
                textAnchor="end"
                fill="var(--sc-screen-ink)"
              >
                {beat === 2 ? row.final : row.early}%
              </text>
              <clipPath id={`screen-bar-${index}`}>
                <rect x="136" y={y + 13} width={TRACK} height="13" rx="6.500" />
              </clipPath>
              <g clipPath={`url(#screen-bar-${index})`}>
                <rect x="136" y={y + 13} width={TRACK} height="13" fill="#e8e3d8" />
                <rect
                  className="scene-bar"
                  x="136"
                  y={y + 13}
                  width={TRACK}
                  height="13"
                  fill={row.color}
                  style={
                    {
                      '--early': `${row.early}%`,
                      '--final': `${row.final}%`,
                    } as React.CSSProperties
                  }
                />
              </g>
            </g>
          );
        })}
      </g>

      {/* Daniel beside it, mirrored so that his hand points at the results */}
      <DanielFigure pose={beat === 0 ? 1 : 2} transform="translate(644 168) scale(-0.44 0.44)" />
      <path d="M446 384h112l-12 176h-88Z" fill="var(--sc-chair)" />
      <rect x="440" y="376" width="124" height="13" rx="5" fill="var(--sc-seat)" />

      {/* On a wide stage the room carries on past both edges of the drawing */}
      <g fill="var(--sc-crowd-far)">
        <Figure x={-142} y={400} scale={0.5} hair="bun" tilt={-12} />
        <Figure x={-46} y={404} scale={0.5} hair="scarf" tilt={12} />
        <Figure x={46} y={398} scale={0.5} hair="long" tilt={12} />
        <Figure x={140} y={404} scale={0.5} hair="short" tilt={-14} early />
        <Figure x={236} y={400} scale={0.5} hair="bun" tilt={13} />
        <Figure x={330} y={404} scale={0.5} hair="scarf" tilt={-10} />
        <Figure x={418} y={400} scale={0.5} hair="curls" tilt={14} early />
        <Figure x={612} y={400} scale={0.5} hair="short" tilt={-12} />
        <Figure x={704} y={404} scale={0.5} hair="long" tilt={12} early />
        <Figure x={796} y={400} scale={0.5} hair="curls" tilt={-13} />
      </g>
      <GlowPhone x={94} y={428} order={0} far idle />
      <GlowPhone x={286} y={428} order={3} far idle />
      <GlowPhone x={574} y={430} order={1} far idle />

      <g fill="var(--sc-crowd-near)">
        <g className="scene-point">
          <path
            d="M404 520c26-14 40-44 44-84"
            fill="none"
            stroke="var(--sc-crowd-near)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M448 436l-4-30"
            fill="none"
            stroke="var(--sc-crowd-near)"
            strokeWidth="11"
            strokeLinecap="round"
          />
        </g>
        <Figure x={-82} y={500} scale={0.82} hair="short" tilt={13} />
        <Figure x={64} y={496} scale={0.82} hair="curls" tilt={-13} />
        <Figure x={354} y={500} scale={0.82} hair="short" tilt={12} early />
        <Figure x={560} y={496} scale={0.82} hair="long" tilt={-14} />
        <Figure x={714} y={500} scale={0.82} hair="bun" tilt={12} />
      </g>
      <RiyaFromBehind x={208} y={500} scale={0.82} tilt={15} early />
      <GlowPhone x={136} y={522} order={2} idle />
      <GlowPhone x={286} y={522} order={4} idle />
      <GlowPhone x={468} y={526} order={5} idle />
    </svg>
  );
}
