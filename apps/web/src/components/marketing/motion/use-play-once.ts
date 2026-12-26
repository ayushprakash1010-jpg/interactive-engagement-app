'use client';

import * as React from 'react';
import { useCanPlay, useSceneClock } from './use-scene-clock';

/**
 * Plays a short demo once when it scrolls into view, then rests on its last
 * step until it is replayed. The last step is also what the server renders and
 * what people who prefer reduced motion see, so it has to stand on its own.
 */
export function usePlayOnce(
  ref: React.RefObject<Element>,
  marks: readonly number[],
  options?: { early?: boolean },
) {
  const last = marks.length - 1;
  const { canPlay, reduced } = useCanPlay(ref, options);
  const [armed, setArmed] = React.useState(false);
  const [asked, setAsked] = React.useState(false);

  React.useEffect(() => setArmed(true), []);

  const moves = armed && !reduced;
  const { step, goTo } = useSceneClock({
    marks,
    duration: marks[last] ?? 0,
    // It waits to be seen the first time, but never makes someone who asked wait.
    running: moves && (canPlay || asked),
    loop: false,
  });

  return {
    step: moves ? step : last,
    done: step === last,
    /** False when there is nothing to replay. */
    canReplay: moves,
    replay: () => {
      setAsked(true);
      goTo(0);
    },
  };
}
