export interface Beat {
  /** First person, in the character's own words. */
  line: string;
  support: string;
}

export interface View {
  id: 'riya' | 'daniel' | 'screen';
  name: string;
  role: string;
  beats: readonly [Beat, Beat, Beat];
}

export const BEAT_MS = 6800;

/** One anonymous question, seen from three sides: a problem, a change and a payoff each. */
export const VIEWS: readonly View[] = [
  {
    id: 'riya',
    name: 'Riya',
    role: 'Participant',
    beats: [
      {
        line: 'I’ve got a question. I’m not putting my hand up.',
        support: 'The update just finished, and the room has gone quiet.',
      },
      {
        line: 'I scanned a code. That was it.',
        support: 'She joins in her browser and asks without giving her name.',
      },
      {
        line: 'Turns out 46 other people wanted to ask it.',
        support: 'Each upvote moves the question higher, until it’s at the top.',
      },
    ],
  },
  {
    id: 'daniel',
    name: 'Daniel',
    role: 'Host',
    beats: [
      {
        line: 'Any questions? …Anyone?',
        support: 'He can see the faces, but not what they’re thinking.',
      },
      {
        line: 'I launched a poll. The room woke up.',
        support: 'One click from the host view, and every phone has something to answer.',
      },
      {
        line: 'Now I know what to answer first.',
        support: 'The questions people care about most are at the top of his queue.',
      },
    ],
  },
  {
    id: 'screen',
    name: 'The big screen',
    role: 'Everyone',
    beats: [
      {
        line: 'Slide 14. Nobody’s looking.',
        support: 'A full deck, a full room, and most eyes somewhere else.',
      },
      {
        line: 'Then the results started moving.',
        support: 'Votes reach the projector as people send them.',
      },
      {
        line: 'And people looked up.',
        support: 'It’s their answer on the screen now, not just a slide.',
      },
    ],
  },
];
