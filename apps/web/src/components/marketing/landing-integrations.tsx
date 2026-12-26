import {
  GoogleMeetIcon,
  GoogleSlidesIcon,
  PowerPointIcon,
  TeamsIcon,
  ZoomIcon,
} from '@/components/brand-icons';
import { Reveal } from './motion/reveal';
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

export function LandingIntegrations() {
  return (
    <section
      id="integrations"
      className="landing-section scroll-mt-16 border-t border-border bg-surface-raised"
    >
      <div className="mx-auto grid max-w-container-xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="Integrations"
            title="Run Pulse where you already present"
            lead="Host from inside your meeting or deck. Participants can always join in a browser with a code or QR."
          />
        </Reveal>

        <Reveal>
          <ul className="divide-y divide-border border-y border-border">
            {INTEGRATIONS.map(({ Icon, name, body, setup }) => (
              <li
                key={name}
                className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[2.5rem_1fr_auto]"
              >
                <Icon className="h-9 w-9" />
                <div>
                  <h3 className="font-sans text-base font-semibold">{name}</h3>
                  <p className="text-sm text-ink-muted">{body}</p>
                </div>
                <p className="col-start-2 text-sm text-ink-secondary sm:col-start-3">{setup}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
