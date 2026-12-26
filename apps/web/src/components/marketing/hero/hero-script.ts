/**
 * The hero demo as data. Every frame is a complete picture of the stage, so any
 * frame can be shown on its own: the first one is the server HTML and the last
 * one is what people who prefer reduced motion see.
 */

export const POLL = {
  question: 'What should we focus on next quarter?',
  options: [
    { label: 'Customer onboarding', color: 'var(--brand)' },
    { label: 'Faster releases', color: 'var(--data-2)' },
    { label: 'Hiring', color: 'var(--data-3)' },
  ],
} as const;

export const QUESTIONS = [
  'Will the new tooling reach every team?',
  'How are we measuring success this year?',
  'Can we get the slides afterwards?',
] as const;

export const SUMMARY = 'Most questions are about the tooling rollout.';

export interface Frame {
  joined: number;
  votes: readonly number[];
  upvotes: readonly number[];
  /** The option chosen on the phone. */
  picked: number | null;
  /** The vote is travelling along the line. */
  sending: boolean;
  /** The option whose total already includes the phone's vote. */
  counted: number | null;
  /** Show the "+1" next to the total. */
  landed: boolean;
  summary: boolean;
  /** Values are faded out while the loop returns to the start. */
  hidden: boolean;
}

export interface Script {
  frames: readonly Frame[];
  marks: readonly number[];
  duration: number;
  loop: boolean;
}

/** Everyone else's votes once the whole room has answered. */
const ROOM = [53, 42, 24] as const;

/** Few votes to begin with, so a single one visibly moves the bars. */
const START: Frame = {
  joined: 121,
  votes: [14, 11, 6],
  upvotes: [29, 31, 12],
  picked: null,
  sending: false,
  counted: null,
  landed: false,
  summary: false,
  hidden: false,
};

/** Each beat lists only what changes; everything else carries over. */
function script(
  first: Frame,
  beats: readonly (readonly [at: number, change: Partial<Frame>])[],
  duration: number,
  loop: boolean,
): Script {
  const frames: Frame[] = [];
  let frame = first;
  for (const [, change] of beats) {
    frame = { ...frame, ...change };
    frames.push(frame);
  }
  return { frames, marks: beats.map(([at]) => at), duration, loop };
}

/** People join, a vote travels, the room follows, a question climbs, a summary arrives. */
export const LOOP = script(
  START,
  [
    [0, {}],
    [900, { joined: 125 }],
    [1800, { joined: 128 }],
    [2800, { picked: 0, sending: true }],
    [3700, { sending: false, counted: 0, landed: true, votes: [15, 11, 6] }],
    [4900, { landed: false, votes: [31, 26, 13] }],
    [6100, { votes: [54, 42, 24] }],
    [7800, { upvotes: [38, 31, 12] }],
    [8800, { upvotes: [47, 31, 12] }],
    [10400, { summary: true }],
    [13600, { hidden: true }],
    [13950, { ...START, hidden: true }],
  ],
  14050,
  true,
);

/** The settled picture: every vote in, the top question on top, the summary written. */
export const FINAL: Frame = {
  ...START,
  joined: 128,
  votes: [54, 42, 24],
  upvotes: [47, 31, 12],
  picked: 0,
  counted: 0,
  summary: true,
};

export const STILL = script(FINAL, [[0, {}]], 0, false);

/**
 * What happens when a visitor taps an answer: it carries on from whatever is on
 * screen, moves the phone's single vote, plays out the rest once and stops.
 */
export function visitorScript(now: Frame, choice: number, still: boolean): Script {
  const votes = now.votes.map(
    (count, index) => count + (index === choice ? 1 : 0) - (index === now.counted ? 1 : 0),
  );
  const landed = { picked: choice, counted: choice, votes, hidden: false };
  if (still) return script({ ...FINAL, ...landed }, [[0, {}]], 0, false);

  const everyone = votes.map((count, index) =>
    Math.max(count, (ROOM[index] ?? 0) + (index === choice ? 1 : 0)),
  );

  return script(
    { ...now, hidden: false },
    [
      [0, { picked: choice, sending: true, landed: false, joined: 128 }],
      [900, { ...landed, sending: false, landed: true }],
      [2400, { landed: false, votes: everyone }],
      [4000, { upvotes: FINAL.upvotes }],
      [5600, { summary: true }],
    ],
    5600,
    false,
  );
}

export const percentages = (votes: readonly number[]) => {
  const total = votes.reduce((sum, count) => sum + count, 0);
  return votes.map((count) => (total === 0 ? 0 : Math.round((count / total) * 100)));
};
