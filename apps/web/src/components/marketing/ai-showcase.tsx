'use client';

import * as React from 'react';
import { AIComposer, AISummaryCard } from '@/components/pulse';
import { SIGNUP_HREF } from '@/lib/site';

const SUGGESTIONS = [
  'Kickoff for a 200-person all-hands',
  'Product webinar with live Q&A',
  'Intro statistics lecture',
];

/**
 * A scripted example of "describe it, Pulse drafts it". It does not call the
 * model: every prompt shows the same draft, so the result is labelled as an
 * example.
 */
export function AIShowcase() {
  const [value, setValue] = React.useState(SUGGESTIONS[0] ?? '');
  const [loading, setLoading] = React.useState(false);
  const [drafted, setDrafted] = React.useState(false);

  const generate = () => {
    setLoading(true);
    setDrafted(false);
    window.setTimeout(() => {
      setLoading(false);
      setDrafted(true);
    }, 1100);
  };

  return (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <AIComposer
        value={value}
        onChange={setValue}
        onGenerate={generate}
        loading={loading}
        suggestions={SUGGESTIONS}
      />
      <div aria-live="polite">
        {loading ? (
          <AISummaryCard title="Drafting your session" shimmer />
        ) : drafted ? (
          <AISummaryCard
            title="Example draft: 4 activities"
            themes={[
              { label: 'Word cloud: one word for how you’re arriving' },
              { label: 'Poll: what should we focus on first?' },
              { label: 'Q&A with upvoting' },
              { label: 'Feedback: was this useful?' },
            ]}
            footnote={
              <>
                This is a sample.{' '}
                <a href={SIGNUP_HREF} className="font-semibold underline underline-offset-2">
                  Start free
                </a>{' '}
                to draft from your own description.
              </>
            }
          />
        ) : (
          <AISummaryCard
            title="What you’ll get"
            body="A draft agenda of polls, a word cloud, Q&A and closing feedback, ready for you to edit."
            themes={[
              { label: 'Edit, reorder or remove anything' },
              { label: 'Nothing goes live until you launch it' },
            ]}
            footnote="Select Generate to see an example."
          />
        )}
      </div>
    </div>
  );
}
