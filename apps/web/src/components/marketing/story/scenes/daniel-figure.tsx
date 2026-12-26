import { Eyes, type Pose } from './parts';

/**
 * Daniel, the host, from the waist up, with his laptop in front of him. Drawn on
 * the same 640 by 560 grid as Riya, so each scene can place and size him.
 */
export function DanielFigure({ pose, transform }: { pose: Pose; transform: string }) {
  return (
    <g className="daniel" data-pose={pose} transform={transform}>
      {/* Jumper over a shirt */}
      <path
        d="M290 276c-18 5-48 14-68 24-26 13-38 40-40 92l22 178h236l22-178c-2-52-14-79-40-92-20-10-50-19-68-24Z"
        fill="var(--sc-dan-top)"
      />
      <path d="M294 230h56v48c0 20-14 32-28 32s-28-12-28-32Z" fill="var(--sc-dan-skin)" />
      <path
        className="scene-head"
        d="M294 236h56v18c-8 12-18 16-28 16s-20-4-28-16Z"
        fill="var(--sc-dan-shade)"
      />
      <path d="M292 268l30 42-20 22-26-50Z" fill="var(--sc-shirt)" />
      <path d="M352 268l-30 42 20 22 26-50Z" fill="var(--sc-shirt)" />

      <g className="scene-head">
        <ellipse cx="268" cy="194" rx="9" ry="13" fill="var(--sc-dan-shade)" />
        <ellipse cx="376" cy="194" rx="9" ry="13" fill="var(--sc-dan-shade)" />
        <path
          d="M268 166c0-44 23-62 54-62s54 18 54 62v30c0 38-26 62-54 62s-54-24-54-62Z"
          fill="var(--sc-dan-skin)"
        />

        <Eyes skin="var(--sc-dan-skin)" />
        <g fill="none" stroke="var(--sc-hair)" strokeWidth="6.5" strokeLinecap="round">
          <path className="scene-brow-left" d="M285 166c7-5 18-6 27-3" />
          <path className="scene-brow-right" d="M332 163c9-3 20-2 27 3" />
        </g>
        <path
          d="M323 196c3 8 6 14 1 17-3 2-7 2-10 1"
          fill="none"
          stroke="var(--sc-dan-shade)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g fill="none" stroke="var(--sc-accent)" strokeWidth="3.4">
          <circle cx="300" cy="189" r="17.500" />
          <circle cx="344" cy="189" r="17.500" />
          <path d="M317.500 187c3-2 6-2 9 0M282.500 187l-13-3M361.500 187l13-3" />
        </g>

        {/* Beat 1: a stiff, hopeful smile */}
        <g className="scene-mouth scene-mouth-0">
          <path
            d="M306 226h32c4 0 5 4 3 7-3 5-10 7-19 7s-16-2-19-7c-2-3-1-7 3-7Z"
            fill="#fffaf2"
            stroke="var(--sc-hair)"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
        </g>
        <path
          className="scene-mouth scene-mouth-1"
          d="M308 230c7 7 20 7 28 0"
          fill="none"
          stroke="var(--sc-hair)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <g className="scene-mouth scene-mouth-2">
          <path d="M303 226c11 3 27 3 38 0-1 10-9 16-19 16s-18-6-19-16Z" fill="#fffaf2" />
          <path
            d="M303 226c11 3 27 3 38 0-1 10-9 16-19 16s-18-6-19-16Z"
            stroke="var(--sc-hair)"
            strokeWidth="3.4"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* Short hair with a neat edge */}
        <path
          d="M266 178c-10-56 14-88 57-88 42 0 65 31 55 88-5-3-7-12-9-25-3-14-9-22-19-25-18 4-38 4-54 0-11 3-18 11-21 25-2 13-4 22-9 25Z"
          fill="var(--sc-hair)"
        />
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* Beat 1: palm out to the room, the other hand on the laptop */}
        <g className="scene-arms scene-arms-0">
          <path d="M118 372l-26 1" stroke="var(--sc-dan-skin)" strokeWidth="31" />
          <path
            d="M88 364l-27-6M86 373l-31-1M88 382l-26 5M104 362l-7-20"
            stroke="var(--sc-dan-skin)"
            strokeWidth="13"
          />
          <path
            d="M216 342c-12 36-26 62-46 78-18-6-34-22-46-42"
            stroke="var(--sc-dan-top-shade)"
            strokeWidth="54"
          />
          <path
            d="M216 340c-12 36-26 62-46 78-18-6-34-22-46-42"
            stroke="var(--sc-dan-top)"
            strokeWidth="48"
          />
        </g>
        <g className="scene-arms scene-arms-1">
          <LeftArmToLaptop />
        </g>
        <g className="scene-arms scene-arms-2">
          <LeftArmToLaptop />
        </g>
        <g className="scene-arms scene-arms-0">
          <RightArmToLaptop />
        </g>
        <g className="scene-arms scene-arms-1">
          <RightArmToLaptop />
        </g>
        {/* Beat 3: an open hand towards whoever asked */}
        <g className="scene-arms scene-arms-2">
          <path d="M524 346l8-26" stroke="var(--sc-dan-skin)" strokeWidth="31" />
          <path
            d="M524 312l-3-24M534 309l3-28M544 312l9-25M524 330l-20-9"
            stroke="var(--sc-dan-skin)"
            strokeWidth="13"
          />
          <path
            d="M428 342c14 36 28 62 48 78 20-10 34-34 44-62"
            stroke="var(--sc-dan-top-shade)"
            strokeWidth="54"
          />
          <path
            d="M428 340c14 36 28 62 48 78 20-10 34-34 44-62"
            stroke="var(--sc-dan-top)"
            strokeWidth="48"
          />
        </g>
      </g>

      {/* Laptop, seen from the audience */}
      <rect x="252" y="396" width="140" height="92" rx="10" fill="var(--sc-phone)" />
      <path
        d="M292 444h16l7-14 12 27 8-17 5 4h14"
        fill="none"
        stroke="var(--sc-mark)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function LeftArmToLaptop() {
  return (
    <>
      <path
        d="M216 342c-16 40-24 74-18 102 24 8 50 4 76-6"
        stroke="var(--sc-dan-top-shade)"
        strokeWidth="54"
      />
      <path
        d="M216 340c-16 40-24 74-18 102 24 8 50 2 76-8"
        stroke="var(--sc-dan-top)"
        strokeWidth="48"
      />
    </>
  );
}

function RightArmToLaptop() {
  return (
    <>
      <path
        d="M428 342c16 40 24 74 18 102-24 8-50 4-76-6"
        stroke="var(--sc-dan-top-shade)"
        strokeWidth="54"
      />
      <path
        d="M428 340c16 40 24 74 18 102-24 8-50 2-76-8"
        stroke="var(--sc-dan-top)"
        strokeWidth="48"
      />
    </>
  );
}
