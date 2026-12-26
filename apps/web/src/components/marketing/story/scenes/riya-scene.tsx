import { Eyes, Figure, GlowPhone, SceneLine, type Pose } from './parts';

/**
 * Riya, somewhere in the middle of an all-hands. The room never changes; her
 * pose, her face and the people behind her do.
 */
export function RiyaScene({ beat }: { beat: Pose }) {
  return (
    <svg
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMax"
      className="scene scene-riya"
      data-beat={beat}
      aria-hidden="true"
    >
      {/* Room */}
      <rect width="640" height="560" fill="var(--sc-wall)" />
      <circle cx="322" cy="262" r="222" fill="var(--sc-glow)" />

      {/* On a wide stage the room carries on past both edges of the drawing */}
      <g fill="var(--sc-crowd-far)">
        <Figure x={-146} y={300} scale={0.6} hair="long" />
        <Figure x={-52} y={292} scale={0.6} hair="curls" />
        <Figure x={52} y={300} scale={0.6} hair="bun" />
        <Figure x={148} y={290} scale={0.6} hair="short" />
        <Figure x={498} y={292} scale={0.6} hair="scarf" />
        <Figure x={594} y={300} scale={0.6} hair="short" />
        <Figure x={694} y={292} scale={0.6} hair="long" />
        <Figure x={790} y={300} scale={0.6} hair="bun" />
      </g>
      <g fill="var(--sc-crowd-near)">
        <Figure x={-80} y={396} scale={0.86} hair="short" />
        <Figure x={92} y={396} scale={0.86} hair="curls" />
        <Figure x={552} y={396} scale={0.86} hair="long" />
        <Figure x={722} y={396} scale={0.86} hair="scarf" />
      </g>

      <GlowPhone x={150} y={352} order={0} far upvote />
      <GlowPhone x={32} y={366} order={3} far upvote />
      <GlowPhone x={496} y={354} order={1} far upvote />
      <GlowPhone x={610} y={366} order={4} far upvote />
      <GlowPhone x={92} y={456} order={2} upvote />
      <GlowPhone x={552} y={456} order={5} upvote />
      <GlowPhone x={-80} y={456} order={4} upvote />
      <GlowPhone x={722} y={456} order={3} upvote />

      {/* Her chair */}
      <path d="M170 560V392c0-26 20-46 46-46h212c26 0 46 20 46 46v168Z" fill="var(--sc-chair)" />

      <g className="scene-body">
        {/* Hair behind the shoulders */}
        <g className="scene-head">
          <path
            d="M322 92c-54 0-86 38-86 92 0 40-12 62-10 98 2 30 20 46 46 44 24-2 30-20 34-40h32c4 20 12 38 36 40 28 2 46-16 46-46 0-34-12-56-12-96 0-54-32-92-86-92Z"
            fill="var(--sc-hair)"
          />
        </g>

        {/* Body */}
        <path
          d="M294 274c-14 4-34 14-50 22-28 14-42 42-44 96l26 168h192l26-168c-2-54-16-82-44-96-16-8-36-18-50-22Z"
          fill="var(--sc-top)"
        />
        <path d="M292 276l-16 10 20 274h52l20-274-16-10Z" fill="var(--sc-shirt)" />
        <path
          id="riya-neck"
          d="M296 226h52v50c0 20-12 32-26 32s-26-12-26-32Z"
          fill="var(--sc-skin)"
        />
        <clipPath id="riya-neck-clip">
          <use href="#riya-neck" />
        </clipPath>
        <g clipPath="url(#riya-neck-clip)">
          <ellipse
            className="scene-head"
            cx="322"
            cy="238"
            rx="44"
            ry="34"
            fill="var(--sc-skin-shade)"
          />
        </g>
        <path d="M276 283l20 277h-15l-24-268Z" fill="var(--sc-top-shade)" />
        <path d="M368 283l-20 277h15l24-268Z" fill="var(--sc-top-shade)" />

        {/* Head */}
        <g className="scene-head">
          <path
            d="M270 168c0-44 22-62 52-62s52 18 52 62v26c0 38-26 62-52 62s-52-24-52-62Z"
            fill="var(--sc-skin)"
          />

          <Eyes skin="var(--sc-skin)" />
          <g fill="none" stroke="var(--sc-hair)" strokeWidth="5" strokeLinecap="round">
            <path className="scene-brow-left" d="M287 168c6-5 16-6 24-3" />
            <path className="scene-brow-right" d="M333 165c8-3 18-2 24 3" />
          </g>
          <path
            d="M323 194c3 8 5 14 1 17-2 2-6 2-8 1"
            fill="none"
            stroke="var(--sc-skin-shade)"
            strokeWidth="3.600"
            strokeLinecap="round"
          />

          <path
            className="scene-mouth scene-mouth-0"
            d="M311 230c7-2 15-2 22 1"
            fill="none"
            stroke="var(--sc-lip)"
            strokeWidth="4.500"
            strokeLinecap="round"
          />
          <path
            className="scene-mouth scene-mouth-1"
            d="M308 228c7 7 20 7 28 0"
            fill="none"
            stroke="var(--sc-lip)"
            strokeWidth="4.500"
            strokeLinecap="round"
          />
          {/* A smile that reaches her eyes: the cheeks lift the lower lids */}
          <g className="scene-mouth scene-mouth-2">
            <path
              d="M287 199c3-7 23-7 26 0v4h-26ZM331 199c3-7 23-7 26 0v4h-26Z"
              fill="var(--sc-skin)"
            />
            <ellipse cx="288" cy="211" rx="10" ry="6" fill="var(--sc-blush)" />
            <ellipse cx="356" cy="211" rx="10" ry="6" fill="var(--sc-blush)" />
            <path
              d="M302 223c9 12 31 12 40 0"
              fill="none"
              stroke="var(--sc-lip)"
              strokeWidth="4.800"
              strokeLinecap="round"
            />
          </g>

          {/* Fringe, swept from a side parting */}
          <path
            d="M261 216c-14-68 8-126 63-126s77 58 59 126c-3 9-9 6-9-3 2-36-8-66-34-91-20 4-50 12-62 48-6 13-6 30-7 43-1 9-7 12-10 3Z"
            fill="var(--sc-hair)"
          />
          <path
            d="M284 142c10-16 24-26 42-32"
            fill="none"
            stroke="var(--sc-hair-shine)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="269" cy="224" r="5" fill="var(--sc-accent)" />
          <circle cx="376" cy="224" r="5" fill="var(--sc-accent)" />
        </g>

        {/* Beat 1: one hand at her collar, the other arm holding it there */}
        <g
          className="scene-arms scene-arms-0"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Hand under her chin, then the sleeve over its wrist */}
          <path d="M369 330c-4-16-9-30-15-44" stroke="var(--sc-skin)" strokeWidth="27" />
          <path d="M358 280c3-10 3-20 0-31" stroke="var(--sc-skin)" strokeWidth="11" />
          <path
            d="M351 265l-18 1M353 276l-20 2M355 287l-18 3"
            stroke="var(--sc-skin)"
            strokeWidth="11"
          />
          <path d="M348 271l-15 1.5M350 282l-15 2" stroke="var(--sc-skin-shade)" strokeWidth="2" />
          <path d="M412 340c14 40 20 70 16 100" stroke="var(--sc-top)" strokeWidth="46" />
          <path d="M428 440c-22-30-42-62-54-94" stroke="var(--sc-top-shade)" strokeWidth="50" />
          <path d="M428 440c-22-30-41-61-53-93" stroke="var(--sc-top)" strokeWidth="42" />
          {/* The other hand holds that elbow */}
          <path d="M360 462c16-1 32-6 46-12" stroke="var(--sc-skin)" strokeWidth="25" />
          <path
            d="M232 340c-14 40-20 74-14 104 20 22 80 26 138 20"
            stroke="var(--sc-top-shade)"
            strokeWidth="52"
          />
          <path
            d="M232 338c-14 40-20 74-14 104 20 22 80 26 138 18"
            stroke="var(--sc-top)"
            strokeWidth="46"
          />
        </g>

        {/* Beats 2 and 3: both hands around the phone */}
        <g
          className="scene-arms scene-arms-1"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M272 424l26-15M372 424l-26-15" stroke="var(--sc-skin)" strokeWidth="26" />
          <path
            d="M232 340c-16 40-24 76-16 104 20 5 38-4 54-14"
            stroke="var(--sc-top-shade)"
            strokeWidth="52"
          />
          <path
            d="M232 338c-16 40-24 76-16 104 20 5 38-6 54-16"
            stroke="var(--sc-top)"
            strokeWidth="46"
          />
          <path
            d="M412 340c16 40 24 76 16 104-20 5-38-4-54-14"
            stroke="var(--sc-top-shade)"
            strokeWidth="52"
          />
          <path
            d="M412 338c16 40 24 76 16 104-20 5-38-6-54-16"
            stroke="var(--sc-top)"
            strokeWidth="46"
          />
          <rect
            x="291"
            y="336"
            width="62"
            height="102"
            rx="11"
            fill="var(--sc-phone)"
            stroke="none"
          />
          <rect
            x="301"
            y="346"
            width="17"
            height="24"
            rx="6"
            fill="var(--sc-phone-lens)"
            stroke="none"
          />
          <path
            d="M292 412h12M292 398h12M292 426h10M352 412h-12M352 398h-12M352 426h-10"
            stroke="var(--sc-skin)"
            strokeWidth="11"
          />
        </g>
      </g>

      {/* Her question leaving the phone */}
      <SceneLine d="M356 372H440l10 0 9-14 13 30 9-21 6 5H800" />

      {/* The row in front */}
      <g fill="var(--sc-seat)">
        <path d="M-272 572v-50c0-20 14-34 34-34h150c20 0 34 14 34 34v50Z" />
        <path d="M-30 572v-50c0-20 14-34 34-34h150c20 0 34 14 34 34v50Z" />
        <path d="M212 572v-50c0-20 14-34 34-34h150c20 0 34 14 34 34v50Z" />
        <path d="M454 572v-50c0-20 14-34 34-34h150c20 0 34 14 34 34v50Z" />
        <path d="M696 572v-50c0-20 14-34 34-34h150c20 0 34 14 34 34v50Z" />
      </g>
    </svg>
  );
}
