'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoModal, useVideoModal } from '@/components/ui/video-modal';
import { useCanPlay, useSceneClock } from '@/components/marketing/motion/use-scene-clock';
import { SectionHeading } from '@/components/marketing/section-heading';
import { SIGNUP_HREF } from '@/lib/site';
import { getVideoById } from '@/lib/tutorial-videos';
import { cn } from '@/lib/utils';
import { DanielCards, RiyaCards } from './scene-cards';
import { DanielScene } from './scenes/daniel-scene';
import { RiyaScene } from './scenes/riya-scene';
import { ScreenScene } from './scenes/screen-scene';
import { BEAT_MS, VIEWS, type View } from './story-data';

type BeatIndex = 0 | 1 | 2;

const SCENES: Record<View['id'], (props: { beat: BeatIndex }) => React.ReactNode> = {
  riya: ({ beat }) => (
    <>
      <RiyaScene beat={beat} />
      <RiyaCards beat={beat} />
    </>
  ),
  daniel: ({ beat }) => (
    <>
      <DanielScene beat={beat} />
      <DanielCards beat={beat} />
    </>
  ),
  screen: ScreenScene,
};

const MARKS = VIEWS.flatMap((view, v) => view.beats.map((_, b) => (v * 3 + b) * BEAT_MS));
const SWIPE_DISTANCE = 40;

export function StoryCarousel() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { canPlay, reduced } = useCanPlay(ref);
  const [paused, setPaused] = React.useState(false);
  const [held, setHeld] = React.useState({ hover: false, focus: false });
  const touchStart = React.useRef<number | null>(null);

  const { activeVideo, openVideo, closeVideo } = useVideoModal();

  const running = canPlay && !paused && !held.hover && !held.focus && !activeVideo;
  const { step, visit, goTo } = useSceneClock({
    marks: MARKS,
    duration: MARKS.length * BEAT_MS,
    running,
  });

  const viewIndex = Math.floor(step / 3);
  const beat = (step % 3) as BeatIndex;
  const view = VIEWS[viewIndex]!;
  const Scene = SCENES[view.id];
  const move = (by: number) => goTo((step + by + MARKS.length) % MARKS.length);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  };

  return (
    <section id="story" className="landing-section scroll-mt-16 border-b border-border">
      <div className="mx-auto max-w-container-xl px-6">
        <SectionHeading eyebrow="In the room" title="One question. Three views." />

        <div
          ref={ref}
          role="group"
          aria-roledescription="carousel"
          aria-label="One question, three views"
          data-running={running}
          className="mt-10"
          onKeyDown={onKeyDown}
          onPointerEnter={(event) =>
            event.pointerType === 'mouse' && setHeld((prev) => ({ ...prev, hover: true }))
          }
          onPointerLeave={() => setHeld((prev) => ({ ...prev, hover: false }))}
          // Only keyboard focus holds the story; clicking a button shouldn't stop it for good.
          onFocus={(event) =>
            setHeld((prev) => ({ ...prev, focus: event.target.matches(':focus-visible') }))
          }
          onBlur={() => setHeld((prev) => ({ ...prev, focus: false }))}
          onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? null)}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const end = event.changedTouches[0]?.clientX;
            touchStart.current = null;
            if (start === null || end === undefined) return;
            if (Math.abs(end - start) >= SWIPE_DISTANCE) move(end < start ? 1 : -1);
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div className="scene-frame relative aspect-[4/5] w-full touch-pan-y overflow-hidden rounded-2xl sm:aspect-[8/7] lg:order-2">
              <Scene beat={beat} />
            </div>

            <div>
              <p className="text-sm font-semibold">
                <span className="text-brand">{view.name}</span>
                <span className="text-ink-muted">, {view.role.toLowerCase()}</span>
              </p>
              {/* Every line shares one cell, so the tallest sets the height and nothing jumps. */}
              <div className="mt-4 grid" aria-live={running ? 'off' : 'polite'}>
                {VIEWS.flatMap((item, v) =>
                  item.beats.map((entry, b) => {
                    const active = v === viewIndex && b === beat;
                    return (
                      <div
                        key={entry.line}
                        className="story-text"
                        data-active={active}
                        aria-hidden={!active}
                      >
                        <p className="font-display text-[clamp(1.75rem,1.35rem+1.7vw,2.75rem)] font-bold leading-[1.1] tracking-tight [text-wrap:balance]">
                          “{entry.line}”
                        </p>
                        <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-muted">
                          {entry.support}
                        </p>
                      </div>
                    );
                  }),
                )}
              </div>
              <div className="mt-7">
                <ViewAction
                  id={view.id}
                  onWatch={() => {
                    const video = getVideoById('getting-started');
                    if (video) openVideo(video);
                  }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-5">
              {VIEWS.map((item, index) => {
                const current = index === viewIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={current ? 'true' : undefined}
                    onClick={() => goTo(index * 3)}
                    className={cn(
                      'min-h-11 text-left text-sm font-semibold transition-colors',
                      current ? 'text-ink-primary' : 'text-ink-muted hover:text-ink-primary',
                    )}
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-[var(--border-default)]">
                      {current && !reduced ? (
                        <span
                          key={`${step}:${visit}`}
                          className="story-progress block h-full rounded-full bg-brand"
                          style={
                            {
                              '--from': beat / 3,
                              '--to': (beat + 1) / 3,
                              '--beat': `${BEAT_MS}ms`,
                            } as React.CSSProperties
                          }
                        />
                      ) : (
                        <span
                          className="block h-full origin-left rounded-full bg-brand"
                          style={{
                            transform: `scaleX(${current ? (beat + 1) / 3 : index < viewIndex ? 1 : 0})`,
                          }}
                        />
                      )}
                    </span>
                    <span className="mt-2.5 block">{item.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <CarouselButton label="Previous" onClick={() => move(-1)}>
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </CarouselButton>
              {reduced ? null : (
                <CarouselButton
                  label={paused ? 'Play' : 'Pause'}
                  onClick={() => setPaused((value) => !value)}
                >
                  {paused ? (
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  )}
                </CarouselButton>
              )}
              <CarouselButton label="Next" onClick={() => move(1)}>
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </CarouselButton>
            </div>
          </div>
        </div>
      </div>

      {/* Outside the carousel, so keys and taps in the player don't move the story. */}
      <VideoModal video={activeVideo} onClose={closeVideo} />
    </section>
  );
}

/** Each view ends in the thing that person would do. */
function ViewAction({ id, onWatch }: { id: View['id']; onWatch: () => void }) {
  if (id === 'screen') {
    return (
      <Button size="lg" variant="outline" onClick={onWatch}>
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        Watch demo
      </Button>
    );
  }
  return (
    <Button asChild size="lg" variant="outline">
      {id === 'daniel' ? (
        <a href={SIGNUP_HREF}>Start free</a>
      ) : (
        <Link href="/join">Join with a code</Link>
      )}
    </Button>
  );
}

function CarouselButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-card text-ink-secondary transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </button>
  );
}
