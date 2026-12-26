'use client';

import * as React from 'react';

/**
 * Steps through a list of start times, one timer at a time. Pausing keeps the
 * time already spent on the current step, so resuming carries on from there.
 * Passing a different `marks` array starts again from the first step.
 */
export function useSceneClock({
  marks,
  duration,
  running,
  loop = true,
}: {
  /** Start time of each step in ms, ascending, beginning with 0. */
  marks: readonly number[];
  /** When the last step ends. */
  duration: number;
  running: boolean;
  loop?: boolean;
}) {
  const [position, setPosition] = React.useState({ marks, step: 0, visit: 0 });
  const current = position.marks === marks ? position : { marks, step: 0, visit: 0 };
  const { step, visit } = current;
  const spent = React.useRef({ marks, step: -1, visit: 0, ms: 0 });

  const goTo = React.useCallback(
    (next: number) => setPosition((prev) => ({ marks, step: next, visit: prev.visit + 1 })),
    [marks],
  );

  React.useEffect(() => {
    if (!running) return;
    const isLast = step === marks.length - 1;
    if (isLast && !loop) return;

    const last = spent.current;
    const isSameVisit = last.marks === marks && last.step === step && last.visit === visit;
    const already = isSameVisit ? last.ms : 0;
    const length = (marks[step + 1] ?? duration) - (marks[step] ?? 0);
    const startedAt = performance.now();
    const timer = window.setTimeout(
      () => goTo(isLast ? 0 : step + 1),
      Math.max(0, length - already),
    );

    return () => {
      window.clearTimeout(timer);
      spent.current = { marks, step, visit, ms: already + performance.now() - startedAt };
    };
  }, [duration, goTo, loop, marks, running, step, visit]);

  return { step, visit, goTo };
}

/** A quarter of it is showing. */
const IN_VIEW = { threshold: 0.25 };
/** It is about to scroll into view. */
const NEARLY_IN_VIEW = { rootMargin: '0px 0px 20% 0px' };

/**
 * Whether a stage may move: on screen, in a visible tab, and motion allowed.
 * With `early` it counts as on screen just before it gets there.
 */
export function useCanPlay(ref: React.RefObject<Element>, { early = false } = {}) {
  const [state, setState] = React.useState({ onScreen: false, tabVisible: true, reduced: false });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (patch: Partial<typeof state>) => setState((prev) => ({ ...prev, ...patch }));

    const onMotion = () => update({ reduced: motion.matches });
    const onTab = () => update({ tabVisible: !document.hidden });
    const observer = new IntersectionObserver(
      ([entry]) => update({ onScreen: Boolean(entry?.isIntersecting) }),
      early ? NEARLY_IN_VIEW : IN_VIEW,
    );

    onMotion();
    onTab();
    observer.observe(el);
    motion.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onTab);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', onTab);
    };
  }, [early, ref]);

  return { canPlay: state.onScreen && state.tabVisible && !state.reduced, reduced: state.reduced };
}
