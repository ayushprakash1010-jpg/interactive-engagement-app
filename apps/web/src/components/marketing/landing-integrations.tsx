'use client';

import * as React from 'react';
import {
  GoogleMeetIcon,
  GoogleSlidesIcon,
  PowerPointIcon,
  TeamsIcon,
  ZoomIcon,
} from '@/components/brand-icons';
import { Logomark } from '@/components/pulse';
import { Reveal } from './motion/reveal';
import { usePlayOnce } from './motion/use-play-once';
import { SectionHeading } from './section-heading';

/** `setup` states what the host really has to do, including the manual installs. */
const INTEGRATIONS = [
  {
    Icon: ZoomIcon,
    name: 'Zoom',
    body: 'Open Pulse from the Apps tray during a meeting.',
    setup: 'Connect your Zoom account',
  },
  {
    Icon: GoogleMeetIcon,
    name: 'Google Meet',
    body: 'Run activities from the Meet sidebar.',
    setup: 'Connect your Google account',
  },
  {
    Icon: TeamsIcon,
    name: 'Microsoft Teams',
    body: 'Add Pulse to a meeting as a side panel.',
    setup: 'Add the app to your meeting',
  },
  {
    Icon: PowerPointIcon,
    name: 'PowerPoint',
    body: 'Link an event to your deck in a task pane.',
    setup: 'Manual add-in install',
  },
  {
    Icon: GoogleSlidesIcon,
    name: 'Google Slides',
    body: 'Run activities from a sidebar beside your slides.',
    setup: 'Manual Apps Script setup',
  },
];

/** The quiet line of tool names directly under the hero. */
export function IntegrationsStrip() {
  return (
    <section aria-label="Integrations" className="border-b border-border bg-surface-raised">
      <div className="mx-auto flex max-w-container-xl flex-col gap-4 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm font-medium text-ink-muted">Works with the tools you present from</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {INTEGRATIONS.map(({ Icon, name }) => (
            <li
              key={name}
              className="flex items-center gap-2 text-sm font-semibold text-ink-secondary"
            >
              <Icon className="h-5 w-5" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One line per tool, then the resting state with all five connected. */
const MARKS = [0, ...INTEGRATIONS.map((_, index) => index * 380 + 300)];

/* Matches the row height below, so the lines meet the middle of each row unscaled. */
const ROW = 76;
const FAN = { width: 168, height: ROW * INTEGRATIONS.length };

const branch = (index: number) => {
  const y = ROW * index + ROW / 2;
  const middle = FAN.height / 2;
  return `M0 ${middle}C${FAN.width * 0.55} ${middle} ${FAN.width * 0.4} ${y} ${FAN.width} ${y}`;
};

export function LandingIntegrations() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { step } = usePlayOnce(ref, MARKS);
  /** The row under the pointer gets its signal sent again. */
  const [signal, setSignal] = React.useState<{ row: number; id: number } | null>(null);
  const send = (row: number) => setSignal((last) => ({ row, id: (last?.id ?? 0) + 1 }));

  return (
    <section
      id="integrations"
      className="landing-section landing-fit scroll-mt-16 border-t border-border bg-surface-raised"
    >
      <div className="mx-auto max-w-container-xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Integrations"
            title="Run Pulse where you already present"
            lead="Host from inside your meeting or deck. Participants can always join in a browser with a code or QR."
            layout="split"
          />
        </Reveal>

        <div
          ref={ref}
          style={{ '--connected': step / INTEGRATIONS.length } as React.CSSProperties}
          className="hub relative mt-12 lg:mt-[var(--fit-gap)] lg:grid lg:grid-cols-[auto_168px_1fr] lg:items-center"
        >
          <div aria-hidden="true" className="relative flex items-center gap-3 lg:pl-12">
            <Logomark size={96} className="h-14 w-14 lg:h-24 lg:w-24" />
            <span className="whitespace-nowrap font-semibold lg:absolute lg:left-24 lg:top-full lg:mt-3 lg:-translate-x-1/2">
              Your Pulse event
            </span>
          </div>

          <svg
            width={FAN.width}
            height={FAN.height}
            viewBox={`0 0 ${FAN.width} ${FAN.height}`}
            fill="none"
            aria-hidden="true"
            className="hidden lg:block"
          >
            {INTEGRATIONS.map(({ name }, index) => (
              <React.Fragment key={name}>
                <path d={branch(index)} stroke="var(--border-strong)" strokeWidth="2" />
                <path
                  d={branch(index)}
                  pathLength={1}
                  className="hub-branch"
                  data-on={step > index}
                  stroke="var(--brand)"
                  strokeWidth="2.500"
                />
              </React.Fragment>
            ))}
            {signal ? (
              <path
                key={signal.id}
                d={branch(signal.row)}
                pathLength={1}
                className="landing-signal"
                stroke="var(--brand)"
                strokeWidth="6"
                strokeLinecap="round"
              />
            ) : null}
          </svg>

          <ul className="hub-list relative mt-5 space-y-3 lg:mt-0 lg:space-y-0">
            {INTEGRATIONS.map(({ Icon, name, body, setup }, index) => (
              <li
                key={name}
                onPointerEnter={(event) => event.pointerType === 'mouse' && send(index)}
                className="flex items-center lg:h-[76px]"
              >
                <div
                  data-on={step > index}
                  className="hub-row grid w-full grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-1 rounded-xl border bg-surface-card px-4 py-3.5 sm:grid-cols-[2.5rem_1fr_auto] lg:px-5 lg:py-2"
                >
                  <Icon className="h-9 w-9" />
                  <div>
                    <h3 className="font-sans text-base font-semibold">{name}</h3>
                    <p className="text-sm text-ink-muted">{body}</p>
                  </div>
                  <p className="col-start-2 text-sm text-ink-secondary sm:col-start-3">{setup}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
