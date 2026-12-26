import { DanielFigure } from './daniel-figure';
import { Figure, GlowPhone, RiyaFromBehind, SceneLine, type Pose } from './parts';

/** The same room from the front: Daniel at the lectern, Riya in the second row. */
export function DanielScene({ beat }: { beat: Pose }) {
  return (
    <svg
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMax"
      className="scene scene-daniel"
      data-beat={beat}
      aria-hidden="true"
    >
      {/* Room and stage */}
      <rect width="640" height="560" fill="var(--sc-wall)" />
      <circle cx="300" cy="250" r="212" fill="var(--sc-glow)" />

      <DanielFigure pose={beat} transform="translate(8 4) scale(0.8)" />

      {/* The poll going out */}
      <SceneLine d="M324 352H440l10 0 9-14 13 30 9-21 6 5H800" />

      {/* Lectern */}
      <path d="M152 392h228l-16 168H168Z" fill="var(--sc-chair)" />
      <rect x="136" y="380" width="260" height="20" rx="8" fill="var(--sc-seat)" />

      {/* On a wide stage the room carries on past both edges of the drawing */}
      <g fill="var(--sc-crowd-far)">
        <Figure x={-144} y={452} scale={0.56} hair="bun" />
        <Figure x={-54} y={448} scale={0.56} hair="curls" />
        <Figure x={42} y={444} scale={0.56} hair="short" />
        <Figure x={424} y={452} scale={0.56} hair="long" />
        <Figure x={506} y={444} scale={0.56} hair="bun" />
        <Figure x={594} y={448} scale={0.56} hair="short" />
        <Figure x={690} y={444} scale={0.56} hair="scarf" />
        <Figure x={780} y={450} scale={0.56} hair="long" />
      </g>
      <GlowPhone x={48} y={480} order={0} far upvote />
      <GlowPhone x={428} y={488} order={3} far upvote />
      <GlowPhone x={540} y={478} order={1} far upvote />

      <g fill="var(--sc-crowd-near)">
        <Figure x={-170} y={508} scale={0.86} hair="short" />
        <Figure x={-8} y={508} scale={0.86} hair="scarf" />
        <Figure x={296} y={508} scale={0.86} hair="curls" />
        <Figure x={478} y={508} scale={0.86} hair="short" />
        <Figure x={642} y={508} scale={0.86} hair="long" />
        <Figure x={806} y={508} scale={0.86} hair="curls" />
      </g>
      <RiyaFromBehind x={130} y={508} scale={0.86} />
      <GlowPhone x={214} y={524} order={2} upvote />
      <GlowPhone x={388} y={524} order={4} upvote />
      <GlowPhone x={580} y={532} order={5} upvote />
      <GlowPhone x={-90} y={524} order={5} upvote />
      <GlowPhone x={726} y={524} order={3} upvote />
    </svg>
  );
}
