'use client';

import * as React from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VideoModal, useVideoModal } from '@/components/ui/video-modal';
import { getVideoById } from '@/lib/tutorial-videos';

/**
 * "Watch demo" in the hero. A client component so the landing page itself can
 * stay on the server. The length shown is read from the video library, so it
 * always matches the video that opens.
 */
export function LandingDemoButton() {
  const { activeVideo, openVideo, closeVideo } = useVideoModal();
  const video = getVideoById('getting-started');
  if (!video) return null;

  return (
    <>
      <Button
        size="xl"
        variant="outline"
        onClick={() => openVideo(video)}
        id="landing-watch-demo-btn"
      >
        <Play className="h-4 w-4 fill-current" aria-hidden="true" />
        Watch demo ({video.duration})
      </Button>

      <VideoModal video={activeVideo} onClose={closeVideo} />
    </>
  );
}

/** Inline link to the clip for one step in "How it works". */
export function StepDemoLink({
  videoId,
  label = 'Watch clip',
}: {
  videoId: string;
  label?: string;
}) {
  const { activeVideo, openVideo, closeVideo } = useVideoModal();
  const video = getVideoById(videoId);
  if (!video) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => openVideo(video)}
        className="-ml-1 mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-sm px-1 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
        id={`landing-step-demo-${videoId}`}
      >
        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        {label} ({video.duration})
      </button>

      <VideoModal video={activeVideo} onClose={closeVideo} />
    </>
  );
}
